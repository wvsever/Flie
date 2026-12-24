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
  "seconds": 14.8,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-12c96671-48db-48f3-9dea-2a9b8a22c657

- inputSha256: `3f0396544466283b5d69736581ad39e994a676d1af44a2e26ad6e9c5c4ae9e1c`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (context), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (cited), procurement-execution-rules-2013/p-250313752ad50898308f827e (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12c96671-48db-48f3-9dea-2a9b8a22c657","kind":"obligation","title":"Public contracts, ex officio measures against a defaulting contractor (royal decree of 14 January 2013, art. 47): when the contractor stays inactive after the defence period of art. 44 § 2 or its defence is judged unjustified (or it explicitly admitted the shortcomings beforehand), the contracting authority may terminate unilaterally and acquire the whole bond (or an equivalent amount) as lump-sum damages, perform the work itself, or conclude contracts for the contractor's account, the latter two at the defaulting contractor's cost and risk; the decision is notified by registered or equivalent electronic sending, after which the contractor may no longer intervene in that part","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"inactief is gebleven of middelen heeft aangevoerd die door de"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"het sluiten van"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"opdrachten voor rekening met"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Deze sanctionering geldt niet in onderstaande gevallen :\n1° in geval van een door de partijen ondertekende overeenkomst;"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid."},{"id":"e27","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."}],"actor":{"text":"The contracting authority facing a defaulting contractor.","evidenceIds":["e1"]},"action":{"text":"May take one of the ex officio measures: unilateral termination (acquiring the whole bond or an equivalent amount as lump-sum damages), performance in its own management of all or part of the unperformed contract, or concluding one or more contracts for the contractor's account with third parties.","evidenceIds":["e3","e4","e6","e7"]},"conditions":[{"text":"The contractor stayed inactive after the defence period of art. 44 § 2 expired, or put forward means the authority judges unjustified; the authority need not wait for that period where the contractor explicitly admitted the shortcomings beforehand.","evidenceIds":["e1","e2"]},{"text":"The decision is notified to the defaulting contractor by registered sending or an electronic sending that likewise guarantees the exact date of sending; from that notification the contractor may no longer intervene in the part of the contract subject to the measure.","evidenceIds":["e11","e8"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e13","e12"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary, and, as it is among arts. 44 to 61, the derogation must be expressly reasoned in the specifications, failing which it is deemed unwritten (this sanction does not apply to an agreement signed by the parties). These two requirements (justification and reasoning) do not apply to contracts that cover the financing, the design and the performance of works together, with any related services: there the contract documents may derogate without them. For every contract, the list of the provisions derogated from is stated expressly at the front of the specifications.","evidenceIds":["e17","e18","e25","e26","e27"]}],"exceptions":[{"text":"Termination excludes any delay fine on the terminated part.","evidenceIds":["e9"]},{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Termination: the whole bond, or an equivalent amount where no bond was set, as lump-sum damages (not in the case of art. 49, first paragraph, 1°).","evidenceIds":["e3"]},{"text":"Own-management performance and contracts for the contractor's account are at the defaulting contractor's cost and risk; it bears any extra cost over the original contract price.","evidenceIds":["e5","e10"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 47 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Read but not stated as claims: delay fines and penalties applied in a contract for the contractor's account are borne by the new contractor; where a contract for account is concluded, a copy of its contract documents is sent to the defaulting contractor; a lower price benefits the authority (art. 47 §§ 2 to 4). The exception for the bond in art. 49, first paragraph, 1°, was not read in detail. The quotes of the measure of art. 47 § 2, 3°, are cut at damaged characters.","Related successors of the same split: ex officio measures lk-12c96671-48db-48f3-9dea-2a9b8a22c657, exclusion lk-e1295b01-81fd-42b6-9150-1b3ea5b4bdf1, refund of delay fines lk-6218cd8e-aed6-48ef-94db-2efd92a59b11.","For Flie: Flie does not manage public tenders; this rule matters only where a company performs a public contract and keeps its own records in Flie. Flie stores no contract terms as rules and never claims a contract obligation is met.","LR5 improvement 2026-12-16: split from the compound record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb, which bundled separate rules with different actors, triggers or consequences; this record states the ex officio measures of art. 47. The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb","evidenceIds":["e3"],"note":"Atomic successor: art. 47 ex officio measures."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e19","e20","e21","e22","e23","e24"],"note":"Start of the wording quoted in this record: art. 9 § 4 dates from 30 June 2017, and since 28 April 2018, when its second exception was deleted, an agreement signed by the parties is the only listed exception to the sanction for missing reasoning. The separate exclusion of contracts for financing, design and performance of works together (art. 9 § 4, third paragraph) also dates from 30 June 2017. The quoted parts of Art. 47, Art. 2, Art. 5, Art. 6 show no later start date. The change of 1 January 2025 to art. 9 concerns §§ 2, 3 and 3/1, which are not quoted here. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b74a1da-3ade-4dc6-914c-f42eb924b493

- inputSha256: `f915470e4c134825d4c876b7d5253431598335858a9a20d3ce887728ccd9c5dd`
- dependencyDigests: `{}`
- passages: chamber-55-3697-010/p-9e57f9c0d5395d24ade267b0 (cited), chamber-55-3697-010/p-70254f8d67756d2787036707 (cited), chamber-55-3697-010/p-20f2da8c0898cedacc334a63 (context), chamber-55-3697-010/p-13c703deb02a8b788fd7a325 (context), chamber-55-3697-010/p-235750abc91642c022a11f6c (cited), chamber-55-3697-010/p-f074b874c5ac6b2294b36c8b (context), chamber-55-3697-010/p-5120472ffe190183744f2aba (context), chamber-55-3697-010/p-00e8c29a2fda19eec1736da6 (context), chamber-55-3697-010/p-a3883239461c3b1c952b8288 (cited), chamber-55-3697-010/p-63b169359d11cbfbcdf0eac7 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b74a1da-3ade-4dc6-914c-f42eb924b493","kind":"financial","title":"RSVZ withholding (royal decree no. 38, art. 15/1): principals and contractors withhold 15% of the amount owed excluding VAT when the payee has self-employed social debts; the adopted threshold is EUR 558.55, indexed (EUR 2,647.00 for 2026 per RSVZ), not the EUR 2,500 of the 2023 committee report","actor":{"text":"Principal paying a contractor, or contractor paying a subcontractor, for works within art. 30bis, § 1, 1°, a), of the Act of 27 June 1969. The committee report (preparatory work, not law) speaks of clients, contractors and subcontractors.","evidenceIds":["e13","e15","e16","e4","e8","e11","e12"]},"action":{"text":"At the payment, withhold 15% of the amount owed excluding VAT and pay it to RSVZ/INASTI. The committee report (preparatory work, not law) described this as paying 15% of the invoice to INASTI before paying the remaining amount to the enterprise.","evidenceIds":["e14","e15","e5","e6"]},"conditions":[{"text":"At the moment of payment it is established from the public database that the contractor or subcontractor has social debts. Debts whose sum does not exceed EUR 558.55, indexed each 1 January, do not count as social debts. Three other kinds of amounts do not count either: amounts whose payment term has not yet expired when RSVZ checks for social debts; amounts under a correctly followed payment plan with the social insurance fund or the bailiff; and amounts of a debtor that already has a debt as referred to in arts. 30bis or 30ter of the Act of 27 June 1969 and as referred to in art. 55 of the Code on the recovery of tax and non-tax debts. For the payer, the public database is decisive (details: lk-7de305a5-c478-4dbd-bc93-071a8e083578).","evidenceIds":["e13","e15","e17","e18","e23","e24","e25"]},{"text":"Preparatory work, not law: the committee report and the minister spoke of social debts above EUR 2,500. The adopted text does not contain that amount; do not use it.","evidenceIds":["e1","e2","e3","e7","e9","e18"]},{"text":"Preparatory work, not law: the minister presents the obligation as organised by analogy with the existing withholding for RSZ/ONSS debts.","evidenceIds":["e10"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person and has the works carried out exclusively for private purposes (art. 15/1, § 7).","evidenceIds":["e19"]}],"timing":[{"text":"The withholding is made at the payment itself.","evidenceIds":["e14","e15"]},{"text":"Art. 15/1 is in force from 1 July 2024 according to the Justel note. RSVZ guidance (not law) says the withholding applies from 30 October 2026.","evidenceIds":["e20","e22"]}],"quantities":[{"text":"Withholding rate: 15% of the amount owed, excluding VAT.","evidenceIds":["e14","e15"]},{"text":"Threshold in the adopted text: EUR 558.55, linked to the index of art. 14, § 1, and adjusted each 1 January. RSVZ guidance (not law) gives EUR 2,647.00 for reference year 2026; that figure holds for 2026 only.","evidenceIds":["e18","e21"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee, on arts. 65-81 of the draft Programme Act) is preparatory work, not law. The claims now rest on the adopted art. 15/1 of royal decree no. 38 (inserted by the Programme Act of 22 December 2023, art. 65); the report is quoted only as history.","The report does not set out the VAT basis, the works covered or the moment the debt is assessed; the claims take these from the adopted art. 15/1. The procedure before a (sub)contractor is listed in the public database (art. 15/1, § 4) is in separate records.","A committee member proposed that clients should also be jointly and severally liable (p-75436baed82338201ac0123a); the report does not present that as part of the bill.","What the report says about co-ownership syndics is in a separate proposition.","Construction and cleaning sector restriction: see the separate proposition on sectoral scope.","Contradiction: the EUR 2,500 threshold recorded in the committee report is not the amount in the enacted text. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 6 (passage p-b318df032fa7a5a808cf9e5c) sets the base at 15% of the amount owed excluding VAT, for art. 30bis, § 1, 1°, a) works; art. 15/1 contains no joint and several liability of the principal; the sanction is art. 17bis, § 1quinquies (p-480d18105e50960318975559). Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-30d77c2f99fc61e4d60d94c2) puts EUR 558.55 at index 142.75 at a little over EUR 2,500 in 2024, which explains the committee report's EUR 2,500 as roughly the indexed value of the statutory EUR 558.55 at that time. The report and the enacted text may therefore state the same threshold at different index levels; the literal amounts still differ, as the contradiction line says."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"Concrètement, il y aura une retenue sur facture lorsque"},{"id":"e2","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"l’entreprise émettant la facture présente des dettes"},{"id":"e3","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"sociales supérieures à 2.500 euros."},{"id":"e4","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"Concrètement, dans ce cas, l’entreprise donneuse"},{"id":"e5","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"d’ordre devra verser 15 % de la facture à l’INASTI avant"},{"id":"e6","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"de payer le montant restant à l’entreprise auprès de"},{"id":"e7","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"La troisième mesure en projet porte sur l’instauration"},{"id":"e8","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"au donneur d’ordre dès que l’entreprise émettant la facture"},{"id":"e9","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"présente des dettes sociales supérieures à 2500 euros."},{"id":"e10","sourceId":"chamber-55-3697-010","passageId":"p-9e57f9c0d5395d24ade267b0","quote":"analogie avec ce qui existe pour les dettes ONSS. Ainsi,"},{"id":"e11","sourceId":"chamber-55-3697-010","passageId":"p-a3883239461c3b1c952b8288","quote":"rables à l’obligation de retenue à charge des donneurs"},{"id":"e12","sourceId":"chamber-55-3697-010","passageId":"p-a3883239461c3b1c952b8288","quote":"d’ordre, entrepreneurs et sous-traitants et à la mise en"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem\nverschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het\nRijksinstituut"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e21","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"vastgelegd op 2.647,00 euro voor het referentiejaar 2026"},{"id":"e22","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e24","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e20"],"note":"Justel note: art. 15/1 inserted by the Programme Act of 22 December 2023, art. 65, in force 1 July 2024. The Programme Act of 30 May 2026, art. 142, replaced § 4 and the reference to the public database in § 6 from 11 June 2026; the rate, the threshold and the duty as stated here did not change. RSVZ guidance (not law) has the withholding applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amount of EUR 2,647.00 is for 2026 only."},"verifiedOn":"2026-12-24"}}
```

## lk-35e6632a-8382-4615-93ea-23d3f29f188b

- inputSha256: `abeb0a9b5c91c0223f777a3be67471e1ce2ae48fa6f6dcd6b70119d9f4feb545`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e6632a-8382-4615-93ea-23d3f29f188b","kind":"obligation","title":"Data that must accompany a withholding transfer to RSVZ: enterprise number, invoice date, number, amount excluding VAT and an invoice copy","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;"},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- een afschrift van de factuur waarop de inhouding betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e9","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e10","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e12","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."}],"actor":{"text":"The party that must apply the withholding (art. 53bis/2, second paragraph).","evidenceIds":["e1"]},"action":{"text":"Provides RSVZ with the information needed to allocate the transfer: the contractor's or subcontractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RSVZ may, where appropriate, ask for additional information or documents showing that the withholding was applied correctly (third paragraph).","evidenceIds":["e5"]},{"text":"Guidance (RSZ notice, INSTRUCTION; differs from this law text): for the social part, which in the notice includes RSVZ debts, the payer prepares the payment in Check Inhoudingsplicht or BillRetainment and states the structured communication obtained with the payment; the notice does not mention sending invoice data or an invoice copy to RSVZ.","evidenceIds":["e6","e7","e8"]},{"text":"There is a withholding to transfer only where art. 15/1, § 6, of royal decree no. 38 requires one: a client pays a contractor, or a contractor pays a subcontractor, for works referred to in art. 30bis, § 1, 1°, a), of the Act of 27 June 1969, and at the time of payment the public database shows that the payee has social debts.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"A client who is a natural person and has the works carried out only for private purposes is outside art. 15/1 of royal decree no. 38 (§ 7), so there is no withholding to transfer.","evidenceIds":["e16"]}],"timing":[{"text":"Simultaneously with the transfer of the withheld amount.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which starts on 1 July 2024 at the latest (art. 77 of that Act); the Justel header states 1 July 2024. That is the legal start. In practice, the RSVZ website (`rsvz-withholding`, guidance) says that the withholding applies from 30 October 2026.","The decree states no channel or format for sending this information. RSZ guidance (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) routes the RSVZ part through RSZ's payment preparation and structured communication (new condition). The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No saved text says that this preparation fulfils art. 53bis/2, and none mentions the invoice copy. RSVZ's own page (`rsvz-withholding`, guidance; p-ce1e3209ab973ec87bfae7b9, p-5f368046fac871b02eed15f9) also says that Check Inhoudingsplicht helps to prepare the payment of the withheld amount and gives the structured communication to state with it, and that the web service Billretainment can prepare payments; it does not mention an invoice copy.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: RSZ's notice and the (unquoted) BillRetainment OpenAPI v2.1 were read for the channel; they cover invoice number, date and amount through the payment preparation but not the invoice copy, and they send the payment to RSZ's account (register conflict 24). The legal start and the later start that RSVZ applies are given in the date note. Claims from the decree unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9","e10","e11","e12"],"note":"Legal start of the decree. Art. 3 lets it start on the same day as title 5, chapter 1, of the Programme Act of 22 December 2023, and art. 77 of that Act sets 1 July 2024 as the latest date; Justel shows 1 July 2024. The archived copy shows no later amendment for the quoted parts of Art. 2. Guidance: the RSVZ website says that the withholding applies from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f

- inputSha256: `93835fd65045c5379b57bfcfb0d174a48dba98700b354664010d013b516d44f0`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e8b754d48c2aa852b8571177 (context), wellbeing-at-work-code-2017/p-590d811bb7f959bea4015f85 (cited), wellbeing-at-work-code-2017/p-d4c4dcb1394b6e86249d2113 (cited), wellbeing-at-work-code-2017/p-5de9fe4d88a0d065c5d71d32 (cited), wellbeing-at-work-code-2017/p-0792e1ebd0bf8b133f3d053e (cited), wellbeing-at-work-code-2017/p-095414f025812e544cda3f0c (context), welfare-act-1996/p-b6c49241c4edcebdf3bb9d82 (context), welfare-act-1996/p-65f701d9b9cb30a504674285 (cited), welfare-act-1996/p-2b3a9bfcbfb79ab5210747ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f","kind":"obligation","title":"The report of an expert investigating a serious work accident follows the methodology of annex I.6-4: victim identification data appear only in rubric III and nowhere else in the report, causes are classified as primary, secondary and tertiary, the expert keeps to the facts and may not use the analysis to designate culprits, recommendations are split into material and organisational measures in the prevention hierarchy, with a cost estimate for the material measures, and the report may not be disclosed beyond the recipients named by the Welfare Act (Codex annex I.6-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"in de volgorde van de hi"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-65f701d9b9cb30a504674285","quote":"3° het in 2° bedoelde verslag mee te delen aan elk van de volgende personen :\na) aan de ambtenaren bedoeld in artikel 94bis ;\nb) (aan, naargelang het geval, de werkgever bedoeld in artikel 94ter, § 1, of de betrokken personen bedoeld in artikel 94ter, § 2;)"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-65f701d9b9cb30a504674285","quote":"c) al naargelang het geval, aan de (verzekeringsondernemingen) of de instelling, bedoeld in artikel 94quinquies, § 2."}],"actor":{"text":"The expert who drafts the report on a serious work accident referred to in art. I.6-10 (an external expert registered with the general directorate TWW).","evidenceIds":["e1","e11"]},"action":{"text":"Fill in the report following annex I.6-4: identify victims only in rubric III, whose data are not intended for the insurer(s) or the institution that pays (part of) the fee, although these receive the report; describe the accident place (preferably with photos) and add an overview plan or sketch; check for earlier similar accidents or incidents; list primary, secondary and tertiary causes; stick to facts without designating culprits; give material and organisational recommendations in the order of the prevention hierarchy of art. I.2-7, with an order-of-magnitude cost estimate for the material measures; do not disclose the report to third parties other than those named in art. 94quater, 3° of the Welfare Act.","evidenceIds":["e2","e3","e4","e5","e6","e12","e13","e7","e8","e9","e15","e16","e18"]},"conditions":[{"text":"Permitted recipients (Welfare Act, art. 94quater, 3°): the officials referred to in art. 94bis; the employer referred to in art. 94ter, § 1, or the persons concerned referred to in art. 94ter, § 2; and the insurers or the institution referred to in art. 94quinquies, § 2, which owe the fee. The rubric III data are not intended for this last group.","evidenceIds":["e17","e18","e16"]}],"timing":[{"text":"The annex heading was replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-590d811bb7f959bea4015f85, p-d4c4dcb1394b6e86249d2113, p-5de9fe4d88a0d065c5d71d32, p-0792e1ebd0bf8b133f3d053e.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Welfare Act arts. 94ter to 94quinquies were read in the archived text (welfare-act-1996); only the recipients of art. 94quater, 3°, are stated here. Arts. I.6-9 and I.6-10 were read as context (the inspector appoints the expert from a list; the expert investigates and reports following annex I.6-4); who must call in an expert and when was not established here. Existing proposition lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2 covers the duty to report and investigate serious accidents. For Flie: an incident record should keep the victim's identity apart from the cause analysis and photos, matching this design.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","The action is a selection of the elements of the annex. Left out are, among others, the estimate of the degree of severity and the guidelines for a wider investigation (rubric IX), the reasons for the chosen analysis technique (rubric XI), the list of recipients (rubric XIII) and the signed closing declaration (rubric XIV)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.6-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1

- inputSha256: `a391459ac8bc62d40060622ce8082241916aee1277fcb345d2633182bc7b1e82`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 a to c and e: where safety or health requires it, in particular because of the nature of the work, the number of workers or the remoteness of the site, workers have easily reachable rest rooms and/or accommodation with enough tables and chairs, otherwise other facilities for breaks, and measures protect non-smokers in them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"rokers te beschermen tegen de door tabaksrook veroorzaakte overlast."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers easily reachable rest rooms and/or accommodation, large enough and equipped with enough tables and chairs with backrests for the number of workers, and take measures in them to protect non-smokers from tobacco smoke.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the safety or health of workers requires it, in particular (met name) because of the nature of the work, the number of workers or the remoteness of the site (15 a); the stated reasons are examples, not a closed list.","evidenceIds":["e7","e8"]},{"text":"Where such rooms are absent, workers must have other facilities where they can stay during work breaks (15 c).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Item 15 e is not the full smoking rule. The separate Act of 22 December 2009 on smoke-free enclosed places and the protection of workers against tobacco smoke is not archived and was not read; its rules may be stricter than item 15 e and must be checked before smoking is allowed in a rest room or accommodation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9b8dadc8-09b7-4df5-87a3-c5e812a76875

- inputSha256: `9228519ea9a0e234e198d54a6c8e94e3d60b52ef7c67a216dfebda0b7001b3fc`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-122d9885c548002599a6d196 (context), cao-deposit-notice-2023-12-15/p-75072585d51f96525ed93e55 (cited), cao-deposit-notice-2023-12-15/p-8d86f2bfe2c0534cf8c4a1f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b8dadc8-09b7-4df5-87a3-c5e812a76875","kind":"reference","title":"Deposit notice (15 December 2023): PSC 149.01 (electricians: installation and distribution) agreement 183590, national agreement 2023-2024, valid from 1 January 2023 to 31 December 2024","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-75072585d51f96525ed93e55","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.\n- onderwerp : Nationaal akkoord 2023-2024\n- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen\n- registratienummer : 183590/CO/1490100."}],"actor":{"text":"PSC 149.01 joint subcommittee for electricians (installation and distribution), as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183590/CO/149.01, the national agreement 2023-2024, concluded on 16 October 2023, deposited on 18 October 2023 and registered on 7 November 2023.","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 January 2023 to 31 December 2024, save contrary provisions.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-61851787-f495-4337-98dd-7d7ab90e3825, which joined rules with different periods. This record holds agreement 183590 (national agreement 2023-2024) only. The original keeps its text and history.","Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content and later amendments are unverified; the stated validity is the notice's summary only and applies save contrary provisions in the agreement. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Relevant to electrical installers and field-service companies under PSC 149.01, not PC 124.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-61851787-f495-4337-98dd-7d7ab90e3825","evidenceIds":["e1"],"note":"This record holds agreement 183590 (national agreement 2023-2024) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Exclusive. The notice gives validity until 31 December 2024, save contrary provisions; the text of the agreement is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b

- inputSha256: `63b8ae9c539b0e8961390ee541e3e041a89328dc3dca39c393c63d1d106b9c41`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-122d9885c548002599a6d196 (context), cao-deposit-notice-2023-12-15/p-75072585d51f96525ed93e55 (cited), cao-deposit-notice-2023-12-15/p-8d86f2bfe2c0534cf8c4a1f4 (context), cao-deposit-notice-2026-04-23/p-4264ecc011a50216e8bb3f73 (context), cao-deposit-notice-2026-04-23/p-97c22ac8b0fdcb6374cbc68c (cited), cao-deposit-notice-2026-04-23/p-35ca40bb0667cdf436a7123d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b","kind":"reference","title":"Deposit notice (15 December 2023): PSC 149.01 (electricians: installation and distribution) agreement 183589 on workable work and inflow, replacing 173806, valid from 1 January 2024 until agreement 199074 replaces it from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-75072585d51f96525ed93e55","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.\n- onderwerp : Werkbaar werk en instroom\n- vervanging van overeenkomst nummer 173806 van 23/02/2022\n- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 183589/CO/1490100."},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-97c22ac8b0fdcb6374cbc68c","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Werkbaar werk en instroom\n- vervanging van overeenkomst nummer 183589 van 16/10/2023\n- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 199074/CO/1490100."}],"actor":{"text":"PSC 149.01 joint subcommittee for electricians (installation and distribution), as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183589/CO/149.01 on workable work and inflow, concluded on 16 October 2023, deposited on 18 October 2023 and registered on 7 November 2023; it replaces agreement 173806 of 23 February 2022.","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 January 2024 for an indefinite period, save contrary provisions.","evidenceIds":["e1"]},{"text":"Replaced by agreement 199074 of 26 February 2026, valid from 1 January 2026.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-61851787-f495-4337-98dd-7d7ab90e3825, which joined rules with different periods. This record holds agreement 183589 (workable work and inflow) only. The original keeps its text and history.","Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content and later amendments are unverified; the stated validity is the notice's summary only and applies save contrary provisions in the agreement. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Relevant to electrical installers and field-service companies under PSC 149.01, not PC 124.","The replacing agreement 199074 has its own record: lk-a10072a8-40b0-4b22-b2f0-103714a036ec.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-61851787-f495-4337-98dd-7d7ab90e3825","evidenceIds":["e1"],"note":"This record holds agreement 183589 (workable work and inflow) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Exclusive. The notice of 23 April 2026 records that agreement 199074 replaces 183589 and is valid from 1 January 2026. The agreement itself was concluded for an indefinite period; the text of 199074 is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-cc6e9b4d-9b5e-437b-b2cc-6f56b35f339a

- inputSha256: `8937c3985f2ee1cb9266a5ecd87c0c9449205a766368094e2a486550c119c5c7`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-4264ecc011a50216e8bb3f73 (context), cao-deposit-notice-2026-04-23/p-97c22ac8b0fdcb6374cbc68c (cited), cao-deposit-notice-2026-04-23/p-35ca40bb0667cdf436a7123d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc6e9b4d-9b5e-437b-b2cc-6f56b35f339a","kind":"reference","title":"Deposit notice (23 April 2026): PSC 149.01 (electricians: installation and distribution) agreement 199073, national agreement 2025-2026, valid from 1 January 2026 to 31 December 2027","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-97c22ac8b0fdcb6374cbc68c","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Nationaal akkoord 2025-2026\n- geldigheidsduur : van 01/01/2026 tot 31/12/2027, behoudens andersluidende bepalingen\n- registratienummer : 199073/CO/1490100."}],"actor":{"text":"PSC 149.01 joint subcommittee for electricians (installation and distribution), as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199073/CO/149.01, the national agreement 2025-2026, concluded on 11 February 2026, deposited on 3 March 2026 and registered on 7 April 2026.","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 January 2026 to 31 December 2027, save contrary provisions.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-d4ec94a6-e4ec-4146-9854-c9367832e468, which joined rules with different periods. This record holds agreement 199073 (national agreement 2025-2026) only. The original keeps its text and history.","Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content and later amendments are unverified; the stated validity is the notice's summary only and applies save contrary provisions in the agreement. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","The subject names the years 2025-2026, while the notice gives a validity from 1 January 2026 to 31 December 2027. The validity of the notice is followed; the text of the agreement is not archived.","Relevant to electrical installers and field-service companies under PSC 149.01, not PC 124.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-d4ec94a6-e4ec-4146-9854-c9367832e468","evidenceIds":["e1"],"note":"This record holds agreement 199073 (national agreement 2025-2026) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e1"],"note":"Exclusive. The notice gives validity until 31 December 2027, save contrary provisions."},"verifiedOn":"2026-12-24"}}
```

## lk-a10072a8-40b0-4b22-b2f0-103714a036ec

- inputSha256: `098c987065f0b9455fad692d4f4f19619a3a6d9b3749819a1c3e4aaa0a53b15a`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-4264ecc011a50216e8bb3f73 (context), cao-deposit-notice-2026-04-23/p-97c22ac8b0fdcb6374cbc68c (cited), cao-deposit-notice-2026-04-23/p-35ca40bb0667cdf436a7123d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a10072a8-40b0-4b22-b2f0-103714a036ec","kind":"reference","title":"Deposit notice (23 April 2026): PSC 149.01 (electricians: installation and distribution) agreement 199074 on workable work and inflow, replacing 183589, valid from 1 January 2026 for an indefinite period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-97c22ac8b0fdcb6374cbc68c","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Werkbaar werk en instroom\n- vervanging van overeenkomst nummer 183589 van 16/10/2023\n- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen\n- registratienummer : 199074/CO/1490100."}],"actor":{"text":"PSC 149.01 joint subcommittee for electricians (installation and distribution), as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199074/CO/149.01 on workable work and inflow, concluded on 26 February 2026, deposited on 3 March 2026 and registered on 7 April 2026; it replaces agreement 183589 of 16 October 2023.","evidenceIds":["e1"]},"timing":[{"text":"Valid from 1 January 2026 for an indefinite period, save contrary provisions.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-d4ec94a6-e4ec-4146-9854-c9367832e468, which joined rules with different periods. This record holds agreement 199074 (workable work and inflow) only. The original keeps its text and history.","Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content and later amendments are unverified; the stated validity is the notice's summary only and applies save contrary provisions in the agreement. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Relevant to electrical installers and field-service companies under PSC 149.01, not PC 124.","The replaced agreement 183589 has its own record: lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-d4ec94a6-e4ec-4146-9854-c9367832e468","evidenceIds":["e1"],"note":"This record holds agreement 199074 (workable work and inflow) only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"OPEN_ENDED","note":"The notice states an indefinite period, save contrary provisions; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6

- inputSha256: `cd23b9a1b93d3eab2f7b6b71b75ec435858b8abd48b5793adc1e9ba8ec2dd74c`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-2dd4a0f524dc17038098acf3 (context), programme-act-2023-12-22/p-32d6b265e3d95330cc2b1051 (cited), programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), programme-act-2023-12-22/p-b1c8c255224d22acf1a5c3cc (cited), programme-act-2023-12-22/p-c0ba53a7668c085e2d24e8d8 (cited), programme-act-2023-12-22/p-aa1db1748652a53cb78cae56 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (cited), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (context), programme-act-2023-12-22/p-ebda1d4317709782a200a747 (context), act-2025-12-18-various-tax/p-8af5eb6c8fae74c4a845f3ce (context), act-2025-12-18-various-tax/p-081511def08cdb6181f992cf (cited), act-2025-12-18-various-tax/p-1897fb7225dae23012c15fda (context), act-2025-12-18-various-tax/p-374b603c6bde4a2fecdec497 (cited), act-2025-12-18-various-tax/p-3e2d555564f006276d8d3145 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6","kind":"threshold","title":"Flexi-job income tax exemption: cap of EUR 12,000 for non-pensioners, income year 2024 (assessment year 2025) only (CIT 92, art. 38, § 1, first paragraph, 29°)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"\"Wanneer de werknemer geen gepensioneerde is als bedoeld in artikel 3, 7°, van de voormelde wet van 16 november 2015, geldt deze vrijstelling evenwel slechts ten belope van 12.000 euro per belastbaar tijdperk;\""},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-c0ba53a7668c085e2d24e8d8","quote":"De artikelen 7, 3°, 8, 9 en 10 zijn van toepassing vanaf aanslagjaar 2025."},{"id":"e3","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-0aed704a21af0181cc9f28b5","quote":"Voor het inkomstenjaar 2024, aanslagjaar 2025"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-b1c8c255224d22acf1a5c3cc","quote":"worden de woorden \"in artikel 38/1\" vervangen door de woorden \"in de artikelen 38, § 1, eerste lid, 29°, en 38/1\""},{"id":"e5","sourceId":"act-2025-12-18-various-tax","passageId":"p-081511def08cdb6181f992cf","quote":"worden de woorden \"12.000 euro\" vervangen door de woorden \"8.955 euro\""},{"id":"e6","sourceId":"act-2025-12-18-various-tax","passageId":"p-374b603c6bde4a2fecdec497","quote":"Deze afdeling is van toepassing vanaf inkomstenjaar 2025."}],"actor":{"text":"Workers paid under a flexi-job employment contract within the Act of 16 November 2015 who are not pensioners (and their employers' payroll).","evidenceIds":["e1"]},"action":{"text":"The income tax exemption of their flexi-job pay applies only up to EUR 12,000 per taxable period.","evidenceIds":["e1"]},"exceptions":[{"text":"The cap does not apply to pensioners within art. 3, 7°, of the Act of 16 November 2015.","evidenceIds":["e1"]}],"timing":[{"text":"From assessment year 2025 (income year 2024); replaced from income year 2025.","evidenceIds":["e2","e3","e5","e6"]}],"quantities":[{"text":"EUR 12,000 per taxable period; art. 10 of the same Act added this amount to the list in art. 178, § 5, 1°, of the Code.","evidenceIds":["e1","e4"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the cap of EUR 12,000 for income year 2024. The original keeps its text and history.","The original record quoted the committee text of the bill (DOC 55 3697/016, preparatory); this record quotes the adopted Programme Act of 22 December 2023, whose wording matches. The consolidated text of art. 38 CIT 92 is not archived.","The later amount (base amount EUR 8,955, indexed) is held by lk-1432d764-b871-4951-bc0c-cfbbad39655a. Pay above the cap is excluded from the separate taxation of art. 171: lk-61c3cedb-5334-49ef-b6d4-6223e6204843.","Art. 10 of the Programme Act placed this amount in the list of art. 178, § 5, 1°, whose amounts are not indexed according to the archived versions of that paragraph for income years 2025 and 2026.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1"],"note":"This record holds the cap of EUR 12,000 for income year 2024."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2","e3"],"note":"The cap applies from assessment year 2025, that is income year 2024 (the correspondence is quoted from a circular of the FPS Finance)."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e6"],"note":"Exclusive. EUR 8,955 replaces EUR 12,000 from income year 2025."},"verifiedOn":"2026-12-24"}}
```

## lk-1432d764-b871-4951-bc0c-cfbbad39655a

- inputSha256: `8ea8ba899c977c08258e85e1a8348f10a72941d4ee063c7b70b448841b687e9a`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-2dd4a0f524dc17038098acf3 (context), programme-act-2023-12-22/p-32d6b265e3d95330cc2b1051 (cited), programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), act-2025-12-18-various-tax/p-8af5eb6c8fae74c4a845f3ce (context), act-2025-12-18-various-tax/p-081511def08cdb6181f992cf (cited), act-2025-12-18-various-tax/p-1897fb7225dae23012c15fda (cited), act-2025-12-18-various-tax/p-374b603c6bde4a2fecdec497 (cited), act-2025-12-18-various-tax/p-3e2d555564f006276d8d3145 (context), income-tax-code-art-178-income-2026/p-c766e76d1adce15041e76c9e (context), income-tax-code-art-178-income-2026/p-f57a3ed55543b7af71f86315 (cited), income-tax-code-art-178-income-2026/p-29ce69903a2d0c7516f60a93 (context), income-tax-code-art-178-income-2025/p-35fe62d13bfb088a5f4ecb37 (context), income-tax-code-art-178-income-2025/p-816dcd5123d3a79204813064 (cited), income-tax-code-art-178-income-2025/p-998d265909a9a4c624dfb450 (context), income-tax-code-art-178-income-2026/p-fd51554872b45db48da56b40 (context), income-tax-code-art-178-income-2026/p-67579f9422672bf94956a2a7 (cited), income-tax-code-art-178-income-2026/p-4d60cf21129d221cdfd0e0fa (context), fisconet-automatic-indexation-aj-2026/p-4591ba88d07092af0e49ed14 (context), fisconet-automatic-indexation-aj-2026/p-8a29e578759fe9b9f38cadd1 (cited), fisconet-automatic-indexation-aj-2026/p-d2db1b50ed3d7f50825df1ca (context), fisconet-automatic-indexation-aj-2027/p-909059acb16fef56bcf922da (context), fisconet-automatic-indexation-aj-2027/p-12bb1b8457a9f93db05595e8 (cited), fisconet-automatic-indexation-aj-2027/p-a4902f63c0f6fbe86f680de8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1432d764-b871-4951-bc0c-cfbbad39655a","kind":"threshold","title":"Flexi-job income tax exemption: cap for non-pensioners with base amount EUR 8,955, indexed yearly, from income year 2025 (EUR 18,000 for income 2025, EUR 18,440 for income 2026) (CIT 92, art. 38, § 1, first paragraph, 29°)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"\"Wanneer de werknemer geen gepensioneerde is als bedoeld in artikel 3, 7°, van de voormelde wet van 16 november 2015, geldt deze vrijstelling evenwel slechts ten belope van 12.000 euro per belastbaar tijdperk;\""},{"id":"e2","sourceId":"act-2025-12-18-various-tax","passageId":"p-081511def08cdb6181f992cf","quote":"worden de woorden \"12.000 euro\" vervangen door de woorden \"8.955 euro\""},{"id":"e3","sourceId":"act-2025-12-18-various-tax","passageId":"p-374b603c6bde4a2fecdec497","quote":"Deze afdeling is van toepassing vanaf inkomstenjaar 2025."},{"id":"e4","sourceId":"act-2025-12-18-various-tax","passageId":"p-1897fb7225dae23012c15fda","quote":"worden de woorden \"in de artikelen 38, § 1, eerste lid, 29°, en 38/1\" vervangen door de woorden \"in artikel 38/1\""},{"id":"e5","sourceId":"income-tax-code-art-178-income-2026","passageId":"p-f57a3ed55543b7af71f86315","quote":"vrijstellingen, verminderingen, aftrekken en beperkingen of begrenzingen ervan, jaarlijks en gelijktijdig aan het indexcijfer"},{"id":"e6","sourceId":"income-tax-code-art-178-income-2025","passageId":"p-816dcd5123d3a79204813064","quote":"§ 5. In afwijking van paragraaf 1, worden de volgende bedragen niet geïndexeerd:\n1° de in artikel 38/1 vermelde bedragen;"},{"id":"e7","sourceId":"income-tax-code-art-178-income-2026","passageId":"p-67579f9422672bf94956a2a7","quote":"§ 5. In afwijking van paragraaf 1, worden de volgende bedragen niet geïndexeerd:\n1° de in artikel 38/1 vermelde bedragen;"},{"id":"e8","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"*Gewijzigd bij de wet van 18 december 2025 houdende diverse bepalingen 8.955 18.000"},{"id":"e9","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-12bb1b8457a9f93db05595e8","quote":"29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden): 8.955 18.440"}],"actor":{"text":"Workers paid under a flexi-job employment contract within the Act of 16 November 2015 who are not pensioners (and their employers' payroll).","evidenceIds":["e1"]},"action":{"text":"The income tax exemption of their flexi-job pay applies only up to the yearly indexed amount of the EUR 8,955 base amount per taxable period.","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"exceptions":[{"text":"The cap does not apply to pensioners within art. 3, 7°, of the Act of 16 November 2015.","evidenceIds":["e1"]}],"timing":[{"text":"From income year 2025; the amount is adapted each year to the consumer price index.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"Base amount EUR 8,955 per taxable period (it replaces EUR 12,000).","evidenceIds":["e2"]},{"text":"Indexed amounts according to the FPS Finance notices: EUR 18,000 for assessment year 2026 (income 2025) and EUR 18,440 for assessment year 2027 (income 2026).","evidenceIds":["e8","e9"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the cap of EUR 8,955 (indexed) from income year 2025. The original keeps its text and history.","The Act of 18 December 2025 changes only the amount in the sentence that the Programme Act of 22 December 2023, art. 7, 3°, added; the resulting sentence is therefore read from both Acts. The consolidated text of art. 38 CIT 92 is not archived; the coordinated text annexed to Chamber document 56 1526/001 (p-edf6d67536fbd06108fb0f27, preparatory) shows EUR 8,955.","The indexed amounts come from FPS Finance indexation notices (administrative, not law): 8,955 × 2.0096 = 17,995.97, rounded to 18,000 for income 2025 (p-6707fcdd913c04aea5ae80ad); 8,955 × 2.0592 gives 18,440 for income 2026 (p-da55484ddce13cfa3e2739a8). Under art. 178, § 2, indexed amounts are rounded to the nearest multiple of EUR 10 (p-6ee02e12f18a991b84f7bb70).","The Belcotax brochures use the same figures for field 2.198 of fiche 281.10: EUR 18,440 (belcotax-on-web-brochure-income-2026, p-e0fb99b1e554fddba33d510f) and EUR 18,000 in the pre-opening test version (belcotax-on-web-preopening-brochure-2026-11-03, p-509609b217de41d0a18b5d09).","Contradiction (guidance against law): circular 2026/C/6 (fisconet-circular-2026-c-6-indexation-freeze, p-5814a361b71554bca67eb836) still reproduces art. 178, § 5, 1°, with art. 38, § 1, first paragraph, 29°, among the amounts that are not indexed. Art. 20 of the Act of 18 December 2025 removed it from income year 2025; the Act governs.","The Act of 15 July 2026 reforming personal income tax (art. 43, p-56813297ed71dcdcf1b433aa) amends art. 38 for voluntary overtime; no change to this cap was found in it.","The earlier cap of EUR 12,000 (income year 2024) is held by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1","e2"],"note":"This record holds the cap of EUR 8,955 (indexed) from income year 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3"],"note":"Art. 21 of the Act of 18 December 2025: the section applies from income year 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d

- inputSha256: `f0c540aa4ca5f02df5867fac98ac621397ee1ad2b2f8921022e6265613b30ae3`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-2dd4a0f524dc17038098acf3 (context), programme-act-2023-12-22/p-32d6b265e3d95330cc2b1051 (cited), programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), programme-act-2023-12-22/p-b1c8c255224d22acf1a5c3cc (context), programme-act-2023-12-22/p-c0ba53a7668c085e2d24e8d8 (cited), programme-act-2023-12-22/p-aa1db1748652a53cb78cae56 (context), flexi-job-amendment-act-2026-06-28/p-23d487de412d810ad27df5f7 (context), flexi-job-amendment-act-2026-06-28/p-79157afd5e9b7db46ba5f6a2 (cited), flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (cited), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (cited), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), flexi-job-amendment-act-2026-06-28/p-d8bf1fc0357583b71a5cc000 (context), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d","kind":"reference","title":"Flexi-job income tax exemption, scope from 1 January 2024 to 30 June 2026: only pay for work by workers of art. 2, § 1, first to fifth paragraph, of the Act of 16 November 2015 (CIT 92, art. 38, § 1, first paragraph, 29°)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"1° in paragraaf 1, eerste lid, 29°, worden de woorden \"voor prestaties door in artikel 2, § 1, eerste tot vijfde lid, van de voormelde wet bedoelde werknemers\" ingevoegd"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-c0ba53a7668c085e2d24e8d8","quote":"Artikel 7, 1° en 2°, is van toepassing op de bezoldigingen die worden toegekend vanaf 1 januari 2024."},{"id":"e3","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-79157afd5e9b7db46ba5f6a2","quote":"worden de woorden \"eerste tot vijfde lid,\" opgeheven"},{"id":"e4","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."},{"id":"e5","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-e8c2c4c81462d74c4d919076","quote":"Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026."},{"id":"e6","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6d63e52d6e4c10e7e1cdb7e3","quote":"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn"}],"actor":{"text":"Workers paid under a flexi-job employment contract within the Act of 16 November 2015 (and their employers' payroll).","evidenceIds":["e1"]},"action":{"text":"The exemption covers only pay for work by the workers referred to in art. 2, § 1, first to fifth paragraph, of the Act of 16 November 2015.","evidenceIds":["e1"]},"timing":[{"text":"Applies to pay granted from 1 January 2024; the words are deleted from 1 July 2026, when new wording of § 5/1 excludes workers whose sector is excluded.","evidenceIds":["e2","e3","e4","e6"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the limit of the exemption to workers of art. 2, § 1, first to fifth paragraph. The original keeps its text and history.","The original record quoted the committee text of the bill (DOC 55 3697/016, preparatory); this record quotes the adopted Programme Act of 22 December 2023, whose wording matches. The consolidated text of art. 38 CIT 92 is not archived.","Art. 2 of the Act of 16 November 2015 was itself replaced from 1 July 2026 (flexi-job-act-2015-11-16, p-c1e140d997c865da3fc9c4f9): § 1 no longer has numbered sector paragraphs. The paragraph numbers in this record refer to the earlier text.","From 1 July 2026 the Act of 28 June 2026, arts. 3 and 4, links the exemption to art. 2 as a whole and denies it for workers excluded from the flexi-job scheme under §§ 2 to 8 and not readmitted. A PC 124 exclusion that is not taken into a royal decree does not have that effect.","The power of the King to extend this scope is held by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1"],"note":"This record holds the limit of the exemption to workers of art. 2, § 1, first to fifth paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e2"],"note":"Art. 11 of the Programme Act of 22 December 2023: applies to pay granted from 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e3","e4"],"note":"Exclusive. Art. 3 of the Act of 28 June 2026, in force on 1 July 2026, deletes the words \"eerste tot vijfde lid,\"."},"transitional":[{"text":"Pay for flexi-job work performed before 1 July 2026 stays subject to art. 38, § 1, first paragraph, 29°, and § 5/1 as they applied before that date, also when it is paid later.","evidenceIds":["e5"]}],"verifiedOn":"2026-12-24"}}
```

## lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3

- inputSha256: `bab30c8de5bdb1d2346b195622f5861cc23ad00a5bbf89f44e3a9349f9a759ea`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-2dd4a0f524dc17038098acf3 (context), programme-act-2023-12-22/p-32d6b265e3d95330cc2b1051 (cited), programme-act-2023-12-22/p-734088c120ae4ecd31272cce (context), programme-act-2023-12-22/p-7e0263a4951bd59815820056 (context), programme-act-2023-12-22/p-211107564e0fbc6000025f15 (cited), programme-act-2023-12-22/p-f3417b297e75d58c3d33c75b (context), chamber-doc-53-3053-001/p-3b3a16ab485cd2381dbee298 (context), chamber-doc-53-3053-001/p-5228e9a049f43158f2905aa7 (cited), chamber-doc-53-3053-001/p-8d38269f413a698f5f26ffd9 (context), flexi-job-amendment-act-2026-06-28/p-79157afd5e9b7db46ba5f6a2 (context), flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (cited), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (cited), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), flexi-job-amendment-act-2026-06-28/p-d8bf1fc0357583b71a5cc000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3","kind":"reference","title":"The King could extend the flexi-job income tax exemption to workers brought within the flexi-job scheme under art. 2, § 1, sixth to eighth paragraph, and § 2, of the Act of 16 November 2015, subject to confirmation by law within twelve months (CIT 92, art. 38, § 5/1, until 30 June 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"§ 5/1. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling van toepassing maken op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, § 1, zesde tot achtste lid, en § 2, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken onder het toepassingsgebied van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling worden gebracht."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-32d6b265e3d95330cc2b1051","quote":"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het eerste lid genomen besluiten."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-211107564e0fbc6000025f15","quote":"Publicatie: 29 december 2023"},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-211107564e0fbc6000025f15","quote":"8 januari 2024"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-5228e9a049f43158f2905aa7","quote":"À savoir le dixième jour après celui de leur publication (article 4,"},{"id":"e7","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6d63e52d6e4c10e7e1cdb7e3","quote":"Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:"},{"id":"e8","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."},{"id":"e9","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-e8c2c4c81462d74c4d919076","quote":"Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026."}],"actor":{"text":"The King, by decree deliberated in the Council of Ministers.","evidenceIds":["e1"]},"action":{"text":"May make the exemption of art. 38, § 1, first paragraph, 29°, apply to pay for work by workers brought within the flexi-job scheme under art. 2, § 1, sixth to eighth paragraph, and § 2, of the Act of 16 November 2015.","evidenceIds":["e1"]},"conditions":[{"text":"The King must submit a bill to confirm the decrees to the Chamber, immediately if it is in session and otherwise at the opening of the next session. Decrees not confirmed by law within twelve months after their publication in the Belgian Official Gazette are deemed never to have had effect.","evidenceIds":["e2","e3"]}],"timing":[{"text":"From 8 January 2024, the tenth day after publication of the Act; replaced from 1 July 2026.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-f492871d-6a9e-4376-95d2-131ee1a3cf58, which joined rules with different periods. This record holds the power of the King to extend the exemption. The original keeps its text and history.","The original record quoted the committee text of the bill (DOC 55 3697/016, preparatory); this record quotes the adopted Programme Act of 22 December 2023, whose wording matches. The consolidated text of art. 38 CIT 92 is not archived.","Art. 11 of the Programme Act sets an application date for art. 7, 1°, 2° and 3°, but not for art. 7, 4°, which inserts § 5/1. The start date therefore follows the general rule for Acts (tenth day after publication; art. 4 of the Act of 31 May 1961, cited in a Council of State opinion). The Act of 31 May 1961 itself is not archived.","Whether a royal decree used this power, and whether it was confirmed by law, was not checked. The paragraph grants a power to the King and exempts nobody by itself.","From 1 July 2026 § 5/1 has another content: no exemption for workers excluded from the flexi-job scheme.","Flie does not compute income tax. Which sectors, PC 124 included, may use flexi-jobs is held by lk-da1ed738-1dc5-438b-9676-17b76ec29844.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f492871d-6a9e-4376-95d2-131ee1a3cf58","evidenceIds":["e1"],"note":"This record holds the power of the King to extend the exemption."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-08","evidenceIds":["e4","e5","e6"],"note":"Tenth day after publication on 29 December 2023, because the Act sets no date of its own for art. 7, 4°; Justel lists 8 January 2024 among the dates of entry into force of the Act without naming the articles."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8"],"note":"Exclusive. Art. 4 of the Act of 28 June 2026, in force on 1 July 2026, replaces § 5/1."},"transitional":[{"text":"Pay for flexi-job work performed before 1 July 2026 stays subject to art. 38, § 1, first paragraph, 29°, and § 5/1 as they applied before that date, also when it is paid later.","evidenceIds":["e9"]}],"verifiedOn":"2026-12-24"}}
```

## lk-88147880-ccd9-447b-82e2-8ff8381faf51

- inputSha256: `1963d98dbbc3efa31cb9c8d241580222d4d908073cf9ef3faa09fa6b549ef3ab`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-1ccaf0bb6ceba0a3aa4a9fcc (context), flemish-vlarema-2012/p-5c62fef5512df8eed5efd084 (cited), flemish-vlarema-2012/p-2066c36fb08e4da78d182688 (context), flemish-vlarema-2012/p-5d392e55afefc577de29198d (context), flemish-vlarema-2012/p-882e66e082e820c47e4f227a (cited), flemish-vlarema-2012/p-10b72ef9e354bb6d80be1779 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88147880-ccd9-447b-82e2-8ff8381faf51","kind":"obligation","title":"VLAREMA art. 5.5.2.5 (version from 1 January 2026): the collector, dealer or broker of business residual waste, and a processor accepting it directly, weighs every container, states the weight on the customer's invoice, invoices processing costs on that actual weight and always shows the Flemish levies separately; bags under 120 litres may be invoiced on an average weight","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-5c62fef5512df8eed5efd084","versionId":"1499461","versionStart":"2026-01-01","quote":"Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling is evenwel niet van toepassing als voldaan is aan al de volgende voorwaarden:\n1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;\n2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld via de gemeentelijke inzamelkanalen voor het huishoudelijk afval;\n3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling is ook niet van toepassing op risicohoudend en niet-risicohoudend medisch afval.\nDeze afdeling is ook niet van toepassing op bedrijfsrestafval dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd moet worden zonder verdere bewerkingen.\nDeze afdeling is niet van toepassing op bedrijfsrestafval afkomstig van schepen.\nDeze afdeling is niet van toepassing op afvalstoffen die niet voldoen aan de definitie van bedrijfsrestafval op het moment dat de afvalstoffen worden ingezameld bij de eerste afvalstoffenproducent, en die door bewerkingen erop pas later in de keten aan de definitie van bedrijfsrestafval voldoen.\nDeze afdeling is niet van toepassing op zwerfvuil dat ontstaat en wordt opgeruimd op vrij toegankelijke openbare domeinen"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"of op openbare havendomeinen, steeds op voorwaarde dat het zwerfvuil als een aparte fractie wordt ingezameld."}],"actor":{"text":"The collector, dealer or broker of business residual waste and the processor that accepts it directly from a producer.","evidenceIds":["e1"]},"action":{"text":"Weighs each container of business residual waste, puts the weight on the producer's invoice and invoices processing costs on the actual weight.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish levies of art. 46 of the Materials Decree are always shown separately on the invoice, also when the collector is not itself liable for them; municipal surcharges are excluded from this rule.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not applicable when the residual waste is collected or offered only in bags of less than 120 litres; the invoice may then use an average bag weight.","evidenceIds":["e4"]},{"text":"Art. 5.5.1.1 (version from 1 July 2024): the whole section, and so this rule, does not apply when all three conditions are met: the business residual waste is comparable to household waste in nature, composition and quantity; it is collected through the municipal collection channels for household waste; and its collection costs are charged under art. 10 of the Materials Decree.","evidenceIds":["e5"]},{"text":"Art. 5.5.1.1 also excludes from the section: medical waste (with or without risk); business residual waste that must be destroyed at once without further treatment under other legislation or by order of the police or competent authorities; business residual waste from ships; waste that did not meet the definition of business residual waste when it was collected from the first producer and meets it only later through treatment; and litter from freely accessible public domains managed for or by the public bodies that the article lists, or from public port domains, if the litter is collected as a separate fraction.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Version in force from 1 January 2026 according to the archived consolidation.","evidenceIds":["e1"]}],"quantities":[{"text":"Bag threshold: less than 120 litres.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.5.2.5 is shown in its version 'vanaf 2026-01-01'. Whether a later version exists was not verified.","For Flie: an office cost overview per site could read the weight and levy lines from the collector's invoices entered by the office; Flie does not check invoices against the law.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.5.2.5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4

- inputSha256: `7543830102c8b2dc3c4600fec46bbbf2c95f9a7e0abc64a583bd707ce46afaff`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (cited), flemish-vlarema-2012/p-19ec794cb831d3552f859dba (cited), flemish-vlarema-2012/p-eb120c53ae92144f4734e27e (cited), flemish-vlarema-2012/p-c8d54c48a933c041df3713af (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4","kind":"obligation","title":"VLAREMA arts. 5.2.8.7, 5.2.8.8 and 5.2.8.9 (versions from 1 June 2012): transformers whose fluids contain more than 0.05 % PCBs by weight may be cleaned only to bring the content below 0.05 % and if possible to at most 0.005 %, with a replacement fluid without PCBs that clearly carries less risk and without endangering later PCB disposal (for 0.05-0.005 % transformers the end goal is at most 0.005 %); PCBs must be offered for final processing to a permitted installation and disposed of by D8, D9, D10, D12 (only safe deep underground storage in rock for devices that cannot be cleaned) or D15; before PCBs or PCB devices are accepted for final processing, all precautions against fire are taken and PCBs are kept apart from combustible substances; separating PCBs for reuse and burning PCBs on ships are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :\n1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;\n2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;\n3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-f07e82666a72812b2b1b324e","versionId":"1191424","versionStart":"2012-06-01","quote":"§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.\nDe toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-eb120c53ae92144f4734e27e","versionId":"1191425","versionStart":"2012-06-01","quote":"De volgende activiteiten zijn verboden :\n1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;\n2° het verbranden van pcb's of gebruikte pcb's op schepen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-19ec794cb831d3552f859dba","versionId":"1191424","versionStart":"2012-06-01","quote":"§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen."}],"actor":{"text":"Holders of PCB transformers and the firms that clean them; whoever offers PCBs for final processing.","evidenceIds":["e1","e3"]},"action":{"text":"Clean PCB transformers only under the listed conditions, offer PCBs for final processing to a permitted installation under the allowed disposal operations, and refrain from the prohibited activities.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Cleaning aims at below 0.05 % and if possible at most 0.005 % PCBs; the replacement fluid contains no PCBs and clearly carries less risk; the fluid change does not endanger later PCB disposal.","evidenceIds":["e1"]},{"text":"For transformers at 0.05-0.005 % PCBs the conditions on the replacement fluid apply and the end goal is at most 0.005 %.","evidenceIds":["e2"]},{"text":"D12 is limited to safe, deep underground storage in rock formations and only for PCB devices that cannot be cleaned.","evidenceIds":["e3"]},{"text":"Before PCBs or PCB-containing devices are accepted for final processing by a permitted installation, all necessary precautions are taken to avoid any fire hazard; to that end the PCBs are kept separate from combustible substances (art. 5.2.8.8 § 2; the text names no actor).","evidenceIds":["e5"]}],"quantities":[{"text":"Thresholds of 0.05 % and 0.005 % PCBs by weight.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.2.8.7, 5.2.8.8 and 5.2.8.9 is shown in a single version (Codex version 1191423, 1191424 and 1191425, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 5.2.8.8 has two paragraphs; § 2 (fire precautions before acceptance) was outside the batch and was added on the second reading. The D codes refer to the list in art. 4.2.1 (annex-type list in passage p-4639c0922bab6861953d30ab), which was read only for D10 to D15.","Transformer cleaning is specialist work; for a general construction or electrical contractor the practical point is that PCB fluids and devices go to a permitted installation, which Flie can record only as the company's own note.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","The permission to clean is part of a wider duty in art. 5.2.8.5 (version from 27 August 2021), which is not stated here as a claim. Under § 1 (p-3c9c0ada545d8e0344a64f72) devices that must be inventoried under art. 5.2.8.1, first paragraph, and the PCBs in them are taken out of use at once and then cleaned or removed, in principle within six months. By way of derogation, § 2 (p-3ceb006e840b8c29a7e7fe96) lets transformers of 0.05 to 0.005 % PCBs either be cleaned under art. 5.2.8.7, § 2, or be removed by 31 December 2025 at the latest. That removal date has passed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.8.7, Art. 5.2.8.8, Art. 5.2.8.9, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### procurement-execution-rules-2013 p-2ac228f5e0746d564f9bc57d (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 46/1. [1 De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 47.§ 1. Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, inactief is gebleven of middelen heeft aangevoerd die door de [2 aanbesteder]2 als niet gerechtvaardigd worden beoordeeld, kan deze laatste de ambtshalve maatregelen vermeld in paragraaf 2 treffen.
De [2 aanbesteder]2 mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44, § 2, af te wachten wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven.
§ 2. De ambtshalve maatregelen zijn :
1° het eenzijdig verbreken van de opdracht, in welk geval de [4 aanbesteder, behoudens in het in artikel 49, eerste lid, 1°, bedoelde geval, van rechtswege]4 het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag. Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;
2° de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;
3° het sluiten van één of meerdere opdrachten voor rekening met één of meerdere derden voor het geheel of een deel van de nog uit te voeren opdracht.
De maatregelen onder het eerste lid, 2° en 3°, worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer. Nochtans vallen de vertragingsboetes en straffen die bij de uitvoering van een opdracht voor rekening worden toegepast, ten laste van de nieuwe opdrachtnemer.
§ 3. De beslissing van de [2 aanbesteder]2 om tot de gekozen ambtshalve maatregel over te gaan, wordt bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt.
Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel.
Wanneer tot het sluiten van een overeenkomst voor rekening wordt overgegaan, wordt een exemplaar van de opdrachtdocumenten aangaande de te sluiten opdracht, bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer verzonden.
§ 4. Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten. In het tegenovergestelde geval komt het verschil ten goede aan de [2 aanbesteder]2.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>
Overige sancties
```

### procurement-execution-rules-2013 p-250313752ad50898308f827e (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 48.[1 Onverminderd de in artikel 70 van de wet bedoelde mogelijkheid om corrigerende maatregelen te laten gelden en de in dit besluit bedoelde sancties, kan de in gebreke gebleven opdrachtnemer door de aanbesteder voor een periode van drie jaar van deelname aan haar opdrachten worden uitgesloten, meer bepaald wanneer hij blijk heeft gegeven van een aanzienlijke of voortdurende tekortkoming bij de toepassing van een wezenlijk voorschrift in de loop van de uitvoering van de opdracht, dan wel wanneer de opdrachtnemer de bepalingen van artikel 5, § 1, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd.
De betrokkene wordt vooraf gehoord om zich te verdedigen en de gemotiveerde beslissing wordt hem betekend.
In de schorsingsbeslissing moet verwezen worden naar het onderhavig artikel.
De periode van uitsluiting bedraagt drie jaar. Voor de berekening van de termijn van drie jaar is artikel 69, tweede lid, van de wet van toepassing.
De in onderhavige bepaling vermelde sanctie is van toepassing onverminderd de in artikel 19 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde sancties. De in onderhavige bepaling vermelde sanctie moet aanzien worden als een "vergelijkbare sanctie" in de zin van artikel 69, tweede lid, 7°, van de wet.]1
----------
(1)<KB 2017-06-22/01, art. 26, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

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

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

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

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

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

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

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

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-12c96671-48db-48f3-9dea-2a9b8a22c657)

```text
Belasting over de toegevoegde waarde
```

### chamber-55-3697-010 p-9e57f9c0d5395d24ade267b0 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
sera identifié. Le lien établi entre la société et l’associé van de werkende vennoot tot de vennootschap zal helpen
actif aidera à organiser une obligation de retenue par om een inhoudingsplicht in te voeren naar analogie van
analogie avec ce qui existe pour les dettes ONSS. Ainsi, de regeling die bestaat voor de RSZ-schulden. Op die
personne n’échappera à son obligation de cotisation et manier zal niemand ontsnappen aan zijn bijdrageplicht
aucun travailleur indépendant non-assuré ne se retrou- en zullen er geen niet-verzekerde zelfstandigen op de
vera sur les chantiers. werven aanwezig zijn.
Le registre pourra être modifié par chaque mandataire Het register zal door elke mandataris van een ven-
d’une société (active dans la construction et le nettoyage) nootschap (werkzaam in de bouw- of schoonmaaksec-
reprise dans la Banque-Carrefour des Entreprises via tor) kunnen worden gewijzigd in de Kruispuntbank van
l’application MyEnterprise. Ondernemingen, via de toepassing MyEnterprise.
C’est aux mandataires de tenir ce registre à jour et Het is de taak van de lasthebbers om dit register
d’enregistrer à temps tous ses associés actifs et aidants. up-to-date te houden en al hun werkende vennoten en
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 5
Cela peut se faire gratuitement et à tout moment. Chaque helpers tijdig te registreren. Die registratie kan gratis
mandataire doit fournir son numéro de registre national, en op elk ogenblik gebeuren. Iedere lasthebber moet
son nom, son prénom et le début et la fin de son activité. het rijksregisternummer, de naam, de voornaam en het
Le nom et le prénom seront publics, par analogie avec begin en het einde van de activiteit invoeren. De naam
les chefs d’entreprise. Des amendes sont également en voornaam zullen openbaar zijn, naar analogie van de
prévues afin d’encourager tous les acteurs du secteur bedrijfsleiders. Er wordt ook in boetes voorzien, zodat
```

### chamber-55-3697-010 p-70254f8d67756d2787036707 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
à se soumettre à cette disposition. La mise en œuvre et alle actoren in de sector ertoe worden aangezet om die
la gestion de ce registre seront assurées par l’INASTI. bepaling in acht te nemen. De tenuitvoerlegging en het
beheer van dit register zal in handen zijn van het RSVZ.
Parallèlement, une obligation de retenue sera égale- Gelijktijdig zal een inhoudingsplicht worden ingevoerd
ment mise en place pour améliorer le taux de perception om de inningsgraad van de bijdragen te verbeteren. Ook
des cotisations. Là encore, le ministre s’est entretenu hiervoor heeft de minister overlegd met de werkgevers-
avec les organisations des employeurs pour mettre au organisaties, waardoor die bepaling een draagvlak heeft.
point cette disposition qui bénéficie de leur soutien.
Concrètement, il y aura une retenue sur facture lorsque Concreet zal een inhoudingsplicht op het factuurbedrag
l’entreprise émettant la facture présente des dettes gelden wanneer de facturerende onderneming sociale
sociales supérieures à 2.500 euros. schulden heeft die hoger zijn dan 2.500 euro.
Concrètement, dans ce cas, l’entreprise donneuse Concreet zal in dit geval de opdrachtgevende onder-
d’ordre devra verser 15 % de la facture à l’INASTI avant neming 15 % van haar factuur moeten doorstorten naar
de payer le montant restant à l’entreprise auprès de het RSVZ, vooraleer zij het resterende bedrag betaalt
laquelle la dette a été constatée. aan de onderneming waarbij de schuld is vastgesteld.
Une base de données destinée à mettre en œuvre Voor de uitrol van die maatregel wordt binnen het
cette mesure est mise en place auprès de l’INASTI. Elle RSVZ een databank opgericht. Die zal duidelijk ver-
indiquera clairement les entreprises qui sont soumises melden welke ondernemingen aan de inhoudingsplicht
à l’obligation de retenue et celles qui ne le sont pas. Via zijn gehouden en welke niet. Door middel van de reeds
l’application déjà existante https://www​.check obliga- bestaande toepassing www.checkinhoudingsplicht.​ be
```

### chamber-55-3697-010 p-20f2da8c0898cedacc334a63 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
tionderetenue.be/, il sera possible de consulter quelles zal het mogelijk zijn om te raadplegen welke onderne-
entreprises ont quelles dettes sociales. mingen welke sociale schulden hebben.
Les secteurs de la construction et du nettoyage De bouw- en de schoonmaaksector gebruiken die
connaissent déjà ce dispositif pour les dettes ONSS et regeling al voor de RZS-schulden en de fiscale schulden.
fiscales. L’initiative s’inscrit donc parfaitement dans ce Dit initiatief sluit dus naadloos aan bij wat al bestaat.
qui existe déjà.
Le bien-être au travail Welzijn op het werk
Pendant toute la législation, ce gouvernement a misé De regering heeft de hele regeerperiode lang sterk
fortement sur la prévention et la détection du stress au ingezet op de preventie en opsporing van werkgerela-
travail et du burn-out. teerde stress en burn-out.
En ce qui concerne spécifiquement les travailleurs Specifiek voor de zelfstandigen liepen er van sep-
indépendants, 3 projets pilotes sur le bien-être mental au tember 2022 tot en met september van dit jaar drie
travail ont été menés de septembre 2022 à septembre de proefprojecten rond het mentaal welzijn op het werk. De
cette année. Ces projets ont été gérés par différentes projecten werden beheerd door verschillende sociale-
caisses d’assurances sociales et ont clairement démon- verzekeringsfondsen en hebben duidelijk aangetoond
tré la nécessité de services structurels pour le bien-être dat er nood is aan structurele diensten voor het mentale
mental des travailleurs indépendants. welzijn van de zelfstandigen.
Le gouvernement a débloqué un budget de 4 mil- Daarom heeft de regering een structureel budget van
lions d’euros sur une base structurelle. Les caisses 4 miljoen euro vrijgemaakt. De socialeverzekerings-
d’assurances sociales seront chargées, d’une part, de fondsen zullen de opdracht krijgen om enerzijds de
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-235750abc91642c022a11f6c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
sociale, qui vise les associés actifs fictifs. À l’heure maatregel tegen fictieve werkende vennoten. Wanneer
actuelle, les services d’inspection sont dans l’impossi- de inspectiediensten vandaag een werf controleren,
bilité, lorsqu’ils contrôlent un chantier, de vérifier que tel kunnen ze onmogelijk nagaan of een werknemer al dan
ou tel travailleur est on non réellement un associé actif niet écht een werkend vennoot is van een bedrijf dat op
d’une entreprise présente sur le chantier. de werf actief is.
La troisième mesure en projet porte sur l’instauration De derde maatregel uit het ontwerp van programma-
d’une obligation de retenue sur la facture, qui s’applique wet heeft betrekking op het instellen van een verplichte
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 17
au donneur d’ordre dès que l’entreprise émettant la facture inhouding op de factuur, die op de opdrachtgever van
présente des dettes sociales supérieures à 2500 euros. toepassing is wanneer de onderneming die de factuur
opmaakt, sociale schulden van meer dan 2.500 euro heeft.
Pourquoi ce dispositif est-il limité pour l’heure à deux Waarom wordt die maatregel vooralsnog tot twee
secteurs, à savoir la construction et le nettoyage? sectoren, namelijk de bouw en de schoonmaak, beperkt?
Il faut savoir que près de 75 % des cas de non-paie- Het is zo dat bijna 75 % van de wanbetalingen in-
ment des cotisations sociales pour travailleurs indé- zake sociale bijdragen voor zelfstandigen in die twee
pendants sont enregistrés dans ces deux secteurs. Le sectoren worden opgetekend. In alle andere sectoren
phénomène est beaucoup plus diffus dans l’ensemble is de situatie minder eenduidig. Voorts zijn de vertegen-
des autres secteurs. Par ailleurs, les représentants de woordigers van die twee sectoren vragende partij voor
ces secteurs sont demandeurs de telles mesures, qui dergelijke maatregelen, aangezien daarmee de eerlijke
```

### chamber-55-3697-010 p-f074b874c5ac6b2294b36c8b (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
sont de nature à assurer une concurrence loyale. Rien mededinging kan worden verzekerd. Het is echter niet
n’exclut que ce mécanisme ne puisse être, à terme, uitgesloten dat het mechanisme op termijn naar andere
étendu à d’autres secteurs. sectoren wordt uitgebreid.
Cette obligation de retenue s’applique seulement Die inhoudingsplicht is enkel op beroepsmensen en
aux professionnels et non aux particuliers. Les syndics niet op particulieren van toepassing. Ze is ook niet van
des copropriétés d’immeuble ne sont pas davantage toepassing op de syndici van mede-eigendommen.
concernés.
Les amendes perçues dans le cadre des contrôles Die boetes die in het kader van de controles worden
seront versées à l’ONSS-Gestion globale. geïnd, zullen aan de RSZ-Globaal Beheer worden gestort.
Les procédures de recouvrement transfrontalier des De procedures voor een grensoverschrijdende in-
cotisations impayées ne sont pas abandonnées, mais ning van de onbetaalde bijdragen worden nog steeds
sont réservées aux fraudes les plus graves ou lorsque aangehouden, maar worden voorbehouden voor de
des montants conséquents sont en jeu. La plupart des meest ernstige vormen van fraude of voor dossiers
fraudes dans le viseur des mesures en projet portent waarmee aanzienlijke bedragen zijn gemoeid. Bij de
sur des montants relativement peu élevés (de l’ordre de meeste vormen van fraude waarop de maatregelen uit
six mois de cotisations en tant qu’indépendant ou sous het ontwerp hun pijlen richten, gaat het om relatief lage
statut de primo-starter), qui ne donnent quasiment jamais bedragen (bijvoorbeeld zes maanden betalingsachter-
lieu à une procédure de recouvrement transfrontalier, stand van de zelfstandigenbijdrage of van de bijdrage
en raison des coûts de ce genre de procédure. in het kader van de primo-starterstatus), waarbij bijna
nooit wordt overgegaan tot een grensoverschrijdende
```

### chamber-55-3697-010 p-5120472ffe190183744f2aba (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
actuellement. Lors d’un contrôle d’une société, il n’est vennootschapscontrole is het niet mogelijk om te weten
pas possible de savoir qui est un associé actif et qui wie een werkende vennoot is en wie niet. Dankzij dit
ne l’est pas. Grâce à ce registre, ce type de travailleur register wordt duidelijk welke zelfstandige een werkend
indépendant est révélé. vennoot is.
La mise en place de ce registre, publiquement ac- Door de invoering van dit openbaar raadpleegbare
cessible, répond à une demande explicite du secteur register wordt ook tegemoetgekomen aan een uitdruk-
de la construction. Les partenaires sociaux réitèrent kelijk verzoek van de bouwsector. De sociale partners
cette demande explicitement dans leur PCL (plan de herhalen dit verzoek uitdrukkelijk in hun PEC (Plan voor
concurrence loyale). Eerlijke Concurrentie).
Le registre aura une finalité double. Het doel van dit register zal tweeledig zijn.
D’une part, il permet de renforcer de manière réfléchie Enerzijds de strijd tegen de schijnstatussen en de
la lutte contre les faux statuts et les fraudes qui y sont daarmee gepaard gaande fraude weloverwogen op-
liées. Les contrôles dans le secteur de la construction voeren. Controles in de bouwsector zullen op die veel
seront ainsi beaucoup plus ciblés, par exemple sur les gerichter kunnen worden uitgevoerd, bijvoorbeeld op
entreprises ayant de très nombreux associés actifs ou ondernemingen met heel veel werkende vennoten of
aidants. Cela permet d’épargner les entrepreneurs de helpers. Hierdoor kunnen ondernemers die te goeder
bonne foi et de combattre les fraudes graves. trouw handelen meer worden ontzien en kunnen ernstige
gevallen van fraude worden aangepakt.
D’autre part, grâce à cette mesure un type de tra- Anderzijds dit type zelfstandige, over wie weinig cijfers
vailleur indépendant sur lequel il existe peu de chiffres voorhanden zijn, in kaart brengen. Inzicht in de verhouding
```

### chamber-55-3697-010 p-00e8c29a2fda19eec1736da6 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
base des mutualités?
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 11
Enfin, Mme Houtmeyers cite un passage du rapport Mevrouw Houtmeyers citeert tot slot een passage over
de la Cour des comptes sur la responsabilité financière de financiële verantwoordelijkheid van de ziekenfondsen
des mutualités. Ce passage indique que les mutualités uit het rapport van het Rekenhof. Uit deze passage blijkt
peuvent également participer à la limitation des dépenses dat ziekenfondsen ook buiten de voormelde overlegstruc-
en dehors des structures de concertation précitées, et ce, turen de uitgaven kunnen helpen beperken, dit zowel
tant individuellement que collectivement, par exemple en afzonderlijk als gezamenlijk. Dit kan door controles op
étendant le contrôle de l’octroi correct des interventions de correcte toekenning van de tegemoetkomingen van
de l’assurance maladie obligatoire et en organisant des de verplichte ziekteverzekering uit te breiden én door
campagnes d’information ou de prévention en matière informatie- of preventiecampagnes met betrekking tot de
de santé. Ces deux exemples font toutefois déjà l’objet gezondheid te organiseren. Beiden voorbeelden maken
d’une évaluation spécifique et d’une indemnisation deel uit van de specifieke evaluatie en vergoeding in het
dans le cadre de la responsabilisation des mutualités kader van de responsabilisering van de ziekenfondsen
en matière de frais d’administration. voor hun administratiekosten.
Mme Cécile Cornet (Ecolo-Groen) souligne l’impor- Mevrouw Cécile Cornet (Ecolo-Groen) benadrukt
tance de la lutte contre la fraude sociale, car c’est toute la dat het belangrijk is om sociale fraude te bestrijden,
légitimé du système de protection sociale qui est remise aangezien bij fraude de hele legitimiteit van het soci-
en question lorsque des cas de fraude apparaissent. Il alezekerheidsstelsel op het spel staat. Het komt erop
```

### chamber-55-3697-010 p-a3883239461c3b1c952b8288 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
est important de soutenir les initiatives qui permettent aan de initiatieven te steunen die het sociale stelsel ten
d’orienter le système social vers ceux qui l’utilisent goede doen komen aan wie het rechtmatig gebruikt en
légitimement et le financent. het financiert.
Les personnes et entreprises concernées doivent De betrokken personen en bedrijven moeten naar
être bien mis au courant de l’existence de ce registre et behoren worden ingelicht over het bestaan van dat
des informations disponibles, de façon à ce que tout le register en over de beschikbare informatie, opdat voor
monde soit au clair sur qui doit remplir quelle obligation. iedereen duidelijk is wie aan welke verplichting moet
Une information transparente et complète doit parvenir voldoen. Aan elke betrokkene moet transparante en
à toute personne concernée. volledige informatie worden verstrekt.
Mme Leslie Leoni (PS) et son groupe sont favo- Mevrouw Leslie Leoni (PS) en haar fractie zijn voor-
rables à l’obligation de retenue à charge des donneurs stander van een inhoudingsverplichting voor de op-
d’ordre, entrepreneurs et sous-traitants et à la mise en drachtgevers, aannemers en onderaannemers, alsook
œuvre d’un registre des associés actifs et aidants. Ces van de invoering van een register voor werkende ven-
mesures devraient permettre un meilleur recouvrement noten en helpers. Die maatregelen zouden de inning
des cotisations sociales. Le mauvais paiement des van de socialezekerheidsbijdragen moeten verbeteren.
cotisations entraine une diminution des recettes pour Wanneer de bijdragen niet correct worden betaald, dalen
la sécurité sociale et prive les indépendants concernés de ontvangsten van de sociale zekerheid en wordt de
d’une protection sociale. Le projet permettra de mieux betrokken zelfstandigen het recht op sociale bescherming
lutter contre les affiliations frauduleuses du statut social ontzegd. Het ontwerp van programmawet zal ervoor
et contre le dumping social. zorgen dat frauduleuze aansluitingen als zelfstandige
```

### chamber-55-3697-010 p-63b169359d11cbfbcdf0eac7 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
(misbruik van het sociaal statuut) en sociale dumping
beter kunnen worden bestreden.
Pourquoi avoir limité le champ d’application du règle- Waarom werd het toepassingsgebied van de rege-
ment à deux secteurs? N’y a-t-il pas d’autres secteurs ling beperkt tot twee sectoren? Zijn er geen andere
à risque? risicosectoren?
Dans son avis le Comité général de gestion pour In zijn advies wijst het Algemeen beheerscomité
le statut social des travailleurs indépendants indique voor het sociaal statuut der zelfstandigen erop dat de
que l’introduction de l’obligation de retenue ne doit invoering van de inhoudingsverplichting niet mag verhin-
pas empêcher de continuer à chercher une solution deren dat men blijft zoeken naar een oplossing voor de
en ce qui concerne le recouvrement transfrontalier au problematiek van de grensoverschrijdende invordering
niveau européen. Quelle suite donnera le ministre à op Europees niveau. Welk gevolg beoogt de minister te
cette recommandation? geven aan die aanbeveling?
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
12 DOC 55 3697/010
Mme Leoni souligne que les mesures prises pour Mevrouw Leoni benadrukt dat de getroffen maatregelen
préserver le bien-être mental des indépendants, est met het oog op het mentaal welzijn van de zelfstandigen
quelque chose de positif. Le Comité général de gestion een positieve zaak zijn. Het Algemeen beheerscomité
précité a rendu un rapport en 2019 sur un sondage réa- heeft in 2019 een verslag uitgebracht betreffende een
lisé en 2016 par le Syndicat neutre des Indépendants; onderzoek dat in 2016 werd uitgevoerd door het Neutraal
selon ce sondage, un indépendant sur cinq a développé Syndicaat voor Zelfstandigen. Daaruit bleek dat één op de
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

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

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Ik ben opdrachtgever
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudstafel
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### wellbeing-at-work-code-2017 p-e8b754d48c2aa852b8571177 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-3. BIJLAGE I.6-3
Lijst van letsels bedoeld in artikel I.6-2, 2�, b)
(de letsels zijn gedefinieerd en gecodeerd overeenkomstig het Europees registratiesysteem voor oorzaken en omstandigheden van arbeidsongevallen in Europa en aangevuld met Belgische codes, aangeduid met * na de code - zie ook tabel E van de bijlage II.1-4)
- vleeswonden met verlies van weefsel die aanleiding geven tot een meerdaagse arbeidsongeschiktheid (code 013*);
- botbreuken (codes 020 tot 029);
- traumatische amputaties (verlies van ledematen - code 040);
- afzettingen (code 041*);
- schuddingen en inwendige letsels die in afwezigheid van behandeling levensbedreigend kunnen zijn (code 053*);
- schadelijke effecten van elektriciteit die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 054*);
- brandwonden die aanleiding geven tot meerdaagse arbeidsongeschiktheid of chemische of inwendige verbrandingen of bevriezingen (codes 060 tot 069);
- acute vergiftigingen (codes 071 en 079);
- verstikkingen en verdrinkingen (codes 081 tot 089);
- effecten van straling (niet thermische) die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 102).
```

### wellbeing-at-work-code-2017 p-590d811bb7f959bea4015f85 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-4. BIJLAGE I.6-4
[1 Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1
Voor het invullen van het [1 ...]1 verslag wordt rekening gehouden met de volgende elementen en verwijzingen :
Rubriek I
In deze rubriek worden de identificatiegegevens van de deskundige vermeld.
Punt (d) Dossiernummer TWW : hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is.
Rubriek II
Adres : straat, nummer, postcode en gemeente - of de exacte en ��nduidige plaatsbepaling bij middel van geografische co�rdinaten met vermelding van alle plan en/of kaartgegevens.
Rubriek III
De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater, 3�, c) van de wet.
In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken.
Punt c) : indien geen rijksregisternummer, dan een ander identificatienummer met vermelding van het type.
Rubriek IV
Deze gegevens worden ingevuld in de situaties bedoeld bij artikel 94ter, �� 1 en 2 van de wet.
Deze rubriek moet opgesplitst worden in evenveel delen als er werkgevers met slachtoffers zijn.
Punt j) : indien ervaring of statuut relevant zijn voor het ongeval en de te nemen preventiemaatregelen, dan moet de deskundige dit in zijn verslag vermelden.
Rubriek V
Deze gegevens zijn bedoeld voor de situatie bedoeld in artikel 94ter, � 2, van de wet en betreffen de andere betrokken personen dan de werkgever van het/de slachtoffer(s).
Punt (e) : bevat desgevallend gegevens betreffende de preventieadviseur(s) en de externe preventiedienst(en).
Rubriek VI
```

### wellbeing-at-work-code-2017 p-d4c4dcb1394b6e86249d2113 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
De gegevens in deze rubriek betreffen de identificatie van de arbeidsongevallenverzekeraar(s) aan wie het verslag moet meegedeeld worden conform artikel 94quater, 3�, c) van de wet en die conform artikel 94quinquies van de wet moeten instaan voor de betaling van het honorarium (of de deelhonoraria) van de deskundige.
Rubriek VII
In deze rubriek worden de gegevens vermeld met betrekking tot de ter plaatse afgelegde bezoeken (aantal, data, uur, aard van het bezoek : interview, onderzoek ter plaatse ...).
Rubriek VIII
In deze rubriek wordt vermeld met wie de deskundige in het kader van zijn onderzoek contact heeft opgenomen (met vermelding van naam, functie, ...).
Punt c) betreft inzonderheid de EDPB en de leidinggevende van het slachtoffer.
Rubriek IX
Deze rubriek bevat gedetailleerde gegevens betreffende het ongeval.
Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal (��nduidig te nummeren en als bijlage toe te voegen). Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats, waarvan de gedetailleerdheid moet toelaten de omstandigheden van het EAO juist in te schatten.
De deskundige onderzoekt de volledige werkpost van het slachtoffer van het EAO rekening houdend met de welzijnsreglementering.
Punt c) : de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan. Zo ja, maakt hij in het verslag melding van deze gebeurtenissen en de gevolgen hiervan voor de onderneming waar het ongeval gebeurd is.
Punt d) : de deskundige maakt een betrouwbare schatting (en legt uit hoe hij het gedaan heeft) van de ernstgraad van het onderzocht ernstig arbeidsongeval, m.a.w. hij dient aan te geven hoeveel werknemers per jaar dergelijk ernstig arbeidsongeval zouden hebben, mochten er bij die werkgever 100.000 werknemers onder dezelfde welzijnsomstandigheden werken.
De deskundige formuleert duidelijke richtlijnen voor het voeren van een uitgebreid onderzoek in de ganse organisatie(s) van het/de slachtoffer(s); de deskundige somt afzonderlijk de oorzakelijke factoren op dewelke vermoedelijk elders in de betrokken organisatie(s) aanwezig zijn teneinde ze te doen opsporen door de IDPB's van die organisatie(s).
Rubriek X
Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval.
a) Primaire oorzaken :
1. ontbrekend of niet correct gebruikt collectief beschermingsmiddel;
2. ontbrekend of niet correct gebruikt persoonlijk beschermingsmiddel;
3. ontbrekende of kortgesloten beveiliging van een machine;
4. andere.
```

### wellbeing-at-work-code-2017 p-5de9fe4d88a0d065c5d71d32 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
b) secundaire oorzaken :
1. niet uitgevoerde risico-evaluatie(s);
2. ontbrekende instructie(s);
3. gebrekkig toezicht op de naleving van de instructies of het niet of niet voldoende gevolg geven aan het advies van de IDPB, de EDPB of de EDTC;
4. niet correct functionerende IDPB.
c) tertiaire oorzaken :
1. ontwerp- of fabricagefout aan een van buitenaf betrokken arbeidsmiddel;
2. niet correct advies geformuleerd door een EDPB;
3. niet correct advies geformuleerd door een EDTC.
De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen.
Rubriek XI
De deskundige wendt de gepaste analysetechnieken aan, met dien verstande dat :
- het om een gestructureerde verwerkingsmethode van de verzamelde gegevens dient te gaan;
- hij motiveert waarom de gebruikte analysetechniek de gepaste is.
Rubriek XII
De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi�le en organisatorische maatregelen.
Bij de formulering van de materi�le en organisatorische aanbevelingen dient de deskundige dit te doen in de volgorde van de hi�rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet.
Voor wat de materi�le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte.
Rubriek XIII
De deskundige maakt in deze rubriek melding van alle bestemmelingen van zijn verslag.
```

### wellbeing-at-work-code-2017 p-0792e1ebd0bf8b133f3d053e (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Rubriek XIV
De deskundige eindigt zijn verslag met de clausule : "Wat dit arbeidsongevallenonderzoek betreft, verklaar ik het persoonlijk te hebben uitgevoerd, het geheim ervan niet te schenden en niet het voorwerp van enig belangenconflict uit te maken", gevolgd door een plaats- en tijdsbepaling en zijn handtekening.
De woorden "het geheim ervan niet te schenden" houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden, andere dan deze bedoeld in artikel 94quater, 3�, van de wet.
Lijst van de gebruikte afkortingen :
CPB : comit� preventie en bescherming op het werk
EAO : ernstig arbeidsongeval
EDPB : externe dienst preventie en bescherming op het werk
EDTC : externe dienst voor technische controle op de werkplaats
GPP : globaal preventieplan
IDPB : interne dienst preventie en bescherming op het werk
JAP : jaarlijks actieplan
KBO : kruispuntenbank ondernemingen
Tf : telefoon
TWW : Toezicht Welzijn op het Werk.
----------
(1)<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-095414f025812e544cda3f0c (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-5.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

### welfare-act-1996 p-b6c49241c4edcebdf3bb9d82 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. 94ter. <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005> § 1. Na elk ernstig arbeidsongeval draagt de werkgever van het slachtoffer er zorg voor dat het ongeval onmiddellijk door zijn bevoegde preventiedienst onderzocht wordt en bezorgt hij binnen de tien dagen volgend op het ongeval een omstandig verslag aan de in vorig artikel bedoelde ambtenaren.
§ 2. Na elk ernstig arbeidsongeval met een werknemer op een arbeidsplaats waar de bepalingen van de hoofdstukken IV of V van toepassing zijn, werken, naargelang het geval, de bij het ongeval betrokken werkgevers, gebruikers, uitzendbureau's, bouwdirecties belast met de uitvoering, aannemers, onderaannemers en zelfstandigen samen, om er voor te zorgen dat het ongeval onmiddellijk door één of meer bevoegde preventiediensten onderzocht wordt en dat, binnen de tien dagen volgend op het ongeval, een omstandig verslag aan alle hierboven bedoelde betrokken personen en aan de in vorig artikel bedoelde ambtenaren bezorgd wordt.
De praktische afspraken betreffende deze samenwerking, de bevoegde preventiediensten die de mogelijke ernstige ongevallen zullen onderzoeken en de regeling van de eventuele kosten die uit deze onderzoeken kunnen voortvloeien, worden daartoe in specifieke bedingen opgenomen in :
1° de overeenkomst bedoeld in (het artikel 9, § 2, 2°), op initiatief van de werkgever in wiens inrichting werknemers van ondernemingen van buitenaf of zelfstandigen werkzaamheden komen uitvoeren; <W 2007-06-03/81, art. 93, 017; Inwerkingtreding : 02-08-2007>
2° onverminderd artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de overeenkomst gesloten tussen gebruiker en uitzendbureau, op initiatief van dit laatste, overeenkomstig de nadere regels te bepalen door de Koning;
3° de overeenkomst bedoeld in artikel 29, 2°, op initiatief van, naargelang het geval, de bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer.
§ 3. De in vorig artikel bedoelde ambtenaren kunnen ook een voorlopig verslag binnen dezelfde termijn aanvaarden.
§ 4. Onverminderd de bepalingen van artikel 80, kunnen deze ambtenaren, in geval van afwezigheid van een omstandig of voorlopig verslag binnen de tien dagen, een deskundige aanstellen.
De Koning kan andere gevallen bepalen, waarin deze ambtenaren een deskundige kunnen aanstellen.
Afdeling 3. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> De deskundige.
```

### welfare-act-1996 p-65f701d9b9cb30a504674285 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. 94quater. <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> De deskundige heeft de volgende opdrachten :
1° de oorzaken en de omstandigheden van het ernstig arbeidsongeval te onderzoeken en de gepaste aanbevelingen te formuleren om de herhaling van het ongeval te voorkomen;
2° de elementen van het onderzoek, de vastgestelde oorzaken en de geformuleerde aanbevelingen op te nemen in een schriftelijke verslag;
3° het in 2° bedoelde verslag mee te delen aan elk van de volgende personen :
a) aan de ambtenaren bedoeld in artikel 94bis ;
b) (aan, naargelang het geval, de werkgever bedoeld in artikel 94ter, § 1, of de betrokken personen bedoeld in artikel 94ter, § 2;) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
c) al naargelang het geval, aan de (verzekeringsondernemingen) of de instelling, bedoeld in artikel 94quinquies, § 2. <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
Afdeling 4. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Honorarium van de deskundige.
```

### welfare-act-1996 p-2b3a9bfcbfb79ab5210747ac (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. 94quinquies. <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> § 1. De deskundige ontvangt voor de prestaties geleverd in uitoefening van zijn opdrachten een honorarium.
(In de omstandigheden bedoeld in artikel 94ter, § 2, eerste lid, wordt het honorarium in deelhonoraria gesplitst, overeenkomstig de regeling bedoeld in artikel 94ter, § 2, tweede lid.) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
§ 2. (Het in § 1 bedoelde honorarium is verschuldigd door de verzekeringsondernemingen inzake arbeidsongevallen bij wie, naargelang het geval, de in artikel 94ter, § 1, bedoelde werkgever, of de in artikel 94ter, § 2, bedoelde personen zijn aangesloten voor de verzekering van hun werknemers.
In de omstandigheden bedoeld in artikel 94ter, § 2, eerste lid, worden de deelhonoraria betaald door de respectievelijke verzekeringsondernemingen, overeenkomstig de regeling bedoeld in artikel 94ter, § 2, tweede lid.
Bij ontstentenis van de in vorig lid bedoelde regeling, is het totale bedrag van het honorarium verschuldigd door de verzekeringsonderneming bij welke de persoon aangesloten is, belast met het opnemen van het overeenstemmende bedingen in de overeenkomst bedoeld in artikel 94ter, § 2, tweede lid.
Bij ontstentenis van één of meer van de in het eerste lid bedoelde verzekeringsondernemingen, is het honorarium of, bij toepassing van § 1, tweede lid, een deel ervan, verschuldigd door de instelling die, in geval van arbeidsongeval, instaat voor de vergoeding van de werknemers van de in artikel 94ter, § 1, bedoelde werkgever, of de in artikel 94ter, § 2, bedoelde personen.
Het honorarium is aan de deskundige of aan zijn werkgever verschuldigd op voorlegging van een schuldvordering die de prestaties van de deskundige gedetailleerd weergeeft.
Bij toepassing van § 1, tweede lid, worden eventueel deelschuldvorderingen voorgelegd waarvan het bedrag berekend is op basis van de regeling bedoeld in artikel 94ter, § 2, tweede lid.) <W 2004-12-27/30, art. 166, 010; Inwerkingtreding : 01-01-2005>
Afdeling 5. - <Ingevoegd bij W 2003-02-25/35, art. 5; Inwerkingtreding : 01-07-2003> Terugvordering van het bedrag van het honorarium van de deskundige.
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
hen geschikte kleedruimten beschikbaar gesteld te worden.
De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn.
14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel
hun werkkleding alsmede hun eigen kleding en persoonlijke eigendommen kunnen laten drogen en deze achter
slot en grendel kunnen opbergen.
Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding
en persoonlijke eigendommen afzonderlijk te kunnen worden bewaard.
14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen
gescheiden te worden gebruikt.
14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke
werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen
achter slot en grendel kan bewaren.
14. b. Douches en wastafels.
14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er
voldoende geschikte douches ter beschikking van de werknemers te worden gesteld.
Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen
gescheiden te worden gebruikt.
14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder
belemmeringen en onder passende hygiënische omstandigheden toilet te maken.
De douchecellen dienen van warm en koud stromend water te zijn voorzien.
```

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-6fa04e9e4ef69b239f221ec0 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen
beschikken.
18. c. De werknemers dienen :
- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;
- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen
bereiden.
Art. 2N3. Deel B. - Specifieke minimumvoorschriften voor de werkplekken op bouwplaatsen.
Inleidende opmerking.
Indien specifieke omstandigheden zulks vereisen, moet de indeling van de minimumvoorschriften in twee
afdelingen, zoals hierna is gedaan, niet bindend worden geacht.
Afdeling I. - Werkplekken in ruimten op de bouwplaatsen.
1. Stabiliteit en stevigheid.
De ruimten moeten een constructie en een stabiliteit bezitten die aangepast zijn aan de aard van het gebruik dat
ervan wordt gemaakt.
2. Deuren van nooduitgangen.
De deuren van nooduitgangen dienen naar buiten open te gaan.
Deze deuren moeten op zodanige wijze zijn gesloten dat ze gemakkelijk en onmiddellijk kunnen worden geopend
door iedereen die ze in geval van nood moet gebruiken.
Schuif- en draaideuren mogen niet als nooduitgang worden gebruikt.
3. Ventilatie.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### cao-deposit-notice-2023-12-15 p-122d9885c548002599a6d196 (context by lk-9b8dadc8-09b7-4df5-87a3-c5e812a76875, lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b)

```text
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Statuut van de vakbondsafvaardigingen
- vervanging van overeenkomst nummer 172506 van 21/01/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183585/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het fonds voor bestaanszekerheid
- vervanging van overeenkomst nummer 173805 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183586/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nieuwe arbeidsregelingen
- vervanging van overeenkomst nummer 181239 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183587/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerskosten
```

### cao-deposit-notice-2023-12-15 p-75072585d51f96525ed93e55 (cited by lk-9b8dadc8-09b7-4df5-87a3-c5e812a76875, lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b)

```text
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- vervanging van overeenkomst nummer 174155 van 30/03/2022
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183588/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 173806 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183589/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
- registratienummer : 183590/CO/1490100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, met opzeggingsbeding
- registratienummer : 183591/CO/1420200.
```

### cao-deposit-notice-2023-12-15 p-8d86f2bfe2c0534cf8c4a1f4 (context by lk-9b8dadc8-09b7-4df5-87a3-c5e812a76875, lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b)

```text
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183592/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerkosten
- vervanging van overeenkomst nummer 173490 van 18/01/2022
- uitvoering van overeenkomst nummer 183591 van 16/10/2023
- geldigheidsduur : m.i.v. 01/11/2023, voor onbepaalde duur
- registratienummer : 183593/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 177363 van 08/12/2022
- geldigheidsduur : m.i.v. 01/09/2023, voor onbepaalde duur
- registratienummer : 183594/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
```

### cao-deposit-notice-2026-04-23 p-4264ecc011a50216e8bb3f73 (context by lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b, lk-cc6e9b4d-9b5e-437b-b2cc-6f56b35f339a, lk-a10072a8-40b0-4b22-b2f0-103714a036ec)

```text
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199069/CO/1490100.
PARITAIR COMITE VOOR DE BINNENSCHEEPVAART
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 23/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen met als hoofdactiviteit het geregeld vervoer van passagiers over Belgische binnenwateren
- onderwerp : Wijziging van de cao van 27 maart 2023 betreffende het geregeld vervoer van passagiers over Belgische binnenwateren
- wijziging van overeenkomst nummer 179610 van 27/03/2023
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199070/CO/1390000.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toeslag bij tijdelijke werkloosheid ter uitvoering van art. 8 § 2 van de cao van 8 november 2023 betreffende het akkoord van sociale vrede 2023-2024
- vervanging van overeenkomst nummer 187707 van 18/04/2024
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199071/CO/1090000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 23/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging en coördinatie van het Pensioenreglement en het Solidariteitsreglement
- wijziging van overeenkomst nummer 081550 van 16/11/2006
```

### cao-deposit-notice-2026-04-23 p-97c22ac8b0fdcb6374cbc68c (cited by lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b, lk-cc6e9b4d-9b5e-437b-b2cc-6f56b35f339a, lk-a10072a8-40b0-4b22-b2f0-103714a036ec)

```text
- vervanging van overeenkomst nummer 196685 van 27/11/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199072/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Nationaal akkoord 2025-2026
- geldigheidsduur : van 01/01/2026 tot 31/12/2027, behoudens andersluidende bepalingen
- registratienummer : 199073/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 183589 van 16/10/2023
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199074/CO/1490100.
PARITAIR SUBCOMITE VOOR HET TECHNISCH ONDERHOUD, BIJSTAND EN OPLEIDING IN DE LUCHTVAARTSECTOR
Collectieve arbeidsovereenkomst gesloten op 20/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief en landingsbanen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199075/CO/3150100.
PARITAIR COMITE VOOR DE AUDIOVISUELE SECTOR
```

### cao-deposit-notice-2026-04-23 p-35ca40bb0667cdf436a7123d (context by lk-025aa8d6-8153-4d7d-9dfd-ec00aed47f3b, lk-cc6e9b4d-9b5e-437b-b2cc-6f56b35f339a, lk-a10072a8-40b0-4b22-b2f0-103714a036ec)

```text
Collectieve arbeidsovereenkomst gesloten op 13/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : landingsbanen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199076/CO/2270000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders die tewerkgesteld zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of van de voogd
- onderwerp : Minimumuurloon
- vervanging van overeenkomst nummer 175235 van 21/06/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199077/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 20 oktober 2017 betreffende de koopkracht - jaarlijkse premie
- wijziging van overeenkomst nummer 142983 van 20/10/2017
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199078/CO/1000000.
PARITAIR SUBCOMITE VOOR DE EXPLOITATIE VAN BIOSCOOPZALEN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 16/03/2026 en geregistreerd op 07/04/2026.
```

### programme-act-2023-12-22 p-2dd4a0f524dc17038098acf3 (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 6. Artikel 5 treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Wijzigingen betreffende de inkomstenbelastingen
Afdeling 1. - Flexi-jobs
```

### programme-act-2023-12-22 p-32d6b265e3d95330cc2b1051 (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 7. In artikel 38 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 20 november 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, 29°, worden de woorden "voor prestaties door in artikel 2, § 1, eerste tot vijfde lid, van de voormelde wet bedoelde werknemers" ingevoegd tussen de woorden "de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken" en de woorden ", op voorwaarde dat ";
2° in paragraaf 1, eerste lid, 29°, worden de woorden "25 pct." vervangen door de woorden "28 pct.";
3° in paragraaf 1, eerste lid, wordt de bepaling onder 29° aangevuld met de zin:
"Wanneer de werknemer geen gepensioneerde is als bedoeld in artikel 3, 7°, van de voormelde wet van 16 november 2015, geldt deze vrijstelling evenwel slechts ten belope van 12.000 euro per belastbaar tijdperk;";
4° er wordt een paragraaf 5/1 ingevoegd, luidende:
" § 5/1. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling van toepassing maken op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, § 1, zesde tot achtste lid, en § 2, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken onder het toepassingsgebied van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling worden gebracht.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het eerste lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.".
```

### programme-act-2023-12-22 p-734088c120ae4ecd31272cce (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 8. In artikel 129/1, eerste lid, van hetzelfde Wetboek, ingevoegd bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de programmawet van 26 december 2022, worden de woorden "38, § 1, eerste lid, 9°, c, 14°, a, en 17°, " vervangen door de woorden "38, § 1, eerste lid, 9°, c, 14°, a, 17° en 29°, ".
```

### programme-act-2023-12-22 p-b1c8c255224d22acf1a5c3cc (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d)

```text
Art. 10. In artikel 178, § 5, 1°, van hetzelfde Wetboek, vervangen bij de wet van 22 december 2009, worden de woorden "in artikel 38/1" vervangen door de woorden "in de artikelen 38, § 1, eerste lid, 29°, en 38/1".
```

### programme-act-2023-12-22 p-c0ba53a7668c085e2d24e8d8 (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d)

```text
Art. 11. Artikel 7, 1° en 2°, is van toepassing op de bezoldigingen die worden toegekend vanaf 1 januari 2024.
De artikelen 7, 3°, 8, 9 en 10 zijn van toepassing vanaf aanslagjaar 2025.
Afdeling 2. - Aanpassingen artikelen 54 en 344, § 2, WIB 92 ingevolge het SIAT-arrest
```

### programme-act-2023-12-22 p-aa1db1748652a53cb78cae56 (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d)

```text
Art. 12. Artikel 54 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 26 december 2015, wordt als volgt vervangen:
"Art. 54. § 1. Interesten, in artikel 90, eerste lid, 11°, bedoelde vergoedingen, die worden betaald als compensatie voor deze intresten, retributies voor de concessie van het gebruik van uitvindingsoctrooien, fabricageprocédés en andere dergelijke rechten, of bezoldigingen voor prestaties of diensten, worden niet als beroepskosten aangemerkt indien zij rechtstreeks of onrechtstreeks worden betaald of toegekend aan een in artikel 227 bedoelde belastingplichtige of aan een buitenlandse inrichting waarmee de in België gevestigde belastingplichtige zich rechtstreeks of onrechtstreeks in een of andere band van wederzijdse afhankelijkheid bevindt en die krachtens de bepalingen van de wetgeving van het land waarin zij zijn gevestigd daar niet onderworpen zijn aan een inkomstenbelasting of voor die inkomsten in kwestie onderworpen zijn aan een belastingregeling dat aanzienlijk voordeliger is dan de regeling waaraan die inkomsten onderworpen zijn in België.
§ 2. Paragraaf 1 is niet van toepassing indien de belastingplichtige kan bewijzen dat de verrichting wordt verricht met een onderneming die onderworpen is aan een effectieve inkomstenbelasting die minstens gelijk is aan de helft van de inkomstenbelasting die verschuldigd zou zijn indien deze onderneming in België gevestigd zou zijn.
§ 3. Paragraaf 1 is niet van toepassing indien de belastingplichtige door elk bewijsmiddel, met uitzondering van een eed, aantoont dat de betaling deel uitmaakt van een authentieke verrichting in die zin dat ze is verricht om geldige zakelijke redenen die de economische realiteit weerspiegelen.".
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### programme-act-2023-12-22 p-ebda1d4317709782a200a747 (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6)

```text
Art. 9. Artikel 171/1 van hetzelfde Wetboek, ingevoegd bij de wet van 26 december 2015 en opgeheven bij de wet van 25 december 2016, wordt hersteld als volgt:
"Art. 171/1. Artikel 171 is niet van toepassing op de bezoldigingen die worden betaald of toegekend in uitvoering van de flexi-jobarbeidsovereenkomst als bedoeld in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken maar die niet worden vrijgesteld bij toepassing van artikel 38, § 1, eerste lid, 29°, omwille van het overschrijden van het in diezelfde bepaling vermelde maximumbedrag.".
```

### act-2025-12-18-various-tax p-8af5eb6c8fae74c4a845f3ce (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 18. Deze afdeling is van toepassing op bezoldigingen betaald of toegekend vanaf 1 januari 2025.
Afdeling 3. - Flexi-jobs
```

### act-2025-12-18-various-tax p-081511def08cdb6181f992cf (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 19. In artikel 38, § 1, eerste lid, 29°, van hetzelfde Wetboek, vervangen bij de wet van 18 december 2016 en laatstelijk gewijzigd bij de programmawet van 22 december 2023, worden de woorden "12.000 euro" vervangen door de woorden "8.955 euro".
```

### act-2025-12-18-various-tax p-1897fb7225dae23012c15fda (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 20. In artikel 178, § 5, 1°, van hetzelfde Wetboek, vervangen bij de wet van 22 december 2009 en gewijzigd bij de programmawet van 22 december 2023, worden de woorden "in de artikelen 38, § 1, eerste lid, 29°, en 38/1" vervangen door de woorden "in artikel 38/1".
```

### act-2025-12-18-various-tax p-374b603c6bde4a2fecdec497 (cited by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 21. Deze afdeling is van toepassing vanaf inkomstenjaar 2025.
Afdeling 4. - Autofiscaliteit
```

### act-2025-12-18-various-tax p-3e2d555564f006276d8d3145 (context by lk-106ac531-4d5f-4e2d-8e25-9d2ad005d7a6, lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 22. In artikel 36, § 2, negende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 25 december 2017, zelf gewijzigd bij de wet van 2 mei 2019, en gewijzigd bij de wet van 27 juni 2021, worden de woorden "of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm" ingevoegd tussen de woorden "meer dan 50 gram CO2 per kilometer" en de woorden ", is de in aanmerking te nemen uitstoot".
```

### income-tax-code-art-178-income-2026 p-c766e76d1adce15041e76c9e (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 178, § 5, 3° (opgeheven), is van toepassing vanaf aanslagjaar 2027 (art. 74, 2°, en 90, 5de lid, W 18.12.2025 - B.S. 30.12.2025; Numac: 2025009647)
```

### income-tax-code-art-178-income-2026 p-f57a3ed55543b7af71f86315 (cited by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 1. De bedragen die in deze titel en in de desbetreffende bijzondere wetsbepalingen zijn uitgedrukt in euro, worden met betrekking tot inkomstengrenzen en -schijven, vrijstellingen, verminderingen, aftrekken en beperkingen of begrenzingen ervan, jaarlijks en gelijktijdig aan het indexcijfer van de comsumptieprijzen van het Rijk aangepast onverminderd de toepassing van de bepalingen van de paragrafen 2/1 en 3.
```

### income-tax-code-art-178-income-2026 p-29ce69903a2d0c7516f60a93 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 2. De aanpassing gebeurt met behulp van de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat te delen door het gemiddelde van de indexcijfers van het jaar 1988.
Bij de berekening van de coëfficiënt worden de volgende afrondingen toegepast:
1° het gemiddelde van de indexcijfers wordt afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt;
2° de coëfficiënt wordt afgerond tot het hogere of lagere tienduizendste naargelang het cijfer van de honderdduizendsten al of niet 5 bereikt.
Na de toepassing van de coëfficiënt worden de bedragen, met uitzondering van die vermeld in de artikelen 21, eerste lid, 14°, 66bis, derde lid, 14535, zesde lid, van het in artikel 38, § 1, eerste lid, 14°, a, vermelde bedrag van de kilometervergoeding en van de in artikel 147 vermelde bedragen van de verminderingen, afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. Het bedrag van de kilometervergoeding vermeld in artikel 38, § 1, eerste lid 14°, a, het bedrag vermeld in artikel 66bis, derde lid, en de in artikel 147 vermelde bedragen van de verminderingen worden afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt. Het in artikel 14535, zesde lid, vermelde bedrag wordt afgerond tot op het hogere of lagere veelvoud van 10 cent naargelang het cijfer van de honderdsten al dan niet 5 bereikt. Het in artikel 21, eerste lid, 14°, vermelde bedrag, wordt afgerond tot de hogere of lagere euro naargelang het cijfer van de centen al dan niet 50 bereikt.
§ 2/1. In afwijking van paragraaf 2, eerste lid, wordt, wat de in artikel 132, eerste lid, en 133, eerste en derde lid vermelde bedragen van de toeslagen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2027 tot 2030 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 te delen door het gemiddelde van de indexcijfers van het jaar 1988;
2° voor de aanslagjaren 2031 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2028 en 2024.
```

### income-tax-code-art-178-income-2025 p-35fe62d13bfb088a5f4ecb37 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 4. In afwijking van § 2, eerste lid, zijn de in artikel 38, § 4, vermelde bedragen gekoppeld aan het gezondheidsindexcijfer van de maand december 2021. Op 1 januari van elk jaar worden de bedragen aangepast overeenkomstig de volgende formule: het basisbedrag wordt vermenigvuldigd met het gezondheidsindexcijfer van de maand september van het jaar voorafgaand aan het jaar tijdens welk het nieuwe bedrag van toepassing zal zijn en gedeeld door het gezondheidsindexcijfer van de maand december 2021.
Uiterlijk in de loop van de maand december van elk jaar worden de bedragen toepasselijk tijdens het volgende kalenderjaar in het Belgisch Staatsblad gepubliceerd. De Federale Overheidsdienst Financiën vermeldt die inlichting eveneens op zijn webstek.
```

### income-tax-code-art-178-income-2025 p-816dcd5123d3a79204813064 (cited by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 5. In afwijking van paragraaf 1, worden de volgende bedragen niet geïndexeerd:
1° de in artikel 38/1 vermelde bedragen;
2° het in artikel 53, 14°, vermelde bedrag;
2°/1 het in artikel 57, vierde lid, vermelde bedrag;
3° de bedragen van het brutodag- of uurloon bedoeld in artikel 67ter, § 1.
3°/1 de in de artikelen 134, § 3, tweede lid, en 145, tweede lid, bedoelde bedragen.
```

### income-tax-code-art-178-income-2025 p-998d265909a9a4c624dfb450 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 6. In afwijking van § 2, eerste lid, wordt het bedrag opgenomen in artikel 38, § 1, eerste lid, 24°, gekoppeld aan de gezondheidsindex van de maand november 2012, 119,95. Dit bedrag wordt op 1 januari van elk jaar aangepast volgens de volgende formule: het basisbedrag wordt vermenigvuldigd met de gezondheidsindex van de maand november van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn, en gedeeld door de gezondheidsindex van de maand november 2012. Het aldus berekende bedrag wordt op de hogere euro afgerond.
```

### income-tax-code-art-178-income-2026 p-fd51554872b45db48da56b40 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 4. In afwijking van § 2, eerste lid, zijn de in artikel 38, § 4, vermelde bedragen gekoppeld aan het gezondheidsindexcijfer van de maand december 2021. Op 1 januari van elk jaar worden de bedragen aangepast overeenkomstig de volgende formule: het basisbedrag wordt vermenigvuldigd met het gezondheidsindexcijfer van de maand september van het jaar voorafgaand aan het jaar tijdens welk het nieuwe bedrag van toepassing zal zijn en gedeeld door het gezondheidsindexcijfer van de maand december 2021.
Uiterlijk in de loop van de maand december van elk jaar worden de bedragen toepasselijk tijdens het volgende kalenderjaar in het Belgisch Staatsblad gepubliceerd. De Federale Overheidsdienst Financiën vermeldt die inlichting eveneens op zijn webstek.
```

### income-tax-code-art-178-income-2026 p-67579f9422672bf94956a2a7 (cited by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 5. In afwijking van paragraaf 1, worden de volgende bedragen niet geïndexeerd:
1° de in artikel 38/1 vermelde bedragen;
2° de in artikel 53, 14°, vermelde bedragen;
2°/1 het in artikel 57, vierde lid, vermelde bedrag;
3° (...)
3°/1 de in de artikelen 134, § 3, tweede lid, en 145, tweede lid, bedoelde bedragen.
4° de in de artikelen 96/2, eerste lid, 1°, 171, 2°, f), en 171, 9° tot 11°, bedoelde bedragen.
```

### income-tax-code-art-178-income-2026 p-4d60cf21129d221cdfd0e0fa (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 6. In afwijking van § 2, eerste lid, wordt het bedrag opgenomen in artikel 38, § 1, eerste lid, 24°, gekoppeld aan de gezondheidsindex van de maand november 2012, 119,95. Dit bedrag wordt op 1 januari van elk jaar aangepast volgens de volgende formule: het basisbedrag wordt vermenigvuldigd met de gezondheidsindex van de maand november van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn, en gedeeld door de gezondheidsindex van de maand november 2012. Het aldus berekende bedrag wordt op de hogere euro afgerond.
```

### fisconet-automatic-indexation-aj-2026 p-4591ba88d07092af0e49ed14 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2026 p-8a29e578759fe9b9f38cadd1 (cited by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 1,
1ste lid,
9°, c Vrijgesteld bedrag van de vergoedingen door de werkgever toegekend als terugbetaling of betaling van reiskosten van de woonplaats naar de plaats van tewerkstelling voor zover de werknemer, die aanspraak maakt op de forfaitaire beroepskosten, de verplaatsing maakt met een ander vervoermiddel dan het openbaar gemeenschappelijk vervoer of het georganiseerd gemeenschappelijk vervoer van personeelsleden: 250 500
Geïndexeerd bedrag - Aj. 2026 na eenmalige bevriezing 250 490
*Nieuwe specifieke indexeringsregel, voorzien door de wet van 18 december 2025 houdende diverse bepalingen (zie art. 178, § 3, derde lid, WIB 92: 1,9484)
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.540
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer: 0,177 0,36
- per belastbaar tijdperk: 1.795 3.610
17° Maximumbedrag per belastbaar tijdperk van de tussenkomsten van de werkgever in de door de werknemer betaalde aankoopprijs in nieuwe staat van een PC al dan niet met randapparatuur, internetaansluiting en internetabonnement: 550 1.110
Inkomensgrens: 21.600 43.410
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden):
*Gewijzigd bij de wet van 18 december 2025 houdende diverse bepalingen 8.955 18.000
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 840
```

### fisconet-automatic-indexation-aj-2026 p-d2db1b50ed3d7f50825df1ca (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.540
7.450 14.970
12.400 24.920
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 5.930
Bezoldigingen van bedrijfsleiders: 1.555,50 3.130
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.210
```

### fisconet-automatic-indexation-aj-2027 p-909059acb16fef56bcf922da (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2027 p-12bb1b8457a9f93db05595e8 (cited by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
§ 1,
1ste lid,
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.720
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer (cf. artikel 19/1, KB/WIB 92): 0,178 0,37
- per belastbaar tijdperk: 1.795 3.700
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden): 8.955 18.440
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 860
```

### fisconet-automatic-indexation-aj-2027 p-a4902f63c0f6fbe86f680de8 (context by lk-1432d764-b871-4951-bc0c-cfbbad39655a)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.720
7.450 15.340
12.400 25.530
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 6.070
Bezoldigingen van bedrijfsleiders: 1.555,50 3.200
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.340
```

### flexi-job-amendment-act-2026-06-28 p-23d487de412d810ad27df5f7 (context by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d)

```text
Art. 2. In artikel 1ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, ingevoegd bij de wet van 16 november 2015 en gewijzigd bij de wet van 25 december 2017, worden de woorden "die ressorteren onder een van de paritaire comités of onder het Waarborg- en Sociaal Fonds als bedoeld in artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken en" vervangen door de woorden "bedoeld in artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken".
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### flexi-job-amendment-act-2026-06-28 p-79157afd5e9b7db46ba5f6a2 (cited by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 3. In artikel 38, § 1, eerste lid, 29°, Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 18 december 2025, worden de woorden "eerste tot vijfde lid," opgeheven.
```

### flexi-job-amendment-act-2026-06-28 p-6d63e52d6e4c10e7e1cdb7e3 (cited by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn."
HOOFDSTUK 4. - Wijzigingen van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (cited by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### flexi-job-amendment-act-2026-06-28 p-d8bf1fc0357583b71a5cc000 (context by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Art. 15. In afwijking van de nadere regels voor toelating en uitsluiting uit het toepassingsgebied, bepaald bij artikel 2, § 2 tot en met 6, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, zoals gewijzigd bij de huidige wet, kan de Koning, bij in Ministerraad overlegd besluit en tot uiterlijk 31 augustus 2026:
1° gedeeltelijke toelatingen zoals ze voorkwamen in het koninklijk besluit van 18 april 2024 tot uitvoering van artikel 2, §§ 1 en 2, van de voormelde wet van 16 november 2015, met betrekking tot het toepassingsgebied van de flexi-jobs, wijzigen in gedeeltelijke uitsluitingen van sectorale activiteiten die niet onder deze gedeeltelijke toelatingen vielen;
2° gehele of gedeeltelijke uitsluitingen zoals ze voorkwamen in hetzelfde besluit behouden.
```

### flexi-job-amendment-act-2026-06-28 p-c6f5a0242ba0c52a62d3e73c (context by lk-fbaf06b9-8d18-4f0c-8c5a-999a575ee15d, lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:
"Art. 2. § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de bevoegde ministers van de federale of gefedereerde entiteiten. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld in het onderhandelingscomité, dat opgericht werd in uitvoering van Titel III van het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of, voor het geval van de autonome overheidsbedrijven, bedoeld in artikel 1, § 4, 1°, 3° en 4° van de voormelde wet van 21 maart 1991, de paritaire comités in uitvoering van artikel 30 van dezelfde wet of, voor het geval van de NMBS, Infrabel en HR Rail, de Nationale Paritaire Commissie, bedoeld in artikel 115 van de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.
§ 4. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 2, van de voormelde wet van 19 december 1974, kan de voor deze werknemers en werkgevers bevoegde bestuursmacht vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van deze bevoegde bestuursmacht. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld overeenkomstig de regels en procedures voorgeschreven in de toepasselijke regeling van de betrekkingen tussen deze overheid en de vakbonden van haar personeel.
§ 5. De vraag tot uitsluiting of toelating bedoeld in voorgaande paragrafen wordt uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.
§ 6. Onder een gehele of gedeeltelijke uitsluiting of toelating naar de bedrijfstak van werknemers en werkgevers die ressorteren onder de openbare instellingen en diensten met als NACE-code 86.101, 86.102, 86.103, 86.104, 86.109, 86.210, 86.910, 86.920, 86.931, 86.932, 86.933, 86.939, 86.940, 86.951, 86.952, 86.959, 86.991, 86.993, 86.994, 86.995, 86.996, 86.999, 87.101, 87.109, 87.201, 87.202, 87.203, 87.204, 87.205, 87.209, 87.301, 87.302, 87.303, 87.304, 87.309, 87.991, 87.992, 87.999, 88.101, 88.102, 88.103, 88.104, 88.105, 88.106, 88.109, 88.911, 88.912, 88.919, 88.991, 88.992, 88.994 en 88.999, of onder de paritaire comités voor de Gezondheidsinrichtingen en -diensten (PC 330), voor de Vlaamse welzijns- en gezondheidssector (PC 331) of voor de Franstalige en Duitstalige welzijns- en gezondheidssector (PC 332), wordt verstaan het uitsluiten of toelaten van een gehele bedrijfstak, van een deel van een bedrijfstak of van een proportioneel deel van het totale arbeidsvolume bij een werkgever binnen de bedrijfstak.
§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs.
§ 8. Het geheel of gedeeltelijk uitsluiten of het geheel of gedeeltelijke opnieuw toelaten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE-codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepa
[... 238 more characters]
```

### programme-act-2023-12-22 p-7e0263a4951bd59815820056 (context by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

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
Dossiernummer : 2023122206
Naar boven
Naar boven
```

### programme-act-2023-12-22 p-211107564e0fbc6000025f15 (cited by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
Titel
2023048600
22 DECEMBER 2023. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-12-2023 en tekstbijwerking tot 02-07-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 december 2023
Nummer: 2023048600
bladzijde: 123984
Dossiernummer: 2023-12-22/06
Inwerkingtreding :
30 januari 2023
1 juli 2023
1 januari 2024
8 januari 2024
6 februari 2024
1 januari 2025
onbepaald
Erratum :Publicatie van 9 januari 2024, nummer 2024200040, bladzijde 3335 beeld van de officiële publicatie
Erratum: Publicatie van 9 januari 2024, nummer 2024002829, bladzijde 39883 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2015003277 2015003508 2020044541 2021043403 2005022392 2013204390 2022032171 2019206087 1948092002 1997003241 1970072012 1939113002 1981001048 2000022052 1927030201 2004022376 2006022888 1978070303 1969062710 2015205102 2017202167 1953040302 2010A09589 2017012146 2002021488 1967072702 2004021170
```

### programme-act-2023-12-22 p-f3417b297e75d58c3d33c75b (context by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### chamber-doc-53-3053-001 p-3b3a16ab485cd2381dbee298 (context by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
En principe, il est possible de modifier dans la loi du Het is in beginsel mogelijk de nog niet in werking getreden
27 décembre 2012 les dispositions modificatives qui ne sont wijzigingsbepalingen in de wet van 27 december 2012 te
pas encore entrées en vigueur. Ce procédé est toutefois wijzigen. Deze werkwijze is evenwel af te raden3. Het ver-
déconseillé 3. Par contre, il est recommandé de formuler de dient integendeel aanbeveling nieuwe wijzigingsbepalingen
nouvelles dispositions modificatives insérant directement le te formuleren, waarbij de nieuwe, volledige en aangepaste
nouveau texte complet et adapté des articles à insérer dans tekst van de in te voegen artikelen rechtstreeks in de wet van
la loi du 4 août 1996 4. 4 augustus 1996 wordt ingevoegd4.
2 2
Et non la loi du “27 december 2013”, ainsi qu’il est mentionné Niet de wet van “27 december 2013”, zoals wordt vermeld in de
dans le texte néerlandais de la phrase liminaire de l’article 10 Nederlandse tekst van de inleidende zin van artikel 10 van het
du projet. ontwerp.
3 3
D’autant plus qu’il créerait la confusion quant à la portée de la Te meer omdat daardoor onduidelijkheid zou ontstaan over
délégation prévue à l’article 13 de la loi du 27 décembre 2012. de reikwijdte van de machtiging in artikel 13 van de wet van
27 december 2012.
4 4
Principes de technique législative. Guide de rédaction des textes Beginselen van de wetgevingstechniek. Handleiding voor het
législatifs et réglementaires, Conseil d’État, 2008, recomman- opstellen van wetgevende en reglementaire teksten, Raad van
dations nos 129-130, à consulter sur le site internet du Conseil State, 2008, aanbeveling nrs. 129-130, te raadplegen op de
d’État (www.conseildetat.be). internetsite van de Raad van State (www.raadvanstate.be).
```

### chamber-doc-53-3053-001 p-5228e9a049f43158f2905aa7 (cited by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 29
Le texte du projet devra dès lors être remanié en ce sens De tekst van het ontwerp moet aldus in die zin worden
qu’il abroge les dispositions correspondantes dans la loi herwerkt, dat de overeenkomstige bepalingen in de wet van
du 27 décembre 2012, qu’il insère les articles 31bis, 31ter, 27 december 2012 worden opgeheven, dat de artikelen 31bis,
31sexies et 31septies, adaptés, dans la loi du 4 août 1996, 31ter, 31sexies en 31septies in hun aangepaste vorm worden
et qu’il habilite le Roi à fixer l’entrée en vigueur des articles ingevoegd in de wet van 4 augustus 1996, en dat de Koning
ainsi conçus. gemachtigd wordt om de inwerkingtreding van de aldus ont-
worpen artikelen te bepalen.
Si l’intention des auteurs du projet est de faire entrer en vi- Indien het de bedoeling is van de stellers van het ontwerp
gueur les modifications envisagées conformément aux règles om de voorgenomen wijzigingen overeenkomstig de gebrui-
usuelles 5 (ainsi qu’il pourrait se déduire de l’absence d’une kelijke regels5 in werking te laten treden (zoals afgeleid zou
disposition particulière en la matière dans le projet soumis kunnen worden uit het ontbreken van een bijzondere bepaling
pour avis), cette dernière délégation au Roi doit être omise. ter zake in het om advies voorgelegde ontwerp), moet deze
laatste machtiging aan de Koning niet worden opgenomen.
Le greffier, Le président, De griffier, De voorzitter,
M. VERSCHRAEGHEN M. VAN DAMME M. VERSCHRAEGHEN M. VAN DAMME
5 5
À savoir le dixième jour après celui de leur publication (article 4, Zijnde vanaf de tiende dag na die van hun bekendmaking (artikel
alinéa 2, de la loi du 31 mai 1961 ‘relative à l’emploi des langues 4, tweede lid, van de wet van 31 mei 1961 ‘betreffende het gebruik
```

### chamber-doc-53-3053-001 p-8d38269f413a698f5f26ffd9 (context by lk-8508781a-ca0b-4a1d-9279-f8850fd6a3f3)

```text
en matière législative, à la présentation, à la publication et à der talen in wetgevingszaken, het opmaken, bekendmaken en in
l’entrée en vigueur des textes légaux et réglementaires’). werking treden van wetten en verordeningen’).
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
30 DOC 53 3053/001
PROJET DE LOI WETSONTWERP
PHILIPPE, ROI DES BELGES, FILIP, KONING DER BELGEN,
À tous, présents et à venir, Aan allen die nu zijn en hierna wezen zullen,
SALUT. ONZE GROET.
Sur la proposition de la ministre des Affaires sociales Op de voordracht van de minister van Sociale Zaken
et de la ministre de l’Emploi, en de minister van Werk,
NOUS AVONS ARRÊTÉ ET ARRÊTONS: HEBBEN WIJ BESLOTEN EN BESLUITEN WIJ:
La ministre des Affaires sociales et la ministre de De minister van Sociale Zaken en de minister van
l’Emploi sont chargées de présenter en notre nom aux Werk zijn ermee belast het ontwerp van wet, waarvan
Chambres législatives et de déposer à la Chambre des de tekst hierna volgt, in onze naam aan de Wetgevende
représentants le projet de loi dont la teneur suit: Kamers voor te leggen en bij de Kamer van volksverte-
genwoordigers in te dienen:
CHAPITRE I HOOFDSTUK I
Disposition générale Algemene bepaling
```

### flemish-vlarema-2012 p-1ccaf0bb6ceba0a3aa4a9fcc (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
§2. De sectorraad bestaat uit twee comités:
1° het technisch comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 6°. Dit technisch comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 1° en 2°, van het Materialendecreet;
2° het algemeen comité, samengesteld door de partijen, vermeld in paragraaf 1, punt 1° tot en met 7°. Het algemeen comité geeft niet-bindend advies als vermeld in artikel 33/17, tweede lid, punt 3°, van het Materialendecreet.
```

### flemish-vlarema-2012 p-5c62fef5512df8eed5efd084 (cited by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant. De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent. De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen.
Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken.
```

### flemish-vlarema-2012 p-2066c36fb08e4da78d182688 (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen.
In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen. De OVAM baseert zich daarbij op de informatie die de inzamelaar, handelaar of makelaar aanlevert en die de performantie aantoont.
```

### flemish-vlarema-2012 p-5d392e55afefc577de29198d (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
§ 2. De volgende actoren kunnen lees- en schrijfrecht krijgen tot de databank asbestinventarisatie:
1° persoonsgecertificeerd asbestdeskundige inventarisatie voor de asbestinventarissen waarvoor zijn bedrijf een formele opdracht tot aanmaak of actualisatie heeft ontvangen van de eigenaar;
2° een medewerker of auditeur die is aangesteld door de erkende certificatie-instelling asbest voor de asbestinventarissen van de bij haar aangesloten certificaathouders en de daartoe behorende persoonsgecertificeerde asbestdeskundige inventarisatie;
3° een medewerker van de OVAM die is aangesteld door de leidend ambtenaar van de OVAM.
De minister werkt de verdere regels over het toegangsbeheer en de mogelijke aanpassing van de lees- en schrijfrechten minstens na sanctionering van de certificatie instelling asbest, vermeld in artikel 5.4.8, eerste lid, 5° van de databank asbestinventarisatie, vermeld in § 1 en § 2, uit in het certificatiereglement.
```

### flemish-vlarema-2012 p-882e66e082e820c47e4f227a (cited by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
Deze afdeling bevat voorwaarden die vervuld moeten zijn bij het inzamelen, handelen en makelen, alsook het behandelen en verwerken van bedrijfsrestafval.
Deze afdeling is evenwel niet van toepassing als voldaan is aan al de volgende voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld via de gemeentelijke inzamelkanalen voor het huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
Deze afdeling is ook niet van toepassing op risicohoudend en niet-risicohoudend medisch afval.
Deze afdeling is ook niet van toepassing op bedrijfsrestafval dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd moet worden zonder verdere bewerkingen.
Deze afdeling is niet van toepassing op bedrijfsrestafval afkomstig van schepen.
Deze afdeling is niet van toepassing op afvalstoffen die niet voldoen aan de definitie van bedrijfsrestafval op het moment dat de afvalstoffen worden ingezameld bij de eerste afvalstoffenproducent, en die door bewerkingen erop pas later in de keten aan de definitie van bedrijfsrestafval voldoen.
Deze afdeling is niet van toepassing op zwerfvuil dat ontstaat en wordt opgeruimd op vrij toegankelijke openbare domeinen die beheerd worden voor of door provinciebesturen, de Vlaamse Milieumaatschappij, het Agentschap voor Natuur en Bos, het Agentschap Wegen en Verkeer en De Vlaamse Waterweg of op openbare havendomeinen, steeds op voorwaarde dat het zwerfvuil als een aparte fractie wordt ingezameld.
```

### flemish-vlarema-2012 p-10b72ef9e354bb6d80be1779 (context by lk-88147880-ccd9-447b-82e2-8ff8381faf51)

```text
Deze afdeling is niet van toepassing op dierlijke bijproducten als vermeld in het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgeleide producten, met uitzondering van artikel 6.1.1.4, eerste lid, 2° en vijfde lid, artikel 6.1.1.5, artikel 6.1.1.6, § 2, artikel 6.1.2.1, § 1, artikel 6.1.2.2 tot en met artikel 6.1.2.4, artikel 6.1.3.1, eerste en tweede lid, artikel 6.1.3.2 tot en met artikel 6.1.4.1.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (context by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

### flemish-vlarema-2012 p-f07e82666a72812b2b1b324e (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.
De toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd.
```

### flemish-vlarema-2012 p-19ec794cb831d3552f859dba (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
§ 2. Voor pcb's of pcb-houdende apparaten voor eindverwerking door een daartoe vergunde inrichting in ontvangst worden genomen, worden alle nodige voorzorgsmaatregelen getroffen om elk brandgevaar te vermijden. Daartoe worden de pcb's gescheiden gehouden van brandbare stoffen.
```

### flemish-vlarema-2012 p-eb120c53ae92144f4734e27e (cited by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
De volgende activiteiten zijn verboden :
1° het scheiden van pcb's van andere stoffen met het oog op het hergebruik van de pcb's;
2° het verbranden van pcb's of gebruikte pcb's op schepen.
```

### flemish-vlarema-2012 p-c8d54c48a933c041df3713af (context by lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4)

```text
De OVAM stuurt aan de verschillende overheden die belast zijn met de bescherming van het leefmilieu, de bescherming van de veiligheid van de werknemers en van de bevolking, op verzoek, een afschrift of een gedeeltelijk afschrift van de inventarissen, vermeld in artikel 5.2.8.1, eerste lid. De verstrekte gegevens kunnen alleen worden aangewend voor het doel waarvoor ze werden aangevraagd.
```

