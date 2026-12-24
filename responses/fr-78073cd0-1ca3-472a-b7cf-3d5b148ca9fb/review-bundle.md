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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-847b9415-1c13-4b45-98b0-597e01e9b50e

- inputSha256: `19c290629681de9f71d3b41698e15bbe2062f01ce8933a77c2e73ce0a93ba18a`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-aac7f837d5991b4d5e154ee5 (context), civil-code-book-5-obligations-2022/p-ed1f7bd300ed39ecf1b8d1a5 (cited), civil-code-book-5-obligations-2022/p-21a593de78538d2df742a6af (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-847b9415-1c13-4b45-98b0-597e01e9b50e","kind":"obligation","title":"Transfer of a contract position (Civil Code art. 5.193): a contracting party may transfer its contract position to a third party with the other party's consent, which frees the transferor for debts falling due after the transfer unless the contract provides otherwise; consent given in advance takes effect only after notification or acknowledgement of the contract between transferor and transferee; without consent only the transferee can exercise the rights of the position, while the transferor stays jointly and severally bound for the consequences of their exercise, until the other party later accepts the transfer","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Een contractspartij kan met toestemming van de medecontractant zijn contractspositie overdragen aan een derde. Die overdracht bevrijdt de overdrager voor de schulden die na de overdracht opeisbaar worden, behoudens andersluidend contract."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Indien de medecontractant bij voorbaat zijn toestemming heeft gegeven, heeft de overdracht van de contractspositie pas uitwerking na kennisgeving of erkenning van het contract tussen de overdrager en overnemer."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Voor het overige, zijn de bepalingen van hoofdstukken 1 en 2 van overeenkomstige toepassing."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Indien de contractuele positie overgedragen is aan een derde zonder toestemming van de medecontractant, kan enkel de overnemer de rechten uitoefenen die voortvloeien uit die contractuele positie. De overdrager blijft niettemin hoofdelijk gehouden tot de gevolgen van de uitoefening van die rechten."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Voor het overige zijn de bepalingen van hoofdstuk 1 en artikel 5.191 van overeenkomstige toepassing."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ed1f7bd300ed39ecf1b8d1a5","quote":"Indien de medecontractant de overdracht nadien aanvaardt, is paragraaf 1 van overeenkomstige toepassing."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A contracting party that transfers its contract position, its co-contracting party, and the third party taking over the position (for example another contractor taking over a works contract).","evidenceIds":["e1"]},"action":{"text":"May transfer its contract position to a third party with the co-contracting party's consent; the transfer frees the transferor for debts that fall due after the transfer.","evidenceIds":["e1"]},"conditions":[{"text":"Where the co-contracting party gave its consent in advance, the transfer takes effect only after the contract between transferor and transferee has been notified to or acknowledged by it.","evidenceIds":["e2"]},{"text":"For the rest, the chapters on transfer of a claim (Chapter 1) and transfer of a debt (Chapter 2, arts. 5.187 to 5.192, see lk-11e0af14-8f50-4016-be8b-98123681ab62) apply by analogy to a consented transfer.","evidenceIds":["e3"]}],"exceptions":[{"text":"The release of the transferor applies unless the contract provides otherwise.","evidenceIds":["e1"]},{"text":"Without the co-contracting party's consent, only the transferee can exercise the rights arising from the position, but the transferor remains jointly and severally bound for the consequences of the exercise of those rights; for the rest Chapter 1 and art. 5.191 (imperfect debt transfer) apply by analogy.","evidenceIds":["e4","e5"]},{"text":"If the co-contracting party later accepts a transfer made without its consent, the consented-transfer rules (paragraph 1) apply by analogy.","evidenceIds":["e6"]}],"timing":[{"text":"The transferor is freed only for debts that fall due after the transfer.","evidenceIds":["e1"]}],"limitations":["Research package rq-2ff370bbb3ddf2a2f325a78eb9d40bb5 (civil-code-book-5-obligations-2022). Passage: p-ed1f7bd300ed39ecf1b8d1a5 (art. 5.193, Chapter 3 'Overdracht van contract').","LR5 improvement 2026-12-16: split from the compound record lk-73e38075-a369-497f-b5eb-86b263971eba, which two blind Opus initial reviews (run-lr5-opus-w8-8490-a and -b, package lp-8490d0ad5fbe3feae19c4767) found joined separate rules with different triggers and consequences; this record states the transfer of a contract position (art. 5.193, Chapter 3); the transfer of a debt (arts. 5.187 to 5.192, Chapter 2) is in lk-11e0af14-8f50-4016-be8b-98123681ab62. Quotations re-checked against the archived text. The original keeps its text and history.","Source: Justel consolidated Dutch text of Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022; header: in force 1 January 2023, text updated to 1 July 2024). The extraction replaces the section sign, the degree sign and some accented letters with a replacement character, so some quotes stop before them. Not the Official Gazette text.","Currency checked on 16 December 2026: the archived Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 5 to 9, p-83f27e940685b403569b150e to p-3ea282754549fc1e246f7924) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160; the Book 5 articles cited here are not amended by it. Any other amendment after 1 July 2024 is unknown (not archived).","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Public-procurement rules on replacing a contractor, and contract clauses that restrict or allow a transfer, were not read for this record.","For Flie: a takeover of a contract (for example another contractor taking over a work order) is office data; Flie could record the date and the client's consent as a document, never infer it.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-73e38075-a369-497f-b5eb-86b263971eba","evidenceIds":["e1"],"note":"Atomic successor: art. 5.193 (transfer of a contract position)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7","e8","e9"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8fc90158-f2be-4001-aa61-491c9bff121b

- inputSha256: `29a743f27d97a5b6b58070d256fd97108dac75e9b79a1aa5247d087b118f7dd8`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-e855560933a90dee4018f909 (context), civil-code-book-5-obligations-2022/p-1f04c04b7de3bb21ed8323c7 (cited), civil-code-book-5-obligations-2022/p-62da0882026a115de829640e (cited), civil-code-book-5-obligations-2022/p-3e552c459560dffc5998d8a9 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fc90158-f2be-4001-aa61-491c9bff121b","kind":"financial","title":"Late-payment interest under the general law (Civil Code arts. 5.240-5.241): compensation for delay in paying a money debt consists only of interest at the statutory rate, besides any right to extrajudicial collection costs and save exceptions in law or contract; this moratory interest is owed without proof of loss from the day of the notice of default unless law or contract makes it run automatically, and may be exceeded in case of intentional fault; for a debt of value the creditor has a right to full repair, with compensatory interest from the occurrence of the damage","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1f04c04b7de3bb21ed8323c7","quote":"Onverminderd het recht op buitengerechtelijke invorderingskosten, bestaat het herstel verschuldigd wegens vertraging in de nakoming van een geldschuld uitsluitend in de interest aan de wettelijke interestvoet, behoudens de uitzonderingen waarin de wet of het contract voorzien."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1f04c04b7de3bb21ed8323c7","quote":"Deze moratoire interest is verschuldigd zonder dat de schuldeiser het bestaan en de omvang van de schade hoeft te bewijzen."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1f04c04b7de3bb21ed8323c7","quote":"Zij is verschuldigd vanaf de dag van de ingebrekestelling, tenzij de wet of het contract ze van rechtswege doet lopen."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1f04c04b7de3bb21ed8323c7","quote":"Bij een opzettelijke fout van de schuldenaar kan het herstel de interest aan de wettelijke interestvoet te boven gaan."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-62da0882026a115de829640e","quote":"Bij vertraging in de betaling van een waardeschuld heeft de schuldeiser recht op integraal herstel, tenzij in de gevallen bepaald bij wet of contract."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-62da0882026a115de829640e","quote":"De compensatoire interest is verschuldigd vanaf het ontstaan van de schade."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor late in paying a money debt, and its creditor.","evidenceIds":["e1"]},"action":{"text":"Pay moratory interest at the statutory interest rate as the compensation for delay, without the creditor having to prove loss.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The right to extrajudicial collection costs is unaffected; law or contract may provide exceptions.","evidenceIds":["e1"]},{"text":"For delay in paying a debt of value (such as damages), the creditor is entitled to full repair unless law or contract provides otherwise.","evidenceIds":["e5"]}],"exceptions":[{"text":"In case of intentional fault by the debtor, compensation may exceed interest at the statutory rate.","evidenceIds":["e4"]}],"timing":[{"text":"Moratory interest runs from the day of the notice of default, unless law or contract makes it run automatically.","evidenceIds":["e3"]},{"text":"Compensatory interest is owed from the occurrence of the damage.","evidenceIds":["e6"]}],"limitations":["Research package rq-4df47fda7915ea9bc7f9eff886c600f6 (civil-code-book-5-obligations-2022). Assigned passages p-1f04c04b7de3bb21ed8323c7, p-62da0882026a115de829640e.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","The statutory interest rate itself is not in the passage. Between businesses the Act of 2 August 2002 on late payment in commercial transactions makes interest run automatically at its own rate and adds a fixed collection indemnity; consumer debts have other rules. Neither was read here.","For Flie: if invoices are ever kept, Flie could show the due date and an overdue status; any interest amount must come from a rate and rule the office sets, never from a rate Flie decides.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7","e8","e9"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb

- inputSha256: `38c27a5fd949393f54642508427e12f5e6e3d6c463700d328c6371df68432bb5`
- dependencyDigests: `{"lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f": "700bbd919b0a3c4017ae05430cd8c50858e0c27561ede1333be4ff7900f5fe4b"}`
- passages: civil-code-book-5-obligations-2022/p-c9e5420f14b3f69486f5b5f0 (context), civil-code-book-5-obligations-2022/p-442cb7c36cafb6ff66893cd1 (cited), civil-code-book-5-obligations-2022/p-35c0017866e3a265c7b087a1 (cited), civil-code-book-5-obligations-2022/p-ce68644e14f9aac4e22e9016 (context), civil-code-book-5-obligations-2022/p-1d3c04253112ae880bdf2f51 (cited), civil-code-book-5-obligations-2022/p-3b9273eae2b5b17ce72119a4 (context), civil-code-book-5-obligations-2022/p-9358eb2ed9fafe4a2f45a3a5 (context), civil-code-book-5-obligations-2022/p-402b986f8f146875e5221b3d (cited), civil-code-book-5-obligations-2022/p-42311350b51cfa532c8aa924 (context), civil-code-book-5-obligations-2022/p-8d0c6e33f5ef86d2fde1602a (cited), civil-code-book-5-obligations-2022/p-a2b48fde1659ebd30c5479dc (context), civil-code-book-5-obligations-2022/p-4c53dc2ac535adfc4a2b4a5d (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (context), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (cited), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb","kind":"obligation","title":"Default of the debtor (Civil Code art. 5.227): a debtor whose non-performance is attributable to it and who has been given notice of default under arts. 5.231 to 5.233 is in default, and from then on bears the consequences of force majeure, unless agreed otherwise and except where, under art. 5.267, the object would equally have perished at the creditor's had it been delivered (also for obligations to do or not to do, but not for an object taken by intentional fault)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-442cb7c36cafb6ff66893cd1","quote":"Wanneer de niet-nakoming van de verbintenis hem toerekenbaar is en hij in gebreke werd gesteld volgens de eisen van de artikelen 5.231 tot 5.233, is de schuldenaar in verzuim."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-442cb7c36cafb6ff66893cd1","quote":"Vanaf dat ogenblik komen de gevolgen van overmacht voor zijn rekening, behoudens anders is overeengekomen en behoudens het geval van artikel 5.267."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1d3c04253112ae880bdf2f51","quote":"Zelfs wanneer de schuldenaar in gebreke is, en indien hij de gevallen van overmacht niet op zich heeft genomen, vervalt de verbintenis, en is de schuldenaar van elke verbintenis bevrijd, als het voorwerp eveneens bij de schuldeiser was tenietgegaan, ware het hem geleverd."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1d3c04253112ae880bdf2f51","quote":"Het eerste lid is ook van overeenkomstige toepassing op de verbintenissen die betrekking hebben op een prestatie om iets te doen of niet te doen."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1d3c04253112ae880bdf2f51","quote":"Indien echter de eigenaar van een voorwerp daarvan is beroofd door een opzettelijke fout, stelt zijn verlies de ontvreemder niet vrij van de verplichting de schade te herstellen."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-402b986f8f146875e5221b3d","quote":"De ingebrekestelling is de eenzijdige rechtshandeling waarbij de schuldeiser duidelijk en ondubbelzinnig kennis geeft aan de schuldenaar van zijn wil om de nakoming van diens verbintenis te eisen."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"De ingebrekestelling is niet vereist wanneer zij geen nut meer heeft."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-35c0017866e3a265c7b087a1","quote":"Eenmaal in verzuim, behoudt de schuldenaar het recht om de uitvoering van de verschuldigde prestatie aan te bieden voor zover deze nog nut vertoont voor de schuldeiser. Desgevallend is de schuldenaar gehouden tot herstel van de schade."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ca68629469110d8b7ac66a5c","quote":"De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor (for example a contractor) in attributable non-performance that has received a notice of default.","evidenceIds":["e1"]},"action":{"text":"Bears the consequences of force majeure from the moment it is in default.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The non-performance is attributable to the debtor: it can be blamed for a fault or must answer for it under the law or a legal act (art. 5.225).","evidenceIds":["e1","e9"]},{"text":"The debtor was given notice of default under arts. 5.231 to 5.233: a unilateral legal act by which the creditor clearly and unambiguously notifies the debtor that it demands performance (art. 5.231, see lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef).","evidenceIds":["e1","e6"]},{"text":"Art. 5.233 lists cases in which a notice of default is not required because it no longer serves a purpose; the record does not decide how that applies to a particular delay.","evidenceIds":["e7"]}],"exceptions":[{"text":"The parties may agree otherwise.","evidenceIds":["e2"]},{"text":"Art. 5.267: even a debtor in default that has not assumed the risk of force majeure is freed of every obligation if the object would equally have perished at the creditor's had it been delivered; this applies by analogy to obligations to do or not to do; but a person who took an object from its owner by intentional fault is not freed of the obligation to repair the damage by its loss.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"The transfer of the force-majeure risk runs from the moment the debtor is in default.","evidenceIds":["e2"]},{"text":"Once in default, the debtor keeps the right to offer performance as long as it is still of use to the creditor, and is then liable to repair the damage (art. 5.228, purging of default).","evidenceIds":["e8"]}],"limitations":["Research package rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Passages: p-442cb7c36cafb6ff66893cd1 (art. 5.227), with p-1d3c04253112ae880bdf2f51 (art. 5.267), p-402b986f8f146875e5221b3d (art. 5.231), p-8d0c6e33f5ef86d2fde1602a (art. 5.233), p-35c0017866e3a265c7b087a1 (art. 5.228) and p-ca68629469110d8b7ac66a5c (art. 5.225).","LR5 improvement 2026-12-16: split from the compound record lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b, which two blind Opus initial reviews (run-lr5-opus-w8-8490-b, package lp-8490d0ad5fbe3feae19c4767) found joined separate rules with different triggers and consequences; this record states art. 5.227 (default after notice and the transfer of the force-majeure risk) with its art. 5.267 exception, now stated from the archived text; force majeure and the duty to inform (art. 5.226) are in lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f. Quotations re-checked against the archived text. The original keeps its text and history.","Source: Justel consolidated Dutch text of Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022; header: in force 1 January 2023, text updated to 1 July 2024). The extraction replaces the section sign, the degree sign and some accented letters with a replacement character, so some quotes stop before them. Not the Official Gazette text.","Currency checked on 16 December 2026: the archived Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 5 to 9, p-83f27e940685b403569b150e to p-3ea282754549fc1e246f7924) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160; the Book 5 articles cited here are not amended by it. Any other amendment after 1 July 2024 is unknown (not archived).","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","For Flie: Flie could record the date of a notice of default sent or received as a document for the office; Flie must not decide that a party is in default or who bears a loss.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 5.227 (default and the force-majeure risk) with art. 5.267."},{"type":"EXCEPTION_TO","target":"lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f","evidenceIds":["e2"],"note":"A debtor in default bears the consequences of force majeure, which otherwise free it or suspend performance under art. 5.226."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10","e11","e12"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ecc87fb-356a-4e71-8e4c-8d946410117e

- inputSha256: `286f95d4a06831c26649db2ae8ceed1f218baeaa89d297d4fd31bfd082ff9c52`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-10135e04f4a17d79f7141ac8 (context), civil-code-book-5-obligations-2022/p-d45b0f312956144e00408f4c (cited), civil-code-book-5-obligations-2022/p-b113875808d3b0c4e4a172f9 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ecc87fb-356a-4e71-8e4c-8d946410117e","kind":"reference","title":"Direct action (Civil Code art. 5.110): the law may give a creditor the right to claim, in its own name and for its own account, performance from its debtor's debtor up to what that sub-debtor owes its own creditor; unless the law provides otherwise, the sub-debtor may raise against that creditor all defences it had against its own creditor when the creditor notified the exercise of its right, and all defences its own creditor has against the claimant","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-d45b0f312956144e00408f4c","quote":"De wet kan een schuldeiser het recht verlenen om in eigen naam en voor eigen rekening de nakoming van een prestatie te eisen van de schuldenaar van zijn schuldenaar ten belope van hetgeen deze aan zijn schuldeiser verschuldigd is."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-d45b0f312956144e00408f4c","quote":"Tenzij de wet anders bepaalt, kan de onderschuldenaar tegen de hoofdschuldeiser alle excepties inroepen waarover hij beschikt tegen de hoofdschuldenaar op het ogenblik waarop die schuldeiser de uitoefening van zijn recht ter kennis brengt."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-d45b0f312956144e00408f4c","quote":"Tenzij de wet anders bepaalt, kan de onderschuldenaar ook alle excepties inroepen waarover de hoofdschuldenaar tegen de hoofdschuldeiser beschikt."},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A creditor to whom a statute grants a direct action (for example a subcontractor under old Civil Code art. 1798), and the debtor's debtor (for example the building owner).","evidenceIds":["e1"]},"action":{"text":"The creditor may claim, in its own name and for its own account, performance from its debtor's debtor up to what that sub-debtor owes the debtor.","evidenceIds":["e1"]},"conditions":[{"text":"A direct action exists only where the law grants it.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless the law provides otherwise, the sub-debtor may raise all defences it had against its own creditor at the moment the claimant notified the exercise of its right, and all defences its own creditor has against the claimant.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The sub-debtor's defences against its own creditor are fixed at the moment the claimant notifies the exercise of the direct action.","evidenceIds":["e2"]}],"limitations":["Research package rq-71eb7a228ca3b3abb20ef5d13bae8ded (civil-code-book-5-obligations-2022). Assigned passage p-d45b0f312956144e00408f4c.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","The specific direct claim of workers and subcontractors against the building owner is old Civil Code art. 1798 (p-e07a3ea7381e92db5fabd7bf of civil-code-1804-contracts-part, outside this batch; repealed from 1 September 2027 for new contracts according to the source registry); its own rules, including the deposit of disputed amounts, prevail ('tenzij de wet anders bepaalt') and were not claimed here.","For Flie: a notice of a subcontractor's direct claim received by a client is the office's matter; Flie at most stores the dated notice with the site.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4","e5","e6"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a564cb0a-ddb8-45c1-983d-27af42d81de4

- inputSha256: `766ad59a3e3f9144ed68711501123502ccf1073f99b68c69b920256cb5f394f1`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-72728d0e8223896f87a22158 (context), civil-code-book-5-obligations-2022/p-89cd8eee66d8e67c2e4c631a (cited), civil-code-book-5-obligations-2022/p-bccd2fee97f000bf05ac91b0 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a564cb0a-ddb8-45c1-983d-27af42d81de4","kind":"definition","title":"Obligations of means and of result (Civil Code art. 5.72): under an obligation of means the debtor must give all the care of a prudent and reasonable person to reach a result and the creditor must prove the debtor's fault; under an obligation of result the debtor must reach a specific result, and if it is not reached the debtor's fault is presumed unless force majeure is shown","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-89cd8eee66d8e67c2e4c631a","quote":"De inspanningsverbintenis is een verbintenis die de schuldenaar ervan verplicht om alle zorg te verstrekken die eigen is aan een voorzichtig en redelijk persoon om een bepaald resultaat te bereiken. Het bewijs van de fout van de schuldenaar rust op de schuldeiser."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-89cd8eee66d8e67c2e4c631a","quote":"De resultaatsverbintenis is een verbintenis die de schuldenaar ervan verplicht om een bepaald resultaat te bereiken. Indien het resultaat niet wordt bereikt, wordt de fout van de schuldenaar vermoed, tenzij overmacht wordt aangetoond."},{"id":"e3","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A contractual debtor (for example a contractor) and its creditor (the client).","evidenceIds":["e1","e2"]},"action":{"text":"Defines the two scopes of a contractual obligation: an obligation of means (all the care of a prudent and reasonable person) and an obligation of result (reaching a specific result).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Obligation of means: the creditor must prove the debtor's fault.","evidenceIds":["e1"]},{"text":"Obligation of result: if the result is not reached, the debtor's fault is presumed.","evidenceIds":["e2"]}],"exceptions":[{"text":"Under an obligation of result the debtor escapes the presumption by proving force majeure.","evidenceIds":["e2"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-89cd8eee66d8e67c2e4c631a.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Whether a given construction or service obligation is one of means or of result depends on the contract and case law, which were not researched.","For Flie: work-order and site records (what was done, when, by whom, photos) can serve as evidence in either case; Flie does not classify obligations.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3","e4","e5"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae

- inputSha256: `f5ef3ed6d877b0f073c2a14a9a017dcb17aa926e90edf967d8a394bdf7365f19`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-4f5893c83a4c27c294817f05 (context), civil-code-book-5-obligations-2022/p-70f891a83b44955bf235944d (cited), civil-code-book-5-obligations-2022/p-937075ea541c976929ab841d (context), civil-code-book-5-obligations-2022/p-6201eacb2b16d6ec7715a24d (cited), civil-code-book-5-obligations-2022/p-7bd549d26cbb47506caeef00 (cited), civil-code-book-5-obligations-2022/p-b2bb1cceb32b81ea2e0e5da1 (context), civil-code-book-5-obligations-2022/p-c584d975b91a895c423d64aa (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (context), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (cited), civil-code-book-5-obligations-2022/p-c9e5420f14b3f69486f5b5f0 (context), civil-code-book-5-obligations-2022/p-42311350b51cfa532c8aa924 (context), civil-code-book-5-obligations-2022/p-8d0c6e33f5ef86d2fde1602a (cited), civil-code-book-5-obligations-2022/p-a2b48fde1659ebd30c5479dc (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae","kind":"obligation","title":"Price reduction for non-performance (Civil Code arts. 5.97 and 5.83): unless the parties agreed otherwise, where an attributable non-performance is not serious enough to justify termination, the creditor may, after a notice of default (arts. 5.231 to 5.233), claim a price reduction in court or apply it by written notice stating the reason; the reduction is proportional to the difference, at the time of contracting, between the value of the performance received and of the performance agreed; the creditor cannot also claim damages for that value difference but can for any other damage","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-70f891a83b44955bf235944d","quote":"In geval van een niet-nakoming die onvoldoende ernstig is om de ontbinding te rechtvaardigen, kan de schuldeiser in rechte de prijsvermindering eisen."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-70f891a83b44955bf235944d","quote":"De prijsvermindering kan ook worden doorgevoerd door een schriftelijke kennisgeving van de schuldeiser, met aanduiding van de reden van de vermindering."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-70f891a83b44955bf235944d","quote":"De prijsvermindering is evenredig met het verschil, op het tijdstip van de contractsluiting, tussen de waarde van de ontvangen prestatie en de waarde van de overeengekomen prestatie."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-70f891a83b44955bf235944d","quote":"De schuldeiser die de prijsvermindering verkrijgt, kan geen herstel eisen ter compensatie van dat waardeverschil. Hij kan dat wel eisen voor elke andere schade."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op prijsvermindering;"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"De in werking stelling van de sancties bedoeld in het eerste lid, 1"},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6201eacb2b16d6ec7715a24d","quote":"De niet-nakoming is toerekenbaar aan de schuldenaar in de zin van artikel 5.225."},{"id":"e10","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ca68629469110d8b7ac66a5c","quote":"De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan."},{"id":"e11","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"De ingebrekestelling is niet vereist wanneer zij geen nut meer heeft."},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e14","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A creditor (for example a client) facing an attributable non-performance by its debtor that is not serious enough to justify termination.","evidenceIds":["e1","e5"]},"action":{"text":"May claim a price reduction in court, or apply it by a written notice to the debtor stating the reason for the reduction.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The non-performance is not serious enough to justify termination of the contract.","evidenceIds":["e1"]},{"text":"The non-performance is attributable to the debtor: price reduction is one of the sanctions for attributable non-performance (art. 5.83, 4°), and non-performance is attributable only if the debtor can be blamed for a fault or must answer for it under the law or a legal act (arts. 5.82 and 5.225).","evidenceIds":["e5","e6","e9","e10"]},{"text":"The price reduction must be preceded by a notice of default in accordance with arts. 5.231 to 5.233 (art. 5.83, last paragraph; see lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef); under art. 5.233 a notice is not required where it no longer serves a purpose.","evidenceIds":["e7","e8","e11"]}],"exceptions":[{"text":"The parties may agree otherwise on the sanctions available for attributable non-performance (art. 5.83, first paragraph).","evidenceIds":["e5"]},{"text":"A creditor that obtains a price reduction cannot also claim damages for the same value difference, but can claim damages for any other loss.","evidenceIds":["e4"]}],"quantities":[{"text":"The reduction is proportional to the difference, at the time of contracting, between the value of the performance received and the value of the performance agreed.","evidenceIds":["e3"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-70f891a83b44955bf235944d.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section and degree signs with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text. Currency checked on 16 December 2026: the archived Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 5 to 9) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160, so arts. 5.82, 5.83, 5.97, 5.225 and 5.231 to 5.233 are not amended by it; any other amendment after 1 July 2024 is unknown (not archived).","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","LR5 improvement 2026-12-16: following blind Opus initial reviews (run-lr5-opus-w8-8490-a and -b), the attributability condition and the prior notice of default of art. 5.83 (p-7bd549d26cbb47506caeef00), with the exception of art. 5.233, and the parties' freedom to agree otherwise are now stated as conditions and an exception; the earlier note that the combination with art. 5.83 was not researched is withdrawn. From 1 September 2027, Book 7 of the Civil Code (archived Act of 22 July 2026, transitional art. 49) derogates from art. 5.97 for consumer sales (art. 7.2.57, para. 2: price reduction even for a sufficiently serious lack of conformity, p-1d0d7be70e3c4138c56aacae) and for settlement agreements (art. 7.7.16: no price reduction by notice, p-3e0b1cbc6f6c2cbf470b0069); no derogation for works or service contracts was identified, which is not proof that none exists.","For Flie: a customer's written notice of a price reduction for incomplete or defective work could be attached to the work order with its date and stated reason, for the office to handle; Flie must not compute or accept the reduction.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e12","e13","e14"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a70d4b5b-9600-430f-92c3-7b480d7461e6

- inputSha256: `e134dcef70922402f65f2ff8e83f5c1df294f9ab77a3c98a85a905903ee14b50`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-3c2772edfe1a1a6ef6a97046 (context), civil-code-book-5-obligations-2022/p-779b93a962820fcc0c038f08 (cited), civil-code-book-5-obligations-2022/p-e637cccb427771925ddb9e5e (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a70d4b5b-9600-430f-92c3-7b480d7461e6","kind":"obligation","title":"Joint and several liability between enterprises (Civil Code art. 5.160): debtors are jointly and severally liable when bound to the same performance and the creditor may claim the whole from each; such liability arises from law or contract and is not presumed, but exists by law between enterprises (Code of Economic Law art. I.1, 1°) bound to the same contractual obligation, except for a natural-person enterprise whose obligation is manifestly unrelated to its business","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Er bestaat hoofdelijkheid tussen schuldenaars wanneer zij gehouden zijn tot dezelfde prestatie en de schuldeiser ieder van hen voor het geheel kan aanspreken."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Passieve hoofdelijkheid ontstaat uit de wet of uit een contract. Zij wordt niet vermoed."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Zij bestaat van rechtswege tussen ondernemingen, in de zin van artikel I.1, eerste lid, 1"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"van het Wetboek van economisch recht, die tot een zelfde contractuele verbintenis gehouden zijn."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Deze regel is evenwel niet van toepassing indien de onderneming een natuurlijke persoon is en haar contractuele verbintenis kennelijk vreemd is aan de onderneming."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"Enterprises bound together to the same contractual obligation, for example contractors that jointly undertake a works contract.","evidenceIds":["e3","e4"]},"action":{"text":"Are jointly and severally liable by law: the creditor may claim the whole performance from any of them.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Outside this rule, joint and several liability between debtors arises only from law or contract and is not presumed.","evidenceIds":["e2"]}],"exceptions":[{"text":"The legal rule does not apply to an enterprise that is a natural person whose contractual obligation is manifestly unrelated to its business.","evidenceIds":["e5"]}],"limitations":["Research package rq-71eb7a228ca3b3abb20ef5d13bae8ded (civil-code-book-5-obligations-2022). Assigned passage p-779b93a962820fcc0c038f08.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","The creditor's choice of debtor, the effect of payment by one debtor (art. 5.161) and the split and recourse between co-debtors (art. 5.164) are stated in lk-bf11d1e8-488c-4681-af12-16e987d768f6; on 2026-12-09 the art. 5.161 part of this proposition was left to that one so that the article is stated once. Whether parties may exclude this legal joint liability by contract (Book 5 is mostly supplementary law) and how it applies to temporary associations or subcontracting chains was not researched. Statutory joint liability for social, tax and wage debts (for example lk-30c9c4b6, lk-b8c62e17, lk-11c370e7) is a separate regime.","Art. 9 of the Act of 22 July 2026 (archived as civil-code-book-7-act-2026, p-3ea282754549fc1e246f7924; in force 1 September 2027 per the Justel header) deletes the words referring to Code of Economic Law art. I.1, first paragraph, 1° from art. 5.160 § 2, second paragraph; what 'enterprise' means from then on was not researched.","For Flie: when a site is carried out jointly with another company, the office could record the co-contractors per site; Flie must not decide who is liable.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7","e8"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. Art. 9 of the Act of 22 July 2026 deletes the reference to art. I.1 of the Code of Economic Law from 1 September 2027, so this wording changes then; the rule itself continues."},"verifiedOn":"2026-12-24"}}
```

## lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68

- inputSha256: `6afb55629c8e02d44b1221195286080c9d33e0bc389764950156eb59b68d1cf6`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-ed1f7bd300ed39ecf1b8d1a5 (context), civil-code-book-5-obligations-2022/p-21a593de78538d2df742a6af (cited), civil-code-book-5-obligations-2022/p-666ca17a3d24cc4972732f5c (context), civil-code-book-5-obligations-2022/p-1307cf77da802f1b18bedda5 (context), civil-code-book-5-obligations-2022/p-8087056753658e6279092641 (cited), civil-code-book-5-obligations-2022/p-09cf75cc53f87b72c81c724a (cited), civil-code-book-5-obligations-2022/p-6b6a7562187c88618c135a8e (cited), civil-code-book-5-obligations-2022/p-4297c6e608079f9a2215ca50 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68","kind":"obligation","title":"Valid payment (Civil Code arts. 5.194 and 5.197-5.199): payment is the voluntary performance of the owed prestation and discharges the debtor; it must be made to the creditor or to a person authorised by the creditor, the court or the law; payment to an unauthorised person still discharges if the creditor ratifies it or benefited from it or it was made in good faith to the apparent creditor; payment to the creditor does not discharge when the creditor lacked capacity to receive it (unless it benefited), or when the law forbids it or requires payment into other hands, such as payment made despite an attachment or opposition, which the attaching creditors can make the debtor pay again","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-21a593de78538d2df742a6af","quote":"De betaling is de eenzijdige rechtshandeling waarbij de verschuldigde prestatie vrijwillig wordt uitgevoerd."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-21a593de78538d2df742a6af","quote":"Zij bevrijdt de schuldenaar tegenover de schuldeiser en dooft de schuld uit, behoudens subrogatie in de rechten van de schuldeiser."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8087056753658e6279092641","quote":"Om geldig te betalen, moet men de bevoegdheid en de bekwaamheid hebben om te beschikken over het voorwerp dat in betaling wordt gegeven."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-09cf75cc53f87b72c81c724a","quote":"De betaling moet worden gedaan aan de schuldeiser of aan iemand die door hem, door de rechter of door de wet gemachtigd is om voor hem te ontvangen."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-09cf75cc53f87b72c81c724a","quote":"de schuldeiser de betaling bekrachtigt;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-09cf75cc53f87b72c81c724a","quote":"de schuldeiser er voordeel uit getrokken heeft; of"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-09cf75cc53f87b72c81c724a","quote":"de betaling te goeder trouw gedaan is aan de schijnschuldeiser, ook al wordt hij naderhand ontzet."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6b6a7562187c88618c135a8e","quote":"De betaling in handen van de schuldeiser is niet bevrijdend indien de wet een dergelijke betaling verbiedt of de betaling in andere handen oplegt."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6b6a7562187c88618c135a8e","quote":"Aldus is de betaling, door de schuldenaar aan zijn schuldeiser gedaan in weerwil van een beslag of een verzet, niet bevrijdend ten aanzien van de schuldeisers die het beslag gelegd hebben of het verzet gedaan hebben;"},{"id":"e10","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-09cf75cc53f87b72c81c724a","quote":"De betaling gedaan aan de schuldeiser is niet bevrijdend indien hij onbekwaam was om haar te ontvangen, tenzij de schuldenaar aantoont dat de schuldeiser voordeel heeft gehaald uit de betaling."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor paying a debt.","evidenceIds":["e1","e4"]},"action":{"text":"Pay the creditor or a person authorised by the creditor, the court or the law to receive payment; a valid payment discharges the debtor and extinguishes the debt, save subrogation.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"To pay validly, the payer must have the power and capacity to dispose of what is given in payment.","evidenceIds":["e3"]}],"exceptions":[{"text":"Payment to an unauthorised person still discharges the debtor if the creditor ratifies it, the creditor benefited from it, or it was made in good faith to the apparent creditor.","evidenceIds":["e5","e6","e7"]},{"text":"Payment to the creditor does not discharge the debtor when the law forbids it or requires payment into other hands; payment despite an attachment or opposition does not discharge the debtor towards the attaching or opposing creditors.","evidenceIds":["e8","e9"]},{"text":"Payment to a creditor who lacked capacity to receive it does not discharge the debtor, unless the debtor shows that the creditor benefited from the payment.","evidenceIds":["e10"]}],"limitations":["Research packages rq-2ff370bbb3ddf2a2f325a78eb9d40bb5 and rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Assigned passages p-21a593de78538d2df742a6af, p-8087056753658e6279092641 (rq-2ff370bbb3ddf2a2f325a78eb9d40bb5); p-09cf75cc53f87b72c81c724a, p-6b6a7562187c88618c135a8e (rq-c4d9cff9b2a53cefc0d895cb8b02227d).","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","The specific statutes that impose payment into other hands (for example wage attachment, or the withholding on contractor invoices for social and tax debts) were not read in this batch; whether and how they apply is outside this proposition.","For Flie: if Flie ever records payments to subcontractors or wage data, a recorded attachment or withholding obligation must be shown to the office before payment; Flie must not decide that a payment discharged the company.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11","e12","e13"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058

- inputSha256: `80dd762476ee5db131585f44b4521b7cada6db8dd6fbd610c03e0961b34633cf`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-5bb21785428e8593ab887314 (context), civil-code-book-5-obligations-2022/p-17f57feec4146aa35ce0f6df (cited), civil-code-book-5-obligations-2022/p-85cdbdbfc79f7ccab89869f1 (cited), civil-code-book-5-obligations-2022/p-ad4e85e5fbc3650ca97f7e0a (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058","kind":"definition","title":"Obligations in solidum (Civil Code arts. 5.168-5.169): debtors bound to the creditor by separate obligations are each liable for the whole payment, outside passive joint and several liability and indivisibility; for money debts of different amounts each is liable for the whole of the lowest amount; arts. 5.161, 5.162, 5.164 and 5.165 apply by analogy, but the additional effects of joint and several liability in art. 5.163 apply only if law or contract so provides","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-17f57feec4146aa35ce0f6df","quote":"Schuldenaars zijn in solidum gehouden wanneer zij, buiten de gevallen van passieve hoofdelijkheid en ondeelbaarheid en hoewel ze verbonden zijn jegens de schuldeiser door onderscheiden verbintenissen, elk gehouden zijn tot de gehele betaling."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-17f57feec4146aa35ce0f6df","quote":"Wanneer het verbintenissen betreft tot betaling van een geldsom en de bedragen ervan verschillen, is elke schuldenaar in solidum gehouden tot de gehele betaling van het laagste bedrag."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-85cdbdbfc79f7ccab89869f1","quote":"De artikelen 5.161, 5.162, 5.164 en 5.165 zijn overeenkomstig van toepassing, tenzij dit onverenigbaar zou zijn met de aard of strekking, of met het eigen regime van de verbintenis."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-85cdbdbfc79f7ccab89869f1","quote":"De bijkomende gevolgen van de passieve hoofdelijkheid, bepaald in artikel 5.163, vinden geen toepassing, tenzij de wet of het contract anders bepaalt."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"Debtors bound towards the same creditor by separate obligations (in solidum).","evidenceIds":["e1"]},"action":{"text":"Each debtor is bound to the whole payment; the rules on joint and several debtors in arts. 5.161, 5.162, 5.164 and 5.165 apply by analogy.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only outside the cases of passive joint and several liability and indivisibility.","evidenceIds":["e1"]},{"text":"The analogous rules do not apply where incompatible with the nature, purpose or own regime of the obligation.","evidenceIds":["e3"]}],"exceptions":[{"text":"The additional effects of passive joint and several liability in art. 5.163 do not apply unless law or contract provides otherwise.","evidenceIds":["e4"]}],"quantities":[{"text":"For money debts of different amounts, each in solidum debtor is bound to pay the whole of the lowest amount.","evidenceIds":["e2"]}],"limitations":["Research package rq-2ff370bbb3ddf2a2f325a78eb9d40bb5 (civil-code-book-5-obligations-2022). Assigned passages p-17f57feec4146aa35ce0f6df, p-85cdbdbfc79f7ccab89869f1.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","The text does not say when debtors are in solidum (for example a contractor and an architect whose separate faults caused the same damage); that follows from other rules and case law not read here.","For Flie: no behaviour. A defect or damage file may list several parties; Flie must not compute who is liable for what.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e6","e7"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542

- inputSha256: `dab211bdac49ef0033ed386af862e04442ca6552798e6fa756240cdbf67cb50f`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-a91a997c8cc8d7f821c35343 (context), civil-code-book-5-obligations-2022/p-5026cb7213bf0aedf1b3e1ff (cited), civil-code-book-5-obligations-2022/p-b70f1d5e89d68d977920540d (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542","kind":"obligation","title":"General terms and conditions (Civil Code art. 5.23): a party's general terms become part of the contract only if the other party actually knew them, or at least could actually take note of them, and accepted them; negotiated terms prevail over conflicting general terms; when offer and acceptance refer to different general terms the contract is still formed with both sets except incompatible clauses, unless a party states expressly, not in general terms, beforehand or without undue delay after receiving the acceptance, that it does not want to be bound","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-5026cb7213bf0aedf1b3e1ff","quote":"De opname van algemene voorwaarden van een partij in het contract vereist hun effectieve kennis door de andere partij of ten minste de mogelijkheid voor deze om er effectief kennis van te nemen, alsook hun aanvaarding."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-5026cb7213bf0aedf1b3e1ff","quote":"Bij conflict tussen de algemene voorwaarden van een van de partijen en de onderhandelde voorwaarden, komt voorrang toe aan deze laatste."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-5026cb7213bf0aedf1b3e1ff","quote":"Verwijzen aanbod en aanvaarding naar verschillende algemene voorwaarden, dan komt het contract niettemin tot stand. Beide algemene voorwaarden maken deel uit van het contract, met uitzondering van de onverenigbare bedingen."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-5026cb7213bf0aedf1b3e1ff","quote":"In afwijking van het derde lid komt het contract niet tot stand indien een partij vooraf of zonder onnodige vertraging na de ontvangst van de aanvaarding uitdrukkelijk, en niet door middel van algemene voorwaarden, aangeeft dat zij niet wil gebonden zijn door een dergelijk contract."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A party (for example a contractor or a supplier) that wants its general terms and conditions to apply to a contract.","evidenceIds":["e1"]},"action":{"text":"Must ensure the other party actually knew the general terms, or at least could actually take note of them, and accepted them; otherwise they are not part of the contract.","evidenceIds":["e1"]},"conditions":[{"text":"Where general terms conflict with negotiated terms, the negotiated terms prevail.","evidenceIds":["e2"]},{"text":"Where offer and acceptance refer to different general terms, the contract is formed and both sets apply except incompatible clauses.","evidenceIds":["e3"]}],"exceptions":[{"text":"The contract is not formed if a party states expressly, and not through general terms, beforehand or without undue delay after receiving the acceptance, that it does not want to be bound by such a contract.","evidenceIds":["e4"]}],"timing":[{"text":"The statement refusing to be bound must come beforehand or without undue delay after receipt of the acceptance.","evidenceIds":["e4"]}],"limitations":["Research package rq-f337ceaaaffb7fab18194fb88a8305bc (civil-code-book-5-obligations-2022). Assigned passage p-5026cb7213bf0aedf1b3e1ff.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Consumer contracts are also governed by the unfair-terms rules of the Code of Economic Law and business-to-business contracts by its arts. VI.91/1 ff. (see for example lk-96d2302b and lk-decff2f7); those rules were not re-read here.","For Flie: if quotes or work orders carry the company's general terms, Flie could store which version of the terms was shown to the customer and when it was accepted; Flie must not decide whether terms were validly incorporated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e6","e7"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15

- inputSha256: `1b9221819071df4166b3c33914ff24a621a9b91708c9372d3d0aaa5f16922cdc`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-6201eacb2b16d6ec7715a24d (context), civil-code-book-5-obligations-2022/p-7bd549d26cbb47506caeef00 (cited), civil-code-book-5-obligations-2022/p-b2bb1cceb32b81ea2e0e5da1 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15","kind":"obligation","title":"Sanctions for contractual non-performance (Civil Code art. 5.83): unless agreed otherwise, a creditor facing attributable non-performance may claim performance in kind, damages, termination, price reduction or suspend its own performance; incompatible sanctions cannot be combined; the first four must be preceded by a formal notice under arts. 5.231 to 5.233","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:"},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op uitvoering in natura van de verbintenis;"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op herstel van zijn schade;"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op ontbinding van het contract;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op prijsvermindering;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht om de uitvoering van zijn eigen verbintenis op te schorten."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A contractual creditor facing an attributable non-performance by its debtor (for example a client facing a late contractor, or a contractor facing an unpaid invoice).","evidenceIds":["e1"]},"action":{"text":"May use, unless agreed otherwise, performance in kind, damages, termination, price reduction or suspension of its own performance; before using the first four it must send the debtor a formal notice.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Incompatible sanctions cannot be combined.","evidenceIds":["e7"]}],"timing":[{"text":"The formal notice precedes the sanctions of points 1 to 4.","evidenceIds":["e8"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-7bd549d26cbb47506caeef00.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","What a formal notice is, when law, contract or good faith require a period for performance and when no notice is needed (arts. 5.231 and 5.233) are stated in lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; on 2026-12-09 those claims, first cited here as context, were merged there so that those articles are stated once. Consumer debt-collection rules (Code of Economic Law Book XIX) add requirements for reminders to consumers and were not re-read.","For Flie: a dated record of a formal notice sent to a subcontractor or customer (who, when, what was demanded, which period) could be kept with a work order or site; Flie must not decide that a notice was valid or that a sanction is available.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9","e10","e11"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8

- inputSha256: `91d47d0b12f3569e682e8be94290fe5b5f5d992240fa7f16fed4fbe65db7dd8a`
- dependencyDigests: `{"lk-a70d4b5b-9600-430f-92c3-7b480d7461e6": "e134dcef70922402f65f2ff8e83f5c1df294f9ab77a3c98a85a905903ee14b50", "lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d": "80da8ca51f8b63e7521f1555f5dcc303d7339a51dd89b0cd38bbd974bdfba53e"}`
- passages: civil-code-book-5-obligations-2022/p-779b93a962820fcc0c038f08 (cited), civil-code-book-5-obligations-2022/p-e637cccb427771925ddb9e5e (cited), civil-code-book-5-obligations-2022/p-315b4ff866332a36f5ca2c44 (cited), civil-code-book-5-obligations-2022/p-3c2772edfe1a1a6ef6a97046 (context), civil-code-book-5-obligations-2022/p-2746620fc6a20cdc147cf59d (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8","kind":"obligation","title":"A creditor may claim payment of the whole, including damages for attributable non-performance, from any joint and several debtor of its choice until it has obtained full performance, proceedings against one do not prevent proceedings against the others, and payment by one debtor frees all others towards the creditor to the extent of that payment (Civil Code art. 5.161)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e637cccb427771925ddb9e5e","quote":"De schuldeiser kan, naar eigen keuze, iedere hoofdelijke schuldenaar aanspreken tot betaling van het geheel, totdat hij volledige nakoming heeft verkregen."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e637cccb427771925ddb9e5e","quote":"De betaling door een van de schuldenaars gedaan, bevrijdt alle anderen van de schuld jegens de schuldeiser, in de mate van de betaling."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Er bestaat hoofdelijkheid tussen schuldenaars wanneer zij gehouden zijn tot dezelfde prestatie en de schuldeiser ieder van hen voor het geheel kan aanspreken."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Passieve hoofdelijkheid ontstaat uit de wet of uit een contract. Zij wordt niet vermoed."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e637cccb427771925ddb9e5e","quote":"Deze regel strekt zich uit tot het herstel van de schade waartoe de schuldenaars of een van hen zouden gehouden zijn bij toerekenbare niet-nakoming."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e637cccb427771925ddb9e5e","quote":"Vervolgingen tegen een van de schuldenaars beletten de schuldeiser niet ook tegen de anderen vervolgingen in te stellen."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-315b4ff866332a36f5ca2c44","quote":"Een hoofdelijke schuldenaar die door de schuldeiser tot betaling wordt aangesproken, kan een beroep doen op zijn persoonlijke excepties."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-315b4ff866332a36f5ca2c44","quote":"Hij kan ook een beroep doen op alle excepties die aan alle medeschuldenaars gemeen zijn, zoals de betaling en de schuldvergelijking."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-315b4ff866332a36f5ca2c44","quote":"Wanneer een schuldenaar beschikt over een persoonlijke exceptie die zijn aandeel in de schuld uitdooft, het hoofdelijk karakter ervan ontneemt of de opeisbaarheid ervan schorst, kunnen de overige schuldenaars zich erop beroepen teneinde dit aandeel in mindering te brengen van de gehele schuld."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e14","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"The creditor of joint and several (hoofdelijke) debtors, and those debtors.","evidenceIds":["e1"]},"action":{"text":"The creditor may, at its choice, claim payment of the whole from any joint and several debtor until it has obtained full performance; payment by one debtor frees all others from the debt towards the creditor to the extent of that payment.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Joint and several liability between debtors exists when they are bound to the same performance and the creditor can claim the whole from each of them; it arises from the law or a contract and is not presumed (art. 5.160; by law between enterprises bound to the same contractual obligation, see lk-a70d4b5b-9600-430f-92c3-7b480d7461e6).","evidenceIds":["e3","e4"]},{"text":"The rule extends to damages that the debtors or one of them would owe for attributable non-performance.","evidenceIds":["e5"]},{"text":"Proceedings against one debtor do not prevent the creditor from also bringing proceedings against the others.","evidenceIds":["e6"]}],"exceptions":[{"text":"A debtor sued for payment may invoke its personal defences and the defences common to all co-debtors, such as payment and set-off; where a co-debtor has a personal defence that extinguishes its share, removes its joint and several character or suspends its enforceability, the others may deduct that share from the whole debt (art. 5.162).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Book 5 applies to legal acts and facts after the Act of 28 April 2022 entered into force (1 January 2023); unless the parties agreed otherwise, the previous rules keep governing the future effects of legal acts and facts that took place before that date (Act art. 64, lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","evidenceIds":["e10","e11","e12","e13"]}],"limitations":["Split in LR5 from lk-bf11d1e8-488c-4681-af12-16e987d768f6; passages p-e637cccb427771925ddb9e5e; scope context p-779b93a962820fcc0c038f08 (art. 5.160); temporal scope p-ec68c9bc6829c50e8c130298 and p-640f08cb1879c71abcc28e49 of the Act of 28 April 2022.","Source: Justel consolidated Dutch text of Civil Code Book 5 (civil-code-book-5-obligations-2022; Act of 28 April 2022, in force 1 January 2023). The archived Act of 22 July 2026 (civil-code-book-7-act-2026) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160, not arts. 5.161, 5.162 or 5.164; its art. 9 deletes, from 1 September 2027, the reference to Code of Economic Law art. I.1 in art. 5.160 § 2 (see lk-a70d4b5b-9600-430f-92c3-7b480d7461e6). Other amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters and an initial capital I as 'l', so some quotes start or stop around them.","The accessory effects (a formal notice to or proceedings against one debtor, and interruption of limitation against one, affect all, art. 5.163) are not stated here. Contribution and recourse between the co-debtors (art. 5.164) is a separate successor record of the same split.","Arts. 5.161 to 5.164 apply by analogy to indivisible obligations (art. 5.167) and arts. 5.161, 5.162, 5.164 and 5.165 to obligations in solidum (art. 5.169), unless incompatible with their nature; not restated here. When joint and several liability arises by law outside Book 5 (for example statutory joint liability for social and tax debts in construction) is outside these articles.","For Flie: Flie does not decide liability. At most the office can record, per site or contract, that a party is jointly and severally liable and which share it bears, as the company's own data.","LR5 improvement 2026-12-16: split from the compound record lk-bf11d1e8-488c-4681-af12-16e987d768f6, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states the main effects between the creditor and joint and several debtors (art. 5.161). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-bf11d1e8-488c-4681-af12-16e987d768f6","evidenceIds":["e1"],"note":"Atomic successor: the main effects between the creditor and joint and several debtors (art. 5.161)."},{"type":"DEPENDS_ON","target":"lk-a70d4b5b-9600-430f-92c3-7b480d7461e6","evidenceIds":["e3","e4"],"note":"Presupposes passive joint and several liability as defined and sourced in art. 5.160."},{"type":"DEPENDS_ON","target":"lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d","evidenceIds":["e10"],"note":"Applies only within the temporal scope of Book 5 (Act of 28 April 2022 art. 64)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14","e13","e10"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683

- inputSha256: `ba3c29ee9003c5c4648c7486cdf0cafd70927657e57310ac3b90adcad8710dbc`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-e7d7b4f2bf1b1628222166dd (context), civil-code-book-5-obligations-2022/p-50ba804eca753a7486e5f2a8 (cited), civil-code-book-5-obligations-2022/p-d6d77faca663f0ca1da417c2 (context), civil-code-book-5-obligations-2022/p-60d683906087608b37fe8417 (cited), civil-code-book-5-obligations-2022/p-5c866f2e24280168cf87abdc (context), civil-code-book-5-obligations-2022/p-adf50aa0d8348361efe84dad (context), civil-code-book-5-obligations-2022/p-eebe93d6bfbd0ee5acc2cb07 (cited), civil-code-book-5-obligations-2022/p-1b6eb7c80ecbd0612cd0e125 (cited), civil-code-book-5-obligations-2022/p-70519733e92a6f925df93eb1 (cited), civil-code-book-5-obligations-2022/p-5d2480bcddbfcd5844d7bfee (cited), civil-code-book-5-obligations-2022/p-5d96c4b317ced013d2f01e8e (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683","kind":"obligation","title":"Assignment of receivables (Civil Code arts. 5.174, 5.176 and 5.179-5.182): receivables are assignable, also in part, unless law or their nature and purpose prevent it; an assignment in breach of a contractual non-assignment clause cannot be invoked against the debtor when the assignee knowingly took part in the breach; the assignment binds the debtor only once notified (by assignor or assignee, only its existence) or acknowledged, the debtor who paid in good faith before is discharged, and after notification the debtor can no longer rely on set-off that comes about afterwards unless the claims are connected","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-50ba804eca753a7486e5f2a8","quote":"Schuldvorderingen zijn vatbaar voor overdracht, tenzij de wet of de aard en strekking ervan zich daartegen verzet."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-50ba804eca753a7486e5f2a8","quote":"De overdracht van een schuldvordering in strijd met een contractueel cessieverbod is niet tegenwerpelijk aan de gecedeerde schuldenaar wanneer de overnemer derde-medeplichtig is aan de schending van dit verbod."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-60d683906087608b37fe8417","quote":"Een schuldvordering is vatbaar voor gedeeltelijke overdracht, tenzij zij ondeelbaar is."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-eebe93d6bfbd0ee5acc2cb07","quote":"De overdracht kan slechts tegen de gecedeerde schuldenaar worden ingeroepen vanaf het ogenblik dat zij aan de gecedeerde schuldenaar ter kennis is gebracht of door hem is erkend."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-1b6eb7c80ecbd0612cd0e125","quote":"De kennisgeving kan uitgaan van de overdrager of de overnemer. Enkel het bestaan van de overdracht dient aan de schuldenaar ter kennis te worden gebracht."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-70519733e92a6f925df93eb1","quote":"De schuldenaar die te goeder trouw heeft betaald vooraleer de overdracht hem ter kennis werd gebracht of door hem werd erkend, is bevrijd."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-5d2480bcddbfcd5844d7bfee","quote":"Wanneer de overdracht aan de schuldenaar ter kennis werd gebracht of door hem werd erkend, kan deze laatste zich niet meer beroepen op de schuldvergelijking van schuldvorderingen die daarna tot stand komt, tenzij het om samenhangende schuldvorderingen gaat."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"Assignor and assignee of a receivable, and the assigned debtor.","evidenceIds":["e1","e5"]},"action":{"text":"A receivable may be assigned; to bind the debtor, the assignor or the assignee notifies the debtor of the existence of the assignment (or the debtor acknowledges it).","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"A receivable may be assigned in part unless it is indivisible.","evidenceIds":["e3"]},{"text":"After notification or acknowledgement, the debtor can no longer rely on set-off (schuldvergelijking) that comes about afterwards, unless the claims are connected.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not assignable where the law or the receivable's nature and purpose prevent it.","evidenceIds":["e1"]},{"text":"An assignment breaching a contractual non-assignment clause cannot be invoked against the debtor when the assignee is a third-party accomplice to the breach.","evidenceIds":["e2"]}],"timing":[{"text":"The assignment can be invoked against the debtor only from notification or acknowledgement; a debtor who paid in good faith before that is discharged.","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-2ff370bbb3ddf2a2f325a78eb9d40bb5 (civil-code-book-5-obligations-2022). Assigned passages p-50ba804eca753a7486e5f2a8, p-60d683906087608b37fe8417, p-1b6eb7c80ecbd0612cd0e125, p-5d2480bcddbfcd5844d7bfee; arts. 5.179 and 5.181 (p-eebe93d6bfbd0ee5acc2cb07, p-70519733e92a6f925df93eb1) are neighbouring context outside the assignment.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","Special rules (for example on factoring, public contracts or the protection of subcontractors' claims) were not read and may override these general rules.","For Flie: if invoices are ever tracked, the office could record that a client was notified of an assignment of a receivable (for example to a factoring company) and to whom payment is due; Flie must not decide whether set-off is still possible.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the set-off condition and the title were corrected to follow the Dutch wording of art. 5.182 ('de schuldvergelijking van schuldvorderingen die daarna tot stand komt'): the singular verb refers to the set-off, not to the claims, so the bar concerns set-off that comes about after notification or acknowledgement, not only set-off of claims born afterwards. The French text is not archived; this reading rests on the Dutch text only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8","e9","e10"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e38da99e-ae36-4816-93ad-72bcd8533cb2

- inputSha256: `a5ce8d06c93134f595fa11e90331fdd81a942635bdf632f62538cb5fad5a3a0b`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-9bb89a2d0ffd27c57c16b9c6 (context), civil-code-book-5-obligations-2022/p-f21d2e9b2f890a6e4d171db6 (cited), civil-code-book-5-obligations-2022/p-eff87b6eea9f268713d1cf00 (context), civil-code-book-5-obligations-2022/p-9bb494ba5083a8da716e2eda (context), civil-code-book-5-obligations-2022/p-008c11d1fe336d45eb401126 (cited), civil-code-book-5-obligations-2022/p-1380cbd5f8ef7d43e965e7e6 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e38da99e-ae36-4816-93ad-72bcd8533cb2","kind":"obligation","title":"Place, time and imputation of payment (Civil Code arts. 5.203 and 5.208): payment is made at the place the contract designates, failing that for a specific object where it was when the obligation arose, otherwise at the debtor's domicile, and as soon as the debt is due; a debtor of several debts may declare which debt it pays unless that imputation conflicts with the law or the contract","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f21d2e9b2f890a6e4d171db6","quote":"De betaling moet worden gedaan op de plaats die door het contract is aangewezen."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f21d2e9b2f890a6e4d171db6","quote":"Indien geen plaats is aangewezen, moet, wanneer het een zeker voorwerp betreft, de betaling worden gedaan op de plaats waar het voorwerp van de verschuldigde prestatie, zich bevond ten tijde van het ontstaan van de verbintenis."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f21d2e9b2f890a6e4d171db6","quote":"Buiten deze twee gevallen moet de betaling worden gedaan aan de woonplaats van de schuldenaar."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f21d2e9b2f890a6e4d171db6","quote":"Ze moet worden gedaan zodra de schuld opeisbaar is."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-008c11d1fe336d45eb401126","quote":"De schuldenaar van verscheidene schulden heeft het recht om, wanneer hij betaalt, te verklaren welke schuld hij wil voldoen, tenzij die toerekening in strijd is met de wet of met het contract."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor making a payment.","evidenceIds":["e1","e5"]},"action":{"text":"Pay at the contractually designated place, as soon as the debt is due; when paying several debts, the debtor may declare which debt the payment settles.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Without a designated place: for a specific object, where the object was when the obligation arose; otherwise at the debtor's domicile.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The debtor's imputation does not apply where it conflicts with the law or the contract.","evidenceIds":["e5"]}],"timing":[{"text":"Payment is due as soon as the debt is due (opeisbaar).","evidenceIds":["e4"]}],"limitations":["Research package rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Assigned passages p-f21d2e9b2f890a6e4d171db6, p-008c11d1fe336d45eb401126.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","Arts. 5.209-5.210 (imputation when the debtor makes no choice) were not read. Payment terms for commercial transactions are governed by the late-payment Act of 2 August 2002, not read here.","For Flie: an invoice export may show the contractual due date and payment place as office data; Flie must not compute which debt a payment settles.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6","e7","e8"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6

- inputSha256: `7d52d506590255b7c8ceb3b72e8bfb0323635c9ad40019ec4512ab5612352cbf`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-f93f03e2b7f45e7e466bf29f (context), civil-code-book-5-obligations-2022/p-e95bda19ccd47edbbe9998ba (cited), civil-code-book-5-obligations-2022/p-a605444dfeb9034f9815a0e5 (context), civil-code-book-7-act-2026/p-9018335caad3884ba01affb0 (context), civil-code-book-7-act-2026/p-7945411e2336a4bb984c1704 (cited), civil-code-book-7-act-2026/p-3ea282754549fc1e246f7924 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6","kind":"prohibition","title":"Exemption clauses (Civil Code art. 5.89 § 1): unless the law provides otherwise, parties may agree a clause that wholly or partly frees the debtor from its contractual or extra-contractual liability, even for its gross fault or that of a person it answers for (not presumed), but clauses freeing it from its intentional fault or that of such a person, from fault that harms a person's life or physical integrity (and psychological integrity since art. 8 of the Act of 22 July 2026), or that empty the contract of its substance are deemed unwritten","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"Tenzij de wet anders bepaalt, mogen de partijen een beding overeenkomen dat de schuldenaar volledig of gedeeltelijk bevrijdt van zijn contractuele of buitencontractuele aansprakelijkheid."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"Het beding kan de schuldenaar bevrijden van zijn zware fout of van die van een persoon voor wie hij moet instaan. Een dergelijke bevrijding wordt niet vermoed."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"Worden evenwel voor niet-geschreven gehouden de bedingen die de schuldenaar bevrijden:"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"van zijn opzettelijke fout of van die van een persoon voor wie hij moet instaan; of"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"van zijn fout of van die van een persoon voor wie hij moet instaan, wanneer die fout het leven of de fysieke integriteit van een persoon aantast."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e95bda19ccd47edbbe9998ba","quote":"Het beding dat het contract uitholt, wordt eveneens voor niet-geschreven gehouden."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-7945411e2336a4bb984c1704","quote":"worden de woorden \"of de fysieke integriteit\" vervangen door de woorden \", de fysieke of psychische integriteit\"."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"Contracting parties, for example a contractor that wants to limit its liability towards a client or a subcontractor.","evidenceIds":["e1"]},"action":{"text":"May agree, unless the law provides otherwise, a clause that wholly or partly frees the debtor from contractual or extra-contractual liability.","evidenceIds":["e1"]},"conditions":[{"text":"The clause may cover the debtor's gross fault or that of a person it answers for, but such an exemption is not presumed.","evidenceIds":["e2"]}],"exceptions":[{"text":"Deemed unwritten: clauses freeing the debtor from its intentional fault or that of a person it answers for, and from its fault or such a person's fault that harms a person's life or physical integrity (wording of the archived consolidation; see the amendment below).","evidenceIds":["e3","e4","e5"]},{"text":"Art. 8 of the Act of 22 July 2026 replaces the words 'of de fysieke integriteit' in § 1, third paragraph, 2° by ', de fysieke of psychische integriteit', so that the unwritten-clause rule also covers fault that harms a person's psychological ('psychische') integrity. Art. 8 entered into force on the tenth day after the Act's publication on 23 September 2026 (3 October 2026 by Fable's count).","evidenceIds":["e7","e8","e9"]},{"text":"A clause that empties the contract of its substance is also deemed unwritten.","evidenceIds":["e6"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-e95bda19ccd47edbbe9998ba.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; the archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026), so quote e5 is the wording of point 2° before art. 8 of that Act (p-7945411e2336a4bb984c1704) added psychological integrity; the amendment is stated above from the amending Act. The change list on the archived page names no other act amending art. 5.89 after the Act of 7 February 2024; amendments not on that list were not searched.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","§ 2 was repealed by the Act of 7 February 2024 from 1 January 2025 according to the consolidation note; its former content was not researched. Specific statutes override this rule: for example clauses limiting ten-year stability liability are void under Book 7 (lk-9d4086ee) and consumer unfair-terms rules apply; these were not re-read.","The Act has no transitional rule of its own for this amending article that was found (art. 49 speaks only of the provisions of Book 7), so whether it applies to contracts concluded before 3 October 2026 is not settled by the texts read.","For Flie: under this text a clause cannot free a debtor from fault that harms a person's life or physical or (since the 2026 amendment) psychological integrity, so Flie's safety records (for example toolbox talks or incident notes) are not reduced in importance by contract terms; Flie does not assess clauses.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e8","e9","e7"],"note":"Civil Code art. 5.89, § 1, got its current wording (physical or psychological integrity) through art. 8 of the Act of 22 July 2026, in force on the tenth day after publication on 23 September 2026 (art. 50). The archive gives no calendar date; 3 October 2026 is our count. The rest of the article has applied since 1 January 2023, and the old rules still govern the future effects of earlier acts unless agreed otherwise."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0

- inputSha256: `87ad970952457c18b058150e66e81280d677d42d523464196a6f1ac0609a153b`
- dependencyDigests: `{"lk-a70d4b5b-9600-430f-92c3-7b480d7461e6": "e134dcef70922402f65f2ff8e83f5c1df294f9ab77a3c98a85a905903ee14b50", "lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d": "80da8ca51f8b63e7521f1555f5dcc303d7339a51dd89b0cd38bbd974bdfba53e"}`
- passages: civil-code-book-5-obligations-2022/p-2746620fc6a20cdc147cf59d (context), civil-code-book-5-obligations-2022/p-3da88ce7f74d7cb21154e196 (cited), civil-code-book-5-obligations-2022/p-90631656b5bec5475720ae09 (context), civil-code-book-5-obligations-2022/p-3c2772edfe1a1a6ef6a97046 (context), civil-code-book-5-obligations-2022/p-779b93a962820fcc0c038f08 (cited), civil-code-book-5-obligations-2022/p-e637cccb427771925ddb9e5e (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0","kind":"obligation","title":"Between joint and several co-debtors the debt is split by law and each contributes its share, in equal shares unless a statutory or contractual provision or, failing that, the concrete circumstances justify another split; a debtor who paid more than its share has recourse against the others in proportion to their shares, insolvency losses are spread over the solvent co-debtors, and damages for attributable non-performance are borne only by those to whom it is attributable (Civil Code art. 5.164)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"Tussen de schuldenaars onderling wordt de schuld van rechtswege verdeeld en ieder van hen is tot bijdrage gehouden voor zijn aandeel in de schuld."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"De hoofdelijke schuldenaar die meer dan zijn aandeel betaalde aan de schuldeiser, heeft een verhaalsrecht tegen de medeschuldenaars naar evenredigheid tot ieders aandeel."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Er bestaat hoofdelijkheid tussen schuldenaars wanneer zij gehouden zijn tot dezelfde prestatie en de schuldeiser ieder van hen voor het geheel kan aanspreken."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-779b93a962820fcc0c038f08","quote":"Passieve hoofdelijkheid ontstaat uit de wet of uit een contract. Zij wordt niet vermoed."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"De verdeling geschiedt in gelijke delen, tenzij een wettelijke of contractuele bepaling of, bij gebrek daaraan, de concrete omstandigheden een andere verdeling rechtvaardigen."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"ndien een van de medeschuldenaars insolvabel is, wordt het door zijn insolvabiliteit veroorzaakte verlies naar evenredigheid omgeslagen over alle andere medeschuldenaars die in staat zijn om te betalen, met inbegrip van degene die de schuld voldaan heeft en van de medeschuldenaar die al van een individuele afstand van hoofdelijkheid genoot."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"ndien de hoofdelijke schuld een zaak betreft die slechts een van de medeschuldenaars aangaat, is deze tot voldoening van de gehele schuld gehouden ten aanzien van de overige schuldenaars, die tegenover hem slechts als zijn borgen worden beschouwd."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"Hij zal evenwel geen verhaal hebben tegen de schuldenaar die tegenover de schuldeiser beschikt over een persoonlijke exceptie."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-3da88ce7f74d7cb21154e196","quote":"In de verhouding tussen medeschuldenaars rust de plicht tot het herstel van de schade, geleden door de schuldeiser als gevolg van een toerekenbare niet-nakoming enkel op hen aan wie zij toerekenbaar is."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e14","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Joint and several co-debtors among themselves.","evidenceIds":["e1"]},"action":{"text":"The debt is split by law between the co-debtors and each must contribute its share; a debtor who paid the creditor more than its share has recourse against the co-debtors in proportion to each one's share.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Joint and several liability between debtors exists when they are bound to the same performance and the creditor can claim the whole from each of them; it arises from the law or a contract and is not presumed (art. 5.160; by law between enterprises bound to the same contractual obligation, see lk-a70d4b5b-9600-430f-92c3-7b480d7461e6).","evidenceIds":["e3","e4"]},{"text":"The split is in equal shares unless a statutory or contractual provision or, failing that, the concrete circumstances justify another split.","evidenceIds":["e5"]},{"text":"If a co-debtor is insolvent, the loss is spread in proportion over all other co-debtors able to pay, including the one who paid and a co-debtor already released individually from joint and several liability.","evidenceIds":["e6"]}],"exceptions":[{"text":"If the joint and several debt concerns only one of the co-debtors, that one bears the whole debt towards the others, who count only as its sureties.","evidenceIds":["e7"]},{"text":"There is no recourse against a co-debtor who has a personal defence against the creditor.","evidenceIds":["e8"]},{"text":"Between co-debtors, the duty to repair the creditor's damage from attributable non-performance rests only on those to whom the non-performance is attributable.","evidenceIds":["e9"]}],"timing":[{"text":"Book 5 applies to legal acts and facts after the Act of 28 April 2022 entered into force (1 January 2023); unless the parties agreed otherwise, the previous rules keep governing the future effects of legal acts and facts that took place before that date (Act art. 64, lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","evidenceIds":["e10","e11","e12","e13"]}],"limitations":["Split in LR5 from lk-bf11d1e8-488c-4681-af12-16e987d768f6; passages p-3da88ce7f74d7cb21154e196; scope context p-779b93a962820fcc0c038f08 (art. 5.160); temporal scope p-ec68c9bc6829c50e8c130298 and p-640f08cb1879c71abcc28e49 of the Act of 28 April 2022.","Source: Justel consolidated Dutch text of Civil Code Book 5 (civil-code-book-5-obligations-2022; Act of 28 April 2022, in force 1 January 2023). The archived Act of 22 July 2026 (civil-code-book-7-act-2026) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160, not arts. 5.161, 5.162 or 5.164; its art. 9 deletes, from 1 September 2027, the reference to Code of Economic Law art. I.1 in art. 5.160 § 2 (see lk-a70d4b5b-9600-430f-92c3-7b480d7461e6). Other amendments and force on 16 December 2026 were not verified. The extraction shows the section and degree signs as replacement characters and an initial capital I as 'l', so some quotes start or stop around them.","The creditor's right to claim the whole from any debtor and the effect of payment (art. 5.161) are a separate successor record of the same split.","Arts. 5.161 to 5.164 apply by analogy to indivisible obligations (art. 5.167) and arts. 5.161, 5.162, 5.164 and 5.165 to obligations in solidum (art. 5.169), unless incompatible with their nature; not restated here. When joint and several liability arises by law outside Book 5 (for example statutory joint liability for social and tax debts in construction) is outside these articles.","For Flie: Flie does not decide liability. At most the office can record, per site or contract, that a party is jointly and severally liable and which share it bears, as the company's own data.","LR5 improvement 2026-12-16: split from the compound record lk-bf11d1e8-488c-4681-af12-16e987d768f6, which two blind Opus initial reviews (run-lr5-opus-w8-dd99-a and -b, package lp-dd99fb59434685f02b2b3c8b) found bundled independently amendable rules; this record states contribution and recourse between joint and several co-debtors (art. 5.164). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-bf11d1e8-488c-4681-af12-16e987d768f6","evidenceIds":["e1"],"note":"Atomic successor: contribution and recourse between joint and several co-debtors (art. 5.164)."},{"type":"DEPENDS_ON","target":"lk-a70d4b5b-9600-430f-92c3-7b480d7461e6","evidenceIds":["e3","e4"],"note":"Presupposes passive joint and several liability as defined and sourced in art. 5.160."},{"type":"DEPENDS_ON","target":"lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d","evidenceIds":["e10"],"note":"Applies only within the temporal scope of Book 5 (Act of 28 April 2022 art. 64)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14","e13","e10"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a0e6b24-778e-44cf-8bc0-aad162799b18

- inputSha256: `858c3798fe3c9af60d59db5b79827c8f37cac2b7d5826c12eb2ebb4e1a1c055a`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-b5eb8640b8bd10de19b9e754 (context), civil-code-book-7-act-2026/p-bdf044f7ab7e59dc5b980492 (cited), civil-code-book-7-act-2026/p-d1d700e7bfe239958ba97678 (cited), civil-code-book-7-act-2026/p-ffd9754f6cb5fe4e36984176 (context), civil-code-book-7-act-2026/p-31ba883466d6b1851b49558e (cited), civil-code-book-7-act-2026/p-71c4f66c3894d05641af6f0e (context), civil-code-book-7-act-2026/p-579a0f8bb3a4b251143b7d6c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a0e6b24-778e-44cf-8bc0-aad162799b18","kind":"deadline","title":"Book 7: a hotel guest who does not report damage to brought property immediately loses the claim against the hotelkeeper (Civil Code art. 7.4.52, from 1 September 2027)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-31ba883466d6b1851b49558e","quote":"De hotelhouder is aansprakelijk voor de beschadiging, vernieling of ontvreemding van de zaken die een hotelgast die in het hotel intrek neemt en er logeert, naar het hotel meebrengt."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-31ba883466d6b1851b49558e","quote":"Als meegebrachte zaken worden beschouwd:\n1° de zaken die zich in het hotel bevinden gedurende de tijd dat de hotelgast er slaapgelegenheid heeft;\n2° de zaken die de hotelhouder of zijn hulppersoon buiten het hotel onder hun toezicht nemen gedurende de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft; en\n3° de zaken die de hotelhouder of zijn hulppersoon binnen of buiten het hotel onder hun toezicht nemen gedurende een redelijke tijd voor of na de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-d1d700e7bfe239958ba97678","quote":"De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:\n1° voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en\n2° levende dieren."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.\nTenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"A hotel guest who lodges in the hotel and whose property brought to the hotel is damaged, destroyed or stolen.","evidenceIds":["e1","e2"]},"action":{"text":"Reports the damage immediately after learning of it. A guest who does not do so loses the right to hold the hotelkeeper liable for the damage.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Property counts as brought if it is in the hotel while the guest has sleeping accommodation there, or if the hotelkeeper or an auxiliary takes it into their care, in or outside the hotel, during that time or for a reasonable time before or after it.","evidenceIds":["e4"]}],"exceptions":[{"text":"The claim is not lost if the damage was caused by an attributable non-performance of the hotelkeeper or the auxiliaries of the hotelkeeper.","evidenceIds":["e3"]},{"text":"Arts. 7.4.47 to 7.4.52 do not apply to vehicles and the property belonging to their load that were left on site, or to live animals.","evidenceIds":["e5"]}],"timing":[{"text":"Immediately after the guest learns of the damage.","evidenceIds":["e1"]},{"text":"In force from 1 September 2027: the first day of the twelfth month after the month of publication, 23 September 2026 (art. 50). Book 7 applies to legal acts and facts after that date. Unless the parties agree otherwise, the earlier rules continue to apply to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation from an earlier act or fact (art. 49).","evidenceIds":["e6","e7","e8"]}],"limitations":["Act of 22 July 2026 with Book 7 of the Civil Code (numac 2026005775), read in the archived Justel copy. According to that copy the Acts of 27 August and 19 October 2026 changed only art. 2 of the Act, which contains the text of Book 7. The text here is the consolidated text of that copy; the two amending Acts themselves were not read.","The rules that apply before 1 September 2027 were not examined for this record and stay UNKNOWN here.","Other articles of the same section, such as those on the amount and the exclusion of liability, are not covered here.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e6","e7"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-285fa024-8cda-420a-af41-42a764199370

- inputSha256: `4d209efa687b0714d42994d728265eb4ac73336d36c6ab96899af8b0b984f20e`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7b0d5fd79f5cf80f1d7f60d0 (context), civil-code-book-7-act-2026/p-5d007007a379f99b36dc1eac (cited), civil-code-book-7-act-2026/p-19362ad67a902b1805972439 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-cb6141fe96a7257d486fdc6a (context), civil-code-book-7-act-2026/p-1b35cec6ae35d9c988f066a9 (cited), civil-code-book-7-act-2026/p-8a747b8d9707845449cb1048 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-285fa024-8cda-420a-af41-42a764199370","kind":"deadline","title":"Civil Code Book 7, from 1 September 2027: a consumer must notify a conformity defect in consumer goods within two months of finding it, unless a longer period was agreed","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling."}],"actor":{"text":"Consumer invoking a conformity defect in consumer goods.","evidenceIds":["e1"]},"action":{"text":"The reasonable notification period referred to in article 7.2.33 is two months from the consumer's detection of the defect, unless a longer period was agreed.","evidenceIds":["e1"]},"conditions":[{"text":"The period specifies the 'reasonable period' of art. 7.2.33 § 1, which applies by analogy to consumer sales: a buyer who does not notify within it loses the right to rely on the defect.","evidenceIds":["e7","e8","e10"]}],"exceptions":[{"text":"A longer notification period may be agreed.","evidenceIds":["e1"]},{"text":"Art. 7.2.33 § 1 does not apply to a conformity defect in a contract for the supply of a digital product.","evidenceIds":["e2"]},{"text":"The seller cannot rely on the loss of the right if he knew of the defect and did not disclose it to the buyer.","evidenceIds":["e9"]}],"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e3","e4","e5"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e6"]}],"quantities":[{"text":"Two months from actual detection, unless longer period agreed.","evidenceIds":["e1"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","Read article 7.2.33 and the specific consumer regime together, including exceptions to forfeiture.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application, the transitional rule and the general notification rule of art. 7.2.33 § 1 are now stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e3","e4"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-5-obligations-2022 p-aac7f837d5991b4d5e154ee5 (context by lk-847b9415-1c13-4b45-98b0-597e01e9b50e)

```text
Art. 5.192. Interne overname van schuld
Er is een interne schuldovername wanneer de overnemer niet de bedoeling heeft zich tegenover de schuldeiser te verbinden. Zij heeft slechts uitwerking tussen de partijen.
Hoofdstuk 3. Overdracht van contract
```

### civil-code-book-5-obligations-2022 p-ed1f7bd300ed39ecf1b8d1a5 (cited by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.193. Beginsel
§ 1. Een contractspartij kan met toestemming van de medecontractant zijn contractspositie overdragen aan een derde. Die overdracht bevrijdt de overdrager voor de schulden die na de overdracht opeisbaar worden, behoudens andersluidend contract.
Indien de medecontractant bij voorbaat zijn toestemming heeft gegeven, heeft de overdracht van de contractspositie pas uitwerking na kennisgeving of erkenning van het contract tussen de overdrager en overnemer.
Voor het overige, zijn de bepalingen van hoofdstukken 1 en 2 van overeenkomstige toepassing.
§ 2. Indien de contractuele positie overgedragen is aan een derde zonder toestemming van de medecontractant, kan enkel de overnemer de rechten uitoefenen die voortvloeien uit die contractuele positie. De overdrager blijft niettemin hoofdelijk gehouden tot de gevolgen van de uitoefening van die rechten.
Voor het overige zijn de bepalingen van hoofdstuk 1 en artikel 5.191 van overeenkomstige toepassing.
Indien de medecontractant de overdracht nadien aanvaardt, is paragraaf 1 van overeenkomstige toepassing.
Ondertitel 5. Nakoming van de verbintenis
Hoofdstuk 1. Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-21a593de78538d2df742a6af (cited by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.194. Definitie van de betaling
De betaling is de eenzijdige rechtshandeling waarbij de verschuldigde prestatie vrijwillig wordt uitgevoerd.
Zij bevrijdt de schuldenaar tegenover de schuldeiser en dooft de schuld uit, behoudens subrogatie in de rechten van de schuldeiser.
Hoofdstuk 2. Betaling
Afdeling 1. Gemeenschappelijke bepalingen
```

### civil-code-book-5-act-2022-04-28 p-ec68c9bc6829c50e8c130298 (cited by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 64. De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-5-act-2022-04-28 p-56863efe20a13cc8232bd947 (cited by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 65. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
Onverminderd het eerste lid, treedt artikel 29 in werking op 1 juli 2022.
```

### civil-code-book-5-act-2022-04-28 p-da17d9d1102014260475c450 (context by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55 1806 Integraal Verslag : 21 april 2022.
```

### civil-code-book-5-act-2022-04-28 p-dbc8f03bc4d8ba54df75d2dd (context by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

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

### civil-code-book-5-act-2022-04-28 p-640f08cb1879c71abcc28e49 (cited by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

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

### civil-code-book-5-act-2022-04-28 p-8ca75b688e654e333399f120 (context by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-5-act-2022-04-28 p-29fe2eee1fb6f43e4ffc9925 (context by lk-847b9415-1c13-4b45-98b0-597e01e9b50e, lk-8fc90158-f2be-4001-aa61-491c9bff121b, lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-9ecc87fb-356a-4e71-8e4c-8d946410117e, lk-a564cb0a-ddb8-45c1-983d-27af42d81de4, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68, lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058, lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683, lk-e38da99e-ae36-4816-93ad-72bcd8533cb2, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 63. In het vierde deel, boek IV, van het Gerechtelijk Wetboek wordt hoofdstuk XVIII, dat de artikelen 1352 tot 1357 bevat, opgeheven.
HOOFDSTUK 5. - Overgangsbepalingen
```

### civil-code-book-5-obligations-2022 p-e855560933a90dee4018f909 (context by lk-8fc90158-f2be-4001-aa61-491c9bff121b)

```text
Art. 5.239. Exceptie van niet-uitvoering
§ 1. In een wederkerige rechtsverhouding kan de schuldeiser van een opeisbare verbintenis de nakoming van zijn eigen verbintenis opschorten totdat de schuldenaar de zijne uitvoert of aanbiedt ze uit te voeren. De opschorting moet te goeder trouw worden toegepast.
De bewijslast dat de schuldenaar zijn verbintenis is nagekomen of heeft aangeboden na te komen, rust op de schuldenaar. Indien de schuldeiser meent dat die nakoming of dat aanbod tot nakoming niet overeenstemt met hetgeen verschuldigd was, draagt hij de bewijslast.
§ 2. De schuldeiser kan de nakoming van zijn verbintenis tevens opschorten wanneer het duidelijk is dat zijn schuldenaar zijn verbintenis niet zal hebben uitgevoerd op het einde van de uitvoeringstermijn en dat de gevolgen van die niet-nakoming voldoende ernstig zijn voor hem. De schuldeiser kan de nakoming van zijn verbintenis niet meer opschorten indien de schuldenaar voldoende waarborgen biedt voor de goede uitvoering van de zijne.
§ 3. Wanneer de verbintenis van de schuldenaar nog niet opeisbaar is of wanneer de goede trouw dat vereist, moet de opschorting zonder onnodige vertraging schriftelijk ter kennis worden gebracht. De kennisgeving vermeldt de reden van de opschorting en de omstandigheden die de opschorting rechtvaardigen.
Hoofdstuk 7. Nalatigheidsinterest
```

### civil-code-book-5-obligations-2022 p-1f04c04b7de3bb21ed8323c7 (cited by lk-8fc90158-f2be-4001-aa61-491c9bff121b)

```text
Art. 5.240. Moratoire interest
Onverminderd het recht op buitengerechtelijke invorderingskosten, bestaat het herstel verschuldigd wegens vertraging in de nakoming van een geldschuld uitsluitend in de interest aan de wettelijke interestvoet, behoudens de uitzonderingen waarin de wet of het contract voorzien.
Deze moratoire interest is verschuldigd zonder dat de schuldeiser het bestaan en de omvang van de schade hoeft te bewijzen.
Zij is verschuldigd vanaf de dag van de ingebrekestelling, tenzij de wet of het contract ze van rechtswege doet lopen.
Bij een opzettelijke fout van de schuldenaar kan het herstel de interest aan de wettelijke interestvoet te boven gaan.
```

### civil-code-book-5-obligations-2022 p-62da0882026a115de829640e (cited by lk-8fc90158-f2be-4001-aa61-491c9bff121b)

```text
Art. 5.241. Compensatoire interest
Bij vertraging in de betaling van een waardeschuld heeft de schuldeiser recht op integraal herstel, tenzij in de gevallen bepaald bij wet of contract.
De compensatoire interest is verschuldigd vanaf het ontstaan van de schade.
Ondertitel 7. Maatregelen ter bescherming van de rechten van de schuldeiser
```

### civil-code-book-5-obligations-2022 p-3e552c459560dffc5998d8a9 (context by lk-8fc90158-f2be-4001-aa61-491c9bff121b)

```text
Art. 5.242. Zijdelingse vordering
Bij stilzitten van de schuldenaar kan de schuldeiser die over een zekere en opeisbare schuldvordering beschikt alle rechten en vorderingen van de schuldenaar, in diens naam en voor diens rekening, uitoefenen, met uitzondering van die welke uitsluitend aan de persoon verbonden zijn.
```

### civil-code-book-5-obligations-2022 p-c9e5420f14b3f69486f5b5f0 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.226. Overmacht
§ 1. Er is sprake van overmacht in geval van ontoerekenbare onmogelijkheid voor de schuldenaar om zijn verbintenis na te komen. Hierbij wordt rekening gehouden met het onvoorzienbaar en het onvermijdbaar karakter van het beletsel tot nakoming.
De schuldenaar is bevrijd indien de nakoming van de verbintenis blijvend onmogelijk is geworden door de overmacht.
De nakoming van de verbintenis is opgeschort voor de duur van de tijdelijke onmogelijkheid.
§ 2. Zodra de schuldenaar kennis heeft of behoort te hebben van een oorzaak van onmogelijkheid tot nakoming, dient hij de schuldeiser hiervan binnen een redelijke termijn op de hoogte te brengen.
Komt de schuldenaar aan deze verplichting te kort, is hij gehouden tot het herstel van de schade die hiervan het gevolg is.
```

### civil-code-book-5-obligations-2022 p-442cb7c36cafb6ff66893cd1 (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.227. Verzuim
Wanneer de niet-nakoming van de verbintenis hem toerekenbaar is en hij in gebreke werd gesteld volgens de eisen van de artikelen 5.231 tot 5.233, is de schuldenaar in verzuim. Vanaf dat ogenblik komen de gevolgen van overmacht voor zijn rekening, behoudens anders is overeengekomen en behoudens het geval van artikel 5.267.
```

### civil-code-book-5-obligations-2022 p-35c0017866e3a265c7b087a1 (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.228. Zuivering van het verzuim
Eenmaal in verzuim, behoudt de schuldenaar het recht om de uitvoering van de verschuldigde prestatie aan te bieden voor zover deze nog nut vertoont voor de schuldeiser. Desgevallend is de schuldenaar gehouden tot herstel van de schade.
```

### civil-code-book-5-obligations-2022 p-ce68644e14f9aac4e22e9016 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.266. Verlies van een bepaald voorwerp door overmacht
Wanneer het bepaald voorwerp waarop de prestatie betrekking heeft, tenietgaat, buiten de handel gesteld wordt, of verloren gaat zodanig dat men van zijn bestaan geheel onwetend is, vervalt de verbintenis.
De schuldenaar is geenszins verplicht tot herstel indien de teruggave van het bepaald voorwerp onmogelijk is geworden door een geval van overmacht en vooraleer de schuldenaar in gebreke was.
De schuldeiser geniet van de rechten of vorderingen tot herstel met betrekking tot dat bepaald voorwerp die de schuldenaar toekomen.
```

### civil-code-book-5-obligations-2022 p-1d3c04253112ae880bdf2f51 (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.267. Ingebrekestelling en afwezigheid van oorzakelijk verband
Zelfs wanneer de schuldenaar in gebreke is, en indien hij de gevallen van overmacht niet op zich heeft genomen, vervalt de verbintenis, en is de schuldenaar van elke verbintenis bevrijd, als het voorwerp eveneens bij de schuldeiser was tenietgegaan, ware het hem geleverd.
Het eerste lid is ook van overeenkomstige toepassing op de verbintenissen die betrekking hebben op een prestatie om iets te doen of niet te doen.
Indien echter de eigenaar van een voorwerp daarvan is beroofd door een opzettelijke fout, stelt zijn verlies de ontvreemder niet vrij van de verplichting de schade te herstellen.
Hoofdstuk 6. Schuldvermenging
```

### civil-code-book-5-obligations-2022 p-3b9273eae2b5b17ce72119a4 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.268. Definitie
Er is sprake van schuldvermenging wanneer de hoedanigheden van schuldeiser en schuldenaar van een verbintenis in dezelfde persoon verenigd worden.
Dat is niet het geval wanneer de verbintenis twee onderscheiden vermogens van eenzelfde persoon betreft.
```

### civil-code-book-5-obligations-2022 p-9358eb2ed9fafe4a2f45a3a5 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.230. Toerekenbaarheid van het gebruik van gebrekkige hulpgoederen in de uitvoering
Indien de niet-nakoming van een verbintenis te wijten is aan het gebruik van een gebrekkig voorwerp, is deze niet-nakoming de schuldenaar toerekenbaar, behoudens overmacht.
Hoofdstuk 3. Ingebrekestelling
```

### civil-code-book-5-obligations-2022 p-402b986f8f146875e5221b3d (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.231. Beginsel
De ingebrekestelling is de eenzijdige rechtshandeling waarbij de schuldeiser duidelijk en ondubbelzinnig kennis geeft aan de schuldenaar van zijn wil om de nakoming van diens verbintenis te eisen.
Aan iedere sanctie wegens niet-nakoming moet een ingebrekestelling voorafgaan in de gevallen voorzien in de artikelen 5.83 en 5.224.
De wet, het contract of de goede trouw kunnen vereisen dat de schuldeiser de schuldenaar een termijn toekent opdat hij de uitstaande verbintenis uitvoert.
```

### civil-code-book-5-obligations-2022 p-42311350b51cfa532c8aa924 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.232. Vervroegde ingebrekestelling
De schuldeiser kan de schuldenaar in gebreke stellen vóór het verstrijken van de tijdsbepaling, voor zover deze ingebrekestelling zich voldoende nabij het verstrijken ervan situeert. Zij heeft evenwel pas uitwerking zodra de tijdsbepaling is verstreken.
```

### civil-code-book-5-obligations-2022 p-8d0c6e33f5ef86d2fde1602a (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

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

### civil-code-book-5-obligations-2022 p-a2b48fde1659ebd30c5479dc (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.234. Beginsel
De schuldeiser heeft het recht om de uitvoering van de verschuldigde prestatie in rechte te vorderen, tenzij dit onmogelijk of abusief zou zijn.
Behoudens de gevallen die de wet bepaalt, kan een veroordeling die niet strekt tot betaling van een geldsom niet worden ten uitvoer gelegd indien zij noodzakelijk gepaard gaat met de uitoefening van dwang op de persoon van de schuldenaar of indien zij in strijd is met de menselijke waardigheid.
```

### civil-code-book-5-obligations-2022 p-4c53dc2ac535adfc4a2b4a5d (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb)

```text
Art. 5.229. Toerekenbaarheid van de fout van hulppersonen
Indien de schuldenaar een beroep doet op andere personen voor de nakoming van de verbintenis, is de fout die deze hulppersonen hebben begaan aan hem toerekenbaar.
```

### civil-code-book-5-obligations-2022 p-6bb41cecc58406c53f501640 (context by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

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

### civil-code-book-5-obligations-2022 p-ca68629469110d8b7ac66a5c (cited by lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb, lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.225. Definitie van toerekenbaarheid
De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan.
Onverminderd artikel 5.72 en de regels eigen aan de buitencontractuele aansprakelijkheid, wordt de fout beoordeeld volgens het criterium van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst.
```

### civil-code-book-5-obligations-2022 p-10135e04f4a17d79f7141ac8 (context by lk-9ecc87fb-356a-4e71-8e4c-8d946410117e)

```text
Art. 5.109. Onwerkzaam derdenbeding
Kan het beding ten behoeve van een derde geen uitwerking krijgen, dan komt het recht toe aan de bedinger, tenzij deze een andere begunstigde aanwijst.
```

### civil-code-book-5-obligations-2022 p-d45b0f312956144e00408f4c (cited by lk-9ecc87fb-356a-4e71-8e4c-8d946410117e)

```text
Art. 5.110. Rechtstreekse vordering
De wet kan een schuldeiser het recht verlenen om in eigen naam en voor eigen rekening de nakoming van een prestatie te eisen van de schuldenaar van zijn schuldenaar ten belope van hetgeen deze aan zijn schuldeiser verschuldigd is.
Tenzij de wet anders bepaalt, kan de onderschuldenaar tegen de hoofdschuldeiser alle excepties inroepen waarover hij beschikt tegen de hoofdschuldenaar op het ogenblik waarop die schuldeiser de uitoefening van zijn recht ter kennis brengt.
Tenzij de wet anders bepaalt, kan de onderschuldenaar ook alle excepties inroepen waarover de hoofdschuldenaar tegen de hoofdschuldeiser beschikt.
```

### civil-code-book-5-obligations-2022 p-b113875808d3b0c4e4a172f9 (context by lk-9ecc87fb-356a-4e71-8e4c-8d946410117e)

```text
Art. 5.111. Derde-medeplichtigheid aan de miskenning van een contractuele verbintenis
Een derde begaat een onrechtmatige daad wanneer hij heeft deelgenomen aan de niet-nakoming door een partij van haar contractuele verbintenissen terwijl hij het bestaan van deze verbintenissen kende of behoorde te kennen.
Afdeling 7. Tenietgaan van het contract
Onderafdeling 1. Gronden van tenietgaan
```

### civil-code-book-5-obligations-2022 p-72728d0e8223896f87a22158 (context by lk-a564cb0a-ddb8-45c1-983d-27af42d81de4)

```text
Art. 5.71. Inhoud van het contract
Een contract verbindt niet alleen tot hetgeen daarin overeengekomen is, maar ook tot alle gevolgen die door de wet, de goede trouw of de gebruiken eraan, volgens de aard en de strekking ervan, worden toegekend.
Tenzij de partijen anders zijn overeengekomen, en voor zover de aard en de strekking ervan zich daartoe lenen, gelden de bedingen van een raamcontract ook voor de uitvoeringscontracten.
```

### civil-code-book-5-obligations-2022 p-89cd8eee66d8e67c2e4c631a (cited by lk-a564cb0a-ddb8-45c1-983d-27af42d81de4)

```text
Art. 5.72. Draagwijdte van contractuele verbintenissen
De inspanningsverbintenis is een verbintenis die de schuldenaar ervan verplicht om alle zorg te verstrekken die eigen is aan een voorzichtig en redelijk persoon om een bepaald resultaat te bereiken. Het bewijs van de fout van de schuldenaar rust op de schuldeiser.
De resultaatsverbintenis is een verbintenis die de schuldenaar ervan verplicht om een bepaald resultaat te bereiken. Indien het resultaat niet wordt bereikt, wordt de fout van de schuldenaar vermoed, tenzij overmacht wordt aangetoond.
```

### civil-code-book-5-obligations-2022 p-bccd2fee97f000bf05ac91b0 (context by lk-a564cb0a-ddb8-45c1-983d-27af42d81de4)

```text
Art. 5.73. Uitvoering te goeder trouw en verbod van rechtsmisbruik
Een contract moet te goeder trouw uitgevoerd worden.
Krachtens het eerste lid:
1° moet elk van de partijen zich bij de uitvoering van het contract gedragen zoals een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst;
2° mag niemand misbruik maken van de rechten die hij aan het contract ontleent.
Elke afwijking van dit artikel wordt voor niet-geschreven gehouden.
```

### civil-code-book-5-obligations-2022 p-4f5893c83a4c27c294817f05 (context by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.96. Gedeeltelijke ontbinding
Wanneer de tekortkoming die de ontbinding rechtvaardigt slechts een gedeelte van het contract aantast, is de ontbinding beperkt tot dat gedeelte voor zover het contract deelbaar is volgens de bedoeling van de partijen, gelet op de aard en de strekking ervan.
Paragraaf 5. Prijsvermindering
```

### civil-code-book-5-obligations-2022 p-70f891a83b44955bf235944d (cited by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.97. Recht op prijsvermindering
In geval van een niet-nakoming die onvoldoende ernstig is om de ontbinding te rechtvaardigen, kan de schuldeiser in rechte de prijsvermindering eisen.
De prijsvermindering kan ook worden doorgevoerd door een schriftelijke kennisgeving van de schuldeiser, met aanduiding van de reden van de vermindering.
De prijsvermindering is evenredig met het verschil, op het tijdstip van de contractsluiting, tussen de waarde van de ontvangen prestatie en de waarde van de overeengekomen prestatie.
De schuldeiser die de prijsvermindering verkrijgt, kan geen herstel eisen ter compensatie van dat waardeverschil. Hij kan dat wel eisen voor elke andere schade.
Paragraaf 6. Exceptie van niet-uitvoering
```

### civil-code-book-5-obligations-2022 p-937075ea541c976929ab841d (context by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.98. Recht voor de schuldeiser om de uitvoering van zijn verbintenis op te schorten
De schuldeiser kan de uitvoering van zijn verbintenis opschorten overeenkomstig artikel 5.239.
Onderafdeling 2. Ontoerekenbare niet-nakoming
```

### civil-code-book-5-obligations-2022 p-6201eacb2b16d6ec7715a24d (cited by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.82. Definitie van toerekenbaarheid
De niet-nakoming is toerekenbaar aan de schuldenaar in de zin van artikel 5.225.
```

### civil-code-book-5-obligations-2022 p-7bd549d26cbb47506caeef00 (cited by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.83. Opsomming van de sancties
Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:
1° het recht op uitvoering in natura van de verbintenis;
2° het recht op herstel van zijn schade;
3° het recht op ontbinding van het contract;
4° het recht op prijsvermindering;
5° het recht om de uitvoering van zijn eigen verbintenis op te schorten.
Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd.
De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233.
Paragraaf 2. Uitvoering in natura
```

### civil-code-book-5-obligations-2022 p-b2bb1cceb32b81ea2e0e5da1 (context by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae, lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.84. Recht op uitvoering in natura
De schuldeiser kan de uitvoering in natura van de verbintenis eisen overeenkomstig de artikelen 5.234 tot 5.236.
```

### civil-code-book-5-obligations-2022 p-c584d975b91a895c423d64aa (context by lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae)

```text
Art. 5.81. Leveringsverbintenis
De verbintenis tot het leveren van een voorwerp brengt de verbintenis tot het bewaren van dat voorwerp tot aan de levering met zich mee, met alle zorg eigen aan een voorzichtig en redelijk persoon.
Afdeling 5. Niet-nakoming van de contractuele verbintenis en gevolgen
Onderafdeling 1. Toerekenbare niet-nakoming van de schuldenaar
Paragraaf 1. Inleidende bepalingen
```

### civil-code-book-5-obligations-2022 p-3c2772edfe1a1a6ef6a97046 (context by lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.159. Deelbare verbintenis
§ 1. Een verbintenis met meerdere schuldeisers of schuldenaars wordt van rechtswege onder hen verdeeld. De verdeling vindt ook plaats tussen de erfgenamen van een schuldeiser of een schuldenaar.
De verdeling geschiedt in gelijke delen, tenzij een wettelijke, contractuele of testamentaire bepaling of, bij gebrek daaraan, de concrete omstandigheden een andere verdeling rechtvaardigen.
§ 2. Het beginsel van de verdeling lijdt uitzondering wanneer de verbintenis hoofdelijk, ondeelbaar of in solidum is.
Afdeling 2. Hoofdelijkheid tussen schuldenaars
```

### civil-code-book-5-obligations-2022 p-779b93a962820fcc0c038f08 (cited by lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.160. Definitie en bronnen
§ 1. Er bestaat hoofdelijkheid tussen schuldenaars wanneer zij gehouden zijn tot dezelfde prestatie en de schuldeiser ieder van hen voor het geheel kan aanspreken.
§ 2. Passieve hoofdelijkheid ontstaat uit de wet of uit een contract. Zij wordt niet vermoed.
Zij bestaat van rechtswege tussen ondernemingen, in de zin van artikel I.1, eerste lid, 1°, van het Wetboek van economisch recht, die tot een zelfde contractuele verbintenis gehouden zijn. Deze regel is evenwel niet van toepassing indien de onderneming een natuurlijke persoon is en haar contractuele verbintenis kennelijk vreemd is aan de onderneming.
```

### civil-code-book-5-obligations-2022 p-e637cccb427771925ddb9e5e (cited by lk-a70d4b5b-9600-430f-92c3-7b480d7461e6, lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.161. Hoofdgevolgen tussen schuldeiser en schuldenaars
§ 1. De schuldeiser kan, naar eigen keuze, iedere hoofdelijke schuldenaar aanspreken tot betaling van het geheel, totdat hij volledige nakoming heeft verkregen.
Deze regel strekt zich uit tot het herstel van de schade waartoe de schuldenaars of een van hen zouden gehouden zijn bij toerekenbare niet-nakoming.
Vervolgingen tegen een van de schuldenaars beletten de schuldeiser niet ook tegen de anderen vervolgingen in te stellen.
§ 2. De betaling door een van de schuldenaars gedaan, bevrijdt alle anderen van de schuld jegens de schuldeiser, in de mate van de betaling.
```

### civil-code-book-5-obligations-2022 p-666ca17a3d24cc4972732f5c (context by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.195. Vereiste van een schuld
Iedere betaling onderstelt een schuld: hetgeen betaald is zonder verschuldigd te zijn, kan worden teruggevorderd overeenkomstig de artikelen 5.133 tot 5.134.
```

### civil-code-book-5-obligations-2022 p-1307cf77da802f1b18bedda5 (context by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.196. Betaling door een derde
De betaling kan worden gedaan door eenieder die belang heeft bij de verbintenis, zoals een borg.
Zij kan zelfs worden gedaan door een derde die geen belang heeft bij de verbintenis. De schuldeiser heeft in dat geval evenwel het recht om de betaling te weigeren indien hij zich beroept op een wettige reden die voortvloeit uit het belang dat de verbintenis, gelet op de aard of strekking ervan, wordt nagekomen door de schuldenaar zelf, of uit het belang dat zij niet wordt nagekomen door een welbepaalde derde.
```

### civil-code-book-5-obligations-2022 p-8087056753658e6279092641 (cited by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.197. Geldigheidsvereisten voor de betaling
Om geldig te betalen, moet men de bevoegdheid en de bekwaamheid hebben om te beschikken over het voorwerp dat in betaling wordt gegeven.
```

### civil-code-book-5-obligations-2022 p-09cf75cc53f87b72c81c724a (cited by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.198. Betaling aan de schuldeiser
De betaling moet worden gedaan aan de schuldeiser of aan iemand die door hem, door de rechter of door de wet gemachtigd is om voor hem te ontvangen.
De betaling gedaan aan iemand die geen bevoegdheid heeft om voor de schuldeiser te ontvangen, is niettemin bevrijdend indien:
1° de schuldeiser de betaling bekrachtigt;
2° de schuldeiser er voordeel uit getrokken heeft; of
3° de betaling te goeder trouw gedaan is aan de schijnschuldeiser, ook al wordt hij naderhand ontzet.
De betaling gedaan aan de schuldeiser is niet bevrijdend indien hij onbekwaam was om haar te ontvangen, tenzij de schuldenaar aantoont dat de schuldeiser voordeel heeft gehaald uit de betaling.
```

### civil-code-book-5-obligations-2022 p-6b6a7562187c88618c135a8e (cited by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.199. Onbeschikbaarheid van de schuldvordering
De betaling in handen van de schuldeiser is niet bevrijdend indien de wet een dergelijke betaling verbiedt of de betaling in andere handen oplegt.
Aldus is de betaling, door de schuldenaar aan zijn schuldeiser gedaan in weerwil van een beslag of een verzet, niet bevrijdend ten aanzien van de schuldeisers die het beslag gelegd hebben of het verzet gedaan hebben; deze kunnen, volgens hun recht, de schuldenaar noodzaken opnieuw te betalen, behoudens, in dat geval alleen, zijn verhaal op de schuldeiser.
```

### civil-code-book-5-obligations-2022 p-4297c6e608079f9a2215ca50 (context by lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68)

```text
Art. 5.200. Voorwerp van de betaling
De schuldeiser kan niet worden gedwongen betaling te ontvangen van een gedeelte van een schuld, ook al is die schuld deelbaar.
De schuldeiser kan evenmin worden gedwongen een andere prestatie aan te nemen dan de hem verschuldigde prestatie, ook al is zij van gelijke of zelfs grotere waarde.
Hij kan evenwel, via een inbetalinggeving, een andere prestatie aanvaarden dan de hem verschuldigde prestatie.
```

### civil-code-book-5-obligations-2022 p-5bb21785428e8593ab887314 (context by lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058)

```text
Art. 5.167. Gevolgen
De artikelen 5.161 tot 5.164 zijn van overeenkomstige toepassing, tenzij dit onverenigbaar zou zijn met de eigen aard of strekking van de ondeelbare verbintenis.
De ondeelbaarheid geldt ook voor de erfgenamen van de schuldenaars van een ondeelbare prestatie.
Afdeling 4. Verbintenissen in solidum
```

### civil-code-book-5-obligations-2022 p-17f57feec4146aa35ce0f6df (cited by lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058)

```text
Art. 5.168. Definitie
Schuldenaars zijn in solidum gehouden wanneer zij, buiten de gevallen van passieve hoofdelijkheid en ondeelbaarheid en hoewel ze verbonden zijn jegens de schuldeiser door onderscheiden verbintenissen, elk gehouden zijn tot de gehele betaling. Wanneer het verbintenissen betreft tot betaling van een geldsom en de bedragen ervan verschillen, is elke schuldenaar in solidum gehouden tot de gehele betaling van het laagste bedrag.
```

### civil-code-book-5-obligations-2022 p-85cdbdbfc79f7ccab89869f1 (cited by lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058)

```text
Art. 5.169. Gevolgen
De artikelen 5.161, 5.162, 5.164 en 5.165 zijn overeenkomstig van toepassing, tenzij dit onverenigbaar zou zijn met de aard of strekking, of met het eigen regime van de verbintenis.
De bijkomende gevolgen van de passieve hoofdelijkheid, bepaald in artikel 5.163, vinden geen toepassing, tenzij de wet of het contract anders bepaalt.
Afdeling 5. Hoofdelijkheid en ondeelbaarheid tussen schuldeisers
```

### civil-code-book-5-obligations-2022 p-ad4e85e5fbc3650ca97f7e0a (context by lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058)

```text
Art. 5.170. Definitie en bronnen
§ 1. Er bestaat hoofdelijkheid tussen schuldeisers wanneer zij recht hebben op dezelfde prestatie en ieder van hen de schuldenaar voor het geheel kan aanspreken.
Actieve hoofdelijkheid ontstaat uit de wet of uit een contract. Zij wordt niet vermoed.
§ 2. Er bestaat ondeelbaarheid tussen schuldeisers wanneer zij recht hebben op dezelfde ondeelbare prestatie, omschreven in artikel 5.166, § 2, en ieder van hen de schuldenaar voor het geheel kan aanspreken.
De ondeelbaarheid kan niet worden afgeleid uit het louter bedingen van hoofdelijkheid.
```

### civil-code-book-5-obligations-2022 p-a91a997c8cc8d7f821c35343 (context by lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542)

```text
Art. 5.22. Herroepingsrecht
De wet of het contract kan een herroepingsrecht toekennen. Op grond hiervan beschikt een partij na het sluiten van het contract over een termijn waarbinnen zij aan de andere partij ter kennis kan brengen dat zij afziet van het contract.
In dat geval, tenzij anders bepaald door de wet of het contract, mag die partij het contract herroepen zonder betaling van kosten of van een vergoeding en zonder opgave van redenen.
```

### civil-code-book-5-obligations-2022 p-5026cb7213bf0aedf1b3e1ff (cited by lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542)

```text
Art. 5.23. Algemene voorwaarden
De opname van algemene voorwaarden van een partij in het contract vereist hun effectieve kennis door de andere partij of ten minste de mogelijkheid voor deze om er effectief kennis van te nemen, alsook hun aanvaarding.
Bij conflict tussen de algemene voorwaarden van een van de partijen en de onderhandelde voorwaarden, komt voorrang toe aan deze laatste.
Verwijzen aanbod en aanvaarding naar verschillende algemene voorwaarden, dan komt het contract niettemin tot stand. Beide algemene voorwaarden maken deel uit van het contract, met uitzondering van de onverenigbare bedingen.
In afwijking van het derde lid komt het contract niet tot stand indien een partij vooraf of zonder onnodige vertraging na de ontvangst van de aanvaarding uitdrukkelijk, en niet door middel van algemene voorwaarden, aangeeft dat zij niet wil gebonden zijn door een dergelijk contract.
Paragraaf 3. Voorkeurs- en optiecontract
```

### civil-code-book-5-obligations-2022 p-b70f1d5e89d68d977920540d (context by lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542)

```text
Art. 5.24. Voorkeurscontract
Het voorkeurscontract is een contract waarbij een partij zich ertoe verbindt om voorrang te geven aan de begunstigde ervan indien zij zou beslissen te contracteren. Tenzij de wet of het contract anders bepaalt, is het voorkeurscontract aan volgende regels onderworpen.
De partij mag slechts met een derde contracteren nadat zij aan de begunstigde de gelegenheid heeft gegeven om zijn voorkeursrecht uit te oefenen. Te dien einde geeft zij aan de begunstigde kennis van de essentiële en substantiële bestanddelen van het contract dat zij beoogt te sluiten.
Deze kennisgeving geldt als aanbod.
Wordt het aanbod niet aanvaard, dan mag de partij niet contracteren met een derde tegen een lagere prijs of gunstigere voorwaarden zonder opnieuw over te gaan tot een kennisgeving overeenkomstig het tweede lid.
```

### civil-code-book-5-obligations-2022 p-315b4ff866332a36f5ca2c44 (cited by lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8)

```text
Art. 5.162. Excepties van de medeschuldenaars
§ 1. Een hoofdelijke schuldenaar die door de schuldeiser tot betaling wordt aangesproken, kan een beroep doen op zijn persoonlijke excepties.
Hij kan ook een beroep doen op alle excepties die aan alle medeschuldenaars gemeen zijn, zoals de betaling en de schuldvergelijking.
§ 2. Wanneer een schuldenaar beschikt over een persoonlijke exceptie die zijn aandeel in de schuld uitdooft, het hoofdelijk karakter ervan ontneemt of de opeisbaarheid ervan schorst, kunnen de overige schuldenaars zich erop beroepen teneinde dit aandeel in mindering te brengen van de gehele schuld.
Dit is onder meer het geval bij:
1° een persoonlijke kwijtschelding van schuld ten voordele van een van de schuldenaars, waarbij de schuldeiser uitdrukkelijk zijn rechten tegenover de anderen heeft voorbehouden; is dit niet het geval of verleent de schuldeiser een algemene kwijtschelding, dan bevrijdt hij alle medeschuldenaars;
2° afstand van hoofdelijkheid, indien de schuldeiser toestemt in de verdeling van de schuld ten aanzien van een van de medeschuldenaars; doet hij afstand van hoofdelijkheid tegenover alle schuldenaars, dan wordt de schuld voor allen deelbaar;
3° schuldvermenging.
```

### civil-code-book-5-obligations-2022 p-2746620fc6a20cdc147cf59d (context by lk-d51f45ca-7710-4697-b5ee-d30ccab86bf8, lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.163. Bijkomende gevolgen tussen schuldeiser en schuldenaars
De ingebrekestelling of vervolging van een van de hoofdelijke schuldenaars heeft gevolgen jegens allen; aldus doen zij moratoire interest lopen tegenover allen; het risico van verlies van het voorwerp gaat eveneens over op allen.
De stuiting van de verjaring tegenover een van de hoofdelijke schuldenaars, stuit de verjaring ten aanzien van allen.
```

### civil-code-book-5-obligations-2022 p-e7d7b4f2bf1b1628222166dd (context by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.173. Overlijden van een schuldeiser
Onder de erfgenamen van een hoofdelijke schuldeiser wordt de schuldvordering van rechtswege verdeeld. Niettemin blijft artikel 5.171, § 4, van toepassing.
Onder de erfgenamen van de schuldeiser van een ondeelbare prestatie geldt de ondeelbaarheid eveneens.
Ondertitel 4. Overdracht van verbintenissen
Hoofdstuk 1. Overdracht van schuldvordering
Afdeling 1. Voorwerp
```

### civil-code-book-5-obligations-2022 p-50ba804eca753a7486e5f2a8 (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.174. Beginsel
Schuldvorderingen zijn vatbaar voor overdracht, tenzij de wet of de aard en strekking ervan zich daartegen verzet.
De overdracht van een schuldvordering in strijd met een contractueel cessieverbod is niet tegenwerpelijk aan de gecedeerde schuldenaar wanneer de overnemer derde-medeplichtig is aan de schending van dit verbod.
```

### civil-code-book-5-obligations-2022 p-d6d77faca663f0ca1da417c2 (context by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.175. Toekomstige schuldvorderingen
De overdracht kan betrekking hebben op een of meerdere toekomstige schuldvorderingen op voorwaarde dat zij bepaald of bepaalbaar zijn.
```

### civil-code-book-5-obligations-2022 p-60d683906087608b37fe8417 (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.176. Gedeeltelijke overdracht
Een schuldvordering is vatbaar voor gedeeltelijke overdracht, tenzij zij ondeelbaar is.
```

### civil-code-book-5-obligations-2022 p-5c866f2e24280168cf87abdc (context by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.177. Nevenrechten
De overdracht van een schuldvordering omvat alle daarbij horende nevenrechten en zekerheden, zoals rechten uit pand, hypotheek, borgtocht en uitvoerbare titels.
```

### civil-code-book-5-obligations-2022 p-adf50aa0d8348361efe84dad (context by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.178. Overdracht van betwiste rechten
§ 1. De schuldenaar van een betwist recht dat is overgedragen, kan zich daarvan door de overnemer doen bevrijden, mits hij hem de werkelijke prijs van de overdracht en de wettig gemaakte kosten vergoedt, samen met de interest te rekenen van de dag waarop de overnemer de prijs voor de hem gedane overdracht betaald heeft.
De gecedeerde schuldenaar kan van de partijen het bewijs van de in het eerste lid bedoelde bedragen eisen.
Een recht wordt voor betwist gehouden, zodra er een proces is en betwisting van het recht zelf.
§ 2. Paragraaf 1 is niet van toepassing indien de overdracht gedaan is:
1° aan een mede-erfgenaam of mede-eigenaar van het overgedragen recht;
2° aan een schuldeiser tot betaling van hetgeen hem verschuldigd is;
3° aan de bezitter van het onroerend goed waarop het betwiste recht betrekking heeft.
Afdeling 2. Tegenwerpelijkheid aan derden
```

### civil-code-book-5-obligations-2022 p-eebe93d6bfbd0ee5acc2cb07 (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.179. Werking tegen derden
Onverminderd artikel 3.28, § 2, kan de overdracht van schuldvordering worden ingeroepen tegen andere derden dan de gecedeerde schuldenaar door het sluiten van het contract van overdracht.
De overdracht kan slechts tegen de gecedeerde schuldenaar worden ingeroepen vanaf het ogenblik dat zij aan de gecedeerde schuldenaar ter kennis is gebracht of door hem is erkend.
De overdracht kan niet worden ingeroepen tegen de te goeder trouw zijnde schuldeiser van de overdrager aan wie de schuldenaar te goeder trouw en voordat de overdracht hem ter kennis werd gebracht, bevrijdend heeft betaald.
```

### civil-code-book-5-obligations-2022 p-1b6eb7c80ecbd0612cd0e125 (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.180. Kennisgeving
De kennisgeving kan uitgaan van de overdrager of de overnemer. Enkel het bestaan van de overdracht dient aan de schuldenaar ter kennis te worden gebracht.
```

### civil-code-book-5-obligations-2022 p-70519733e92a6f925df93eb1 (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.181. Positie van de schuldenaar
De overdracht van de schuldvordering laat de excepties van de schuldenaar onverlet.
De schuldenaar die te goeder trouw heeft betaald vooraleer de overdracht hem ter kennis werd gebracht of door hem werd erkend, is bevrijd.
De schuldenaar te goeder trouw kan eveneens de gevolgen van elke rechtshandeling die ten opzichte van de overdrager is gesteld, inroepen ten opzichte van de overnemer, voordat de overdracht aan hem ter kennis werd gebracht of door hem werd erkend.
```

### civil-code-book-5-obligations-2022 p-5d2480bcddbfcd5844d7bfee (cited by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.182. Schuldvergelijking
Wanneer de overdracht aan de schuldenaar ter kennis werd gebracht of door hem werd erkend, kan deze laatste zich niet meer beroepen op de schuldvergelijking van schuldvorderingen die daarna tot stand komt, tenzij het om samenhangende schuldvorderingen gaat.
De gevolgen van de conventionele schuldvergelijking worden geregeld door artikel 5.263.
```

### civil-code-book-5-obligations-2022 p-5d96c4b317ced013d2f01e8e (context by lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683)

```text
Art. 5.183. Looncessie
Onverminderd de toepassing van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers geeft de overdracht die slaat op inkomsten bedoeld in de artikelen 1409, §§ 1 en 1bis, en 1410 van het Gerechtelijk Wetboek, op straffe van nietigheid, op het ogenblik dat zij kan worden ingeroepen tegen de gecedeerde schuldenaar aanleiding tot een aan de overdrager gerichte kennisgeving, die het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie bevat. In dat geval is artikel 34bis van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van toepassing.
Afdeling 3. Verbintenissen van partijen
```

### civil-code-book-5-obligations-2022 p-9bb89a2d0ffd27c57c16b9c6 (context by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.202. Staat van de zaak
De schuldenaar van een bepaald voorwerp is van zijn schuld bevrijd door de afgifte van het voorwerp in de staat waarin het zich ten tijde van de levering bevindt, op voorwaarde dat de beschadiging die het ondergaan heeft, niet is veroorzaakt door zijn schuld, noch door die van de personen voor wie hij aansprakelijk is, en hij niet reeds voor het ontstaan van de beschadiging in gebreke was.
Indien het verschuldigde voorwerp alleen is bepaald ten aanzien van zijn soort, is de schuldenaar, om zich van de schuld te bevrijden, niet verplicht de beste soort te geven; doch hij mag ook niet de slechtste aanbieden.
```

### civil-code-book-5-obligations-2022 p-f21d2e9b2f890a6e4d171db6 (cited by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.203. Plaats en tijdstip van de betaling
De betaling moet worden gedaan op de plaats die door het contract is aangewezen.
Indien geen plaats is aangewezen, moet, wanneer het een zeker voorwerp betreft, de betaling worden gedaan op de plaats waar het voorwerp van de verschuldigde prestatie, zich bevond ten tijde van het ontstaan van de verbintenis.
Buiten deze twee gevallen moet de betaling worden gedaan aan de woonplaats van de schuldenaar.
Ze moet worden gedaan zodra de schuld opeisbaar is.
```

### civil-code-book-5-obligations-2022 p-eff87b6eea9f268713d1cf00 (context by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.204. Kosten van de betaling
De kosten van betaling komen ten laste van de schuldenaar.
Afdeling 2. Bijzondere bepalingen voor de geldelijke verbintenissen
```

### civil-code-book-5-obligations-2022 p-9bb494ba5083a8da716e2eda (context by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.207. Anatocisme
Niettegenstaande andersluidend beding, kan vervallen remuneratoire en moratoire interest slechts interest opbrengen, ofwel ten gevolge van een schriftelijke ingebrekestelling, ofwel ten gevolge van een specifiek contract, mits de ingebrekestelling of dit contract betrekking heeft op interest die ten minste voor een geheel jaar verschuldigd is.
Afdeling 3. Toerekening van betalingen
```

### civil-code-book-5-obligations-2022 p-008c11d1fe336d45eb401126 (cited by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.208. Toerekening beslist door de schuldenaar
De schuldenaar van verscheidene schulden heeft het recht om, wanneer hij betaalt, te verklaren welke schuld hij wil voldoen, tenzij die toerekening in strijd is met de wet of met het contract.
```

### civil-code-book-5-obligations-2022 p-1380cbd5f8ef7d43e965e7e6 (context by lk-e38da99e-ae36-4816-93ad-72bcd8533cb2)

```text
Art. 5.209. Subsidiaire toerekeningsregels
Bij gebrek aan toerekening door de partijen, gebeurt zij als volgt:
1° in de eerste plaats op de vervallen schulden;
2° onder deze schulden, op de schulden die de schuldenaar het meeste belang had te voldoen;
3° bij gelijk belang, op de oudste schuld;
4° alles gelijkstaande, naar evenredigheid.
```

### civil-code-book-5-obligations-2022 p-f93f03e2b7f45e7e466bf29f (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 5.88. Schadebeding
§ 1. De partijen kunnen vooraf overeenkomen dat in geval van toerekenbare niet-nakoming, de schuldenaar als vergoeding gehouden is tot de betaling van een forfaitair bedrag of tot het leveren van een bepaalde prestatie. In dit geval kan aan de andere partij geen grotere, noch kleinere vergoeding worden toegekend.
§ 2. Niettemin matigt de rechter, ambtshalve of op verzoek van de schuldenaar, het schadebeding als het kennelijk onredelijk is, waarbij hij rekening houdt met de schade en alle andere omstandigheden, in het bijzonder met de rechtmatige belangen van de schuldeiser.
Bij matiging kan de rechter de schuldenaar niet veroordelen tot een vergoeding die lager is dan een redelijk bedrag of een redelijke prestatie.
§ 3. Wanneer interest is bedongen voor vertraging in de betaling van een geldsom, is paragraaf 2, eerste lid, van overeenkomstige toepassing. Bij matiging kan de rechter de schuldenaar niet veroordelen tot een interest die lager is dan de wettelijke interest.
§ 4. Wanneer zij opgenomen zijn in de algemene voorwaarden van een toetredingscontract en betrekking hebben op de niet-nakoming van een geldschuld, kan de Koning bij koninklijk besluit, overlegd in Ministerraad, in afwijking van de tweede en derde paragraaf, het maximum bedrag van het schadebeding en de maximale moratoire intrest vastleggen. Hij houdt hierbij rekening met het bedrag van de verbintenis tot betaling van een geldsom, met de soort overeenkomst en de sector van de betrokken activiteiten.
Afwijkende bedingen worden voor niet-geschreven gehouden in de mate dat zij het toegelaten maximum overschrijden.
§ 5. Indien de verbintenis gedeeltelijk is uitgevoerd, herleidt de rechter naar evenredigheid het schadebeding dat betrekking heeft op de volledige niet-nakoming door de schuldenaar.
§ 6. Indien het schadebeding betrekking heeft op een onredelijk gering bedrag of geringe prestatie, rekening houdend met de schade en alle andere omstandigheden, in het bijzonder de rechtmatige belangen van de schuldeiser, is artikel 5.89 van overeenkomstige toepassing.
§ 7. Ieder beding dat strijdig is met de bepalingen van paragrafen 2, 3 of 5 wordt voor niet-geschreven gehouden.
```

### civil-code-book-5-obligations-2022 p-e95bda19ccd47edbbe9998ba (cited by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 5.89.Bevrijdingsbeding
§ 1. Tenzij de wet anders bepaalt, mogen de partijen een beding overeenkomen dat de schuldenaar volledig of gedeeltelijk bevrijdt van zijn contractuele of buitencontractuele aansprakelijkheid.
Het beding kan de schuldenaar bevrijden van zijn zware fout of van die van een persoon voor wie hij moet instaan. Een dergelijke bevrijding wordt niet vermoed.
Worden evenwel voor niet-geschreven gehouden de bedingen die de schuldenaar bevrijden:
1° van zijn opzettelijke fout of van die van een persoon voor wie hij moet instaan; of
2° van zijn fout of van die van een persoon voor wie hij moet instaan, wanneer die fout het leven of de fysieke integriteit van een persoon aantast.
Het beding dat het contract uitholt, wordt eveneens voor niet-geschreven gehouden.
§ 2. [1 ...]1
----------
(1)<W 2024-02-07/18, art. 3, 003; Inwerkingtreding : 01-01-2025>
Paragraaf 4. Ontbinding wegens niet-nakoming
```

### civil-code-book-5-obligations-2022 p-a605444dfeb9034f9815a0e5 (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 5.90. Recht op ontbinding
Het wederkerige contract kan worden ontbonden wanneer de niet-nakoming van de schuldenaar voldoende ernstig is of wanneer de partijen zijn overeengekomen dat die de ontbinding rechtvaardigt.
In uitzonderlijke omstandigheden kan het contract ook worden ontbonden wanneer het duidelijk is dat de schuldenaar, na te zijn aangemaand om binnen een redelijke termijn voldoende waarborgen te bieden voor de goede uitvoering van zijn verbintenissen, zijn verbintenissen niet tijdig zal nakomen en dat de gevolgen van die niet-nakoming voldoende ernstig zijn voor de schuldeiser.
De ontbinding vloeit voort uit een rechterlijke beslissing, uit de toepassing van een ontbindend beding of uit een kennisgeving van de schuldeiser aan de schuldenaar, overeenkomstig de artikelen 5.91 tot 5.94.
Indien herstel wordt toegekend ter aanvulling van de ontbinding, strekt dat herstel ertoe de schuldeiser te plaatsen in de situatie waarin hij zich zou hebben bevonden indien het contract was uitgevoerd.
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materiële, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-7-act-2026 p-7945411e2336a4bb984c1704 (cited by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 8. In artikel 5.89, § 1, derde lid, 2°, worden de woorden "of de fysieke integriteit" vervangen door de woorden ", de fysieke of psychische integriteit".
```

### civil-code-book-7-act-2026 p-3ea282754549fc1e246f7924 (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6)

```text
Art. 9. In artikel 5.160, § 2, tweede lid, van het Burgerlijk Wetboek worden de woorden ", in de zin van artikel I.1, eerste lid, 1°, van het Wetboek van economisch recht," opgeheven.
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6, lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-3da88ce7f74d7cb21154e196 (cited by lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.164. Gevolgen voor de medeschuldenaars onderling
§ 1. Tussen de schuldenaars onderling wordt de schuld van rechtswege verdeeld en ieder van hen is tot bijdrage gehouden voor zijn aandeel in de schuld.
De verdeling geschiedt in gelijke delen, tenzij een wettelijke of contractuele bepaling of, bij gebrek daaraan, de concrete omstandigheden een andere verdeling rechtvaardigen.
lndien de hoofdelijke schuld een zaak betreft die slechts een van de medeschuldenaars aangaat, is deze tot voldoening van de gehele schuld gehouden ten aanzien van de overige schuldenaars, die tegenover hem slechts als zijn borgen worden beschouwd.
§ 2. De hoofdelijke schuldenaar die meer dan zijn aandeel betaalde aan de schuldeiser, heeft een verhaalsrecht tegen de medeschuldenaars naar evenredigheid tot ieders aandeel.
Hij zal evenwel geen verhaal hebben tegen de schuldenaar die tegenover de schuldeiser beschikt over een persoonlijke exceptie.
§ 3. lndien een van de medeschuldenaars insolvabel is, wordt het door zijn insolvabiliteit veroorzaakte verlies naar evenredigheid omgeslagen over alle andere medeschuldenaars die in staat zijn om te betalen, met inbegrip van degene die de schuld voldaan heeft en van de medeschuldenaar die al van een individuele afstand van hoofdelijkheid genoot.
§ 4. In de verhouding tussen medeschuldenaars rust de plicht tot het herstel van de schade, geleden door de schuldeiser als gevolg van een toerekenbare niet-nakoming enkel op hen aan wie zij toerekenbaar is.
```

### civil-code-book-5-obligations-2022 p-90631656b5bec5475720ae09 (context by lk-f49f8dcf-54de-43c3-b437-0e9128b8b2b0)

```text
Art. 5.165. Overlijden van een schuldenaar
Onder de erfgenamen van een hoofdelijk gehouden schuldenaar wordt de schuld van hun rechtsvoorganger van rechtswege verdeeld.
Niettemin blijven de bijkomende gevolgen van de passieve hoofdelijkheid, bedoeld in artikel 5.163, van toepassing.
Afdeling 3. Ondeelbaarheid tussen schuldenaars
```

### civil-code-book-7-act-2026 p-b5eb8640b8bd10de19b9e754 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.51. Verpakking
De hotelhouder kan verlangen dat de hem door de hotelgast toevertrouwde zaken in een afgesloten of verzegelde verpakking zijn opgeborgen.
```

### civil-code-book-7-act-2026 p-bdf044f7ab7e59dc5b980492 (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.52. Kennisgevingstermijn
De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft.
Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen.
```

### civil-code-book-7-act-2026 p-d1d700e7bfe239958ba97678 (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.53. Uitsluitingen
De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:
1° voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en
2° levende dieren.
```

### civil-code-book-7-act-2026 p-ffd9754f6cb5fe4e36984176 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.46. Bevoegdheidsoverschrijding door de lasthebber
Indien de lasthebber zijn vertegenwoordigingsbevoegdheid overschrijdt, is artikel 1.8, §§ 4 en 5, van toepassing.
Hoofdstuk 2. Hotelbewaargeving
```

### civil-code-book-7-act-2026 p-31ba883466d6b1851b49558e (cited by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.47. Aansprakelijkheid van de hotelhouder
§ 1. De hotelhouder is aansprakelijk voor de beschadiging, vernieling of ontvreemding van de zaken die een hotelgast die in het hotel intrek neemt en er logeert, naar het hotel meebrengt.
Als meegebrachte zaken worden beschouwd:
1° de zaken die zich in het hotel bevinden gedurende de tijd dat de hotelgast er slaapgelegenheid heeft;
2° de zaken die de hotelhouder of zijn hulppersoon buiten het hotel onder hun toezicht nemen gedurende de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft; en
3° de zaken die de hotelhouder of zijn hulppersoon binnen of buiten het hotel onder hun toezicht nemen gedurende een redelijke tijd voor of na de tijd dat de hotelgast er een slaapgelegenheid ter beschikking heeft.
§ 2. Artikel 8.9 is niet van toepassing op de aansprakelijkheid van de hotelhouder bedoeld in paragraaf 1.
```

### civil-code-book-7-act-2026 p-71c4f66c3894d05641af6f0e (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.48. Omvang van de aansprakelijkheid
§ 1. De in artikel 7.4.47 bedoelde aansprakelijkheid van de hotelhouder is per schadegeval beperkt tot 100 maal de logiesprijs per dag van de slaapgelegenheid.
De Koning kan, in voorkomend geval, de gegevens voor het vaststellen van de logiesprijs bepalen.
§ 2. In afwijking van paragraaf 1, is de aansprakelijkheid van de hotelhouder onbeperkt:
1° wanneer de zaken in handen van de hotelhouder of zijn hulppersonen, ter bewaring zijn gegeven;
2° wanneer de hotelhouder heeft geweigerd zaken in bewaring te nemen, terwijl hij op grond van artikel 7.4.50 tot bewaarneming van de desbetreffende zaken verplicht is;
3° wanneer de beschadiging, de vernieling of de ontvreemding van de in artikel 7.4.47 bedoelde zaken het gevolg is van een toerekenbare niet-nakoming van de hotelhouder of van zijn hulppersonen.
```

### civil-code-book-7-act-2026 p-579a0f8bb3a4b251143b7d6c (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.54. Statuut
Ieder beding waarbij de hotelhouder van zijn aansprakelijkheid vóór het schadelijk feit wordt bevrijd, wordt voor niet-geschreven gehouden.
Hoofdstuk 3. Bijzondere bepalingen voor bepaalde onroerende dienstencontracten
Afdeling 1. Dienstencontract betreffende een onroerend bouwwerk
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18, lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-7-act-2026 p-7b0d5fd79f5cf80f1d7f60d0 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.51. Kennisgevingstermijn
```

### civil-code-book-7-act-2026 p-5d007007a379f99b36dc1eac (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling.
Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen.
Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing.
```

### civil-code-book-7-act-2026 p-19362ad67a902b1805972439 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.52. Verjaringstermijn
De vordering wegens een conformiteitsgebrek verjaart overeenkomstig artikel 7.2.34.
Bij een contract tot levering van een digitaal product verjaart de vordering wegens een conformiteitsgebrek twee jaar te rekenen vanaf het moment dat de consument kennis had of redelijkerwijze moest hebben van het conformiteitsgebrek.
Onderafdeling 4. Sancties
```

### civil-code-book-7-act-2026 p-cb6141fe96a7257d486fdc6a (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.32. Vrijwaringstermijn
De vrijwaring voor conformiteit is beperkt tot de gebreken die aan het licht komen binnen een periode van tien jaar te rekenen vanaf de dag van de levering.
```

### civil-code-book-7-act-2026 p-1b35cec6ae35d9c988f066a9 (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.33. Kennisgevingstermijn
§ 1. De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken. De redelijke termijn wordt beoordeeld aan de hand van alle relevante omstandigheden en in het bijzonder de aard van het goed, de aard van het conformiteitsgebrek, de hoedanigheid van de partijen en de gebruiken.
Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen. Hij kan er ook met kennis van zaken afstand van doen.
De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt.
§ 2. Bij de verkoop van een dier bepaalt de Koning de kennisgevingstermijn van de conformiteitsgebreken die Hij overeenkomstig artikel 7.2.31, tweede lid, bepaalt gelet op de aard van de conformiteitsgebreken. Deze termijn mag niet langer zijn dan dertig dagen vanaf de levering.
```

### civil-code-book-7-act-2026 p-8a747b8d9707845449cb1048 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.34. Verjarings- en vervaltermijn
De vordering wegens een conformiteitsgebrek verjaart na twee jaar vanaf de kennisgeving van dit gebrek.
Deze termijn wordt geschorst gedurende de voldoende ernstige onderhandelingen tussen de partijen of het gerechtelijk of tegensprekelijk buitengerechtelijk deskundigenonderzoek.
In elk geval vervalt het recht van de koper na tien jaar en drie maanden vanaf de levering.
```

