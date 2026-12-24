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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd

- inputSha256: `95b34e893917bfd3e0a1eaf3e7ea588b1f10286a2c074c3d2b1f6a8b7fbbe184`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2f8a6662101a1606299bc905 (context), procurement-execution-rules-2013/p-da70ac94711832271e868e02 (cited), procurement-execution-rules-2013/p-c26f44fcd0365f84ef34456b (cited), procurement-execution-rules-2013/p-331119b4c763d37c1ad1606e (context), procurement-execution-rules-2013/p-c47c54acaac189ebdb465ee6 (context), procurement-execution-rules-2013/p-15d3b25029a75c6db3342d78 (cited), procurement-execution-rules-2013/p-b6d2ee892029821a5abe586c (context), procurement-execution-rules-2013/p-a4478b77541cf4ed08354d09 (context), procurement-execution-rules-2013/p-9ca93f640e61b6bc56d8c66e (cited), procurement-execution-rules-2013/p-9e69923ad6181b2140023f09 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd","kind":"obligation","title":"Royal decree of 14 January 2013, arts. 157 and 158 (read with art. 33): the acceptance of a public service contract referred to in art. 156 is final unless the contract documents provide otherwise; where a performance bond was set, unless the contract documents provide otherwise it is released in one go after acceptance of all the services, ex officio, and the contracting authority grants release within fifteen days of the acceptance, failing which the service provider is entitled to interest or to the costs of maintaining the guarantee","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c26f44fcd0365f84ef34456b","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"Na deze termijn heeft de opdrachtnemer recht op de betaling :"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"Contracting authority of a public service contract: art. 157 refers to the acceptance of art. 156; art. 158 names no actor, but art. 33 (wording in force from 1 November 2023) makes the contracting authority release the bond and grant release (handlichting) to the depositary. The service provider is the beneficiary.","evidenceIds":["e1","e2","e4","e5"]},"action":{"text":"Unless the contract documents provide otherwise, the acceptance referred to in art. 156 is final. Unless the contract documents provide otherwise, the performance bond is released in one go (not in halves) after the acceptance of all the services (art. 158). Under art. 33, once the contracting authority accepts the acceptance, the bond is released in accordance with art. 158 even if the service provider made no request, and, to the extent the bond can be released, the authority grants release to the Deposit and Consignment Office, the public institution with a similar function, the credit institution or the insurance company, as the case may be, within fifteen days after the acceptance. After that term the provider is entitled either to interest calculated under art. 69, § 1 on the amounts deposited (for a deposit in cash or public funds; the request for return of the bond then counts as the claim for that interest) or to the costs incurred for maintaining the guarantee (for a collective guarantee or a guarantee by a credit institution or insurance company).","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"The release rules of art. 33 apply only to the extent a bond is set under art. 25 (art. 25, § 7); the contracting authority may not require a bond for public contracts and framework agreements awarded for less than EUR 50,000 (art. 25, § 6), and may decide under art. 25, § 1 not to require one.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The contract documents may provide otherwise for the finality of the acceptance and for the release of the bond (arts. 157 and 158). Art. 33 has no such clause; it is not among the provisions art. 9, §§ 1 to 3 makes non-derogable, so a derogation from it is limited by art. 9, § 4 (see limitations).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 157 in its present form was inserted by royal decree of 22 May 2014, in force 9 June 2014.","evidenceIds":["e3"]},{"text":"Release without request and the fifteen-day term of art. 33 are in the wording inserted by royal decree of 4 September 2023, art. 2, in force 1 November 2023; the term runs from the acceptance.","evidenceIds":["e5","e8"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","LR5 improvement 2026-12-15 (package lp-b42c97fc19cc0b35080e3866, both blind reviews, MODALITY): the record said only that the bond 'may be released at once' and named no actor. Art. 33 (passage p-15d3b25029a75c6db3342d78, wording of royal decree of 4 September 2023, in force 1 November 2023) refers to art. 158 and makes the release ex officio with a fifteen-day term for the contracting authority and interest or guarantee costs for the provider after that term; the 'kan ... ineens' of art. 158 is read, with art. 33, as release in one go rather than in halves, not as a discretion. Art. 25, §§ 6 and 7 (passage p-9ca93f640e61b6bc56d8c66e, in force 1 November 2023) added as the condition that a bond was set. Art. 33 is not listed in art. 9, §§ 1 to 3 (passages p-5c2d4a798845aba6825096cd and p-35bfbb6cc2a21ad20599fa07); under art. 9, § 4, first paragraph, other mandatory provisions may be derogated from only in duly justified cases where the special requirements of the contract make it necessary. Whether a given contract document validly derogates is not decided here. The parallel works rule is lk-a2b90934-7f67-4fc1-af51-888404f3636d (arts. 33 and 93); the interest rate of art. 69 is not stated here. Review withdrawn with this revision.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-11-01","evidenceIds":["e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 33, Art. 25, Art. 157, Art. 158. An earlier wording may have applied before this date. The amending royal decree of 4 September 2023 (art. 5) puts the new arts. 25 and 33 into force for contracts that are or should have been published from 1 November 2023 or, where no prior publication is required, for which tenders are invited from that date. For older contracts the earlier wording can still apply. This clause was read in the Codex Vlaanderen database on 24 December 2026; the amending decree is not archived, so this point is unverified here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c

- inputSha256: `dc0d976590d00abf926fe280a29282355753a3a5aa55a9e4b641e167f62751e7`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2aeb1a2342c857e66d1a1ae1 (context), procurement-execution-rules-2013/p-47152112a3d24761f8767186 (cited), procurement-execution-rules-2013/p-913207692d3b1a497d88c18d (context), procurement-execution-rules-2013/p-f0d7ee391c254f93ad82a023 (context), procurement-execution-rules-2013/p-7120ed71c87143950988a6a3 (cited), procurement-execution-rules-2013/p-496b6325311adb36538eb9cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c","kind":"deadline","title":"Public works, payment procedure (royal decree of 14 January 2013, art. 95 as replaced from 1 January 2025, with the Report to the King on the 2013 version): for each part payment and for the balance the contractor submits a dated and signed claim (schuldvordering) based on a detailed statement of the works carried out; within a processing period of thirty days from receipt the contracting authority checks the statement, draws up a report of the works accepted for payment and the amount due, asks the contractor to invoice that amount within five days, and pays, provided it holds the regular invoice; sixty days apply for recognised healthcare providers' works; the period is suspended for days the contractor exceeds the five days and while the authority awaits the contractor's answer on its social or tax debts under the joint-liability rules","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"Zowel voor de betalingen in mindering als voor de betaling van het saldo of de eenmalige betaling van de opdrachtsom legt de aannemer een gedateerde en ondertekende schuldvordering over die steunt op een gedetailleerde staat van de gerealiseerde werken, welke volgens hem de gevraagde betalingen rechtvaardigen."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de hoeveelheden uitgevoerd op grond van de posten van de samenvattende opmeting;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de meerwerken uitgevoerd op schriftelijk bevel;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"de opmaak van een proces-verbaal met vermelding van de werken die voor betaling zijn aanvaard en het bedrag dat volgens de aanbesteder verschuldigd is. De aanbesteder geeft de aannemer schriftelijk kennis van dit proces-verbaal en verzoekt hem binnen vijf dagen een factuur in te dienen voor het vermelde bedrag."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De aanbesteder verricht het nazicht en de betaling van het aan de aannemer verschuldigde bedrag binnen een behandelingstermijn van dertig dagen vanaf de datum waarop hij de schuldvordering en de gedetailleerde staat van de gerealiseerde werken bedoeld in paragraaf 1 heeft ontvangen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgestelde factuur beschikt, alsook over de andere, eventueel vereiste documenten."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de werken verbonden aan die specifieke activiteit."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"indien de ontvangstdatum van de schuldvordering niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de ontvangstdatum van de gedetailleerde staat van de gerealiseerde werken;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"van overschrijding van de termijn van vijf dagen die door paragraaf 2, 2"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"dat nodig is om het antwoord van de aannemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-7120ed71c87143950988a6a3","quote":"Paragraaf 1 verduidelijkt de inhoud van de gedetailleerde staat van de gerealiseerde werken die de gevraagde betalingen rechtvaardigt."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de realisatie van de werken."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-47152112a3d24761f8767186","quote":"<KB 2024-08-12/15, art. 8, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contractor of a public works contract (claim and invoice); the contracting authority (check and payment).","evidenceIds":["e1","e5"]},"action":{"text":"The contractor submits a dated, signed claim with a detailed statement of the works carried out (for example executed quantities per item and extra works ordered in writing); the authority checks it, records the accepted works and amount in a report, asks for an invoice within five days and pays within the processing period.","evidenceIds":["e1","e2","e3","e4","e5","e11"]},"conditions":[{"text":"Payment requires the regular invoice and any other required documents.","evidenceIds":["e6"]}],"exceptions":[{"text":"Sixty days for contracts placed by contracting authorities that provide healthcare and are specifically recognised for that purpose, only for the works linked to that activity.","evidenceIds":["e7"]},{"text":"If the claim's receipt date is uncertain, thirty days run from receipt of the detailed statement; if the authority receives the claim before the works shown in the detailed statement are carried out, thirty days run from their realisation.","evidenceIds":["e8","e12"]}],"timing":[{"text":"Processing period (check and payment): thirty days from receipt of the claim and detailed statement.","evidenceIds":["e5"]},{"text":"Contractor invoices the accepted amount within five days of the request; days beyond five suspend the processing period, as do the days needed to obtain the contractor's answer about its social or tax debts under the joint-liability rules.","evidenceIds":["e4","e9","e10"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passage p-7120ed71c87143950988a6a3, Report to the King) and rq-417718a736298188739fce89596fa219 (P1-074; operative article p-47152112a3d24761f8767186). P1-074 proposed arts. 66, 67, 69, 70 and 95 together in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7; on 2026-12-09 that bundle was split so that each article is stated once: art. 95 is stated here. Arts. 66 and 67 (payment of the price, advances) stay in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7, art. 69 (interest) is in lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414 and art. 70 (slowing down or suspending) in lk-854df95f-61da-4218-9f13-0d588d100e15.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions, and under art. 6 § 4 art. 95 does not apply to contracts placed by public enterprises in the special sectors). Under art. 9 § 2 the contract documents may not derogate from the period of art. 95 §§ 3 and 4, except for a longer processing period that is expressly provided, objectively justified by the nature of the contract, never longer than sixty days and not manifestly unfair to the contractor; art. 9 § 3/1 has a separate regime for recognised healthcare authorities. Other parts of the article may be set aside only in duly justified cases (art. 9 § 4). Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The Report to the King describes the 2013 version (a verification period of up to thirty days followed by a payment period of thirty days for contracts concluded from 16 March 2013, sixty days before); art. 95 was replaced by the royal decree of 12 August 2024 with effect from 1 January 2025, and the operative text is followed here. Which contracts the 2025 version applies to (transitional rules) was not verified.","The joint-liability provisions referred to (art. 30bis and 30ter of the Act of 27 June 1969 and art. 55 of the Code of amicable and forced recovery) have their own propositions under REG-d2071c64.","For Flie: Flie's approved work-order, quantity and time records could feed an office draft of the detailed statement of works per period; the claim, invoice and their dates stay office documents outside the worker screens. Flie does not issue invoices or claims and makes no payment-term calculation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 95. An earlier wording may have applied before this date. According to the editorial note on art. 95 in the Codex Vlaanderen database, read on 24 December 2026, the version of 1 January 2025 applies to contracts whose notice is published from that date or, where no prior publication is required, for which tenders are invited from that date. For older contracts the earlier wording can still apply. The amending royal decree of 12 August 2024 itself is not archived and was not read, so this point is unverified here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6218cd8e-aed6-48ef-94db-2efd92a59b11

- inputSha256: `f717160c6353956c064a1fdcbc673978b5b12e85c2fe14f28490191ef935200d`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context), procurement-execution-rules-2013/p-74f4dacf3cbe99cea51b5afe (cited), procurement-execution-rules-2013/p-2c637bd9a99e2b743ead9cc5 (context), procurement-execution-rules-2013/p-1cf5bb3033dc5223879e01fe (context), procurement-execution-rules-2013/p-988de3ae73e031f8a8ea7182 (cited), procurement-execution-rules-2013/p-156b2966da2e51bb6d46f096 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11","kind":"deadline","title":"Public contracts, refund of delay fines (royal decree of 14 January 2013, art. 50): the contractor obtains a full or partial refund of delay fines if it proves the delay is due to the contracting authority or to circumstances foreign to the authority referred to in art. 38/9 § 1 arising before the contractual deadlines (with statutory interest), or a partial refund where the fines are disproportionate to the minor importance of the late performance (unperformed part below five percent of the total, work done normally usable and everything done to finish quickly); the written request must be filed on pain of forfeiture within ninety days of the single or balance payment for works, or of payment of the invoice on which the fines were withheld for supplies and services","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te be"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf :"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de [2 aanbesteder]2, hetzij [3 aan de bij artikel 38/9,"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"in welke gevallen vanaf de datum waarop de betrokken betaling diende te geschieden, op de teruggegeven boetes van rechtswege een intrest dient uitbetaald te worden tegen de rentevoet bepaald in artikel 69;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"bedoelde indieningsvoorwaarden zijn van toepassing]3 op de feiten en omstandigheden die ingeroepen worden bij de aanvragen tot teruggave van de bij"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-988de3ae73e031f8a8ea7182","quote":"om welke omstandigheden ook die vreemd zijn aan de aanbesteder."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-988de3ae73e031f8a8ea7182","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"}],"actor":{"text":"The contractor (opdrachtnemer) on which delay fines were imposed.","evidenceIds":["e1"]},"action":{"text":"Request the refund of delay fines in writing, on pain of forfeiture, within ninety days.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Full or partial refund where the contractor proves the delay is wholly or partly due to the contracting authority, or to the circumstances referred to in art. 38/9 § 1 (circumstances foreign to the contracting authority), provided these occurred before the contractual deadlines expired.","evidenceIds":["e6","e10"]},{"text":"Partial refund for disproportion between the fines and the minor importance of the late performance: deemed to exist where the value of the unperformed part is below five percent of the total contract amount, provided the work done can be used normally and the contractor did everything to finish the late work as soon as possible.","evidenceIds":["e2","e3"]},{"text":"For a refund under § 1, 1°, the filing conditions of art. 38/15 apply to the facts and circumstances invoked (§ 2).","evidenceIds":["e9"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e12","e11"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary, and, as it is among arts. 44 to 61, the derogation must be expressly reasoned in the specifications, failing which it is deemed unwritten (except in an agreement signed by the parties).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Works: within ninety days of the single payment or the payment declared as balance, on pain of forfeiture.","evidenceIds":["e4","e5"]},{"text":"Supplies and services: within ninety days of payment of the invoice on which the fines were withheld.","evidenceIds":["e4","e8"]}],"quantities":[{"text":"Refunds under § 1, 1°, carry statutory interest at the art. 69 rate from the date the payment concerned was due.","evidenceIds":["e7"]},{"text":"Disproportion threshold: unperformed part below five percent of the total contract amount; request period ninety days.","evidenceIds":["e2","e4"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 50 was amended by the royal decrees of 7 February 2014 (in force 3 March 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Art. 38/15 (filing conditions) and the art. 69 interest rate were not re-read for this record. The quote ending 'te be' and the quote ending at '38/9,' are cut at damaged characters; the full sentences were read in the passage.","Related successors of the same split: ex officio measures lk-12c96671-48db-48f3-9dea-2a9b8a22c657, exclusion lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1, refund of delay fines lk-6218cd8e-aed6-48ef-94db-2efd92a59b11.","For Flie: Flie does not manage public tenders; a company that keeps its own records of delay causes and payment dates in Flie could use them to prepare a refund request; Flie never claims a refund is due.","LR5 improvement 2026-12-16: split from the compound record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb, which two blind Opus initial reviews (run-lr5-opus-w10-017c-a and -b, package lp-017ce9faa8b3b0a3979222b6) found to bundle separate rules with different actors, triggers or consequences; this record states the refund of delay fines of art. 50, with the art. 38/9 § 1 circumstances described as the text does. The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb","evidenceIds":["e1"],"note":"Atomic successor: art. 50 refund of delay fines."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e18","e19","e20","e21","e22","e23","e24"],"note":"Start of the wording quoted in this record: art. 9 § 4 dates from 30 June 2017, and since 28 April 2018, when its second exception was deleted, an agreement signed by the parties is the only exception to the reasoning duty. The quoted parts of Art. 50, Art. 38/9, Art. 2, Art. 5, Art. 6 show no later start date. The change of 1 January 2025 to art. 9 concerns §§ 2, 3 and 3/1, which are not quoted here. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000143

- inputSha256: `7325cfac79e519d6582cee7faa8458b4ef76a6b48a2a93598cb6f3cf7129a2f1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (cited), flemish-vlarebo-2007/p-b330177b50863c0362e98f50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000143","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 2.2.2(b) nonhazardous waste mechanical treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2a3db7343f2b9138aa331d20","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2.2. Opslag en mechanische behandeling van:\na) inerte afvalstoffen, met een opslagcapaciteit van:\n1° maximaal 1.000 m³ A\n2° meer dan 1.000 m³ A\nb) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:\n1° maximaal 100 ton A\n2° meer dan 100 ton B"}],"actor":{"text":"Storage and mechanical processing of nonhazardous waste referred to in 2.2.1(c).","evidenceIds":["e1"]},"action":{"text":"Category A or B depending on storage capacity.","evidenceIds":["e1"]},"quantities":[{"text":"At most 100 t A; above 100 t B.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000144

- inputSha256: `0625bb48d43f087a60899f5671dc082b9069a752c394ce6038591aa29cf45add`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (cited), flemish-vlarebo-2007/p-b330177b50863c0362e98f50 (cited), flemish-vlarebo-2007/p-9723218f4fa006bb1b43e109 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000144","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 2.2.2(c) nonhazardous scrap mechanical treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2a3db7343f2b9138aa331d20","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2.2. Opslag en mechanische behandeling van:\na) inerte afvalstoffen, met een opslagcapaciteit van:\n1° maximaal 1.000 m³ A\n2° meer dan 1.000 m³ A\nb) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:\n1° maximaal 100 ton A\n2° meer dan 100 ton B\nc) niet gevaarlijk schroot, met een opslagcapaciteit van:\n1° maximaal 10 ton O\n2° meer dan 10 ton tot en met 100 ton A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b330177b50863c0362e98f50","versionId":"1540429","versionStart":"2016-02-01","quote":"3° meer dan 100 ton B"}],"actor":{"text":"Storage and mechanical treatment of nonhazardous scrap.","evidenceIds":["e1","e2"]},"action":{"text":"Category O, A or B according to capacity.","evidenceIds":["e1","e2"]},"quantities":[{"text":"At most 10 t O; above 10 through 100 t A; above 100 t B.","evidenceIds":["e1","e2"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000145

- inputSha256: `22a0d2631f1981e83fecd38fde76618123e4822625e1755d7ff6e973b4906b82`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (cited), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000145","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.1 coating materials production","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6eb8cbd8867e4d5b38d788c1","versionId":"1540435","versionStart":"2016-02-01","quote":"4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:\n2° meer dan 10 kW tot en met 200 kW B, I\n3° meer dan 200 kW B, I"}],"actor":{"text":"Production of lacquer, paint, printing ink, pigments or preparation of coating products.","evidenceIds":["e1"]},"action":{"text":"The table marks both listed installed-power bands B, I. The I marker is retained separately from B; it is not another periodic frequency.","evidenceIds":["e1"]},"quantities":[{"text":"Above 10 through 200 kW or above 200 kW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","VLAREBO art. 22 separately addresses municipal inventory treatment of I-marked installations closed before 11 February 1946. Do not equate that inventory consequence with an operator's periodic investigation duty.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000147

- inputSha256: `4f9e2c6b8962526fa76368e5a352b843b230ee8394593399767464097d21144b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (cited), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000147","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.3(a) low VOC or treated coating processes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6eb8cbd8867e4d5b38d788c1","versionId":"1540435","versionStart":"2016-02-01","quote":"4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen\na) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:\n1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3° meer dan 200 kW A"}],"actor":{"text":"Mechanical, pneumatic or electrostatic coating application with specified abatement or exclusively low-VOC coatings.","evidenceIds":["e1"]},"action":{"text":"Category A within the listed installed power bands.","evidenceIds":["e1"]},"conditions":[{"text":"The process must either have an activated-carbon waste-gas adsorption filter or equivalent installation, or apply exclusively coatings containing less than 150 g VOC/L. Installed power must be in one of the quoted bands.","evidenceIds":["e1"]}],"quantities":[{"text":"Industrial area at least 5 kW; elsewhere at least 5 kW; archive splits intermediate bands at 60/25 and 200 kW. Low-VOC alternative below 150 g VOC/L.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000148

- inputSha256: `94046201b873457250af620c4c5d5a3f557de86149eb8c6f111318b9aaef38ad`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (cited), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000148","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.3(b) coating processes with regulated VOC content","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6eb8cbd8867e4d5b38d788c1","versionId":"1540435","versionStart":"2016-02-01","quote":"4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen\na) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:\n1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3° meer dan 200 kW A\nb) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:\n1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"2) i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3) meer dan 200 kW A"}],"actor":{"text":"Mechanical, pneumatic or electrostatic coating application with regulated maximum VOC content as specified.","evidenceIds":["e1","e2"]},"action":{"text":"Category A within the listed installed power bands.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The VOC maximum must be the one specified under Directive 2004/42/EC and Annexes 2A and 2B to the Belgian royal decree of 7 October 2005, not a generic VOC cap. Installed power must be in one of the quoted bands.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Starting at 5 kW in listed locations; intermediate cutoffs 60/25 and 200 kW.","evidenceIds":["e1","e2"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000149

- inputSha256: `56bf6bc042f082cb1f599c04f82e7363b31d47547d0147e84cbd61cbd395aeb7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (cited), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000149","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.3(c) other coating application","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6eb8cbd8867e4d5b38d788c1","versionId":"1540435","versionStart":"2016-02-01","quote":"4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen\na) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:\n1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3° meer dan 200 kW A\nb) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:\n1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"2) i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3) meer dan 200 kW A\nc) Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:\n1) i) 5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) 5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n2) i) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nii) meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A\n3) meer dan 200 kW A"}],"actor":{"text":"Mechanical, pneumatic or electrostatic coating application outside 4.3(a) and (b).","evidenceIds":["e1","e2"]},"action":{"text":"Category A within the listed installed power bands.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The process must be outside subentries 4.3(a) and 4.3(b) and satisfy one of the quoted installed-power bands.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Starting at 5 kW in listed locations; intermediate cutoffs 25/10 and 200 kW.","evidenceIds":["e1","e2"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000151

- inputSha256: `6d423343a17ea96c483bc01c7ee0235b2fe536410a619f141f1dfd479fd5876c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000151","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 4.5 coating product storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A"}],"actor":{"text":"Storage of coating products excluding rubrics 17 and 48.","evidenceIds":["e1"]},"action":{"text":"Category A above the specified capacity.","evidenceIds":["e1"]},"quantities":[{"text":"Above 10 t.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000153

- inputSha256: `02257689e38a2ae6f3c867464e064bde3560bcb7ca71189a3e5c9ab7de897661`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (context), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (cited), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000153","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.4 glass manufacture and treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-53228315dbd0623d232b9063","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.4. De fabricage van glas:\n1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,\nmet een smeltcapaciteit per dag van:\na) 4 ton tot en met 20 ton O\nb) meer dan 20 ton A\n2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A"}],"actor":{"text":"Glass manufacture, including glass fibre, and specified manufacture and treatment facilities.","evidenceIds":["e1"]},"action":{"text":"Category O or A according to listed melting or production capacity.","evidenceIds":["e1"]},"quantities":[{"text":"4–20 t/day melting O; above 20 t/day A; manufacture and treatment at least 30,000 t/year A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000154

- inputSha256: `51cb7fcb0daf882e12773e1b830f3695dd56e2da1ca85bb28dfe35f1bfa5d3f0`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (context), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (cited), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000154","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.5 fired ceramic products","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-53228315dbd0623d232b9063","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:\na) een totaal geïnstalleerde drijfkracht van:\n2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A\nb) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A\n3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A\nb) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"b) een productiecapaciteit in gewicht van meer dan 75 ton per dag A\nc) een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3 A"}],"actor":{"text":"Production by firing ceramic products including roof tiles, bricks, refractory bricks, tiles, pottery or porcelain.","evidenceIds":["e1","e2"]},"action":{"text":"Category A when a listed installed power, output or kiln capacity criterion applies.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Installed total motive power above 200 kW if entirely industrial or above 100 kW if wholly or partly outside industrial area; OR production capacity above 75 t/day; OR kiln capacity above 4 m³ AND loading density per kiln above 300 kg/m³.","evidenceIds":["e1","e2"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000155

- inputSha256: `579c24c77e09b194e0b6c42b65a7117023328661afa7dc7fff93467067b75aa9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000155","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.8 gypsum processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A"}],"actor":{"text":"Drying or calcining gypsum or making plasterboard and other gypsum products with combustion units.","evidenceIds":["e1"]},"action":{"text":"Category A above stated thermal input.","evidenceIds":["e1"]},"quantities":[{"text":"Above 20 MW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-706711d3-e828-4e53-9730-a88642876483

- inputSha256: `838fdf6081639caba1d42d9e97445a3969b7acdd13e9af9358dc9cf0e006f434`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-706711d3-e828-4e53-9730-a88642876483","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph (version from 23 January 2025): for works for which no technical report is required, the works contractor reports the transport of the soil materials to the recognised soil management organisation before the transport starts, with six data items; not for vehicles below 3.5 tonnes","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"De melding bevat al de volgende gegevens :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3."}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e2","e9"]},"action":{"text":"Before the transport starts, reports the transport of the soil materials to the recognised soil management organisation; the report contains the identity of the works contractor and of the carrier, the transport date, the place of origin, the place of destination and the total quantity of soil materials it concerns (art. 200, first paragraph, 1° to 6°).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"No technical report has to be drawn up for the works: one of the cases of art. 173, first paragraph, 1° to 4° applies (stated in lk-3b97731e-7026-40a6-a1c5-6492fec690fe), and for cases 1° and 2° the soil materials do not come from a batch composed of several small batches of different origin whose total volume is or was more than 250 m3 (art. 173, second paragraph), in which case a technical report is still required.","evidenceIds":["e1","e11","e12"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e10"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e6"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before the start of the transport; no number of days is set.","evidenceIds":["e2"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Art. 200 lists six data items (1° to 6°); only the opening words and item 6° are quoted, the others are paraphrased in the action. The text sets no form or channel; any OVAM or soil management organisation tool is guidance. The after-works report of the quantity delivered (art. 200, second paragraph) is held in lk-554d663e-8b4d-455a-8365-baf03cd53cee. The duty to hold the client's (bouwheer's) declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence) is not restated here.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","History: this content was first split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7 into lk-95e03745-0c58-414b-b8a6-e524e0963574, which is now split again.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the pre-transport report of art. 173/1, § 1, second paragraph, first sentence and art. 200, first paragraph, with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Separate duties not stated or lifted here: the works contractor holds the client's (bouwheer's) declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence; lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45); art. 173/1, § 2 by its words lifts only the transport report, not that declaration; art. 174/1 requires the works contractor and the carrier to be registered (aangemeld) with a recognised soil management organisation for the works of art. 173 and for the transport. Whether the art. 173 exemption applies to given works depends on project facts and, for art. 173, first paragraph, 2° and 3°, on codes of good practice that are not archived as law.","LR5 improvement 2026-12-23: following GPT-6.2 review chatgpt-20261220-1724-c9e8 (COVERAGE, MAJOR), the first condition now names the art. 173, first paragraph cases and quotes the art. 173, second paragraph override for composite batches above 250 m3 (e12), and the client's declaration and art. 174/1 registration are named as separate duties that § 2 does not lift. CURRENCY (MAJOR) is bounded by the first limitation (Codex reading aid, Official Gazette not checked). Arts. 173, 173/1, 174/1 and 200 re-read in the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1","e2"],"note":"Atomic successor: the pre-transport report (art. 173/1, § 1, second paragraph, first sentence, with art. 200, first paragraph)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Whether a technical report is required follows from art. 173, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 200, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e

- inputSha256: `df06ada27b734982fdde4c76f36c128053299d5a51a93781f64aa95ac97934e5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (context), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e","kind":"reference","title":"VLAREBO Annex IV: sum-of-isomers remediation standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren."}],"actor":{"text":"Person assessing trichlorobenzene or tetrachlorobenzene remediation standards","evidenceIds":["e1"]},"action":{"text":"The soil-remediation standards apply to the sum of the isomers.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a945a4e-caac-492a-8705-bd404c149137

- inputSha256: `2a01530fa603d1e196cdeddbbef8561555748e9c0142fc2c622f4a52ba218f3f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-99bfa51589617adb04793bab (context), flemish-vlarebo-2007/p-eb92c516f96038dc542bba95 (cited), flemish-vlarebo-2007/p-8f35e07cd7ab84c0668ecf47 (cited), flemish-vlarebo-2007/p-65f4a05bd43f104430b3bc88 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a945a4e-caac-492a-8705-bd404c149137","kind":"exception","title":"VLAREBO art. 168 par. 4: removal of non-recoverable dredging and clearance sediment under the Materials Decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-eb92c516f96038dc542bba95","versionId":"1356539","versionStart":"2019-04-01","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken voor bouwkundig bodemgebruik of in een vormvast product, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-8f35e07cd7ab84c0668ecf47","versionId":"1356539","versionStart":"2019-04-01","quote":"De reinigbaarheid, vermeld in paragraaf 3, tweede lid, laatste zin, en de valorisatie, vermeld in paragraaf 4, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"}],"actor":{"text":"Person handling dredging or clearance sediment","evidenceIds":["e1"]},"action":{"text":"In derogation from art. 168 paras. 1 to 3, dredging and clearance sediment that, from a construction-technical or environmental point of view, cannot be valorised for constructional soil use or in a shape-retaining product may be removed under the Flemish decree of 23 December 2011 on sustainable management of material cycles and waste.","evidenceIds":["e1"]},"conditions":[{"text":"Whether the sediment can be valorised under para. 4 is assessed according to a code of good practice adopted by the minister on OVAM's proposal (art. 168 para. 5, second sentence). The content of that code is not archived and remains unknown.","evidenceIds":["e2"]},{"text":"For sediment that is suitable from a construction-technical or environmental point of view, the recovery (valorisation) potential is determined on the basis of the best available techniques not entailing excessive costs.","evidenceIds":["e1"]},{"text":"Scope: the provision sits in the VLAREBO chapter governing the traceability and use of soil materials as soil, for constructional soil use and in a shape-retaining product (art. 159).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Codex version 1356539. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-16: added the binding art. 168 para. 5 second-sentence requirement that valorisation under para. 4 is assessed according to the ministerial code of good practice (content not archived, unknown), restated the BAT sentence as the method for determining recovery potential of suitable sediment, added the chapter scope (art. 159) and retitled the record as a removal derogation. The Materials Decree removal rules were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 168, Art. 159, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c

- inputSha256: `c192cf83b690b14aee5130873f97d96024d97bcda7fdb47b612c6b9c4eade330`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398"}`
- passages: flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","kind":"obligation","title":"VLAREBO art. 190, § 2, first paragraph: for works requiring a technical report, the transport of soil materials to an intermediate storage site, a soil-cleaning centre or a dredging-spoil storage and treatment facility is reported to the recognised soil management organisation, with the seven listed data items","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"1° de identiteit van de uitvoerder van de werken;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"2° de identiteit van de vervoerder;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"3° de verwijzing naar de conformverklaring, als die aanwezig is;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"4° de datum van transport van de bodemmaterialen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"5° de plaats van oorsprong van de bodemmaterialen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"6° de plaats van bestemming van de bodemmaterialen;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"}],"actor":{"text":"Not designated: art. 190, § 2, first paragraph is in the passive form ('wordt ... gemeld') and does not name who reports the transport. The executor of the works and the carrier appear only as data items of the report. Who must report stays unknown.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Report the transport of the soil materials to an intermediate storage site, a soil-cleaning centre or a facility for the storage and treatment of dredging and clearing spoil to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Applies, within the earth-moving chapter (art. 159), to works for which a technical report must be drawn up (art. 173), and only to transport to one of the three facility types named.","evidenceIds":["e1","e10","e11"]},{"text":"The report contains all of: 1° the identity of the executor of the works; 2° the identity of the carrier; 3° the reference to the declaration of conformity, if there is one; 4° the date of transport; 5° the place of origin; 6° the place of destination; 7° the total quantity of soil materials covered by the report.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREBO (flemish-vlarebo-2007): art. 190 in its version 1356563 from 1 April 2019, arts. 159, 173 and 173/1 from 1 April 2019; no later or future version of these articles is archived (the future versions from 6 December 2026 concern arts. 62, 135, 137, 140, 155, 157/1, 157/2, 211 and 212 only). No transitional article on art. 190, § 2 was found in the archived consolidation. OVAM and soil management organisation procedures, forms and web pages are guidance and were not used.","Scope: the earth-moving chapter regulates the traceability and use of soil materials as soil, for structural soil use and in a dimensionally stable product (art. 159). Whether a technical report is required follows from art. 173 (record lk-3b97731e-7026-40a6-a1c5-6492fec690fe): not, in summary, for less than 250 m3 from non-suspect land, for less than 250 m3 from suspect land used within the cadastral work zone under the code of good practice, for reuse within the zone for on-site use under the code of good practice, or for soil materials from a remediation project used under its conformity certificate; but a report is again required where a composite batch of small batches of different origin exceeds or exceeded 250 m3.","Art. 173/1, § 1, first paragraph applies the procedure of art. 190, § 2, first paragraph to works whose technical report is drawn up only after the works, in one of the three facility types; that route is the separate record lk-8a600daa-36c3-4f97-9be4-e180f6b4565d. Art. 173/1, § 2 exempts transport with vehicles or vehicle combinations with a maximum authorised mass under 3.5 tonnes from reporting, by derogation from art. 173/1, § 1 (record lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a), and art. 173/1, § 3 lets the report take the form of a mutual agreement with the recognised soil management organisation for organised regular removal of soil materials from utility works to a fixed permitted installation and for organised regular removal of grondbrij; whether either paragraph also reaches transport reported directly under art. 190, § 2 is not settled by the archived text and stays unknown.","Art. 190, § 2 sets no deadline for the report. The receiving facility's separate duty to report receipt (art. 190, § 2, second paragraph) is in record lk-dbc794ce-892f-4161-85cc-04ae8c833f57. Transport to other destinations is governed by art. 190, § 1 and § 3, not by this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16: split from the compound record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, which two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, ATOMICITY, MAJOR) found joined the transport report of art. 190, § 2, first paragraph with the receiving facility's own receipt report (second paragraph) as a 'condition'. This successor states the transport report only. Following the reviewers' ACTOR findings (MINOR), the reporting party is no longer stated as 'works and transport participants': the text does not name it. The art. 173 scope (SCOPE, MINOR) and the art. 159 chapter scope were added. Quotations e1 to e8 come from the original.","In the archived VLAREBO text, the articles that refer to art. 190 (arts. 173/1, 201 and 201/3) do not assign the report of art. 190, § 2, first paragraph to a named person or set a deadline for it, and no other archived binding provision doing so was found; both stay unknown. Flie must not assign the report to the works contractor or the carrier because their identities are data items of the report.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (ATOMICITY, MINOR), the art. 173/1, § 1, first-paragraph route was removed from the first condition, with its quotation (e12), and kept as a cross-reference to lk-8a600daa-36c3-4f97-9be4-e180f6b4565d; following run-lr5-opus-w19-g3-fa (EXCEPTIONS, MINOR), the art. 173/1, § 3 mutual-agreement form is named with its unknown reach. The unnamed reporter and the absence of a deadline (GPT-6.2 reviews, EVIDENCE/COVERAGE, MAJOR) remain unknown: no archived binding provision naming them was found. Arts. 173/1, 190, 201 and 201/3 re-read."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d","evidenceIds":["e1"],"note":"Atomic successor of lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d: the transport report of art. 190, § 2, first paragraph."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e11"],"note":"Art. 190, § 2 applies to 'werken waarvoor een technisch verslag moet worden opgemaakt'; art. 173 determines when a technical report is required."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 190, Art. 159, Art. 173, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7e455415-2102-4648-a6b3-0dc6c10c05fb

- inputSha256: `a297f370b086fa13a9b56eaf203ee9f5c4a773c9f8aa66a8fc8b39f2f2734e35`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (cited), flemish-vlarebo-2007/p-e50149cf17823eb94175777e (cited), flemish-vlarebo-2007/p-0dfbed23beb1fdb6b44613b8 (context), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e455415-2102-4648-a6b3-0dc6c10c05fb","kind":"obligation","title":"VLAREBO art. 181, § 2, second paragraph: the receiving-land study for filling a quarry, pit, excavation or other hole, made on the instructions of the operator or owner, forms part of the permit application for the rubric 60 installation and evaluates the soil materials' environmental characteristics against those of the receiving land","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e50149cf17823eb94175777e","versionId":"1526758","versionStart":"2025-06-02","quote":"De studie van de ontvangende grond voor de opvulling van een groeve, graverij, uitgraving of andere put, opgemaakt in opdracht van de exploitant of eigenaar, vormt onderdeel van de vergunningsaanvraag voor de inrichting, vermeld in rubriek 60 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. In de studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-5b3997170ee9cfef5e708127","versionId":"1526758","versionStart":"2025-06-02","quote":"§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt."}],"actor":{"text":"The operator or owner who commissions the receiving-land study for filling a quarry, excavation or other pit (applicant for the permit for the installation of rubric 60 of the classification list of art. 5.2.1, § 1, DABM).","evidenceIds":["e1"]},"action":{"text":"Includes the receiving-land study in the permit application for the rubric 60 installation; the study evaluates the environmental characteristics of the soil materials according to the environmental characteristics of the receiving land.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to filling a quarry, pit (graverij), excavation or other hole that is an installation of rubric 60 of the classification list.","evidenceIds":["e1"]},{"text":"The study is drawn up and submitted under the direction of a soil remediation expert following the ministerial standard procedure (art. 181, § 1).","evidenceIds":["e2"]}],"limitations":["VLAREBO art. 181 read in version 1526758 (in force since 2 June 2025), arts. 178 and 179 in versions 1356551 and 1356552 (since 1 April 2019) and art. 161 in version 1356532 (since 1 April 2019); no future version of these articles is archived and the Flemish government decree of 16 October 2026 does not amend them. Art. 177 has two open archived versions (1106234 from 1 June 2008 and 1356550 without a start date), so it is not quoted; the trigger is taken from art. 161, § 4.","Rubric 60 of the classification list (DABM art. 5.2.1, § 1, and VLAREM annex 1) and the environmental permit procedure were not read for this record; which fillings fall under rubric 60 and the permit's own conditions are not restated. The general content requirement of the study is held in lk-fe42950a-a033-4972-a2bf-87fee35d18c0.","LR5 improvement 2026-12-16: split from lk-3554a94a-8df8-419b-a830-d207e5424113, which blind Opus initial review run-lr5-opus-w17-94d8-a (package lp-94d8c09921bee817b97aabad) found presented this separate rule as the condition of the general content requirement. This record holds the rubric 60 permit-application rule. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3554a94a-8df8-419b-a830-d207e5424113","evidenceIds":["e1"],"note":"Atomic successor: receiving-land study for pit filling forms part of the rubric 60 permit application."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-06-02","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 181, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### procurement-execution-rules-2013 p-2f8a6662101a1606299bc905 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 156.[1 Wanneer de volledige of gedeeltelijke beëindiging van de diensten werd vastgesteld overeenkomstig de regels van de opdrachtdocumenten en de aanbesteder in het bezit werd gesteld van de lijst van gepresteerde diensten of van de factuur, gaat hij over tot het nazicht en stelt hij de formaliteiten betreffende de oplevering, waarna hij de dienstverlener in kennis stelt van de resultaten hiervan. Het nazicht vindt in elk geval plaats binnen de behandelingstermijn bedoeld in artikel 160, eerste lid.
Wanneer de diensten beëindigd worden vóór of na deze datum, stelt de dienstverlener de leidend ambtenaar hiervan per aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt in kennis en vraagt hem tot de oplevering over te gaan.]1
----------
(1)<KB 2024-08-12/15, art. 13, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-da70ac94711832271e868e02 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 157.[1 Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief.]1
----------
(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-c26f44fcd0365f84ef34456b (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 158. Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven.
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-331119b4c763d37c1ad1606e (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 159.De prijs van de prestaties die tijdens een aan de dienstverlener te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8857)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de opdrachtnemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-c47c54acaac189ebdb465ee6 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 32.Behoudens andersluidende bepaling in de opdrachtdocumenten, indien de opdracht één of meer verlengingen omvat [1 als bedoeld in artikel 57, tweede lid, van de wet]1 of in artikel 33, § 2, van de wet defensie en veiligheid, al naargelang, wordt de borgtocht die voor de oorspronkelijke opdracht werd gesteld, van rechtswege overgedragen op de verlengde opdracht.
Het bedrag ervan kan eventueel worden aangepast overeenkomstig artikel 28.
----------
(1)<KB 2018-04-15/01, art. 10, 005; Inwerkingtreding : 28-04-2018>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-15d3b25029a75c6db3342d78 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33.[2 Indien de aanbesteder de voorlopige en/of definitieve oplevering aanvaardt, wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend.]2
In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas, aan de openbare instelling die een gelijkaardige functie vervult, aan de kredietinstelling of aan de verzekeringsonderneming, al naargelang. Na deze termijn heeft de opdrachtnemer recht op de betaling :
1° hetzij van een intrest, die in geval van storting in speciën of publieke fondsen, overeenkomstig artikel 69, § 1, wordt berekend op de neergelegde bedragen, eventueel verminderd met de gestorte intrest door de Deposito- en Consignatiekas of door een openbare instelling die een gelijkaardige functie vervult. De aanvraag tot teruggave van de borgtocht geldt in dat geval als schuldvordering voor de betaling van deze intrest;
2° hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>
```

### procurement-execution-rules-2013 p-b6d2ee892029821a5abe586c (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33/1. [1 In het afzonderlijk elektronisch formulier dat daartoe opgemaakt wordt door de Federale Overheidsdienst Beleid en Ondersteuning, vullen aanbesteders de velden betreffende de borgtocht in. Dit formulier moet ingevuld worden naar aanleiding van de in de artikelen 62, eerste lid, en 143, § 1, eerste lid, van de wet bedoelde aankondiging van gegunde opdracht, dan wel naar aanleiding van de in de artikelen 62, tweede lid, en 143, § 1, tweede lid, van de wet bedoelde vereenvoudigde aankondiging van gegunde opdracht.
De aanbesteders geven in het elektronisch formulier aan of een borgtocht vereist is en vermelden het bedrag hiervan.]1
----------
(1)<Ingevoegd bij KB 2023-09-04/06, art. 3, 006; Inwerkingtreding : 01-11-2023>
Afdeling 4. - Opdrachtdocumenten
Conforme uitvoering
```

### procurement-execution-rules-2013 p-a4478b77541cf4ed08354d09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 24.§ 1. De opdrachtnemer sluit de verzekeringen die zijn aansprakelijkheid inzake arbeidsongevallen dekken, alsook zijn burgerlijke aansprakelijkheid ten aanzien van derden bij de uitvoering van de opdracht.
De opdrachtnemer sluit ook alle andere verzekeringen die opgelegd zijn door de opdrachtdocumenten.
§ 2. Binnen een termijn van dertig dagen na het sluiten van de opdracht toont de opdrachtnemer aan dat hij deze verzekeringscontracten is aangegaan, aan de hand van een attest waaruit de door de opdrachtdocumenten vereiste omvang van de gewaarborgde aansprakelijkheid blijkt.
Op elk ogenblik tijdens de uitvoering van de opdracht legt de opdrachtnemer dit attest over, binnen een termijn van vijftien dagen na ontvangst van het verzoek van de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Borgtocht - Toepassingsgebied en bedrag
```

### procurement-execution-rules-2013 p-9ca93f640e61b6bc56d8c66e (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 25.[1 § 1. De borgtocht bedraagt vijf procent van de waarde van de opdracht. De aanbesteder kan echter beslissen om geen borgtocht te vragen of een lager percentage vaststellen. Indien hij beslist om geen borgtocht te vragen of een lager percentage vaststelt, neemt de aanbesteder een bepaling in die zin op in de opdrachtdocumenten.
§ 2. Voor opdrachten voor leveringen en diensten die geen totale prijs vermelden en behoudens andersluidende bepaling in de opdrachtdocumenten, stemt het bedrag dat vervolgens vermenigvuldigd moet worden met het in de eerste paragraaf bedoelde percentage, overeen met het geraamde maandelijkse bedrag van de opdracht vermenigvuldigd met zes.
§ 3. Voor raamovereenkomsten wordt de borgtocht, in voorkomend geval, gesteld per opdracht gebaseerd op de raamovereenkomst, overeenkomstig de paragrafen 1 en 2.
In afwijking van het eerste lid kan de aanbesteder, in geval van een raamovereenkomst met één opdrachtnemer, in de opdrachtdocumenten een globale borgstelling voorzien voor de raamovereenkomst. De globale borgtocht wordt vastgesteld op drie procent van het geraamde bedrag van de raamovereenkomst. De aanbesteder kan echter een lager percentage vaststellen. In dat geval neemt hij een bepaling in die zin op in de opdrachtdocumenten.
§ 4. Voor opdrachten in gedeelten wordt de borgtocht, wanneer die verplicht is, gesteld per uit te voeren gedeelte.
§ 5. De aldus bekomen bedragen worden naar het hogere tiental in euro afgerond. Ook de aanvullende bedragen in speciën van de gedeeltelijk in publieke fondsen gestelde borgtocht, alsmede de gedeeltelijke terugbetalingen overeenkomstig de voorwaarden van de opdracht, worden aldus afgerond.
§ 6. De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro.
§ 7. De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld.]1
----------
(1)<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>
Aard van de borgtocht
```

### procurement-execution-rules-2013 p-9e69923ad6181b2140023f09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 26. § 1 . Overeenkomstig de wets- en reglementsbepalingen ter zake kan de borgtocht op één van de volgende wijzen worden gesteld :
1° in speciën;
2° in publieke fondsen;
3° in de vorm van een gezamenlijke borgtocht;
4° via een waarborg toegestaan door een kredietinstelling die voldoet aan de voorschriften van de wetgeving op het statuut van en de controle op de kredietinstellingen of door een verzekeringsonderneming die voldoet aan de voorschriften van de wetgeving betreffende de controle der verzekeringsondernemingen en die toegelaten is tot tak 15 (borgtocht).
§ 2. De borgsteller kan aan het stellen van de borg geen andere voorwaarden verbinden dan die vermeld in dit besluit of in de opdrachtdocumenten.
Borgstelling en bewijs van de borgstelling
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-2aeb1a2342c857e66d1a1ae1 (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 94.De prijs van de werken die tijdens een aan de aannemer te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8840)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de aannemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-47152112a3d24761f8767186 (cited by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 95.[1 § 1. Zowel voor de betalingen in mindering als voor de betaling van het saldo of de eenmalige betaling van de opdrachtsom legt de aannemer een gedateerde en ondertekende schuldvordering over die steunt op een gedetailleerde staat van de gerealiseerde werken, welke volgens hem de gevraagde betalingen rechtvaardigen.
Deze gedetailleerde staat kan omvatten :
1° de hoeveelheden uitgevoerd op grond van de posten van de samenvattende opmeting;
2° de hoeveelheden uitgevoerd boven de vermoedelijke hoeveelheden van de posten van de samenvattende opmeting;
3° de meerwerken uitgevoerd op schriftelijk bevel;
4° de werken uitgevoerd tegen de door de aannemer voorgestelde en door de aanbesteder nog niet aanvaarde eenheidsprijzen.
§ 2. Na ontvangst van elke schuldvordering doet de aanbesteder de volgende verrichtingen binnen de behandelingstermijn bedoeld in paragraaf 3, eerste lid:
1° het nazicht van de ingediende staat van de werken en het aanbrengen van eventuele verbeteringen in dit document. Wanneer er niet tussen de partijen overeengekomen prijzen in voorkomen, stelt de aanbesteder deze prijzen ambtshalve vast met behoud van alle rechten van de aannemer;
2° de opmaak van een proces-verbaal met vermelding van de werken die voor betaling zijn aanvaard en het bedrag dat volgens de aanbesteder verschuldigd is. De aanbesteder geeft de aannemer schriftelijk kennis van dit proces-verbaal en verzoekt hem binnen vijf dagen een factuur in te dienen voor het vermelde bedrag.
§ 3. De aanbesteder verricht het nazicht en de betaling van het aan de aannemer verschuldigde bedrag binnen een behandelingstermijn van dertig dagen vanaf de datum waarop hij de schuldvordering en de gedetailleerde staat van de gerealiseerde werken bedoeld in paragraaf 1 heeft ontvangen. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgestelde factuur beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de werken verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de schuldvordering niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de ontvangstdatum van de gedetailleerde staat van de gerealiseerde werken;
- indien de aanbesteder de schuldvordering ontvangt vóór de realisatie van de werken, vastgesteld door de gedetailleerde staat van de gerealiseerde werken, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de realisatie van de werken.
§ 4. De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn van vijf dagen die door paragraaf 2, 2°, aan de aannemer wordt verleend om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de aannemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 8, 008; Inwerkingtreding : 01-01-2025>
Afdeling 2.
```

### procurement-execution-rules-2013 p-913207692d3b1a497d88c18d (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Toepasselijke bepalingen<
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f0d7ee391c254f93ad82a023 (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 94. Deze bepaling neemt gedeeltelijk de tekst over van artikel 13, § 4, van de Algemene aannemingsvoorwaarden. Ze werd opgenomen in het specifieke gedeelte betreffende de opdrachten voor werken. Artikelen 126 en 159 van dit ontwerp bevatten voortaan immers een bepaling die de gevolgen van vertraging bij de uitvoering voor de herzieningsformule bij opdrachten voor leveringen en diensten regelt.
Betalingen
```

### procurement-execution-rules-2013 p-7120ed71c87143950988a6a3 (cited by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 95. Dit artikel neemt, in een aangepaste vorm, de inhoud over van artikel 15, § 1, van de Algemene aannemingsvoorwaarden, betreffende de betalingsmodaliteiten van de werken.
Paragraaf 1 verduidelijkt de inhoud van de gedetailleerde staat van de gerealiseerde werken die de gevraagde betalingen rechtvaardigt. De bepaling onder punt 1° verwijst naar de uitgevoerde hoeveelheden op grond van de posten van de samenvattende opmeting.
Paragraaf 2 is aangepast rekening houdende met artikel 4, § 3, a, iv), § 5 en § 6, van Richtlijn 2011/7/EU, volgens dewelke de voorafgaande verificatietermijn maximaal dertig dagen mag bedragen. Deze termijn kan nochtans worden verlengd op voorwaarde dat de opdrachtdocumenten (met inbegrip van de overeenkomst) daartoe een uitdrukkelijke bepaling bevatten en mits die verlenging jegens de aannemer geen kennelijke onbillijkheid behelst als bedoeld in artikel 9, § 2. Evenwel is niet voorzien in een sanctie waardoor de termijn zou vervallen. De verificatietermijn is dus niet bepaald op straffe van verval.
Volgens paragraaf 3 bedraagt de betalingstermijn maximaal zestig dagen voor de opdrachten gesloten vóór 16 maart 2013 en dertig dagen voor de opdrachten gesloten vanaf die datum.
Bij wijze van uitzondering en overeenkomstig artikel 4, § 4, van Richtlijn 2011/7/EU blijft de maximale betalingstermijn van zestig dagen behouden voor de aanbestedende overheden die gezondheidszorg verstrekken, zij het enkel voor de werken verbonden aan die specifieke activiteit. Deze uitzondering wordt in overweging 25 van de richtlijn als volgt verantwoord : " De situatie met betrekking tot betalingsachterstanden in de gezondheidszorg is in een groot aantal lidstaten bijzonder zorgwekkend. De stelsels van gezondheidszorg, die een essentieel onderdeel vormen van de sociale infrastructuur van Europa, zien zich naarmate de bevolking van Europa vergrijst, er meer van hen wordt verwacht en de geneeskunde zich steeds verder ontwikkelt, vaak gedwongen individuele behoeften en beschikbare financiële middelen met elkaar te verzoenen. Alle stelsels zien zich geconfronteerd met de uitdaging om in de gezondheidszorg op zodanige wijze prioriteiten vast te stellen dat er een evenwicht ontstaat tussen de behoeften van individuele patiënten en de financiële middelen die ter beschikking staan. Daarom moeten de lidstaten de overheidsorganisaties in de gezondheidssector een zekere mate van flexibiliteit kunnen bieden om aan hun verplichtingen te voldoen. Derhalve moet de lidstaten onder bepaalde voorwaarden worden toegestaan de wettelijke betalingstermijn tot maximaal 60 kalenderdagen te verlengen. Niettemin moeten de lidstaten alles in het werk stellen om te garanderen dat betalingen in de gezondheidssector binnen de wettelijke termijnen worden uitgevoerd. " .
Wat betreft de aanbestedende overheden die gezondheidszorg verstrekken, kan worden verwezen naar artikel 2, n), van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 2004 waarin dit begrip 'zorgverlener' wordt omschreven als " de beoefenaars van de geneeskunde (de kinesitherapeuten, de verpleegkundigen), de paramedische medewerkers, de verplegingsinrichtingen, de inrichtingen voor revalidatie en herscholing en de andere diensten en instellingen. Worden voor de toepassing van de artikelen 73bis en 142 gelijkgesteld met zorgverleners, de natuurlijke of rechtspersonen die hen tewerkstellen die de zorgverlening organiseren of die de inning van de door de verplichte verzekering voor geneeskundige verzorging verschuldigde bedragen organiseren. ".
In § 4, wordt een nieuwe bepaling toegevoegd volgens dewelke ook de verificatietermijn met het aantal dagen wordt verlengd dat nodig is om het antwoord van de aannemer te ontvangen, wanneer deze moet worden geïnterpelleerd over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in de regelgeving betreffende de hoofdelijke aansprakelijkheid van de aannemers.
Paragraaf 5 is een nieuwe bepaling dat de maximale betalingstermijn bepaalt ingeval voor een bepaald opdracht niet in een verificatie als bedoeld in paragraaf 2 zou zijn voorzien. Deze bepaling voorziet in de omzetting van artikel 4, § 3, a, i), ii) en iii), van Richtlijn 2011/7/EU.
Afdeling 2. - Aanvullende bepalingen promotieopdrachten van werken
Toepasselijke bepalingen
```

### procurement-execution-rules-2013 p-496b6325311adb36538eb9cc (context by lk-1fc6f79b-d57a-4a6d-9ac4-3ec31db0fd9c)

```text
Art. 96. Dit artikel is een nieuwe bepaling die, met het oog op de rechtszekerheid, de artikelen opsomt die niet toepasselijk zijn op de promotieopdrachten, gezien de bijzonderheden van dit soort opdrachten.
Het gaat respectievelijk om :
- artikel 25 betreffende de borgtocht;
- artikel 66 betreffende de algemene betalingsvoorwaarden;
- artikel 76, § 2, betreffende het bevel om de werken aan te vangen;
- de artikelen 86 en 87, betreffende de vertragingsboetes respectievelijk de ambtshalve maatregelen;
- van artikel 91, betreffende de terbeschikkingstelling van het bouwwerk;
- en artikel 95 betreffende de betaling van de werken.
Deze aspecten komen aan bod in de specifieke bepalingen van deze afdeling.
Wanneer de promotor bovendien eigenaar is van de gronden die als zate dienen voor het bouwwerk, zijn de artikelen 74, 77, eerste lid, en 90 niet van toepassing, die betrekking hebben op de toelatingen voor de uitvoering van de werken respectievelijk het ter beschikking stellen van gronden en de vondsten tijdens de werken.
Rechten van de partijen op de gronden
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 49.[1 Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, geen middelen heeft aangevoerd of middelen heeft aangevoerd die door de aanbesteder als niet gerechtvaardigd worden beoordeeld, treft deze laatste één of meer van de volgende maatregelen, indien hij op eender welk ogenblik vaststelt dat de opdrachtnemer de bepa lingen van artikel 5, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd:
1° de toepassing van een ambtshalve maatregel. In geval van eenzijdige verbreking van de opdracht door de aanbesteder, brengt dit niet met zich mee dat deze laatste het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag;
2° indien het een aannemer van werken betreft, een voorstel tot sanctie bij toepassing van artikel 19 van de wet van 21 maart 1991 houdende regeling van de erkenning van aannemers van werken;
3° de in artikel 48 bedoelde beslissing tot uitsluiting.
Wanneer de aanbesteder op grond van het onderhavige artikel een maatregel neemt, deelt deze dit onverwijld mee aan de auditeur-generaal van de Belgische Mededingings autoriteit. De melding bevat een omschrijving van de betreffende opdracht, een kopij van de voornaamste stukken en een verwijzing naar het onderhavige artikel.]1
----------
(1)<KB 2017-06-22/01, art. 27, 004; Inwerkingtreding : 30-06-2017>
Teruggave vertragingsboetes en straffen
```

### procurement-execution-rules-2013 p-74f4dacf3cbe99cea51b5afe (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 50.§ 1. De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :
1° geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de [2 aanbesteder]2, hetzij [3 aan de bij artikel 38/9, § 1, bedoelde omstandigheden]3 voor zover deze zich hebben voorgedaan vóór het verstrijken van de contractuele termijnen, in welke gevallen vanaf de datum waarop de betrokken betaling diende te geschieden, op de teruggegeven boetes van rechtswege een intrest dient uitbetaald te worden tegen de rentevoet bepaald in artikel 69;
2° gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties. Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht, voor zover de uitgevoerde [1 prestaties]1 evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te beëindigen.
§ 2. [3 De in artikel 38/15 bedoelde indieningsvoorwaarden zijn van toepassing]3 op de feiten en omstandigheden die ingeroepen worden bij de aanvragen tot teruggave van de bij § 1, 1°, bedoelde vertragingsboetes.
§ 3. Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf :
1° de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;
2° de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft.
----------
(1)<KB 2014-02-07/10, art. 70, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2c637bd9a99e2b743ead9cc5 (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 51. De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering.
Deze teruggave is afhankelijk van de voorwaarde dat de opdrachtnemer alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen.
Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50, § 3.
Afdeling 8.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-1cf5bb3033dc5223879e01fe (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 38/8. [1 De opdrachtdocumenten voorzien in een herzieningsclausule, zoals bepaald in artikel 38, waarin de modaliteiten worden bepaald voor een prijsherziening ten gevolge van een wijziging van de heffingen in België die een weerslag hebben op het opdrachtbedrag.
Dergelijke prijsherziening is slechts mogelijk onder een dubbele voorwaarde:
1° de wijziging is in werking getreden na de tiende dag die het uiterste tijdstip voor ontvangst van de offertes voorafgaat; en
2° deze heffingen niet voorkomen in de herzieningsformule die in toepassing van artikel 38/7 is opgenomen in de opdrachtdocumenten, noch rechtstreeks noch onrechtstreeks bij wege van een index.
In geval van een verhoging van de heffingen dient de opdrachtnemer aan te tonen dat hij werkelijk de door hem gevorderde bijkomende lasten heeft gedragen en dat deze verband houden met de uitvoering van de opdracht.
In geval van een verlaging is er geen herziening indien de opdrachtnemer bewijst dat hij de heffingen tegen de oude aanslagvoet heeft betaald.
Indien de opdrachtdocumenten geen herzieningsclausule bevatten als bedoeld in lid 1, wordt de regeling vervat in de tweede tot vierde leden geacht van rechtswege van toepassing te zijn.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Onvoorzienbare omstandigheden in hoofde van de opdrachtnemer
```

### procurement-execution-rules-2013 p-988de3ae73e031f8a8ea7182 (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 38/9. [1 § 1. De opdrachtdocumenten voorzien in een herzieningsclausule zoals bepaald in artikel 38, waarin de modaliteiten voor de herziening van de opdracht worden bepaald wanneer het contractueel evenwicht van de opdracht wordt ontwricht in het nadeel van de opdrachtnemer om welke omstandigheden ook die vreemd zijn aan de aanbesteder.
§ 2. De opdrachtnemer kan zich slechts op de toepassing van deze herzieningsclausule beroepen, indien hij kan aantonen dat de herziening noodzakelijk is geworden door omstandigheden die redelijkerwijze niet voorzienbaar waren bij de indiening van zijn offerte, die niet konden worden ontweken en waarvan de gevolgen niet konden worden verholpen niettegenstaande hij al het nodige daartoe heeft gedaan.
De opdrachtnemer kan het in gebreke blijven van een onderaannemer slechts aanvoeren in zoverre deze laatste zich kan beroepen op omstandigheden die de opdrachtnemer zelf had kunnen inroepen indien hij zich in een gelijkaardige toestand zou hebben bevonden.
De herziening kan bestaan uit hetzij een verlenging van de uitvoeringstermijn hetzij, wanneer er sprake is van een zeer belangrijk nadeel, een andere vorm van herziening of de verbreking van de opdracht.
§ 3. De omvang van het door de opdrachtnemer geleden nadeel wordt uitsluitend beoordeeld op basis van de elementen die eigen zijn aan de opdracht in kwestie. Dit nadeel moet:
1° bij opdrachten voor werken en opdrachten voor diensten die in bijlage 1 zijn opgenomen, ten minste 2,5 procent bedragen van het initiële opdrachtbedrag. Indien de opdracht geplaatst wordt op basis van de prijs alleen, op basis van de kosten of op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria, is de drempel van het zeer belangrijk nadeel in elk geval bereikt vanaf volgende bedragen:
a) 175.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 7.500.000 euro en lager of gelijk is aan 15.000.000 euro;
b) 225.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 15.000.000 euro en lager of gelijk is aan 30.000.000 euro;
c) 300.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 30.000.000 euro;
2° bij opdrachten voor leveringen en diensten, andere dan deze opgenomen in bijlage 1, ten minste vijftien procent bedragen van het initiële opdrachtbedrag.
§ 4. Indien de opdrachtdocumenten geen herzieningsclausule bevatten als bedoeld in paragraaf 1, wordt de regeling vervat in paragrafen 2 en 3 geacht van rechtswege van toepassing te zijn.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-156b2966da2e51bb6d46f096 (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 38/10. [1 § 1. De opdrachtdocumenten voorzien in een herzieningsclausule zoals bepaald in artikel 38, waarin de modaliteiten voor de herziening van de opdracht worden bepaald wanneer het contractueel evenwicht van de opdracht wordt ontwricht in het voordeel van de opdrachtnemer om welke omstandigheden ook die vreemd zijn aan de aanbesteder.
§ 2. De herziening kan bestaan uit hetzij een inkorting van de uitvoeringstermijnen hetzij, wanneer er sprake is van een zeer belangrijk voordeel, uit een andere vorm van herziening van de opdrachtbepalingen of de verbreking van de opdracht.
§ 3. De omvang van het door de opdrachtnemer genoten voordeel wordt uitsluitend beoordeeld op basis van de elementen die eigen zijn aan de opdracht in kwestie. Dit voordeel moet:
1° bij opdrachten voor werken en opdrachten voor diensten die in bijlage 1 zijn opgenomen, ten minste 2,5 procent bedragen van het initiële opdrachtbedrag. Indien de opdracht geplaatst wordt op basis van de prijs alleen, op basis van de kosten of op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria, is de drempel van het zeer belangrijk voordeel in elk geval bereikt vanaf volgende bedragen:
a) 175.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 7.500.000 euro en lager of gelijk is aan 15.000.000 euro;
b) 225.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 15.000.000 euro en lager of gelijk is aan 30.000.000 euro;
c) 300.000 euro voor opdrachten waarvan het initiële opdrachtbedrag hoger is dan 30.000.000 euro;
2° bij opdrachten voor leveringen en diensten, andere dan deze opgenomen in bijlage 1, ten minste vijftien procent van het initiële opdrachtbedrag.
§ 4. Indien de opdrachtdocumenten geen herzieningsclausule bevatten als bedoeld in paragraaf 1, wordt de regeling vervat in de paragrafen 2 en 3 geacht van rechtswege van toepassing te zijn.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Feiten van de aanbesteder en van de opdrachtnemer
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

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

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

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

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-6218cd8e-aed6-48ef-94db-2efd92a59b11)

```text
Belasting over de toegevoegde waarde
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (context by lk-7016b71a-2f4a-42a2-af92-000000000143, lk-7016b71a-2f4a-42a2-af92-000000000144)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (cited by lk-7016b71a-2f4a-42a2-af92-000000000143, lk-7016b71a-2f4a-42a2-af92-000000000144)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-b330177b50863c0362e98f50 (cited by lk-7016b71a-2f4a-42a2-af92-000000000143, lk-7016b71a-2f4a-42a2-af92-000000000144)

```text
3° meer dan 100 ton B
d) Voertuigwrakken of afgedankte voertuigen, met een opslagcapaciteit van:
1° maximaal 25 ton of 25 voertuigwrakken of afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten (deze afgedankte voertuigen zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen),
en/of
maximaal 5 ton of 5 voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen en/of andere gevaarlijke onderdelen bevatten, O
2° meer dan 25 ton of 25 voertuigwrakken of afgedankte voertuigen tot maximaal 100 ton of 100 voertuigwrakken of afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten (deze afgedankte voertuigen zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen),
en/of
meer dan 5 ton of 5 voertuigwrakken of afgedankte voertuigen tot maximaal 100 ton of 100 voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen en/of andere gevaarlijke onderdelen bevatten, A
3° meer dan 100 ton of 100 voertuigwrakken of afgedankte voertuigen die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen) B
e) scheepssloperijen en sloperijen andere dan bedoeld onder c) en d) B
f) andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton A
g) andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
2.2.3. Opslag en biologische behandeling van:
nuttige toepassing op de plaats van productie, inclusief thuiscompostering, alsook boerderijcompostering wanneer er gewerkt wordt met uitsluitend bedrijfseigen uitgangsmateriaal en de compost uitsluitend bestemd is voor de eigen percelen, wordt niet als een opslag of behandeling van afvalstoffen beschouwd;
g) biologische behandeling van gevaarlijke afvalstoffen A
2.2.4 Dierlijke bijproducten niet bestemd voor menselijke consumptie die worden beschouwd als afvalstoffen zoals bedoeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
a) Opslagbedrijf A
```

### flemish-vlarebo-2007 p-9723218f4fa006bb1b43e109 (context by lk-7016b71a-2f4a-42a2-af92-000000000144)

```text
b) Intermediair categorie 3-bedrijf A
c) Intermediair categorie 1- of categorie 2-bedrijf A
d) Verwerkingsbedrijf van categorie 3-materiaal A
e) Verwerkingsbedrijf van categorie 2-materiaal A
f) Verwerkingsbedrijf van categorie 1-materiaal A
2.2.5. Opslag en fysisch-chemische behandeling al of niet in combinatie met een mechanische behandeling, van:
a) niet gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton O
2° meer dan 1 ton B
b) gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
c) afgewerkte olie, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
d) organische oplosmiddelen, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
e) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (context by lk-7016b71a-2f4a-42a2-af92-000000000145, lk-7016b71a-2f4a-42a2-af92-000000000147, lk-7016b71a-2f4a-42a2-af92-000000000148, lk-7016b71a-2f4a-42a2-af92-000000000149)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000145, lk-7016b71a-2f4a-42a2-af92-000000000147, lk-7016b71a-2f4a-42a2-af92-000000000148, lk-7016b71a-2f4a-42a2-af92-000000000149, lk-7016b71a-2f4a-42a2-af92-000000000151)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### flemish-vlarebo-2007 p-a5a6deb19383915e82380568 (cited by lk-7016b71a-2f4a-42a2-af92-000000000145, lk-7016b71a-2f4a-42a2-af92-000000000147, lk-7016b71a-2f4a-42a2-af92-000000000148, lk-7016b71a-2f4a-42a2-af92-000000000149, lk-7016b71a-2f4a-42a2-af92-000000000151)

```text
2) i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
c) Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2) i) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
4.4. Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3 A
4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A
4.6. De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8c970f8239eebca5fe51c974 (context by lk-7016b71a-2f4a-42a2-af92-000000000148, lk-7016b71a-2f4a-42a2-af92-000000000149, lk-7016b71a-2f4a-42a2-af92-000000000151)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 7. CHEMICALIËN (zie ook rubrieken 17 en 20.4)
7.1 Niet elders ingedeelde inrichtingen, voor de productie of behandeling van organische of anorganische chemicaliën waarbij, gebruik gemaakt wordt van:
• alkylering
• aminering met ammoniak
• carbonylering
• condensatie
• dehydrogenering
• verestering
• halogenering en fabricage van halogenen
• hydrogenering
• hydrolyse
• oxidatie
• polymerisatie
• ontzwaveling, synthese en omzetting van zwavelhoudende verbindingen
• nitrering en synthese van stikstofhoudende verbindingen
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (context by lk-7016b71a-2f4a-42a2-af92-000000000153, lk-7016b71a-2f4a-42a2-af92-000000000154)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (cited by lk-7016b71a-2f4a-42a2-af92-000000000153, lk-7016b71a-2f4a-42a2-af92-000000000154, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-9307f8c796479e4404f603f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000153, lk-7016b71a-2f4a-42a2-af92-000000000154, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
b) een productiecapaciteit in gewicht van meer dan 75 ton per dag A
c) een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3 A
20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1° met een productiecapaciteit van minder dan 10 ton per jaar A, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.2. Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.3. Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.5. Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1° 1.000 ton tot en met 25.000 ton per jaar B
2° meer dan 25.000 ton per jaar B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
```

### flemish-vlarebo-2007 p-c3c879e7379c29d925ec6f5b (context by lk-7016b71a-2f4a-42a2-af92-000000000154, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-706711d3-e828-4e53-9730-a88642876483)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-706711d3-e828-4e53-9730-a88642876483)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-706711d3-e828-4e53-9730-a88642876483)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-706711d3-e828-4e53-9730-a88642876483)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (cited by lk-706711d3-e828-4e53-9730-a88642876483)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-706711d3-e828-4e53-9730-a88642876483)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-706711d3-e828-4e53-9730-a88642876483)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-706711d3-e828-4e53-9730-a88642876483)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-706711d3-e828-4e53-9730-a88642876483)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-706711d3-e828-4e53-9730-a88642876483, lk-7a945a4e-caac-492a-8705-bd404c149137, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-706711d3-e828-4e53-9730-a88642876483, lk-7a945a4e-caac-492a-8705-bd404c149137, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-706711d3-e828-4e53-9730-a88642876483, lk-7a945a4e-caac-492a-8705-bd404c149137, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-706711d3-e828-4e53-9730-a88642876483, lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (context by lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e)

```text
140
140
300
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)
Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))
Voor koper voor bestemmingstype I en II: BSN (x, y, z) = 0,67082* ((38,8 + 3,5 * z) * x + (22,1 + 23,5*z)* y)0,77
Voor koper voor bestemmingstype III:BSN (x, y, z) = 0,84115* ((38,8 + 3,5*z)* x + (22,1 + 23,5* z)* y)0,81
Voor zink voor bestemmingstype I, II en III: BSN (x, y, z) = 0,164714* ((38,8 + 3,5*z) * x + (22,1 + 23,5 * z) * y)1,13
waarbij:
- BSN(x): bodemsaneringsnorm bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(z): bodemsaneringsnorm met een pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(x,y,z): bodemsaneringsnorm bij een gehalte aan klei van x %, gehalte aan organisch materiaal van y % en met pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: het gehalte aan klei in het monster in %;
- y: het gehalte aan organisch materiaal in het monster in %;
- z: de pH-KCl van het monster.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1° Het gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;
3° De pH-KCl ligt tussen 4 en 7.
```

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e)

```text
Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7.
Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV.
(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd.
(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:
BSN (y) = BSN (t) * y/2
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
- BSN(t): bodemsaneringsnorm, vermeld in de tabel;
- y: gehalte aan organisch materiaal in het monster in %.
De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(4) Voor de isomeren van dichloorbenzeen moet aan de volgende aanvullende voorwaarde voldaan zijn:
1,2-dichloorbenzeen/bodemsaneringsnorm (1,2) + 1,3-dichloorbenzeen/bodemsaneringsnorm (1,3) ? 1
Waarbij 1,2-dichloorbenzeen, respectievelijk 1,3-dichloorbenzeen gelezen moet worden als de gemeten concentratie 1,2-dichloorbenzeen, respectievelijk de gemeten concentratie 1,3-dichloorbenzeen en bodemsaneringsnorm (1,2), respectievelijk bodemsaneringsnorm (1,3) als de bodemsaneringsnorm voor 1,2-dichloorbenzeen respectievelijk 1,3-dichloorbenzeen die behoort bij het relevante bodembestemmingstype.
(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren.
(6) Om bij het toetsen van de concentraties van carcinogene gechloreerde koolwaterstoffen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gemeten gehalte aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de formule:
BSN (y) = BSN (t) * (A + B* y)
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
```

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-77186fca-910b-4494-8e0f-b7c5d4d79c4e)

```text
- BSN (t): bodemsaneringsnorm, vermeld in de tabel
- y: gehalte aan organisch materiaal in het monster in %
De coëfficiënten A en B kunnen afgelezen worden uit de volgende tabel:
Bestemmingstype
I
II
III
IV
V
A
B
A
B
A
B
A
B
A
B
1,2-dichloorethaan
```

### flemish-vlarebo-2007 p-99bfa51589617adb04793bab (context by lk-7a945a4e-caac-492a-8705-bd404c149137)

```text
§ 3. Bodemmaterialen waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in bijlage V, die bij dit besluit is gevoegd, kunnen worden gebruikt voor bouwkundig bodemgebruik of in een vormvast product onder de volgende twee voorwaarden :
1° het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
2° de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op.
Als de bodemmaterialen voor bouwkundig bodemgebruik of in een vormvast product niet voldoen aan de voorwaarden, vermeld in het eerste lid, worden de bodemmaterialen gereinigd door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten meebrengen. Als de bodemmaterialen niet kunnen worden gereinigd door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten meebrengen, worden de bodemmaterialen beheerd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarebo-2007 p-eb92c516f96038dc542bba95 (cited by lk-7a945a4e-caac-492a-8705-bd404c149137)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken voor bouwkundig bodemgebruik of in een vormvast product, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-8f35e07cd7ab84c0668ecf47 (cited by lk-7a945a4e-caac-492a-8705-bd404c149137)

```text
§ 5. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag.
De reinigbaarheid, vermeld in paragraaf 3, tweede lid, laatste zin, en de valorisatie, vermeld in paragraaf 4, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-65f4a05bd43f104430b3bc88 (context by lk-7a945a4e-caac-492a-8705-bd404c149137)

```text
Met behoud van de toepassing van artikel 168 kunnen bodemmaterialen alleen voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt onder de twee volgende voorwaarden :
1° het gehalte aan stenen en steenachtige materialen die niet van nature aanwezig zijn, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (cited by lk-7e455415-2102-4648-a6b3-0dc6c10c05fb)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-e50149cf17823eb94175777e (cited by lk-7e455415-2102-4648-a6b3-0dc6c10c05fb)

```text
§ 2. De studie van de ontvangende grond bepaalt op basis van de kenmerken van de ontvangende grond de kenmerken waaraan de aangevoerde bodemmaterialen moeten voldoen opdat het gebruik ervan als bodem geen bijkomende verontreiniging in het grondwater veroorzaakt en mogelijke blootstelling aan de verontreinigende stoffen geen bijkomend risico oplevert op de ontvangende grond.
De studie van de ontvangende grond voor de opvulling van een groeve, graverij, uitgraving of andere put, opgemaakt in opdracht van de exploitant of eigenaar, vormt onderdeel van de vergunningsaanvraag voor de inrichting, vermeld in rubriek 60 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. In de studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
```

### flemish-vlarebo-2007 p-0dfbed23beb1fdb6b44613b8 (context by lk-7e455415-2102-4648-a6b3-0dc6c10c05fb)

```text
§ 3. De studie van de ontvangende grond bevat al de volgende gegevens :
1° de identificatie van de ontvangende grond;
2° de identiteit van de eigenaar, de exploitant en de gebruiker van de ontvangende grond;
3° de voorwaarden waaronder de te aanvaarden bodemmaterialen op de ontvangende grond kunnen worden gebruikt.
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (context by lk-7e455415-2102-4648-a6b3-0dc6c10c05fb)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

