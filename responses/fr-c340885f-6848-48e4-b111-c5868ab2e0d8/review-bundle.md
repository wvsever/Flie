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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.4,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-622618cf-97fb-4d5e-b9db-db3b70180f4e

- inputSha256: `9761461e4f12d435d7a52c6830839b8b70181de151cf13523538ceef504fd5f0`
- dependencyDigests: `{"lk-676e66a6-df99-446e-a5c8-c0caf9c35014": "9004ea678353fb0210ecea0953bad1253d5b2e099d1b46cb87af38668e744154"}`
- passages: civil-code-book-5-obligations-2022/p-b50195357177fbe0143de91a (context), civil-code-book-5-obligations-2022/p-0e1d116b7b0962fd599867c3 (cited), civil-code-book-5-obligations-2022/p-aceaf750f8e1b9fa23bd2f08 (context), civil-code-book-6-extracontractual-liability-2024/p-7e465b41470976b162b4a01c (context), civil-code-book-6-extracontractual-liability-2024/p-c0ad24671392490c6b2e83af (cited), civil-code-book-6-extracontractual-liability-2024/p-006c6ab287dc31326ad37f89 (context), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), civil-code-book-5-obligations-2022/p-356db569d390f66ddf77b491 (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (cited), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-622618cf-97fb-4d5e-b9db-db3b70180f4e","kind":"obligation","title":"Full repair of damage for attributable non-performance (Civil Code art. 5.237): the debtor owes full repair of the loss suffered by the creditor, in kind or in money; Book 6 (extra-contractual liability) applies by analogy unless its nature and purpose are incompatible (wording in force from 1 January 2025; before, old Civil Code arts. 1382 to 1386bis applied by analogy)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0e1d116b7b0962fd599867c3","quote":"Bij toerekenbare niet-nakoming is de schuldenaar gehouden tot het integraal herstel van de door de schuldeiser geleden schade, hetzij in natura, hetzij in geld."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0e1d116b7b0962fd599867c3","quote":"[1 Boek 6 is]1 van overeenkomstige toepassing, tenzij [1 zijn]1 aard en strekking hiermee onverenigbaar is."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0e1d116b7b0962fd599867c3","quote":"(1)<W 2024-02-07/18, art. 5, 003; Inwerkingtreding : 01-01-2025>"},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c0ad24671392490c6b2e83af","quote":"de woorden \"De artikelen 1382 tot 1386bis van het oud Burgerlijk Wetboek zijn\" worden vervangen door de woorden \"Boek 6 is\";"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"dienen te worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e14","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"The debtor of an obligation whose non-performance is attributable to it.","evidenceIds":["e1"]},"action":{"text":"Fully repairs the damage suffered by the creditor, either in kind or in money.","evidenceIds":["e1"]},"conditions":[{"text":"Book 6 of the Civil Code applies by analogy, unless its nature and purpose are incompatible with this.","evidenceIds":["e2"]},{"text":"The creditor's claim for damages must be preceded by a notice of default in accordance with arts. 5.231 to 5.233 (art. 5.224, third paragraph; stated in lk-676e66a6-df99-446e-a5c8-c0caf9c35014).","evidenceIds":["e8"]}],"timing":[{"text":"The reference to Book 6 was inserted by art. 5 of the Act of 7 February 2024 with effect from 1 January 2025; it replaced a reference to old Civil Code arts. 1382 to 1386bis.","evidenceIds":["e3","e4","e7"]},{"text":"Art. 44 of the Act of 7 February 2024: Book 6 applies to facts that may give rise to liability occurring after its entry into force, and not to the future effects of facts that occurred before it. How this transitional rule bears on the analogous application in contract was not researched.","evidenceIds":["e5","e6"]},{"text":"Transition (art. 64 and 65 of the Act of 28 April 2022, in force 1 January 2023): Book 5 applies to legal acts and facts that took place after its entry into force; unless the parties agreed otherwise, the previous rules (old Civil Code) keep applying to the future effects of legal acts and facts that took place before it, and to later legal acts and facts concerning an obligation that arose from such an earlier act or fact.","evidenceIds":["e9","e10","e11","e12","e13","e14"]}],"limitations":["Split in LR5 from lk-1590aa2c-e766-4598-9c57-77c7824d1bd4; passage p-0e1d116b7b0962fd599867c3 (art. 5.237), with arts. 5 and 44 and the header of the Act of 7 February 2024 (civil-code-book-6-extracontractual-liability-2024), art. 5.224, third paragraph, and arts. 64-65 and the header of the Act of 28 April 2022.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023; text updated to 1 July 2024). The archived change list names the Act of 22 July 2026 (arts. 5.11, 5.74, 5.80, 5.89, 5.160), the Act of 7 February 2024 (arts. 5.89, 5.127, 5.237) and the Act of 30 July 2022 (arts. 5.211, 5.245); art. 5.237 is amended only by the Act of 7 February 2024, which the archived text shows, so the archived wording is taken as current on 16 December 2026. Not the Official Gazette text. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Art. 5.86 sends the contractual claim for full repair to arts. 5.237-5.238, with repair in kind possible by substitution of the debtor (art. 5.85). The creditor's duty to mitigate is a separate successor (lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67). Foreseeability limits, penalty clauses and exemption clauses (other Book 5 articles) and the content of Book 6 were not read for this record.","Special rules for particular contracts (art. 5.13; for works contracts the old Civil Code arts. 1787-1799 and, from 1 September 2027, Book 7 of the Civil Code under the Act of 22 July 2026) and public procurement rules can derogate; they were not researched for this record.","For Flie: dated photos, notes and costs recorded on a site are evidence the office may need; Flie keeps them but does not assess damages.","LR5 improvement 2026-12-16: split from the compound record lk-1590aa2c-e766-4598-9c57-77c7824d1bd4, which two blind Opus initial reviews (run-lr5-opus-w8-1d8c-a and -b, package lp-1d8cd4ec5ac772338266a8b5) found to combine independently amendable rules; this record states only the debtor's duty of full repair under art. 5.237; the incompatibility proviso is now quoted in full. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1590aa2c-e766-4598-9c57-77c7824d1bd4","evidenceIds":["e1"],"note":"Atomic successor: art. 5.237 (full repair by the debtor)."},{"type":"DEPENDS_ON","target":"lk-676e66a6-df99-446e-a5c8-c0caf9c35014","evidenceIds":["e8"],"note":"Damages require a prior notice of default under arts. 5.231 to 5.233."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3","e7"],"note":"The Act of 7 February 2024 with Book 6 of the Civil Code applies from 1 January 2025 and changed the Book 5 article relied on from the same date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581

- inputSha256: `61f7dc1eb1aedcfa6c7d39e500b8813d741c7ce9c80e6b9c03d89ddf0b306854`
- dependencyDigests: `{"lk-676e66a6-df99-446e-a5c8-c0caf9c35014": "9004ea678353fb0210ecea0953bad1253d5b2e099d1b46cb87af38668e744154"}`
- passages: civil-code-book-5-obligations-2022/p-8d0c6e33f5ef86d2fde1602a (context), civil-code-book-5-obligations-2022/p-a2b48fde1659ebd30c5479dc (cited), civil-code-book-5-obligations-2022/p-62d8be5430205c37570fd38a (context), civil-code-book-5-obligations-2022/p-356db569d390f66ddf77b491 (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (cited), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581","kind":"obligation","title":"Right to claim performance in kind in court (Civil Code art. 5.234): the creditor may claim performance of the owed performance in court unless that would be impossible or abusive; save cases laid down by law, a judgment not for payment of a sum of money cannot be enforced if it necessarily involves coercion of the debtor's person or is contrary to human dignity","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-a2b48fde1659ebd30c5479dc","quote":"De schuldeiser heeft het recht om de uitvoering van de verschuldigde prestatie in rechte te vorderen, tenzij dit onmogelijk of abusief zou zijn."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-a2b48fde1659ebd30c5479dc","quote":"Behoudens de gevallen die de wet bepaalt, kan een veroordeling die niet strekt tot betaling van een geldsom niet worden ten uitvoer gelegd indien zij noodzakelijk gepaard gaat met de uitoefening van dwang op de persoon van de schuldenaar of indien zij in strijd is met de menselijke waardigheid."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"dienen te worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"A creditor of an obligation that is not performed.","evidenceIds":["e1"]},"action":{"text":"May claim performance of the owed performance in court.","evidenceIds":["e1"]},"conditions":[{"text":"The claim for performance in kind must be preceded by a notice of default in accordance with arts. 5.231 to 5.233 (art. 5.224, third paragraph; stated in lk-676e66a6-df99-446e-a5c8-c0caf9c35014).","evidenceIds":["e3"]}],"exceptions":[{"text":"Not where performance in kind would be impossible or abusive.","evidenceIds":["e1"]},{"text":"Save cases laid down by law, a judgment that is not for payment of a sum of money cannot be enforced if it necessarily involves coercion of the debtor's person or is contrary to human dignity.","evidenceIds":["e2"]}],"timing":[{"text":"Transition (art. 64 and 65 of the Act of 28 April 2022, in force 1 January 2023): Book 5 applies to legal acts and facts that took place after its entry into force; unless the parties agreed otherwise, the previous rules (old Civil Code) keep applying to the future effects of legal acts and facts that took place before it, and to later legal acts and facts concerning an obligation that arose from such an earlier act or fact.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Split in LR5 from lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; passage p-a2b48fde1659ebd30c5479dc (art. 5.234), with art. 5.224, third paragraph, and arts. 64-65 and the header of the Act of 28 April 2022.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023; text updated to 1 July 2024). The archived change list names the Act of 22 July 2026 (arts. 5.11, 5.74, 5.80, 5.89, 5.160), the Act of 7 February 2024 (arts. 5.89, 5.127, 5.237) and the Act of 30 July 2022 (arts. 5.211, 5.245); arts. 5.224 and 5.234 are not among them, so the archived wording is taken as current on 16 December 2026. Not the Official Gazette text. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Art. 5.84 sends the contractual right to performance in kind to arts. 5.234 to 5.236. Art. 5.235 (court authorisation to have the work done by the creditor or a third party at the debtor's cost, undoing what was done in breach, provisional amount) and art. 5.236 (court decision standing in for a decision or deed) were read as context and are not claimed here. What is 'abusive' and which cases of law allow coercion were not researched.","Special rules for particular contracts (art. 5.13; for works contracts the old Civil Code arts. 1787-1799 and, from 1 September 2027, Book 7 of the Civil Code under the Act of 22 July 2026) and public procurement rules can derogate; they were not researched for this record.","For Flie: no automated consequence; a court claim is the office's decision with its advisers.","LR5 improvement 2026-12-16: split from the compound record lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef, which two blind Opus initial reviews (run-lr5-opus-w8-1d8c-a and -b, package lp-1d8cd4ec5ac772338266a8b5) found to combine independently amendable rules; this record states only art. 5.234 (claim for performance in kind in court and the limit on enforcement by coercion of the person). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef","evidenceIds":["e1"],"note":"Atomic successor: art. 5.234 (performance in kind in court)."},{"type":"DEPENDS_ON","target":"lk-676e66a6-df99-446e-a5c8-c0caf9c35014","evidenceIds":["e3"],"note":"Performance in kind requires a prior notice of default under arts. 5.231 to 5.233."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"The Act of 28 April 2022 with Book 5 of the Civil Code applies from 1 January 2023. Older contracts may still follow the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67

- inputSha256: `033b9eb05cba7cb6fc080653863e4beb6e60e57a351e70c09358e1b672373eb5`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-0e1d116b7b0962fd599867c3 (context), civil-code-book-5-obligations-2022/p-aceaf750f8e1b9fa23bd2f08 (cited), civil-code-book-5-obligations-2022/p-e855560933a90dee4018f909 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67","kind":"obligation","title":"Creditor's duty to mitigate (Civil Code art. 5.238): the creditor must take reasonable measures to prevent and limit the harmful consequences of the non-performance; the reasonable costs of those measures can be recovered from the debtor, and damage resulting from failing to take them is borne by the creditor","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-aceaf750f8e1b9fa23bd2f08","quote":"De schuldeiser dient redelijke maatregelen te treffen om de schadelijke gevolgen van de niet-nakoming te voorkomen en te beperken."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-aceaf750f8e1b9fa23bd2f08","quote":"De redelijke kosten die hieraan werden besteed, kunnen worden verhaald op de schuldenaar."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-aceaf750f8e1b9fa23bd2f08","quote":"Laat de schuldeiser na deze maatregelen te nemen, dan komt de schade die hieruit voortvloeit voor zijn rekening."},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"The creditor of an obligation that is not performed.","evidenceIds":["e1"]},"action":{"text":"Takes reasonable measures to prevent and limit the harmful consequences of the non-performance; may recover the reasonable costs spent on them from the debtor; if it fails to take them, the damage resulting from that failure is for its own account.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"There is a non-performance with harmful consequences for the creditor.","evidenceIds":["e1"]}],"timing":[{"text":"Transition (art. 64 and 65 of the Act of 28 April 2022, in force 1 January 2023): Book 5 applies to legal acts and facts that took place after its entry into force; unless the parties agreed otherwise, the previous rules (old Civil Code) keep applying to the future effects of legal acts and facts that took place before it, and to later legal acts and facts concerning an obligation that arose from such an earlier act or fact.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Split in LR5 from lk-1590aa2c-e766-4598-9c57-77c7824d1bd4; passage p-aceaf750f8e1b9fa23bd2f08 (art. 5.238), with arts. 64-65 and the header of the Act of 28 April 2022.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023; text updated to 1 July 2024). The archived change list names the Act of 22 July 2026 (arts. 5.11, 5.74, 5.80, 5.89, 5.160), the Act of 7 February 2024 (arts. 5.89, 5.127, 5.237) and the Act of 30 July 2022 (arts. 5.211, 5.245); art. 5.238 is not among them, so the archived wording is taken as current on 16 December 2026. Not the Official Gazette text. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Cost recovery and the consequence of failing to mitigate are stated in the action as consequences of the duty, not as conditions or exceptions. The debtor's duty of full repair is a separate successor (lk-622618cf-97fb-4d5e-b9db-db3b70180f4e). What is 'reasonable' was not researched.","Special rules for particular contracts (art. 5.13; for works contracts the old Civil Code arts. 1787-1799 and, from 1 September 2027, Book 7 of the Civil Code under the Act of 22 July 2026) and public procurement rules can derogate; they were not researched for this record.","For Flie: dated photos, notes and costs of emergency measures on a site (for example making a site safe after a partner's failure) are evidence the office may need; Flie keeps them but does not decide what was reasonable or recoverable.","LR5 improvement 2026-12-16: split from the compound record lk-1590aa2c-e766-4598-9c57-77c7824d1bd4, which two blind Opus initial reviews (run-lr5-opus-w8-1d8c-a and -b, package lp-1d8cd4ec5ac772338266a8b5) found to combine independently amendable rules; this record states only the creditor's duty to mitigate under art. 5.238, with cost recovery and the consequence of failure kept out of conditions and exceptions as a reviewer asked. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1590aa2c-e766-4598-9c57-77c7824d1bd4","evidenceIds":["e1"],"note":"Atomic successor: art. 5.238 (duty to mitigate)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"The Act of 28 April 2022 with Book 5 of the Civil Code applies from 1 January 2023. Older contracts may still follow the earlier law."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6

- inputSha256: `31139cc8136ee1f5eb48b3df5c1a916042e13e79d73beb3ad6e9890906acd620`
- dependencyDigests: `{}`
- passages: civil-code-book-8-evidence-2019/p-53d84d6230505a26a16c1ac1 (context), civil-code-book-8-evidence-2019/p-dec1a974420223aa3997ce06 (cited), civil-code-book-8-evidence-2019/p-c5a3ce58da1abd2eab0ae31c (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (context), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (cited), economic-law-code-2013/p-6665efdb0307821166abeb74 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-9bd0344149a80c42a35d1aa2 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bdf6fbf114d9c4903923cb55 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-5633d846bcb22c45b34c3585 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bf5c0c574b6fc2107119ca36 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bfcbf714b305cd30f6ed95c0 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-8b537aa1944dc6bd1a3b1ba9 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6","kind":"definition","title":"Civil Code Book 8 art. 8.25: a copy made by a qualified electronic archiving service (Code of Economic Law Book XII title 2) has the same evidential value as the private writing; other copies are only a factual presumption or beginning of proof","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"Het afschrift dat gemaakt werd door middel van een gekwalificeerde elektronische archiveringsdienst conform boek XII, titel 2, van het Wetboek van economisch recht heeft dezelfde wettelijke bewijswaarde als het onderhandse geschrift"},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"verondersteld wordt een getrouwe en duurzame kopie te zijn. De overlegging van het origineel wordt niet vereist."},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"vormt in alle andere gevallen het afschrift een feitelijk vermoeden of in voorkomend geval een begin van bewijs door geschrift"},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"Indien het origineel nog bestaat, kan de overlegging ervan altijd worden gevorderd."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-05679021c8c8cf0f052094e5","quote":"elektronische archiveringsdienst : vertrouwensdienst ter aanvulling van de diensten bedoeld in artikel 3, paragraaf 16, van verordening 910/2014, die bestaat in het bewaren van elektronische gegevens of het digitaliseren van papieren documenten"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-05679021c8c8cf0f052094e5","quote":"gekwalificeerde elektronische archiveringsdienst : elektronische archiveringsdienst verleend door een gekwalificeerde vertrouwensdienstverlener"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-05679021c8c8cf0f052094e5","quote":"of die voor eigen rekening wordt uitgebaat door een openbare instantie of een natuurlijke persoon of rechtspersoon die zich houdt aan de bepalingen van dezelfde titel en dezelfde bijlage met uitzondering van de bepalingen onder e), i), j) en k);"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bdf6fbf114d9c4903923cb55","quote":"een elektronische archiveringsdienst die wordt verstrekt door een verlener van gekwalificeerde vertrouwensdiensten en die voldoet aan de eisen die zijn vastgelegd in artikel 45 undecies;"},{"id":"e9","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bfcbf714b305cd30f6ed95c0","quote":"worden niet ontzegd louter op grond van het feit dat ze elektronisch zijn of niet bewaard zijn via een gekwalificeerde elektronische archiveringsdienst."},{"id":"e10","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bfcbf714b305cd30f6ed95c0","quote":"Voor via een gekwalificeerde elektronische archiveringsdienst bewaarde elektronische gegevens en elektronische documenten geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens"},{"id":"e11","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"Het gewaarmerkt afschrift dat gemaakt werd overeenkomstig artikel 1, vierde lid, van de wet van 16 maart 1803 op het notarisambt of overeenkomstig artikel 126 van de nieuwe gemeentewet heeft dezelfde wettelijke bewijswaarde als het geschrift waarvan het, tot betichting van valsheid, verondersteld wordt een getrouwe en duurzame kopie te zijn."},{"id":"e12","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-dec1a974420223aa3997ce06","quote":"(1)<W 2024-03-28/60, art. 44, 002; Inwerkingtreding : 08-04-2024>"},{"id":"e13","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"},{"id":"e14","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024"},{"id":"e15","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"A party producing a copy of a private writing as evidence (for Flie: a company relying on digitised or archived documents such as signed forms or photos of paper documents).","evidenceIds":["e1","e3"]},"action":{"text":"A copy made through a qualified electronic archiving service has the same legal evidential value as the private writing it is presumed, until proven otherwise, to copy faithfully and durably, without the original having to be produced; in all other cases, unless the law provides otherwise, a copy is a factual presumption or a beginning of proof in writing.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A qualified electronic archiving service is an electronic archiving service (storing electronic data or digitising paper documents) provided by a qualified trust service provider complying with Book XII title 2 and annex I, or operated for own account by a public body, natural or legal person complying with the same title and annex with the exception of the provisions under e), i), j) and k).","evidenceIds":["e5","e6","e7"]},{"text":"The eIDAS Regulation as amended by Regulation (EU) 2024/1183 now also defines a qualified electronic archiving service at EU level (provided by a qualified trust service provider meeting art. 45 undecies): data it keeps are presumed intact and of correct origin, and data kept by any other electronic archiving service may not be denied legal effect or admissibility solely because they are electronic or not kept by a qualified service.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"If the original still exists, its production can always be demanded for copies that are not made by a qualified service.","evidenceIds":["e4"]},{"text":"A certified copy made under art. 1, fourth paragraph, of the Notaries Act of 16 March 1803 or art. 126 of the New Municipal Act also has the same legal evidential value as the writing, of which it is presumed a faithful and durable copy until a forgery claim; this paragraph was inserted by the Act of 28 March 2024, in force 8 April 2024 (amendment note 1). “In all other cases” in the action therefore means copies that are neither such certified copies nor made by a qualified archiving service.","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375; the archiving-service definitions are from Code of Economic Law art. I.18, 17° and 18° (package rq-3e7e017257813eb61ea0117ffb9a90ef). The mechanical index labels that passage as art. I.18; the definitions are in the chapter of definitions for Book XII.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","8 December 2026 follow-up: Book XII title 2 and annex I were read in batch P1-055 (separate propositions), and the eIDAS consolidation of 20 May 2024 with Regulation (EU) 2024/1183 is now archived (eidas-regulation-910-2014-consolidated-2024-05-20). Whether “conform boek XII, titel 2” in art. 8.25 also covers a service qualified only under the EU regime, and whether Book XII was adapted to it, was not verified. Flie’s own storage (D1/R2 or S3-compatible) is not a qualified archiving service under either regime; copies it holds would at most be a factual presumption or beginning of proof.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e13","e14","e12","e15"],"note":"Start of the rules on electronic archiving that Regulation (EU) 2024/1183 added to Regulation (EU) No 910/2014, the latest part of this record. The date is that of the consolidated text; the commencement article of Regulation (EU) 2024/1183 is not archived. Art. 8.25 of the Civil Code applies since 1 November 2020, and its paragraph on certified copies since 8 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a28c7b32-8402-48b8-84e7-77998113d30d

- inputSha256: `e1fe09a95c4ce940069dac3e0667184ed1c1bbaecbec2c36a7a6d3d6c601bffc`
- dependencyDigests: `{"lk-06fbea06-e6de-4830-a49d-6fa645542488": "94e2f7af5bf7153e2d0f158ce9408f1e109b6aef91950d35ecc1cd4ac958ce03"}`
- passages: civil-code-book-8-evidence-2019/p-32913bb9dd897ef5dec3d905 (context), civil-code-book-8-evidence-2019/p-43dd546d1aa7c650edafa7c6 (cited), civil-code-book-8-evidence-2019/p-12617943993343293eab3349 (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-f73bc961f64324137555f06d (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-3318ae33ffca77bf31a5a82c (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-31287c6048bc3d563ae7b3bd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a28c7b32-8402-48b8-84e7-77998113d30d","kind":"definition","title":"Civil Code Book 8 art. 8.1, 1° to 4°: a writing may be on any medium that keeps it accessible and protects its integrity; a signature may be handwritten, electronic or by any other process that identifies the person and shows intent; an electronic signature is one under eIDAS art. 3(10)-(12); a private deed is a signed writing intended to have legal effect that is not an authentic deed","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"geschrift: een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager"},{"id":"e2","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn"},{"id":"e3","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"handtekening: een teken of een opeenvolging van tekens, aangebracht met de hand, elektronisch of via ieder ander"},{"id":"e4","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"waarmee een persoon zich identificeert en waaruit zijn wilsuiting blijkt"},{"id":"e5","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"elektronische handtekening: een handtekening conform artikel 3,10"},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"onderhandse akte: een geschrift dat rechtsgevolgen beoogt, dat door de partij(en) ondertekend wordt met de bedoeling om met de inhoud ervan in te stemmen"},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-3318ae33ffca77bf31a5a82c","quote":"Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet."},{"id":"e9","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-3318ae33ffca77bf31a5a82c","quote":"Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening."},{"id":"e10","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-43dd546d1aa7c650edafa7c6","quote":"en dat geen authentieke akte is;"}],"actor":{"text":"Any party relying on a writing or signature as evidence under Civil Code Book 8 (for Flie: a company keeping signed timesheets, approvals, work-order acknowledgements or contracts).","evidenceIds":["e1","e3"]},"action":{"text":"Book 8 defines a writing as intelligible signs on any medium that stays accessible for a period suited to its purpose with its integrity protected, a signature as a sign by hand, electronically or by any other process by which a person identifies himself and expresses his will, an electronic signature by reference to eIDAS art. 3(10)-(12), and a private deed as a writing intended to have legal effect, signed by the parties to agree to its content, that is not an authentic deed.","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"]},"conditions":[{"text":"A writing must remain accessible for a period suited to its purpose and its integrity must be protected, whatever the medium or transmission.","evidenceIds":["e2"]}],"timing":[{"text":"Book 8 entered into force on 1 November 2020.","evidenceIds":["e7"]}],"limitations":["Research package rq-0bafa4566b03525f124c5518b7d4f375.","Civil Code Book 8 (Act of 13 April 2019), in force 1 November 2020 according to the archived Justel header; the archived consolidation is updated to 29 March 2024. Later amendments, if any, were not checked.","8 December 2026 follow-up: eIDAS art. 25 (consolidation of 20 May 2024 with Regulation (EU) 2024/1183, now archived) settles only that a qualified electronic signature equals a handwritten one and that other electronic signatures cannot be refused solely for being electronic or not qualified; what evidential weight a court gives a simple or advanced signature for a given act was not assessed and is not stated in the text. Art. 8.2 makes Book 8 rules supplementary except its definitions (see the separate proposition on art. 8.9).","For Flie, a timesheet approval or customer acknowledgement captured in the app can only qualify as a signed writing if the record identifies the signer, shows intent and keeps its integrity; the app currently makes no such legal claim.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): removed the condition that restated the eIDAS art. 25 legal-effect rule, which is a rule of another instrument and not a condition of the art. 8.1 definitions; the link to it is now a DEPENDS_ON relationship to lk-06fbea06-e6de-4830-a49d-6fa645542488 with the same quotations. Completed the private-deed definition with its last element ('and that is not an authentic deed', e10) and named the four definitions kept (art. 8.1, 1° to 4°) in the title. The four definitions are kept together because 3° and 4° build on 1° and 2°. Force after the archived consolidation date of 29 March 2024 stays unknown.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-06fbea06-e6de-4830-a49d-6fa645542488","evidenceIds":["e5","e8","e9"],"note":"Art. 8.1, 3° defines an electronic signature by reference to art. 3(10) to (12) of Regulation (EU) 910/2014; the target states those definitions and the art. 25 legal-effect rule (a qualified electronic signature has the effect of a handwritten one; other electronic signatures may not be refused solely for being electronic or not qualified)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e7"],"note":"Entry into force of Book 8 of the Civil Code. Justel shows no later amendment in the quoted points of art. 8.1."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48

- inputSha256: `367544e692b3d39050f0948f7abf588e4ba986d99f32cc7dd525ff2eba491754`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (cited), construction-liability-insurance-act-2019/p-b7222e5753448f40383e695b (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48","kind":"obligation","title":"Professional liability insurance statutory limits on exclusions","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"Art. 5. Mogen enkel uitgesloten worden van de dekking:"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Insurer drafting, or party evaluating, a professional liability policy under the Act of 9 May 2019 (article 5).","evidenceIds":["e1"]},"action":{"text":"Exclude from the article 3 professional liability cover only the damage and claims in the closed list of article 5, first paragraph, 1 to 11 (among them radioactivity, bodily injury from exposure to legally prohibited products, non-performance of contractual obligations, contractual, administrative or economic fines, certain advice claims, cost-estimate and fee disputes, financial and fraud-related damage, environmental damage, directors' management liability, motor-vehicle liability and terrorism damage), together with the exclusions listed in the exceptions.","evidenceIds":["e1"]},"exceptions":[{"text":"Additional exclusions may be provided by the King after consultation of the Insurance Commission.","evidenceIds":["e2"]},{"text":"Exclusions under the Insurance Act of 4 April 2014 also apply.","evidenceIds":["e3"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","LR5 improvement 2026-12-16: the action now names the closed list of article 5, first paragraph, 1 to 11 ('Mogen enkel uitgesloten worden'), read in the archived consolidation of the Act of 9 May 2019 (text updated to 21 March 2024; Justel lists no later amendment of article 5). Item 3 (non-performance) is held in lk-8306a325-c983-4b9a-99d7-83de15fec9d4. The record is a rule about which exclusions a policy may contain, not an inventory of a given policy's terms. Exclusions added by royal decree and those of the Insurance Act of 4 April 2014 are not archived and stay unknown. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e4"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12

- inputSha256: `6e3559066dbfc09129ffc68fc3092337aa6f40d1afcd6be1ceba0cb48c8d5d27`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (context), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (cited), civil-code-book-7-act-2026/p-51027582bc5fd5cd18d441bc (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), construction-liability-insurance-act-2019/p-3d8df315747e68dff943852c (context), construction-liability-insurance-act-2019/p-54add0896745b3da1b0c415a (cited), construction-liability-insurance-act-2019/p-9c9e201c318f601601bbba94 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","kind":"obligation","title":"Professional liability insurance for construction intellectual services","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae98c82f9a537068d0a700de","quote":"worden de woorden \"de artikelen 1792 en 2270\" vervangen door \"artikel 7.4.57\"."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"construction-liability-insurance-act-2019","passageId":"p-54add0896745b3da1b0c415a","quote":"Wet van 22-07-2026 gepubliceerd op 23-09-2026"},{"id":"e12","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architect, surveyor-expert or safety and health coordinator as defined in article 2, 1 to 3 (authorised professionals, for intellectual services on immovable works executed in Belgium), or other construction service provider as defined in article 2, 4.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Be covered by insurance for professional intellectual-service liability, apart from the specified ten-year liability.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Liability can arise from professional intellectual services or those of their agents.","evidenceIds":["e3"]},{"text":"For an architect, surveyor-expert or coordinator: the activity concerns intellectual services for immovable works executed in Belgium.","evidenceIds":["e4"]},{"text":"For another construction service provider: not a developer; acts for a third party for direct or indirect remuneration, in full independence and without power of representation, providing mainly immaterial services for immovable works executed in Belgium.","evidenceIds":["e5"]}],"exceptions":[{"text":"Specified ten-year liability is outside this obligation.","evidenceIds":["e2"]},{"text":"Services by a company (or members of a temporary association) for the company itself, a group company or association members are not services for a third party when those members themselves carry out the construction works concerned; the King may exclude certain professions of the article 2, 4 category (no such decree archived).","evidenceIds":["e6"]},{"text":"Article 9 derogates from article 3 for a professional acting as an official of a public authority or dependent body whose liability that authority or body covers (lk-953caae6-39e6-4933-a536-a3f703db20ad).","evidenceIds":["e7"]}],"timing":[{"text":"The excluded ten-year liability is cited as Civil Code articles 1792 and 2270 until the Act of 22 July 2026 takes effect; its article 40 then replaces that reference by Civil Code article 7.4.57. The Act was published on 23 September 2026 and takes effect on the first day of the twelfth month after publication (1 September 2027 by that rule); under its article 49 the previous rules continue, unless the parties agree otherwise, for juridical acts and facts before that date and their future effects.","evidenceIds":["e2","e8","e9","e10","e11"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor, conditions and exceptions now bind the article 2, 1 to 4 definitions and the article 2, 4 in-house exclusion, and link the article 9 derogation for public officials. Article 3, second paragraph (three-year run-off cover) and third paragraph (the employer insures an employee who performs these functions, except in article 9 cases, or uses an article 8 global policy) are separate rules not stated here. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214 (findings f1, f2).","LR5 improvement 2026-12-16: added the future change of the ten-year liability cross-reference (Act of 22 July 2026, arts. 40, 49 and 50, archived as civil-code-book-7-act-2026). The archived consolidation of the Act of 9 May 2019 is updated only to 21 March 2024 and does not yet show the amended wording; the commencement date 1 September 2027 is computed from article 50, first paragraph, and the publication date in the Justel amendment list, not read from a consolidated text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e12"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date. An Act of 22 July 2026 changes a reference in art. 3 from 1 September 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16dc3810-a96d-4289-b17c-1d82ea145608

- inputSha256: `a6684790016880f99ae003a5ce0a98e43cb3e6d84f475a12f9244ecd990bc63a`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (context), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16dc3810-a96d-4289-b17c-1d82ea145608","kind":"exception","title":"Global worksite professional insurance option","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidsco"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architects, surveyor-experts, safety and health coordinators and other construction service providers subject to the Act's professional liability insurance duty who must act on a specified worksite, and the policyholder of a global policy taken out for their account; an employer may also let itself or its employee benefit from such a policy.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May take out the professional liability insurance required by the Act as part of a global policy subscribed for the account of all persons subject to the insurance duty who must act on that worksite.","evidenceIds":["e1"]},"conditions":[{"text":"Default consequence of using a global policy: the policyholder is always insured, unless the policy provides otherwise.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","LR5 improvement 2026-12-16: the record states a permitted form of cover (article 8, second paragraph), not an exception to a duty; the policyholder's cover is now stated as a default consequence ('behoudens andersluidend beding') instead of an exception, the actor is limited to persons subject to the Act's insurance duty (not every worker or visitor on the site), and the article 3, third paragraph, reference allowing the employer to use the global policy is added. The annual or per-project policy option of article 8, first paragraph, and the separate ten-year insurance regime are not stated here. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214-ten.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e4"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `a652945ee89700c7f718706ddf5ad603527a3b493b8e611c3666ea6cd7e412fd`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4dc44abd-3c08-42b0-8132-5d2065b715b3","kind":"financial","title":"Professional insurance criminal fine for specified non-architect professionals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."},{"id":"e2","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e8","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e9","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e10","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e11","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"}],"actor":{"text":"Surveyor-expert, safety and health coordinator or other construction service provider within the provision.","evidenceIds":["e1"]},"action":{"text":"Infringements of the Act or its implementing decrees are punishable by a criminal fine; since the Criminal Code of 29 February 2024 took effect on 1 September 2026, that penalty is read as a level 1 penalty.","evidenceIds":["e1"]},"timing":[{"text":"Criminal Code Book I reading applies from 1 September 2026; for facts before that date the base fine is increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Statutory base fine in article 15, section 5: EUR 26 to EUR 10,000.","evidenceIds":["e1"]},{"text":"For facts from 1 September 2026: the minimum and maximum fine are the special-law amounts multiplied by 8 (EUR 208 to EUR 80,000), and the court imposes no heavier penalty than the special law provides (Criminal Code, art. 78, § 1 and § 6). Art. 1, first paragraph, of the Act of 5 March 1952 then increases criminal fines imposed under the Criminal Code and special laws by '2,5 opdecimes'.","evidenceIds":["e1","e3","e5","e6","e7","e8","e9"]},{"text":"Arithmetic only: read as a factor 1.25, the surcharge brings EUR 208 to EUR 80,000 to EUR 260 to EUR 100,000, ten times the base fine. The explanatory memorandum of the bill (Chamber document 56 1373/001; a parliamentary document, not law) gives the multiplication by 8 and the factor 1.25; the Act states only the number of opdecimes.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: added the conversion by article 78, section 1, first paragraph, 9, and second paragraph, of the Criminal Code of 29 February 2024 (archived as criminal-code-book-1-introduction-act-2024-02-29, in force 1 September 2026 under article 38 of that Act) and the transitional rule for earlier facts. The Act of 5 March 1952 as amended by the Act of 16 March 2026 (from 1 September 2026) refers special laws without a penalty level to article 78, section 1, second paragraph; its first paragraph adds the 2.5 surcharges on top of the amounts multiplied by 8, as the explanatory memorandum confirms, and the surcharge rate for earlier facts must be read in the version in force at the time of the facts. The settlement sum under article 15, section 4, is capped at the maximum criminal fine increased by the surcharges, at tariffs set by royal decree (not archived). Architects fall under article 16 (criminal or, since 31 March 2024, administrative fine of 26 to 10,000 euro), not this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the surcharge of 2.5 opdecimes on top of the multiplied amounts from 1 September 2026 was added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e6","e9"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-53074c95-58c2-4970-970c-8e5bb341ef64

- inputSha256: `1b52c9b8656e7faaa295346cca160cdd6dfeb940917723184b80608fd7e41f38`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-71fc3fb29a19b406453f8ee0 (context), construction-liability-insurance-act-2019/p-1ab08ef04c7d6548a44cd2fe (cited), construction-liability-insurance-act-2019/p-298eb01129cc73b233636f84 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-53074c95-58c2-4970-970c-8e5bb341ef64","kind":"definition","title":"Closed structural shell definition in the ten-year liability insurance Act of 31 May 2017 (art. 2, 8, inserted in 2019)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-1ab08ef04c7d6548a44cd2fe","quote":"gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen."},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>"},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"Voor de toepassing van deze wet wordt verstaan onder:"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018"}],"actor":{"text":"Parties applying the Act of 31 May 2017 on compulsory ten-year liability insurance (for the purposes of that Act only).","evidenceIds":["e1","e4"]},"action":{"text":"Closed structural shell means the elements that contribute to the stability or strength of the building and the elements that ensure its wind- and water-tightness.","evidenceIds":["e1","e2"]},"timing":[{"text":"Article 2, 8, of the Act of 31 May 2017 was inserted by article 23 of the Act of 9 May 2019 (chapter 11) with effect from 1 July 2018.","evidenceIds":["e3","e5"]}],"limitations":["Amendment to the separate 2017 ten-year insurance regime; verify current consolidated act, scope and implementing measures.","LR5 improvement 2026-12-16: the binding text in force is now cited from the consolidated Act of 31 May 2017 (art. 2, 8, archived as ten-year-liability-insurance-act-2017), with the amending article 23 of the Act of 9 May 2019 kept as origin; timing added from article 33 of the 2019 Act and the Justel note (in force 1 July 2018). The definition applies 'voor de toepassing van deze wet' (the 2017 Act); it does not by itself create liability or an insurance duty, which article 3 of the 2017 Act and other records hold. The Act of 22 July 2026 amends articles 3 and 7 of the 2017 Act, not article 2, according to the archived Justel amendment list. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214-ten.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-01","evidenceIds":["e3","e5"],"note":"Art. 22 of the Act of 31 May 2017 on ten-year liability insurance puts the Act into force on 1 July 2018. Under art. 21 it covers works whose final planning permit was issued after that date. Wording inserted by the Act of 9 May 2019 has effect from the same day, although that Act was published only on 26 June 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `e0226860c4462d5d64cd42fd6e8d78fb962f0153ad6589466ad544eade81abfd`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (cited), construction-liability-insurance-act-2019/p-64b3d5dff0545d8db522019b (cited), construction-liability-insurance-act-2019/p-c2e14b3ace1749ca47ec82f9 (context), construction-liability-insurance-act-2019/p-13ad20cbb7c05652c4593104 (context), construction-liability-insurance-act-2019/p-00b1312f1c4f7a20abd4a6a8 (context), construction-liability-insurance-act-2019/p-49cf4f13da92aa58441ca721 (cited), construction-liability-insurance-act-2019/p-c59d85dabd5d3049e2cd94e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0","kind":"reference","title":"Act of 9 May 2019 on compulsory professional liability insurance in the construction sector, art. 19/2: officials decide whether to start the administrative fine procedure against an architect once the public prosecutor steps back or takes no decision within three months","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c50f0401c45e6bb5d5cf126a","quote":"De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:\n1° de toepassing van de transactieprocedure bedoeld in artikel 19;\n2° een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;\n3° een strafrechtelijke vervolging."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen,"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-49cf4f13da92aa58441ca721","quote":"9 MEI 2019. - Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector"}],"actor":{"text":"The competent officials referred to in art. XV.60/4 of the Economic Law Code.","evidenceIds":["e1"]},"action":{"text":"Decide whether the procedure for the administrative fine must be started for an infringement by an architect.","evidenceIds":["e2","e3"]},"conditions":[{"text":"One trigger is that the public prosecutor refrains from prosecution or from proposing a settlement (art. 216bis) or mediation (art. 216ter of the Code of Criminal Procedure).","evidenceIds":["e4"]},{"text":"The other trigger is that the public prosecutor has taken no decision within three months from the day on which it received the official report that records the infringement.","evidenceIds":["e2"]},{"text":"Arts. 19 to 19/2 concern infringements by the architect of the Act of 9 May 2019 and its implementing decrees.","evidenceIds":["e3","e7"]},{"text":"The public prosecutor sends the officials notice of its decision.","evidenceIds":["e5"]}],"timing":[{"text":"The three months run for the public prosecutor, from its receipt of the official report. The article sets no period for the decision of the officials.","evidenceIds":["e2"]},{"text":"Arts. 19/1 and 19/2 apply from 31 March 2024 according to the publisher.","evidenceIds":["e6"]}],"quantities":[{"text":"Three months without a decision by the public prosecutor.","evidenceIds":["e2"]}],"limitations":["A fine does not follow automatically; the officials decide only whether to start the procedure.","Arts. XV.60/3 and XV.60/4 and the procedure of book XV of the Economic Law Code were not read. Who the officials are and how the procedure runs is UNKNOWN here.","Read in the archived Justel consolidation, updated to 21 March 2024. The Gazette text of the Act of 9 February 2024 and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e6"],"note":"Start of the latest quoted part: a provision inserted in the Act of 9 May 2019 by art. 192 of the Act of 9 February 2024, in force on 31 March 2024. The rest of the Act applies from 1 July 2019. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73a58596-6c29-4f6e-86e2-2560537d7ab7

- inputSha256: `aef121cb89dceb18024076aa37d4ae7645d4f5828f5c604f4292e4380ea68bb0`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (cited), construction-liability-insurance-act-2019/p-7b5a14f1f0db0017e80fc5e4 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73a58596-6c29-4f6e-86e2-2560537d7ab7","kind":"threshold","title":"Tariff bureau application after three insurer refusals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Person subject to the Act's insurance duty.","evidenceIds":["e1"]},"action":{"text":"May apply to the tariff bureau after at least three approached insurers refuse cover; this is a statutory eligibility to apply, not a right to acceptance or to cover.","evidenceIds":["e1"]},"conditions":[{"text":"Any additional conditions for accepting the application, which the King may set and modulate for risk categories, must also be met; the implementing royal decrees are not archived, so these conditions are unknown.","evidenceIds":["e2"]}],"quantities":[{"text":"At least three insurer refusals.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: the record now distinguishes the statutory eligibility to apply (article 10, section 2, first paragraph) from the admissibility and acceptance of the application. A GPT-6.2 review (chatgpt-p1002-20261214-ten, finding f1) reports that article 15 of the Royal Decree of 4 February 2020, as replaced by the Royal Decree of 12 February 2021, limits admissible professional liability applications to individual annual policies; those decrees are not archived, so that restriction is neither confirmed nor stated here and the admissibility conditions stay unknown. The premium setting and the reasoned refusal by the bureau (article 10, section 2, third and fourth paragraphs) are separate rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e3"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date. The implementing decrees on the tariff bureau are not archived, so its actual operation from that day is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-79a455e3-dc0d-4c75-9c13-96a653825e52

- inputSha256: `9100120fd84cde90dab8e51560f5270b3dd7c61fcfb00c5dec3b77b04c4fc463`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (cited), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), construction-liability-insurance-act-2019/p-51cb3af4b6e610df2a75dd09 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79a455e3-dc0d-4c75-9c13-96a653825e52","kind":"deadline","title":"Infringement report copy within fifteen days for surveyors, coordinators and other construction service providers (chapter 6)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-5546674b7bfa8a1a76c7b8d5","quote":"HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Officials appointed by the King under article 15, section 1, who draw up a report on an infringement by a surveyor-expert, safety and health coordinator or other construction service provider (chapter 6).","evidenceIds":["e2","e3"]},"action":{"text":"Send a copy of the report to the infringer by registered delivery.","evidenceIds":["e1"]},"timing":[{"text":"Within fifteen days of establishing the infringement.","evidenceIds":["e1"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","LR5 improvement 2026-12-16: title and actor narrowed to chapter 6 (non-architect professionals) and the reporting officials of article 15, section 1. For architects article 17, section 2, sets thirty days and allows registered mail with acknowledgement of receipt, delivery by hand, fax or e-mail; that rule is not stated here. The period is a duty of the officials, not a filing deadline or response period for the professional; the text does not say working days. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214-ten.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e4"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8306a325-c983-4b9a-99d7-83de15fec9d4

- inputSha256: `7372963e535622c7fecf44f85691ce7acda1a6a7ad7b529cdbc67c569e9b2c2b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (cited), construction-liability-insurance-act-2019/p-b7222e5753448f40383e695b (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8306a325-c983-4b9a-99d7-83de15fec9d4","kind":"exception","title":"Professional liability policy may exclude specified nonperformance losses","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Insurer evaluating permitted exclusions under article 5.","evidenceIds":["e1"]},"action":{"text":"Coverage may exclude damage resulting from the total or partial non-performance of contractual obligations, including (a) the consequences of failing to conclude or maintain any insurance contract or to lodge a surety, (b) delay in performing an assignment or service and (c) costs of redoing or improving a poorly performed service.","evidenceIds":["e1","e4","e2","e3"]},"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: the three items of article 5, 3, a to c, are now stated in the action as items the permitted exclusion includes ('daaronder begrepen'), not as conditions, and the omitted item a (failure to conclude or maintain insurance or lodge a surety) is added. The record states what a policy may exclude, not what a given policy excludes. The closed list of article 5 is held in lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e5"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8358b731-31ee-4504-bbce-3f9c6daf4210

- inputSha256: `aded20e08ad0ae4d3b7ada69d2e38a407349de6f90cd551a634f1e2e171efe34`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (cited), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context), construction-liability-insurance-act-2019/p-fcd5c2bfc2171c724c4cd30a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8358b731-31ee-4504-bbce-3f9c6daf4210","kind":"deadline","title":"Construction professional liability insurance act commencement","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-24d3860568eda151a45c8b84","quote":"De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-24d3860568eda151a45c8b84","quote":"Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateri"}],"actor":{"text":"Act of 9 May 2019.","evidenceIds":["e1"]},"action":{"text":"The archived act states its commencement dates.","evidenceIds":["e1"]},"conditions":[{"text":"Commencement alone does not decide whether a policy is governed by the Act: article 32 applies it to insurance contracts concluded from the respective entry-into-force dates of the Act and its implementing decrees, and to existing insurance contracts covering service contracts concluded after entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Chapter 11 takes effect on 1 July 2018.","evidenceIds":["e1"]}],"timing":[{"text":"1 July 2019.","evidenceIds":["e1"]}],"limitations":["Verify article 2 scope, article 32 transitional provisions, amendments and the separate ten-year insurance regime.","LR5 improvement 2026-12-16: article 32 (application to contracts) added as a condition. The dates of article 33 concern the original Act only; later amendments have their own dates: the Act of 9 February 2024 (articles 16, 19 and 19/1 to 19/5, in force 31 March 2024 according to the Justel notes) and the Act of 22 July 2026 (article 3, replacing the Civil Code cross-reference, from the first day of the twelfth month after its publication on 23 September 2026, with transitional article 49). Implementing decrees and their dates are not archived. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214-ten.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e1"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date. Chapter 11 entered into force earlier, on 1 July 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-953caae6-39e6-4933-a536-a3f703db20ad

- inputSha256: `7aa880f85c812d18e8ddfcfe342983781dfb61ef86a47ff17850a750b6851810`
- dependencyDigests: `{"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12": "6e3559066dbfc09129ffc68fc3092337aa6f40d1afcd6be1ceba0cb48c8d5d27"}`
- passages: construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-953caae6-39e6-4933-a536-a3f703db20ad","kind":"exception","title":"Public official professional insurance exception","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architect, surveyor-expert, safety and health coordinator or other construction service provider within the meaning of article 2 who carries out the activity as an official of a public authority or a body dependent on it.","evidenceIds":["e1"]},"action":{"text":"Need not take insurance when their liability is covered by that government or body.","evidenceIds":["e1"]},"conditions":[{"text":"Public-official activity and liability covered by government or its dependent body.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor tied to the article 2 definitions and an EXCEPTION_TO link to the article 3 duty added. Both conditions are cumulative: official status (a public contract or assignment alone is not official status) and liability actually covered by the authority or dependent body. Article 9, second paragraph (the authority is liable to injured parties in the absence of insurance, under the same conditions as an insurer) is a separate rule, as is the ten-year liability regime. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","evidenceIds":["e1"],"note":"Art. 9, first paragraph, derogates 'In afwijking van artikel 3' from the professional liability insurance duty held in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e2"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08

- inputSha256: `4141c74a1b82999e187adcf30f1678138a2bdbf9f29f27539816aee378df4f9b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (cited), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context), construction-liability-insurance-act-2019/p-fcd5c2bfc2171c724c4cd30a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08","kind":"obligation","title":"Act of 9 May 2019 art. 3 third paragraph: the employer takes out civil-liability insurance for a person who, as its employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider as defined in art. 2 (not in the public-official cases of art. 9; the employer may instead let itself or the employee benefit from a global site policy under art. 8, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd."},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."},{"id":"e8","sourceId":"construction-liability-insurance-act-2019","passageId":"p-24d3860568eda151a45c8b84","quote":"De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.\nZij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten."}],"actor":{"text":"The employer of a person who, as an employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider, each as defined in art. 2 of the Act of 9 May 2019 (intellectual services for immovable works in Belgium; for 'other service providers', mainly immaterial services for a third party in full independence, excluding services an enterprise performs for itself or its group when it carries out the building works itself).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Takes out a civil-liability insurance for that employee; without prejudice to the possibility of letting itself or the employee benefit from a global insurance taken out for all persons obliged to insure who act on a given site (art. 8, second paragraph), in which the policyholder is always insured unless agreed otherwise.","evidenceIds":["e1","e6"]},"exceptions":[{"text":"Not in the cases of art. 9: a professional acting as an official of a public authority or a body dependent on it need not take insurance cover insofar as that authority or body covers his liability.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees and to existing contracts covering contracts for intellectual services concluded after it (art. 32).","evidenceIds":["e7","e8"]}],"limitations":["Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Negative scenario: an execution contractor whose employee prepares studies or site coordination for the contractor's own works, which that contractor itself carries out, is not thereby an 'other construction service provider' (art. 2, 4°, last part); whether such an employee is a safety and health coordinator within art. 2, 3° depends on the Welfare Act appointment and was not researched here.","The employee notion refers to art. 2 § 1 of the Welfare Act of 4 August 1996; the archived consolidation of that article carries an incomplete annotation on Constitutional Court judgment no. 135/2025 concerning point 1°, f); its effect was not established.","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","The Act of 22 July 2026 (civil-code-book-7-act-2026, art. 40; in force on 1 September 2027 under its art. 50, first paragraph, read with its publication on 23 September 2026 shown in the Justel header) replaces the words 'de artikelen 1792 en 2270' in art. 3 by 'artikel 7.4.57'. That reference sits in the first paragraph (exclusion of ten-year liability); the second and third paragraphs are not changed.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Minimum cover amounts (art. 4) and the claims-made rules (art. 6) apply to the insurance under art. 3 and are stated in other propositions; empty claim arrays here do not establish the absence of other conditions or exceptions. Research proposition, not validated; not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543), the title and actor now name the four functions and the art. 2 definitions with the own-account exclusion of art. 2, 4°; the art. 9 exception and art. 8 global policy are quoted; the art. 32-33 transition and the 1 September 2027 amendment of art. 3 by the Act of 22 July 2026 are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e7"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf

- inputSha256: `afb8273e809b6d5b39d6d31c6b190f6d5ba6f7d10673849bce0bc84adac02878`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (context), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (cited), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf","kind":"exception","title":"Act of 9 May 2019 art. 8 first paragraph: the insurances under this Act covering the liability of architects, surveyor-experts, safety and health coordinators and other construction service providers may be taken out either as an annual policy or as a policy per project","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-1f7017abbd18c125a0c5a22c","quote":"De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Architects, surveyor-experts, safety and health coordinators and other construction service providers whose liability is insured under the Act of 9 May 2019, each within the art. 2 definitions (for 'other service providers': mainly immaterial services for a third party in full independence for immovable works in Belgium).","evidenceIds":["e1","e2"]},"action":{"text":"May take out the insurance required by the Act either as an annual policy or as a policy per project.","evidenceIds":["e1"]},"conditions":[{"text":"Whichever form is chosen, the cover for civil liability under art. 3 may not be lower than the minimum amounts per claim and per year set in art. 4.","evidenceIds":["e4"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); art. 32 governs its application to existing contracts.","evidenceIds":["e5"]}],"limitations":["This is a permission on the form of the policy. The schema's kind list has no 'permission' kind; 'exception' is kept for that reason only and does not mean that art. 8 derogates from another rule.","The form of the policy does not establish adequate cover: whichever form is chosen, the cover must meet the minimum amounts of art. 4 and the claims-made rules of art. 6. Art. 8, second paragraph, separately allows these insurances to form part of a global insurance for all persons obliged to insure on a given site, in which the policyholder is always insured unless agreed otherwise (proposition lk-16dc3810-a96d-4289-b17c-1d82ea145608).","Whether the tariff bureau (chapter 4) or an implementing royal decree restricts the policy forms it offers was not researched; the archived text of art. 8 does not say so.","Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Research proposition, not validated; empty claim arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the title names the instrument and article, the actor names the four professions with the art. 2 definitions, the permission nature is stated, and art. 8 second paragraph, art. 4 minimum cover and the entry into force are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e5"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df

- inputSha256: `7ae557f5822f46fded9dd1fd759e489e96fe25c8064b13fbb02a71d139b01560`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1ab08ef04c7d6548a44cd2fe (context), construction-liability-insurance-act-2019/p-298eb01129cc73b233636f84 (cited), construction-liability-insurance-act-2019/p-7df450e3d77f812b244fc45a (context), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), ten-year-liability-insurance-act-2017/p-d87a78c3d14a5479465333df (cited), ten-year-liability-insurance-act-2017/p-59a3a09c342fa6efc29dc8be (context), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (context), ten-year-liability-insurance-act-2017/p-fad626b986c95ac0bc2691fa (context), ten-year-liability-insurance-act-2017/p-9f11a10424ff3fdb970c429d (cited), ten-year-liability-insurance-act-2017/p-cfb8434f6b28a7693cba052f (cited), ten-year-liability-insurance-act-2017/p-64f0c51dda17d33bd532aaa8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df","kind":"exception","title":"Act of 31 May 2017 art. 9 (replaced by art. 24 of the Act of 9 May 2019, applicable from 1 July 2018): by derogation from art. 5, a contractor, architect or other construction service provider who acts as an official of a public authority or of a body dependent on it need not be covered by ten-year civil liability insurance if that authority or body covers the liability; failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.\nBij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet."},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018"},{"id":"e5","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e6","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;"},{"id":"e7","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-9f11a10424ff3fdb970c429d","quote":"Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet."},{"id":"e8","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-cfb8434f6b28a7693cba052f","quote":"treedt deze wet in werking op 1 juli 2018."}],"actor":{"text":"A contractor, architect or other construction service provider within the 2017 Act (work on dwellings situated in Belgium for which an architect is compulsory under art. 4 of the Act of 20 February 1939) who carries out the activity as an official of a public authority or of a body dependent on it; and that authority or body.","evidenceIds":["e3","e6"]},"action":{"text":"The professional need not be covered by the ten-year civil liability insurance otherwise required by art. 5. Failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer, within the limits of the guarantee set by the Insurance Act of 4 April 2014, and the detailed insurance rules and conditions that the King set in implementation of the 2017 Act apply to it.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The professional carries out the activity as an official of the public authority or of a body dependent on it.","evidenceIds":["e3"]},{"text":"The ten-year liability is covered by that authority or body.","evidenceIds":["e3"]}],"timing":[{"text":"The replaced art. 9 applies from 1 July 2018 (Justel note to art. 9), the date the 2017 Act entered into force (art. 22). The Act applies to works whose final planning permission was issued after its entry into force (art. 21).","evidenceIds":["e4","e7","e8"]}],"limitations":["Scope: the 2017 Act concerns ten-year liability for work on dwellings in Belgium for which an architect is compulsory (art. 2 definitions of contractor, architect, other service provider and dwelling; art. 3 limits the insured liability to the solidity, stability and watertightness of the closed shell where these endanger the dwelling's solidity or stability). Works on non-residential buildings are outside it. Art. 21 has further transitional rules for insurance contracts and, for one year, Breyne contracts.","Primary evidence is the consolidated art. 9 of the Act of 31 May 2017 (ten-year-liability-insurance-act-2017, Justel text); e1 and e2 quote the replacing art. 24 of the Act of 9 May 2019, whose wording matches. Not to be confused with art. 9 of the Act of 9 May 2019, which is the corresponding public-official derogation for professional liability insurance.","The Act of 22 July 2026 (in force 1 September 2027) amends arts. 3 and 7 of the 2017 Act according to the Justel change list; art. 9 is not listed as amended.","Implementing royal decrees on the detailed insurance rules were not read; the extent of the authority's liability beyond the quoted wording stays unknown. Research proposition, not validated; empty arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the consolidated art. 9 of the 2017 Act is cited and named in the title; the authority's liability is stated as the consequence of the derogation (with the 2014 Insurance Act limits and the royal-decree rules) rather than as an exception; the art. 2 dwelling/architect scope and the 1 July 2018 start are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-07-01","evidenceIds":["e4","e8"],"note":"Art. 22 of the Act of 31 May 2017 on ten-year liability insurance puts the Act into force on 1 July 2018. Under art. 21 it covers works whose final planning permit was issued after that date. Wording inserted by the Act of 9 May 2019 has effect from the same day, although that Act was published only on 26 June 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee26f0d0-675e-4045-af0a-640105c83707

- inputSha256: `e5c8cca0705744b708d3137adc21cc08b6f55901776d6014d307d009cad43b98`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (context), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee26f0d0-675e-4045-af0a-640105c83707","kind":"obligation","title":"Act of 9 May 2019 art. 3 second paragraph: an architect, surveyor-expert, safety and health coordinator or other construction service provider (as defined in art. 2) must also take out insurance covering its liability for claims brought within three years from the day its registration on the roll of architects or of surveyor-experts ends or from the day the construction service provider ends its activities (not in the public-official cases of art. 9)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."}],"actor":{"text":"Each architect, surveyor-expert, safety and health coordinator or other construction service provider within the art. 2 definitions (intellectual services for immovable works in Belgium; 'other service providers' only for mainly immaterial services for a third party in full independence, not for services an enterprise performs for itself or its group when it carries out the building works itself).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Takes out insurance covering its liability for claims brought within three years from the day its registration on the roll of architects or of surveyor-experts is ended, or from the day the construction service provider ends its activities.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 9: a professional acting as an official of a public authority or of a body dependent on it is not obliged to take insurance cover insofar as that authority or body covers his liability.","evidenceIds":["e4"]}],"timing":[{"text":"Claims brought within three years from the end of the registration on the roll of architects or of surveyor-experts, or from the day the construction service provider ends its activities. The text names these two starting points only; it names no separate starting point for safety and health coordinators. The duty applies from the entry into force of the Act on 1 July 2019 (art. 33).","evidenceIds":["e1","e6"]}],"limitations":["Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Not to be confused with art. 6, second paragraph: under each policy, claims brought in writing within thirty-six months after the end of the insurance contract are also covered if they concern damage that occurred during the contract when no other insurer covers the risk at its end, or acts or facts that occurred and were declared during the contract. That is a feature of every policy measured from policy expiry; art. 3, second paragraph, is a separate duty measured from deregistration or cessation.","Whether a safety and health coordinator who stops working falls under the 'construction service provider ends its activities' starting point, or which date applies to him, is not stated in the archived text and stays unknown.","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","The Act of 22 July 2026 (civil-code-book-7-act-2026, art. 40; in force on 1 September 2027 under its art. 50, first paragraph, read with its publication on 23 September 2026 shown in the Justel header) replaces the words 'de artikelen 1792 en 2270' in art. 3 by 'artikel 7.4.57'. That reference sits in the first paragraph (exclusion of ten-year liability); the second and third paragraphs are not changed.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Research proposition, not validated; empty claim arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-00d9a429a4557b39e3cb80a1), the actor is bound to the art. 2 definitions, the art. 9 public-official exception is added, the two starting points are stated as worded, the art. 6 thirty-six-month reporting tail is distinguished, and the art. 32-33 transition and the 2027 amendment of art. 3 are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e6"],"note":"Art. 33 of the Act of 9 May 2019 on compulsory professional liability insurance in construction puts the Act into force on 1 July 2019. Under art. 32 it covers policies concluded from then on, and existing policies for service contracts concluded after that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-5-obligations-2022 p-b50195357177fbe0143de91a (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 5.236. Rechterlijke beslissing die geldt als akte
Indien de prestatie zich daartoe leent, kan de rechter:
1° indien de schuldenaar in gebreke blijft een beslissing te nemen waartoe hij is gehouden en waarvan de inhoud objectief bepaalbaar is, zich in diens plaats stellen bij die beslissing;
2° indien de schuldenaar in gebreke blijft mee te werken aan het opmaken van een akte die strekt tot bewijs en die hij moet laten opmaken, bevelen dat zijn beslissing zal gelden als die akte.
Hoofdstuk 5. Herstel van de schade
```

### civil-code-book-5-obligations-2022 p-0e1d116b7b0962fd599867c3 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 5.237.Integrale vergoeding
Bij toerekenbare niet-nakoming is de schuldenaar gehouden tot het integraal herstel van de door de schuldeiser geleden schade, hetzij in natura, hetzij in geld.
[1 Boek 6 is]1 van overeenkomstige toepassing, tenzij [1 zijn]1 aard en strekking hiermee onverenigbaar is.
----------
(1)<W 2024-02-07/18, art. 5, 003; Inwerkingtreding : 01-01-2025>
```

### civil-code-book-5-obligations-2022 p-aceaf750f8e1b9fa23bd2f08 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 5.238. Schadebeperkingsplicht
De schuldeiser dient redelijke maatregelen te treffen om de schadelijke gevolgen van de niet-nakoming te voorkomen en te beperken.
De redelijke kosten die hieraan werden besteed, kunnen worden verhaald op de schuldenaar.
Laat de schuldeiser na deze maatregelen te nemen, dan komt de schade die hieruit voortvloeit voor zijn rekening.
Hoofdstuk 6. Opschortingsrecht
```

### civil-code-book-6-extracontractual-liability-2024 p-7e465b41470976b162b4a01c (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 4. In artikel 5.127, eerste lid, van hetzelfde Wetboek worden de woorden "de artikelen 1382 tot 1386bis van het oud Burgerlijk Wetboek" vervangen door de woorden "boek 6".
```

### civil-code-book-6-extracontractual-liability-2024 p-c0ad24671392490c6b2e83af (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 5. In artikel 5.237, tweede lid, van hetzelfde Wetboek worden de volgende wijzigingen aangebracht:
1° de woorden "De artikelen 1382 tot 1386bis van het oud Burgerlijk Wetboek zijn" worden vervangen door de woorden "Boek 6 is";
2° het woord "hun" wordt vervangen door het woord "zijn".
Afdeling 2. (vroeger afdeling 3). - Wijziging van het Strafwetboek
```

### civil-code-book-6-extracontractual-liability-2024 p-006c6ab287dc31326ad37f89 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 6. In artikel 50 van het Strafwetboek worden het eerste en het tweede lid vervangen als volgt:
"Alle wegens eenzelfde misdrijf veroordeelde personen zijn hoofdelijk gehouden tot de gerechtskosten, wanneer zij door eenzelfde vonnis of arrest zijn veroordeeld.".
Afdeling 3. - Wijzigingen van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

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
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-356db569d390f66ddf77b491 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.223. Gedeeltelijke betaling
De subrogatie mag de subrogerende schuldeiser niet benadelen, wanneer deze slechts gedeeltelijk betaald is; in dit geval kan hij zijn rechten, voor wat hem nog verschuldigd blijft, uitoefenen bij voorkeur boven degene van wie hij slechts een gedeeltelijke betaling verkregen heeft.
Ondertitel 6. Niet-nakoming van de verbintenis
Hoofdstuk 1. Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-6bb41cecc58406c53f501640 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.224. Opsomming van de sancties
Onverminderd bijzondere regels voor de niet-nakoming van een contractuele verbintenis, beschikt de schuldeiser in geval van toerekenbare niet-nakoming door de schuldenaar over de volgende sancties:
1° het recht op uitvoering in natura van de verbintenis;
2° het recht op herstel van de schade veroorzaakt door de niet-nakoming;
3° het recht om de uitvoering van zijn eigen verbintenis op te schorten.
De sancties die onverenigbaar zijn, kunnen niet worden gecumuleerd.
De sancties bedoeld in het eerste lid, 1° en 2°, dienen te worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233.
Hoofdstuk 2. Toerekenbaarheid van de niet-nakoming
```

### civil-code-book-5-obligations-2022 p-ca68629469110d8b7ac66a5c (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.225. Definitie van toerekenbaarheid
De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan.
Onverminderd artikel 5.72 en de regels eigen aan de buitencontractuele aansprakelijkheid, wordt de fout beoordeeld volgens het criterium van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst.
```

### civil-code-book-5-act-2022-04-28 p-29fe2eee1fb6f43e4ffc9925 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 63. In het vierde deel, boek IV, van het Gerechtelijk Wetboek wordt hoofdstuk XVIII, dat de artikelen 1352 tot 1357 bevat, opgeheven.
HOOFDSTUK 5. - Overgangsbepalingen
```

### civil-code-book-5-act-2022-04-28 p-ec68c9bc6829c50e8c130298 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 64. De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-5-act-2022-04-28 p-56863efe20a13cc8232bd947 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 65. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
Onverminderd het eerste lid, treedt artikel 29 in werking op 1 juli 2022.
```

### civil-code-book-5-act-2022-04-28 p-da17d9d1102014260475c450 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55 1806 Integraal Verslag : 21 april 2022.
```

### civil-code-book-5-act-2022-04-28 p-dbc8f03bc4d8ba54df75d2dd (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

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
Dossiernummer : 2022042825
Naar boven
Naar boven
```

### civil-code-book-5-act-2022-04-28 p-640f08cb1879c71abcc28e49 (cited by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Titel
2022032058
28 APRIL 2022. - Wet houdende boek 5 "Verbintenissen" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2022
Nummer: 2022032058
bladzijde: 54082
Dossiernummer: 2022-04-28/25
Inwerkingtreding : 1 januari 2023
Deze tekst heeft de volgende teksten gewijzigd:
2001015130 2005003036 2009009047 2012003255 2017031698 1964061003 1997009767 2013011413 2004011261 2013003461 1804032153 2013A09377 1976040111 1967101056 1965041214 1967101063 2019012168 1804032154 1804032155 1962040203 2002003392 2014011239 1804032150 2022B30600 2014003194 2016011092 2019A40586
```

### civil-code-book-5-act-2022-04-28 p-8ca75b688e654e333399f120 (context by lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-8d0c6e33f5ef86d2fde1602a (context by lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.233. Uitzonderingen op de vereiste van ingebrekestelling
De ingebrekestelling is niet vereist wanneer zij geen nut meer heeft. Dat is met name het geval:
1° wanneer de verbintenis om iets niet te doen werd geschonden;
2° wanneer de uitvoering van de verbintenis onmogelijk is geworden;
3° wanneer de uitvoering van de verbintenis geen belang meer heeft voor de schuldeiser;
4° wanneer de schuldenaar laat weten dat hij zijn verbintenis niet zal uitvoeren;
5° wanneer de wet of het contract vermeldt dat de schuldenaar in gebreke zal zijn louter door het verstrijken van de tijdsbepaling; of
6° inzake buitencontractuele aansprakelijkheid.
Hoofdstuk 4. Uitvoering in natura
```

### civil-code-book-5-obligations-2022 p-a2b48fde1659ebd30c5479dc (cited by lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.234. Beginsel
De schuldeiser heeft het recht om de uitvoering van de verschuldigde prestatie in rechte te vorderen, tenzij dit onmogelijk of abusief zou zijn.
Behoudens de gevallen die de wet bepaalt, kan een veroordeling die niet strekt tot betaling van een geldsom niet worden ten uitvoer gelegd indien zij noodzakelijk gepaard gaat met de uitoefening van dwang op de persoon van de schuldenaar of indien zij in strijd is met de menselijke waardigheid.
```

### civil-code-book-5-obligations-2022 p-62d8be5430205c37570fd38a (context by lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581)

```text
Art. 5.235. Vervanging van de schuldenaar
Indien de prestatie zich hiertoe leent, heeft de schuldeiser het recht zich door de rechter te laten machtigen om de verbintenis zelf uit te voeren of te laten uitvoeren door een derde op kosten van de schuldenaar.
De schuldeiser heeft het recht om de ongedaanmaking te vorderen van al hetgeen in strijd met de verbintenis is verricht en zich te laten machtigen om daartoe over te gaan op kosten van de schuldenaar.
De rechter kan de schuldenaar veroordelen tot betaling van een provisioneel bedrag ter vergoeding van de kosten van de vervanging.
```

### civil-code-book-5-obligations-2022 p-e855560933a90dee4018f909 (context by lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67)

```text
Art. 5.239. Exceptie van niet-uitvoering
§ 1. In een wederkerige rechtsverhouding kan de schuldeiser van een opeisbare verbintenis de nakoming van zijn eigen verbintenis opschorten totdat de schuldenaar de zijne uitvoert of aanbiedt ze uit te voeren. De opschorting moet te goeder trouw worden toegepast.
De bewijslast dat de schuldenaar zijn verbintenis is nagekomen of heeft aangeboden na te komen, rust op de schuldenaar. Indien de schuldeiser meent dat die nakoming of dat aanbod tot nakoming niet overeenstemt met hetgeen verschuldigd was, draagt hij de bewijslast.
§ 2. De schuldeiser kan de nakoming van zijn verbintenis tevens opschorten wanneer het duidelijk is dat zijn schuldenaar zijn verbintenis niet zal hebben uitgevoerd op het einde van de uitvoeringstermijn en dat de gevolgen van die niet-nakoming voldoende ernstig zijn voor hem. De schuldeiser kan de nakoming van zijn verbintenis niet meer opschorten indien de schuldenaar voldoende waarborgen biedt voor de goede uitvoering van de zijne.
§ 3. Wanneer de verbintenis van de schuldenaar nog niet opeisbaar is of wanneer de goede trouw dat vereist, moet de opschorting zonder onnodige vertraging schriftelijk ter kennis worden gebracht. De kennisgeving vermeldt de reden van de opschorting en de omstandigheden die de opschorting rechtvaardigen.
Hoofdstuk 7. Nalatigheidsinterest
```

### civil-code-book-8-evidence-2019 p-53d84d6230505a26a16c1ac1 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Art. 8.24. Vermelding van de betaling op een akte of het dubbel ervan
De vermelding van een betaling of van een andere reden van bevrijding die door de schuldeiser wordt aangebracht op een originele akte die steeds in zijn bezit is gebleven, geldt als weerlegbaar vermoeden van bevrijding van de schuldenaar.
Hetzelfde geldt voor de vermelding die op het dubbel van een akte wordt aangebracht, mits dit dubbel in handen van de schuldenaar is.
Onderafdeling 5. Afschriften
```

### civil-code-book-8-evidence-2019 p-dec1a974420223aa3997ce06 (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Art. 8.25.Juridisch statuut van het afschrift
Het afschrift dat gemaakt werd door middel van een gekwalificeerde elektronische archiveringsdienst conform boek XII, titel 2, van het Wetboek van economisch recht heeft dezelfde wettelijke bewijswaarde als het onderhandse geschrift waarvan ze, behoudens bewijs van het tegendeel, verondersteld wordt een getrouwe en duurzame kopie te zijn. De overlegging van het origineel wordt niet vereist.
[1 Het gewaarmerkt afschrift dat gemaakt werd overeenkomstig artikel 1, vierde lid, van de wet van 16 maart 1803 op het notarisambt of overeenkomstig artikel 126 van de nieuwe gemeentewet heeft dezelfde wettelijke bewijswaarde als het geschrift waarvan het, tot betichting van valsheid, verondersteld wordt een getrouwe en duurzame kopie te zijn. De overlegging van het origineel wordt niet vereist.]1
Behalve in de gevallen waarin de wet anders bepaalt, vormt in alle andere gevallen het afschrift een feitelijk vermoeden of in voorkomend geval een begin van bewijs door geschrift wanneer de in artikel 8.1, 7° opgelegde voorwaarden vervuld zijn. Indien het origineel nog bestaat, kan de overlegging ervan altijd worden gevorderd.
----------
(1)<W 2024-03-28/60, art. 44, 002; Inwerkingtreding : 08-04-2024>
```

### civil-code-book-8-evidence-2019 p-c5a3ce58da1abd2eab0ae31c (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Art. 8.26. Afschriften van authentieke akten
§ 1. De afschriften van de authentieke akten zijn onderworpen aan de volgende regels.
Wanneer de oorspronkelijke akte niet meer bestaat, leveren de afschriften bewijs op naar de volgende onderscheidingen:
1° de grossen of eerste uitgiften hebben dezelfde bewijswaarde als het origineel.
Hetzelfde geldt voor gedematerialiseerde afschriften van notariële akten die zijn verleden overeenkomstig artikel 13, eerste lid, van de wet van 16 maart 1803 tot regeling van het notarisambt en waarvan overeenkomstig artikel 18 van voormelde wet een afschrift bewaard wordt in de Notariële Aktebank.
Hetzelfde geldt eveneens voor afschriften die afgeleverd zijn door een rechter, overeenkomstig de artikelen 1372 en volgende van het Gerechtelijk Wetboek, in aanwezigheid van de partijen of na correcte oproeping ervan, of voor afschriften die afgeleverd zijn in tegenwoordigheid van de partijen en met hun wederzijdse toestemming;
2° de afschriften die, zonder dat een rechter optreedt of zonder toestemming van de partijen, en sinds het afgeven van de grossen of eerste uitgiften, volgens de minuut van de akte afgeleverd zijn door de notaris voor wie de akte is verleden, of door een van zijn opvolgers, of door openbare ambtenaren die in die hoedanigheid de minuten in bewaring hebben, kunnen, ingeval het origineel is verloren gegaan, bewijs opleveren, wanneer het oude afschriften zijn.
Zij worden als oude afschriften beschouwd, wanneer zij meer dan dertig jaar oud zijn.
Indien zij minder dan dertig jaar oud zijn, kunnen zij slechts dienen tot begin van bewijs door geschrift;
3° wanneer de afschriften van de minuut van de akte afgeleverd zijn door anderen dan de notaris voor wie de akte is verleden, of een van zijn opvolgers, of openbare of ministeriële ambtenaren die, in die hoedanigheid, de minuten in bewaring hebben, kunnen die afschriften, hoe oud zij ook zijn, slechts dienen tot begin van bewijs door geschrift;
4° afschriften van afschriften kunnen, naargelang van de omstandigheden, worden beschouwd als eenvoudige inlichtingen.
§ 2. De overschrijving van een akte in de openbare registers kan slechts dienen tot begin van bewijs door geschrift; en daartoe is zelfs vereist:
1° dat het vaststaat dat alle minuten van de notaris uit het jaar waarin de akte schijnt te zijn opgemaakt, verloren zijn, of dat men bewijst dat de minuut van die akte door een bijzonder voorval is verloren gegaan;
2° dat er een regelmatig gehouden repertorium van de notaris bestaat, waaruit blijkt dat de akte op dezelfde datum is opgemaakt.
Wanneer beide voorwaarden zijn vervuld, kan het bewijs van de inhoud van de akte geleverd worden met alle bewijsmiddelen. Als het bewijs door getuigen toelaatbaar is, is het noodzakelijk dat zij die bij de akte getuige zijn geweest, indien zij nog in leven zijn, gehoord worden.
Onderafdeling 6. Teruggave van de akte door de schuldeiser aan de schuldenaar
```

### economic-law-code-2013 p-3f6edba020192e7c75d858ca (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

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

### economic-law-code-2013 p-05679021c8c8cf0f052094e5 (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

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

### economic-law-code-2013 p-6665efdb0307821166abeb74 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Art. I.19.[1 Voor de toepassing van Boek XVI gelden de volgende definities :
1� handelsvereniging, beroepsorde of organisatie : vereniging die uitsluitend of hoofdzakelijk het bestuderen, het beschermen en het bevorderen van de professionele of interprofessionele belangen van zijn leden tot doel heeft;
2� consumentengeschil : elk geschil tussen een consument en een onderneming met betrekking tot de uitvoering van een verkoop- of dienstenovereenkomst of tot het gebruik van een product;
3� buitengerechtelijke regeling van consumentengeschillen : elke tussenkomst van een door de overheid opgerichte entiteit of van een onafhankelijke private entiteit die een oplossing voorstelt of oplegt of die partijen bijeenbrengt met het oog op de regeling van het consumentengeschil;
4� gekwalificeerde entiteit : elke private of door een publieke overheid opgerichte entiteit die aan buitengerechtelijke regeling van consumentengeschillen doet en die voorkomt op de lijst die de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie opstelt en notificeert aan de Europese Commissie in uitvoering van de Richtlijn 2013/11/EU van het Europees Parlement en de Raad van 21 mei 2013 betreffende alternatieve beslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en Richtlijn 2009/22/EG.]1
5� [3 ...]3
[4 6� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]4
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 2, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 4, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2018-09-20/14, art. 4, 067; Inwerkingtreding : 20-10-2018>
(4)<W 2018-04-15/14, art. 45, 059; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 12. [1 - Definities eigen aan boek XV]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 3, 007; Inwerkingtreding : 09-05-2014>
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-9bd0344149a80c42a35d1aa2 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
36.
„dienst voor elektronisch aangetekende bezorging” : een dienst die het mogelijk maakt gegevens via elektronische middelen tussen derden te verzenden en die bewijs verschaft ten aanzien van het hanteren van de verzonden gegevens, met inbegrip van bewijs van het verzenden en ontvangen van de gegevens, en die de verzonden gegevens beschermt tegen het risico van verlies, diefstal, beschadiging of onbevoegde wijzigingen;
37.
„gekwalificeerde dienst voor elektronisch aangetekende bezorging” : een dienst voor elektronisch aangetekende bezorging die voldoet aan de in artikel 44 vastgestelde eisen;
▼M1
38.
„certificaat voor websiteauthenticatie” : elektronische attestering die het mogelijk maakt de authenticiteit van een website vast te stellen en die de website verbindt aan de natuurlijke of rechtspersoon aan wie het certificaat is afgegeven;
▼B
39.
„gekwalificeerd certificaat voor websiteauthenticatie” : certificaat voor websiteauthenticatie dat is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en voldoet aan de eisen van bijlage IV;
40.
„valideringsgegevens” : gegevens die worden gebruikt om een elektronische handtekening of elektronisch zegel te valideren;
▼M1
41.
„validering” : proces waarmee wordt nagegaan of, en wordt bevestigd dat, gegevens in elektronische vorm overeenkomstig deze verordening geldig zijn;
▼M1
42.
„Europese portemonnee voor digitale identiteit” : een elektronisch identificatiemiddel dat de gebruiker in staat stelt gegevens voor persoonsidentificatie en elektronische attesteringen van attributen veilig op te slaan, te beheren en te valideren met het oog op de verstrekking ervan aan vertrouwende partijen en andere gebruikers van Europese portemonnees voor digitale identiteit, en te ondertekenen middels gekwalificeerde elektronische handtekeningen of te verzegelen middels gekwalificeerde elektronische zegels;
43.
„attribuut” : een eigenschap, hoedanigheid, recht of toestemming van een natuurlijke of rechtspersoon of van een object;
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-bdf6fbf114d9c4903923cb55 (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
44.
„elektronische attestering van attributen” : een attestering in elektronisch formaat aan de hand waarvan attributen kunnen worden geauthenticeerd;
45.
„gekwalificeerde elektronische attestering van attributen” : een elektronische attestering van attributen die is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en die voldoet aan de eisen van bijlage V;
46.
„elektronische attestering van attributen uitgegeven door of namens een openbare instantie die verantwoordelijk is voor een authentieke bron” : een elektronische attestering van attributen uitgegeven door een openbare instantie die verantwoordelijk is voor een authentieke bron of door een openbare instantie die door de lidstaat is aangewezen voor het uitgeven van dergelijke attesteringen van attributen namens de openbare instanties die verantwoordelijk zijn voor authentieke bronnen overeenkomstig artikel 45 septies en bijlage VII;
47.
„authentieke bron” : een register of systeem, onder de verantwoordelijkheid van een openbare instantie of private entiteit, dat attributen omtrent een natuurlijke of rechtspersoon of een voorwerp bevat en verstrekt, en als een primaire bron van die informatie wordt beschouwd of krachtens Unie- of nationaal recht, met inbegrip van de bestuursrechtelijke praktijken, als authentiek wordt erkend;
48.
„elektronische archivering” : een dienst die de ontvangst, opslag, opvraging en verwijdering van elektronische gegevens en elektronische documenten verzorgt om de duurzaamheid en leesbaarheid ervan te garanderen alsook de integriteit, de vertrouwelijkheid en het bewijs van de oorsprong ervan gedurende de volledige bewaartermijn te vrijwaren;
49.
„gekwalificeerde elektronische archiveringsdienst” : een elektronische archiveringsdienst die wordt verstrekt door een verlener van gekwalificeerde vertrouwensdiensten en die voldoet aan de eisen die zijn vastgelegd in artikel 45 undecies;
50.
„EU-betrouwbaarheidskeurmerk van de portemonnee voor digitale identiteit” : een verifieerbare eenvoudige, herkenbare en op een duidelijke wijze meegedeelde indicatie dat een Europese portemonnee voor digitale identiteit is verstrekt overeenkomstig deze verordening;
51.
„sterke gebruikersauthenticatie” : een authenticatie op basis van ten minste twee authenticatiefactoren uit verschillende categorieën, hetzij kennis, iets wat alleen de gebruiker weet, bezit, iets wat alleen de gebruiker bezit, of een inherente eigenschap, iets wat de gebruiker is, die los van elkaar staan, zodat een inbreuk op een ervan de betrouwbaarheid van de andere niet in gevaar brengt, en die zo zijn ontworpen dat de vertrouwelijkheid van de authenticatiegegevens wordt beschermd;
52.
„elektronisch register” : een opeenvolging van elektronische gegevensbestanden die de integriteit van die bestanden en de nauwkeurigheid van de chronologische volgorde van die bestanden waarborgt;
53.
„gekwalificeerd elektronisch register” : een elektronisch register dat wordt verstrekt door een verlener van gekwalificeerde vertrouwensdiensten en dat voldoet aan de eisen die zijn vastgelegd in artikel 45 terdecies;
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-5633d846bcb22c45b34c3585 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
54.
„persoonsgegevens” : alle informatie zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
55.
„identiteitsmatching” : een proces waarbij persoonsidentificatiegegevens of elektronische identificatiemiddelen met een bestaande account van dezelfde persoon worden gematcht of gekoppeld;
56.
„gegevensbestand” : elektronische gegevens die samen met daaraan gerelateerde metagegevens zijn opgeslagen ter ondersteuning van de verwerking van de gegevens;
57.
„offlinemodus” : wat het gebruik van Europese portemonnees voor digitale identiteit betreft, een interactie tussen een gebruiker en een derde op een fysieke locatie, waarbij de Europese portemonnee voor digitale identiteit door het gebruik van korteafstandtechnologieën geen toegang tot systemen op afstand via elektronische communicatienetwerken hoeft te hebben ten behoeve van de interactie.
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-bf5c0c574b6fc2107119ca36 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Artikel 45 nonies
Aanvullende voorschriften voor de verlening van diensten voor elektronische attestering van attributen
1.
Verleners van gekwalificeerde en niet-gekwalificeerde diensten voor elektronische attestering van attributen mogen persoonsgegevens met betrekking tot de verlening van die diensten niet combineren met persoonsgegevens van andere door hen of hun commerciële partners aangeboden diensten.
2.
Persoonsgegevens met betrekking tot de verlening van elektronische attestering van attributen worden logisch gescheiden van andere door de verlener van elektronische attestering van attributen opgeslagen gegevens.
3.
Verleners van gekwalificeerde diensten voor elektronische attestering van attributen zorgen ervoor dat de verlening van dergelijke gekwalificeerde vertrouwensdiensten verloopt op een wijze die functioneel gescheiden is van andere door hen verleende diensten.
AFDELING 10
Elektronische archiveringsdiensten
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-bfcbf714b305cd30f6ed95c0 (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Artikel 45 decies
Rechtsgevolg van elektronische archiveringsdiensten
1.
Het rechtsgevolg en de toelaatbaarheid als bewijsmiddel in gerechtelijke procedures van elektronische gegevens of elektronische documenten die zijn bewaard via een elektronische archiveringsdienst, worden niet ontzegd louter op grond van het feit dat ze elektronisch zijn of niet bewaard zijn via een gekwalificeerde elektronische archiveringsdienst.
2.
Voor via een gekwalificeerde elektronische archiveringsdienst bewaarde elektronische gegevens en elektronische documenten geldt het vermoeden van integriteit van de gegevens en van juistheid van de oorsprong van de gegevens voor de duur van de termijn van bewaring door de verlener van gekwalificeerde vertrouwensdiensten.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-8b537aa1944dc6bd1a3b1ba9 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
Artikel 45 undecies
Eisen voor gekwalificeerde elektronische archiveringsdiensten
1.
Gekwalificeerde elektronische archiveringsdiensten voldoen aan de volgende eisen:
a)
zij worden verleend door gekwalificeerde verleners van vertrouwensdiensten;
b)
zij maken gebruik van procedures en technologieën die de duurzaamheid en leesbaarheid van elektronische gegevens en elektronische documenten kunnen waarborgen tot na de technologische geldigheidsduur en ten minste gedurende de wettelijke of contractuele bewaringstermijn, en handhaven daarbij de integriteit en de juistheid van de oorsprong van de gegevens;
c)
zij zorgen ervoor dat die elektronische gegevens en die elektronische documenten zodanig worden bewaard dat zij beschermd zijn tegen verlies en wijzigingen, behalve wijzigingen met betrekking tot de drager of het elektronisch formaat;
d)
zij stellen gemachtigde vertrouwende partijen ertoe in staat, op geautomatiseerde wijze verslagen te ontvangen waarin wordt bevestigd dat voor elektronische gegevens en elektronische documenten die zijn opgevraagd uit een gekwalificeerd elektronisch archief het vermoeden van integriteit van de gegevens geldt vanaf het begin van de bewaringstermijn tot het moment van opvraging.
Het in punt d) bedoelde verslag wordt op betrouwbare en efficiënte wijze verstrekt en draagt de gekwalificeerde elektronische handtekening of gekwalificeerde elektronische zegel van de verlener van de gekwalificeerde elektronische archiveringsdienst.
2.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor gekwalificeerde elektronische archiveringsdiensten. Indien een gekwalificeerde elektronische archiveringsdienst aan de toepasselijke normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de eisen voor gekwalificeerde elektronische archiveringsdiensten. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
AFDELING 11
Elektronische registers
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6669363459f4dba858ecf99e (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
02014R0910 — NL — 20.05.2024 — 001.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) Nr. 910/2014 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 23 juli 2014
betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG
(PB L 257 van 28.8.2014, blz. 73)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/1183 VAN HET EUROPEES PARLEMENT EN DE RAAD van 11 april 2024
L 1183
1
30.4.2024
▼B
VERORDENING (EU) Nr. 910/2014 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 23 juli 2014
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-ee85d8ef94877a53fe881aef (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6)

```text
betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG
HOOFDSTUK I
ALGEMENE BEPALINGEN
▼M1
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6, lk-a28c7b32-8402-48b8-84e7-77998113d30d)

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
Dossiernummer : 2019041329
Naar boven
Naar boven
```

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6, lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Titel
2019A12168
13 APRIL 2019. - BURGERLIJK WETBOEK - BOEK 8 : " Bewijs "(NOTA : Raadpleging van vroegere versies vanaf 14-05-2019 en tekstbijwerking tot 29-03-2024)
Bron: Justitie
Publicatie: 14 mei 2019
Nummer: 2019A12168
bladzijde: 46353
Dossiernummer: 2019-04-13/29
Inwerkingtreding : 1 november 2020
1 gearchiveerde versie
1 uitvoeringbesluit
```

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6, lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### civil-code-book-8-evidence-2019 p-32913bb9dd897ef5dec3d905 (context by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Tekst
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### civil-code-book-8-evidence-2019 p-43dd546d1aa7c650edafa7c6 (cited by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Art. 8.1.Definities
Wordt verstaan onder:
1° geschrift: een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn;
2° handtekening: een teken of een opeenvolging van tekens, aangebracht met de hand, elektronisch of via ieder ander procedé, waarmee een persoon zich identificeert en waaruit zijn wilsuiting blijkt;
3° elektronische handtekening: een handtekening conform artikel 3,10° tot 3,12° van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
4° onderhandse akte: een geschrift dat rechtsgevolgen beoogt, dat door de partij(en) ondertekend wordt met de bedoeling om met de inhoud ervan in te stemmen, en dat geen authentieke akte is;
5° authentieke akte: een geschrift dat in de wettelijke vorm is verleden voor een openbare of ministerieel ambtenaar die de bevoegdheid en hoedanigheid heeft om te instrumenteren;
6° ondertekend geschrift: elke onderhandse of authentieke akte;
7° begin van bewijs door geschrift: elk geschrift dat uitgaat van degene die een rechtshandeling betwist of van degene die hij vertegenwoordigt, en waardoor de aangevoerde rechtshandeling waarschijnlijk wordt gemaakt;
8° getuigenis: een verklaring afgelegd door een derde onder de voorwaarden van de artikelen 915 en volgende en 961/1 en volgende van het Gerechtelijk Wetboek;
9° feitelijk vermoeden: een bewijsmiddel waarbij de rechter het bestaan van één of meer onbekende feiten afleidt uit het voorhanden zijn van één of meer bekende feiten;
10° bekentenis: een erkenning door een persoon of door haar bijzonder gevolmachtigde vertegenwoordiger van een feit dat rechtsgevolgen tegen hem kan hebben;
11° samengestelde bekentenis: een bekentenis die gepaard gaat met verduidelijkingen of voorbehouden die van aard zijn om de rechtsgevolgen ervan teniet te doen of te beperken;
12° eed: een plechtige verklaring van een partij voor een rechter waarbij zij de waarachtigheid van haar beweringen bevestigt;
13° toelaatbaarheid: de verenigbaarheid van het bewijs met de regels in dit boek die bepalen onder welke voorwaarden een bepaald bewijsmiddel kan uitmaken van een betwist feit;
14° bewijswaarde: de mate waarin een bewijselement de rechter overtuigt;
15° wettelijke bewijswaarde: de mate waarin een bewijsmiddel volgens de wet bewijs oplevert en de rechter en de partijen door dit bewijsmiddel gebonden zijn.
Afdeling 2. Aanvullend karakter van de bewijsregels
```

### civil-code-book-8-evidence-2019 p-12617943993343293eab3349 (context by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Art. 8.2. Algemene regel
Behoudens de in dit boek opgenomen definities en behalve in de gevallen waarin de wet anders bepaalt, zijn alle regels van dit boek van aanvullend recht.
Afdeling 3. Voorwerp van het bewijs
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-f73bc961f64324137555f06d (context by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
10.
Een in een lidstaat verleende gekwalificeerde elektronische archiveringsdienst wordt in alle andere lidstaten erkend als een gekwalificeerde elektronische archiveringsdienst.
11.
Een in een lidstaat verstrekt gekwalificeerd elektronisch register wordt in alle andere lidstaten erkend als een gekwalificeerd elektronisch register.
▼B
AFDELING 4
Elektronische handtekeningen
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-3318ae33ffca77bf31a5a82c (cited by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Artikel 25
Rechtsgevolgen van elektronische handtekeningen
1.
Het rechtsgevolg van een elektronische handtekening en de toelaatbaarheid ervan als bewijsmiddel in gerechtelijke procedures mogen niet worden ontkend louter op grond van het feit dat de handtekening elektronisch is of niet aan de eisen voor gekwalificeerde elektronische handtekeningen voldoet.
2.
Een gekwalificeerde elektronische handtekening heeft hetzelfde rechtsgevolg als een handgeschreven handtekening.
▼M1 —————
▼B
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-31287c6048bc3d563ae7b3bd (context by lk-a28c7b32-8402-48b8-84e7-77998113d30d)

```text
Artikel 26
Eisen voor geavanceerde elektronische handtekeningen
►M1 ◄
Een geavanceerde elektronische handtekening voldoet aan de volgende eisen:
a)
zij is op unieke wijze aan de ondertekenaar verbonden;
b)
zij maakt het mogelijk de ondertekenaar te identificeren;
c)
zij komt tot stand met gegevens voor het aanmaken van elektronische handtekeningen die de ondertekenaar, met een hoog vertrouwensniveau, onder zijn uitsluitende controle kan gebruiken, en
d)
zij is op zodanige wijze aan de daarmee ondertekende gegevens verbonden, dat elke wijziging achteraf van de gegevens kan worden opgespoord.
▼M1
2.
Uiterlijk op 21 mei 2026 beoordeelt de Commissie of uitvoeringshandelingen moeten worden vastgesteld met daarin een lijst met referentienormen en, waar nodig, specificaties en procedures voor geavanceerde elektronische handtekeningen. Op basis van die beoordeling kan de Commissie dergelijke uitvoeringshandelingen vaststellen. Indien een geavanceerde elektronische handtekening aan de toepasselijke normen, specificaties en procedures voldoet, wordt aangenomen dat er overeenstemming is met de eisen voor geavanceerde elektronische handtekeningen. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (cited by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1° 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2° 500 000 euro voor het totaal van de materiële en immateriële schade;
3° 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1° van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2° en 3°, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (cited by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

```text
Art. 5. Mogen enkel uitgesloten worden van de dekking:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels ingevolge de blootstelling aan wettelijk verboden producten;
3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:
a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;
b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;
c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;
4° de contractuele, administratieve of economische boeten;
5° de vorderingen betreffende de adviezen die werden verstrekt in verband met:
a) keuze en plaats van een installatie, voor zover die vorderingen betrekking hebben op het financiële of economische nadeel dat volgt uit die keuze en niet op de intrinsieke kwaliteiten van de installatie, inzonderheid haar stabiliteit of haar werking;
b) conjunctuur of marktsituatie, financiële verrichtingen;
6° de vorderingen betreffende overschrijdingen van kostenramingen of budgetten, het ontbreken van controles of het maken van fouten in de kostenberekening alsook iedere vordering betreffende betwistingen of inhoudingen van honoraria en kosten;
7° schade ten gevolge van financiële verrichtingen, misbruik van vertrouwen, oplichting, verduistering of alle dergelijke handelingen, alsook oneerlijke concurrentie of aantasting van intellectuele rechten zoals uitvindingsoctrooien, handelsmerken, tekeningen of modellen en auteursrechten;
8° de vorderingen tot schadeloosstelling wegens milieuaantasting en de schade die hier het gevolg van is;
9° de burgerrechtelijke aansprakelijkheid van de maatschappelijke lasthebbers van de verzekerde onderneming krachtens de geldende wetgeving betreffende de fouten in het beheer die zij zouden begaan in hun hoedanigheid van bestuurder of zaakvoerder;
10° schade veroorzaakt door motorrijtuigen in de gevallen van aansprakelijkheid als beoogd door de wetgeving op de verplichte verzekering van motorrijtuigen;
11° schade voor dewelke de regelgeving in een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.
Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien.
De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
```

### construction-liability-insurance-act-2019 p-b7222e5753448f40383e695b (context by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-8306a325-c983-4b9a-99d7-83de15fec9d4)

```text
Art. 6. De verzekeringswaarborg geldt voor de vorderingen tot vergoeding die tijdens de looptijd van de verzekeringsovereenkomst schriftelijk worden ingesteld tegen de verzekerden of de verzekeringsonderneming op basis van een in deze overeenkomst gewaarborgde aansprakelijkheid en die betrekking hebben op schade die zich tijdens dezelfde looptijd heeft voorgedaan.
Worden ook in aanmerking genomen, op voorwaarde dat ze schriftelijk worden ingesteld tegen de verzekerde of de verzekeringsonderneming binnen een termijn van zesendertig maanden te rekenen van het einde van de verzekeringsovereenkomst, de vorderingen tot vergoeding die betrekking hebben op:
1° schade die zich tijdens de looptijd van deze overeenkomst heeft voorgedaan indien bij het einde van deze overeenkomst het risico niet door een andere verzekeringsonderneming is gedekt;
2° daden of feiten die aanleiding kunnen geven tot schade, die tijdens de duur van deze overeenkomst zijn voorgevallen en aan de verzekeringsonderneming zijn aangegeven.
```

### construction-liability-insurance-act-2019 p-24d3860568eda151a45c8b84 (cited by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-79a455e3-dc0d-4c75-9c13-96a653825e52, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-8358b731-31ee-4504-bbce-3f9c6daf4210, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 32. De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.
Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en haar uitvoeringsbesluiten, uiterlijk op de datum van de wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
```

### construction-liability-insurance-act-2019 p-0009584c04967a8b5aef8a0b (cited by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-79a455e3-dc0d-4c75-9c13-96a653825e52, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-8358b731-31ee-4504-bbce-3f9c6daf4210, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 33. Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019.
```

### construction-liability-insurance-act-2019 p-c8ab0e063341233e5b6b1bb3 (context by lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-79a455e3-dc0d-4c75-9c13-96a653825e52, lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-8358b731-31ee-4504-bbce-3f9c6daf4210, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 54 3602 Integraal Verslag : 24 en 25 april 2019
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
2° landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
3° veiligheids- en gezondheidscoördinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidscoördinator uit te oefenen in de zin van artikel 3, § 1, 12° of 13°, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
4° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateriële prestaties te verrichten in het kader van onroerende werken uitgevoerd in België; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5° verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6° en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;
6° de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7° België: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van België in de Noordzee;
8° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
9° de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt.
Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-7c49996d36bcd2c6bee63f4d (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Definities
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-ee26f0d0-675e-4045-af0a-640105c83707)

```text
Art. 10. § 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
§ 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### civil-code-book-7-act-2026 p-ca60cab7189bb50d0496d2fe (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 39. In artikel 7 van dezelfde wet worden de woorden "gedurende de periode van tien jaar volgend op de aanvaarding van de werken en" vervangen door de woorden "voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
Afdeling 8. - Wijziging van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector
```

### civil-code-book-7-act-2026 p-ae98c82f9a537068d0a700de (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 40. In artikel 3 van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector worden de woorden "de artikelen 1792 en 2270" vervangen door "artikel 7.4.57".
Afdeling 9. - Wijziging van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen
```

### civil-code-book-7-act-2026 p-51027582bc5fd5cd18d441bc (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 41. In artikel 5 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen worden de woorden "1788 en 1789" vervangen door de woorden "7.4.24 en 7.4.25".
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### construction-liability-insurance-act-2019 p-3d8df315747e68dff943852c (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
```

### construction-liability-insurance-act-2019 p-54add0896745b3da1b0c415a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Wijziging(en)
Wet van 22-07-2026 gepubliceerd op 23-09-2026
Gewijzigd artikel :3
Wet van 09-02-2024 gepubliceerd op 21-03-2024
Gewijzigde artikelen :
16; 19; 19/1; 19/2; 19/3; 19/4; 19/5
```

### construction-liability-insurance-act-2019 p-9c9e201c318f601601bbba94 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/2019/05/09/2019013002/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context by lk-16dc3810-a96d-4289-b17c-1d82ea145608, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08, lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-79a455e3-dc0d-4c75-9c13-96a653825e52)

```text
Art. 14. § 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverleners in de bouwsector vermelden:
1° de naam en het ondernemingsnummer van de verzekeringsonderneming;
2° het nummer van de verzekeringsovereenkomst.
§ 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-79a455e3-dc0d-4c75-9c13-96a653825e52)

```text
Art. 15. § 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
§ 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1° de ten laste gelegde feiten en de geschonden bepalingen;
2° het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3° dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
§ 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
§ 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
§ 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3, lk-79a455e3-dc0d-4c75-9c13-96a653825e52)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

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

### construction-liability-insurance-act-2019 p-71fc3fb29a19b406453f8ee0 (context by lk-53074c95-58c2-4970-970c-8e5bb341ef64)

```text
Art. 22. Artikel 2/2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, ingevoegd bij de wet van 18 juli 2013, wordt opgeheven.
HOOFDSTUK 11. - Wijzigingen aan de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### construction-liability-insurance-act-2019 p-1ab08ef04c7d6548a44cd2fe (cited by lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 23. In artikel 2 worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 7° worden de woorden "voor Verzekeringen." vervangen door de woorden "voor Verzekeringen;";
2° het artikel wordt aangevuld met een bepaling onder 8°, luidende:
"8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.".
In artikel 3, eerste lid, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 2° worden de woorden "ingevolge de blootstelling aan wettelijk verboden producten" opgeheven;
2° het lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.".
```

### construction-liability-insurance-act-2019 p-298eb01129cc73b233636f84 (cited by lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 24. Artikel 9 van dezelfde wet wordt vervangen als volgt:
"Art. 9. In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.".
```

### ten-year-liability-insurance-act-2017 p-51e5a2e95055e78541b07969 (context by lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
Hoofdstuk 2. - Toepassingsgebied
```

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (cited by lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder:
1° aannemer: iedere natuurlijke of rechtspersoon, die zich er toe verbindt om voor rekening van een ander en tegen rechtstreekse of onrechtstreekse vergoeding, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
2° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect wanneer zijn tussenkomst wettelijk verplicht is krachtens artikel 4 van dezelfde wet en voor zover zijn of haar activiteit betrekking heeft op in België uitgevoerde werken en geleverde prestaties;
3° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, immateriële prestaties te verrichten die betrekking hebben op een bepaald onroerend werk op woningen die in België gelegen zijn. Het betreft onroerende werken waarvoor de tussenkomst van de architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
4° woning: gebouw bestemd voor bewoning;
Hieronder wordt verstaan een gebouw of het gedeelte van een gebouw, inzonderheid een eengezinswoning of een appartement, dat van bij de aanvang van de onroerende werken wegens zijn aard uitsluitend of hoofdzakelijk is bestemd voor bewoning door een gezin of door een alleenstaande, en waar de verschillende gezinsactiviteiten worden uitgeoefend.
Zijn geen woning in de zin van deze omschrijving: de kamers in gemeenschappelijke gebouwen, d.w.z. de gebouwen waarvan ten minste één woonplaats of een sanitair lokaal wordt gebruikt door meerdere personen die onderling geen familiale band met elkaar hebben.
De Koning kan specifieke vormen van bewoning uitsluiten van het begrip woning.
5° [1 verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6°, en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;]1
[1 6° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
7° de minister: de minister bevoegd [2 voor Verzekeringen;]2]1
[2 8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2
----------
(1)<W 2018-07-30/47, art. 96, 002; Inwerkingtreding : 15-09-2018>
(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (context by lk-53074c95-58c2-4970-970c-8e5bb341ef64, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 3.Voor de toepassing van deze wet wordt met verzekering van de tienjarige burgerlijke aansprakelijkheid bedoeld, de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels [1 ...]1;
3° de schade van esthetische aard;
4° de zuivere immateriële schade;
5° de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;
6° de schade ingevolge niet-accidentele pollutie;
7° de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;
8° de materiële en immateriële schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval;
[1 9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.]1
De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
----------
(1)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/1. [1 § 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1° de toepassing van de transactieprocedure bedoeld in artikel 19;
2° een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3° een strafrechtelijke vervolging.
§ 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 191, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-64b3d5dff0545d8db522019b (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/2. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, of al dan niet een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie ervan afziet een strafvervolging in te stellen, of een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 192, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-c2e14b3ace1749ca47ec82f9 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19/3. [1 Indien het openbaar ministerie afziet van een strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van het Wetboek van strafvordering voor te stellen, bezorgt het een afschrift van de procedurestukken van het aanvullend opsporingsonderzoek aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 193, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
```

### construction-liability-insurance-act-2019 p-00b1312f1c4f7a20abd4a6a8 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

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
Dossiernummer : 2019050916
Naar boven
Naar boven
```

### construction-liability-insurance-act-2019 p-49cf4f13da92aa58441ca721 (cited by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Titel
2019013002
9 MEI 2019. - Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector (genoemd ook : "Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector") (NOTA : Raadpleging van vroegere versies vanaf 26-06-2019 en tekstbijwerking tot 21-03-2024)
Bron: Sociale Zekerheid
Publicatie: 26 juni 2019
Nummer: 2019013002
bladzijde: 65575
Dossiernummer: 2019-05-09/16
Inwerkingtreding : 1 juli 2019
Deze tekst heeft de volgende teksten gewijzigd:
2001012050 1939022050 2003011313 2017030353
1 gearchiveerde versie
4 uitvoeringbesluiten
```

### construction-liability-insurance-act-2019 p-c59d85dabd5d3049e2cd94e9 (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (context by lk-73a58596-6c29-4f6e-86e2-2560537d7ab7)

```text
Art. 11. § 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
§ 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
§ 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
§ 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (context by lk-79a455e3-dc0d-4c75-9c13-96a653825e52)

```text
Art. 13. § 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
§ 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie geëist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
§ 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
§ 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomité hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-fcd5c2bfc2171c724c4cd30a (context by lk-8358b731-31ee-4504-bbce-3f9c6daf4210, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 31. Deze wet wordt ook "Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector" genoemd".
```

### construction-liability-insurance-act-2019 p-7df450e3d77f812b244fc45a (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 25. In artikel 11 van dezelfde wet worden de volgende wijzigingen aangebracht:
1° in paragraaf 3 worden de woorden "de naam van de verzekeringsonderneming van de architect, diens polisnummer evenals" opgeheven;
2° artikel 11 wordt aangevuld met een paragraaf 4, luidende:
" § 4. Wanneer het beroep van architect uitgeoefend wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, werkende vennoten, bestuurders en leden van het directiecomité hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.".
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### ten-year-liability-insurance-act-2017 p-d87a78c3d14a5479465333df (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 9.[1 In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018>
Hoofdstuk 4. - Tariferingsbureau
```

### ten-year-liability-insurance-act-2017 p-59a3a09c342fa6efc29dc8be (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 10.§ 1. Met het oog op het verzekeren van de dekking voor de risico's bedoeld in deze wet, kan de Koning een Tariferingsbureau oprichten dat tot taak heeft het vaststellen van de premie en van de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de reguliere markt.
Het Tariferingsbureau wordt niet beschouwd als een verzekeringstussenpersoon in de zin van artikel 5, 20°, van de wet van 4 april 2014 betreffende de verzekeringen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. [1 Het kan voorwaarden opleggen ter beperking van het risico dat de verzekeringnemer vertoont. In het geval dat het Bureau weigert een premie vast te stellen, motiveert het zijn beslissing.]1
[1 De Koning legt de voorwaarden vast voor de werking van het Bureau, hierin begrepen de wijze van risicobeheer en de verplichtingen van de verzekeringsondernemingen.]1
§ 3. Het Tariferingsbureau bestaat uit vijf leden die de verzekeringsondernemingen vertegenwoordigen, twee leden die de architecten vertegenwoordigen, twee leden die de aannemers vertegenwoordigen en één lid dat de consumenten vertegenwoordigt. De leden worden door de Koning benoemd voor een termijn van zes jaar.
Zij worden gekozen [3 uit vier lijsten, één voorgesteld door de beroepsverenigingen van de verzekeringsondernemingen, één door de verenigingen die de architecten vertegenwoordigen, één door de verenigingen die de aannemers vertegenwoordigen en één door de verenigingen die de belangen vertegenwoordigen van de consumenten]3.
De Koning benoemt, voor een termijn van zes jaar, een voorzitter die geen deel uitmaakt van voorgaande categorieën.
De Koning legt de vergoedingen vast waarop de voorzitter en de leden van het Tariferingsbureau recht hebben.
De Koning duidt eveneens voor elk lid een plaatsvervanger aan. De plaatsvervangende leden worden op dezelfde manier gekozen als de effectieve leden.
Het Tariferingsbureau kan zich laten bijstaan door deskundigen, die geen stemrecht hebben.
De minister bevoegd voor Verzekeringen kan een waarnemer in het Tariferingsbureau afvaardigen.
[2 De voorzitter en de leden van het Tariferingsbureau, alsook de personen die voor het Tariferingsbureau taken uitoefenen zijn niet aansprakelijk voor hun beslissingen, handelingen of gedragingen in de uitoefening van hun wettelijke opdrachten behalve in geval van bedrog of zware fout.]2
§ 4. Het Tariferingsbureau rapporteert jaarlijks over haar werking. Dit rapport bevat eveneens een analyse van de tariefvoorwaarden toegepast door de verzekeraars. Dit wordt onverwijld overgemaakt aan de Kamer van volksvertegenwoordigers.
[1 § 5. Tenzij de Koning er anders over beslist, oefent het Bureau zijn activiteiten uit bij het Belgisch Gemeenschappelijk Waarborgfonds, bedoeld in artikel 19bis-2 van de wet van 21 november 1989 betreffende de verplichte aansprakelijkheidsverzekering inzake motorrijtuigen.".
§ 6. Het Bureau stelt zijn huishoudelijk reglement op en onderwerpt het aan de goedkeuring van de minister.
§ 7. Het Tariferingsbureau vertrouwt het beheer van de door hem getarifeerde risico's toe aan een of meer verzekeringsondernemingen die lid zijn van de Compensatiekas bedoeld in artikel 10/1.]1
----------
(1)<W 2018-07-30/47, art. 97, 002; Inwerkingtreding : 15-09-2018>
```

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-fad626b986c95ac0bc2691fa (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 20/1. [1 Deze wet wordt ook "Wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector" genoemd.]1
----------
(1)<Ingevoegd bij W 2019-05-09/16, art. 29, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-9f11a10424ff3fdb970c429d (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 21.De bepalingen van deze wet en van haar uitvoeringsbesluiten zijn van toepassing op de verzekeringsovereenkomsten onderschreven vanaf de inwerkingtreding van deze wet en van haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de formele aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en van haar uitvoeringsbesluiten ten laatste op de datum van wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet.
[1 Gedurende een jaar te rekenen vanaf de inwerkingtreding van deze wet, is indien het gaat om een overeenkomst als bedoeld bij artikel 1 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, de wet van toepassing op onroerende werken voor dewelke de aanvraag tot stedenbouwkundige vergunning later valt dan de inwerkingtreding van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 30, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-cfb8434f6b28a7693cba052f (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 22. Met uitzondering van artikel 10 dat in werking treedt op 1 december 2017, treedt deze wet in werking op 1 juli 2018.
```

### ten-year-liability-insurance-act-2017 p-64f0c51dda17d33bd532aaa8 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers : (www.dekamer.be) Stukken : 54-2412 (2016/2017) Integraal Verslag : 11 mei 2017.
```

