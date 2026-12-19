# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 1d11f5c103e62e4b9608ff5f84141cfafcd0abf1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 1d11f5c103e62e4b9608ff5f84141cfafcd0abf1"
 }
]
```

## lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0

- inputSha256: `8478ec386220f7ac5ed6ef54b609b625b37e70d1d919de47d2e44f8230efb932`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-a71f82bd3849de776a360dda (context), unemployment-ministerial-decree-1991/p-b98241ff51f7bb12884055a5 (cited), unemployment-ministerial-decree-1991/p-ad94885eadd790de933548ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0","kind":"obligation","title":"Unemployed worker must complete, sign and submit the control card to the payment institution at month end","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-b98241ff51f7bb12884055a5","quote":"De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling."}],"actor":{"text":"The unemployed worker holding a control card (controlekaart).","evidenceIds":["e1"]},"action":{"text":"Must state their identity and the month on the control card, complete it according to RVA/ONEM instructions, sign it and hand it to the payment institution.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Identity and month need not be entered if already filled in by the payment institution or the employer.","evidenceIds":["e1"]}],"timing":[{"text":"Identity and month at the latest on the first effective day of unemployment of the month.","evidenceIds":["e1"]},{"text":"The card is handed to the payment institution at the earliest at the end of the month.","evidenceIds":["e2"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","The passage does not say whether this card is the C3.2A of temporarily unemployed blue-collar workers or the card of fully unemployed persons; chapter IX implements article 71 of the royal decree, which was not verified, nor electronic control cards.","Worker-side obligation. Flie may at most remind or export internal data; it must not complete or sign control cards for workers.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-a71f82bd3849de776a360dda (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 40. <MB 2006-03-05/37, art. , 074; Inwerkingtreding : 15-12-2005> De inhoud en het model van de controlekaart worden door het beheerscomit� vastgesteld.
```

### unemployment-ministerial-decree-1991 p-b98241ff51f7bb12884055a5 (cited by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 41. <MB 2006-03-05/37, art. 5, � 3, 074; Inwerkingtreding : 15-12-2005> De werkloze moet ten laatste de eerste effectieve werkloosheidsdag van de maand op zijn controlekaart zijn identiteit vermelden en de betreffende maand, behalve indien deze gegevens reeds werden ingevuld door de uitbetalingsinstelling of de werkgever.
De werkloze moet zijn kaart invullen overeenkomstig de richtlijnen verstrekt door de Rijksdienst, ondertekenen en ten vroegste op het einde van de maand overmaken aan zijn uitbetalingsinstelling.
```

### unemployment-ministerial-decree-1991 p-ad94885eadd790de933548ef (context by lk-9bddee59-bf0e-4ef2-aa51-220eb03b18f0)

```text
Art. 42. (Opgeheven) <MB 2006-03-05/37, art. 5, � 4, 074; Inwerkingtreding : 15-12-2005>
```

