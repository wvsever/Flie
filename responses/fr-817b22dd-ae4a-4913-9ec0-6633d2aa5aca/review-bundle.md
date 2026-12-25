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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-c5af2f61-6be1-4376-878e-21772141d5a0

- inputSha256: `d1afb65a9b3379b237a2d0e56ab9893f92984a35de87c484abd44a5f144220d4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context), flemish-energy-decree-2009/p-ff5763e6b81d210559a1a562 (cited), flemish-energy-decree-2009/p-6aa9115e9b0b8acc9f73d64f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5af2f61-6be1-4376-878e-21772141d5a0","kind":"obligation","title":"Renovation noncompliance enforcement and new deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."}],"actor":{"text":"VEKA.","evidenceIds":["e1","e2"]},"action":{"text":"May impose an administrative fine per noncompliant building unit and sets a new compliance deadline.","evidenceIds":["e1","e2"]},"conditions":[{"text":"VEKA finds a breach of minimum renovation requirements or minimum energy performance label under article 11.2/2.1.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.9/1 §1; distinguish discretion to fine from the new deadline; do not compute fines or infer renovation eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-13","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.9/1 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. An earlier wording may have applied before. The requirements whose breach is fined come from art. 11.2/2.1, whose archived version starts on 1 September 2026; the record only refers to that article and earlier versions of it existed."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2

- inputSha256: `ec60894ec8e2d2283748bfb2c05de4f93b61e5f9b22f54ffacad97c18c967816`
- dependencyDigests: `{"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d": "5b7f6c8c846cece78d5952a7d09aacb65fafbb1b1d2b91c7674dc43aa3a92f03"}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2","kind":"obligation","title":"Energiedecreet art. 11.2/2.1, § 1, second paragraph, 2° (version from 1 September 2026): if, during a running obligation under the first paragraph, the building or unit is sold, exchanged, given or contributed to a legal person in full ownership, or a building right or long lease is created on it, the obligation passes to the new owner, long leaseholder or building-right holder within the remaining term; if the minimum level has since been tightened, that person must additionally reach the tightened level within a set term after the authentic deed","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."}],"actor":{"text":"The new owner, the long leaseholder (erfpachter) or the building-right holder (opstalhouder) of a residential building, non-residential building or non-residential building unit on which an obligation under § 1, first paragraph, rests.","evidenceIds":["e1"]},"action":{"text":"The obligation passes to the new owner, long leaseholder or building-right holder, who must reach, within the remaining term, the minimum energy-performance level that the original owner, long lessor (erfpachtgever) or grantor of the building right (opstalgever) had to reach. If the level to be reached has since been tightened, the obligation additionally rests on that person to reach the tightened level within a set term after the authentic deed is executed.","evidenceIds":["e1"]},"conditions":[{"text":"During the term of an obligation that arose after a sale, exchange, gift or contribution to a legal person in full ownership, or after the creation or transfer of a building right or long lease (introductory words of § 1, second paragraph), the building or unit is sold, exchanged, given or contributed to a legal person in full ownership, or a building right or long lease is created on it.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","2° names as the later transaction only the creation ('wordt erop gevestigd') of a building right or long lease, not the transfer of an existing one, although the introductory words name both for the original transaction; whether the transfer of an existing building right or long lease during the term passes the obligation is not stated and stays UNKNOWN.","The additional duty is stated as binding ('rust bijkomend ... de verplichting'); the 'gestelde termijn' for the tightened level is set by the Government and is not stated here.","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the passing of a running obligation on a later transaction and the additional duty after a tightened level (§ 1, second paragraph, 2°). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the passing of a running obligation on a later transaction and the additional duty after a tightened level (§ 1, second paragraph, 2°)"},{"type":"DEPENDS_ON","target":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","evidenceIds":["e1","e2"],"note":"The obligation that passes, and the tightened level, are those set under the power stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 11.2/2.1, § 1, second paragraph, 2° of the Energy Decree. The act that made this version is not archived, so a transitional rule for deeds signed before this date was not checked. A similar rule on passing the obligation to a new owner probably applied before, but the archive does not show since when the extra duty for a tightened level exists."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a

- inputSha256: `e667bc6f7a4d72fd6c1f80242ca8f643ed8943e058195dc0d1c892db2929928f`
- dependencyDigests: `{"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f": "f8cd39eb86d75ddf6a070f84fa227b3f18abc12490f97a31ae4a0b8e54f5cf63"}`
- passages: flemish-energy-decree-2009/p-ff0f15a36ec0b5a096c3dfcb (context), flemish-energy-decree-2009/p-151e38afd70b887a2ec0ad18 (cited), flemish-energy-decree-2009/p-25ab17a2d359ba8d5e4db6b8 (context), flemish-energy-decree-2009/p-293c5ad3ea4ae948ff32270f (context), flemish-energy-decree-2009/p-3084e3419ea2cb18623c37c2 (cited), flemish-energy-decree-2009/p-9d3fc8f968acf69ff3990a5d (cited), flemish-energy-decree-2009/p-0c8acf75d03b48670a47760c (cited), flemish-energy-decree-2009/p-e48599abf57e0ea9ceae1a1a (context), flemish-energy-decree-2009/p-eb590e63e26543e5a031a654 (cited), flemish-energy-decree-2009/p-6029deef505bd42ffa38142d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a","kind":"financial","title":"Flemish Utilities Regulator general administrative fine and coercive payment bounds (Energy Decree art. 13.3.2), imposed after a written default notice and a hearing under art. 13.3.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-151e38afd70b887a2ec0ad18","versionId":"1540868","versionStart":"2026-03-21","quote":"bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3084e3419ea2cb18623c37c2","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9d3fc8f968acf69ff3990a5d","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 2. De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen, een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen. De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0c8acf75d03b48670a47760c","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 3. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-eb590e63e26543e5a031a654","versionId":"1540867","versionStart":"2026-03-21","quote":"§ 5. Na de ontvangst van de kennisgeving, vermeld in § 3, moet de administratieve geldboete binnen zestig dagen betaald worden."}],"actor":{"text":"The Flemish Utilities Regulator, which imposes; the natural or legal person it has put in default in writing under art. 13.3.1, § 1 for non-compliance with the listed titles, chapters or art. 13.1.2 (the 'betrokken overtreder').","evidenceIds":["e1","e4","e5"]},"action":{"text":"Unless a specific administrative sanction exists, article 13.3.2 permits an administrative fine, daily or otherwise; daily fine is EUR 250–250,000, total capped at the lower of EUR 5 million or 3% of the infringer's Flemish energy-market turnover in the last completed financial year. A coercive payment for continued default after the regulator-set deadline has the same daily bounds and total cap.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only where the decree provides no specific administrative sanction.","evidenceIds":["e1","e2"]},{"text":"The regulator has put the person in default in writing for non-compliance with titles IV, IV/1, V, VI or chapters I to IV of title VII, or art. 13.1.2, of the decree and their implementing decisions, including the tariff methodology of art. 4.1.30, the technical regulations and the technical regulation for heat or cold networks, unless the decree provides a specific procedure (art. 13.3.1, § 1).","evidenceIds":["e4"]},{"text":"The person was heard or duly summoned, and the regulator ensures there is no manifest disproportion between the facts and the fine (art. 13.3.1, § 2, for the fines of art. 13.3.2, 13.3.3, 13.3.4 or 13.3.6).","evidenceIds":["e5"]},{"text":"For the coercive payment: without prejudice to the fine, the infringer is still in default when the term the regulator sets expires.","evidenceIds":["e2"]}],"timing":[{"text":"The imposition is notified to the person by a reasoned registered letter referring to the applicable provisions, the amount and, where relevant, its calculation, and the means of appeal (art. 13.3.1, § 3); the fine must be paid within sixty days of receipt of that notice (art. 13.3.1, § 5).","evidenceIds":["e6","e7"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","These are statutory bounds, not predicted fines or a general construction penalty. Verify specific sanctions, proportionality, procedure, turnover basis and authority.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-24: added the art. 13.3.1 conditions (written default notice for the listed titles, chapters and art. 13.1.2; hearing or due summons; no manifest disproportion), the § 3 notice and the § 5 payment term, restated the actor and linked record lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f, after initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review). Art. 13.3.1, § 2 names the 'administratieve geldboetes, vermeld in artikel 13.3.2'; whether its hearing condition also governs the coercive payment of art. 13.3.2, second paragraph, is not stated in the text. Art. 13.3.1 version 1540867 (from 21 March 2026). Administrative fines: Criminal Code art. 78 does not apply."],"relationships":[{"type":"DEPENDS_ON","target":"lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f","evidenceIds":["e4","e5"],"note":"The art. 13.3.2 fines are imposed on a person put in default under art. 13.3.1, § 1 and heard under § 2; that record holds the art. 13.3.1 default notice and payment rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen versions of arts. 13.3.1 and 13.3.2 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. Fines of the energy regulator existed before, but the archive does not show whether the same amounts, the 3% ceiling and the same list of titles applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c842127b-68c0-49d5-850c-4cd7da99f0f3

- inputSha256: `c6b671f8ac21f85f750babdae416999ce79cb99350e84227e3e78bf7b2ebbcce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e193d2346025027068b11802 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (cited), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c842127b-68c0-49d5-850c-4cd7da99f0f3","kind":"prohibition","title":"Oil boiler ban for new construction and major energy renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee8bcc74ff7873c4df4fdd11","versionId":"1490032","versionStart":"2023-12-17","quote":"Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022."}],"actor":{"text":"Placement of an oil boiler in a covered residential or non-residential building; specific duty-holder not stated in this sentence.","evidenceIds":["e1"]},"action":{"text":"Do not install an oil boiler.","evidenceIds":["e1"]},"conditions":[{"text":"Environmental permit for urban planning acts relates to new construction or major energy renovation.","evidenceIds":["e1"]}],"timing":[{"text":"Permit application from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.3 first paragraph; verify subsequent amendments and definitions.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1/1.3 of the Energy Decree. The ban is older: it covers permit applications from 1 January 2022, and art. 30 of the decree of 10 November 2023 changed only the second paragraph, on replacing boilers. The archive has no copy of the first paragraph as it read from 1 January 2022, so this later date is used."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c8d94c80-1136-486b-83b3-5419b952d05e

- inputSha256: `48278739dd7abbda582c86c055b05f3f628949343daf5ef702e45ab44ba1991e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8d94c80-1136-486b-83b3-5419b952d05e","kind":"obligation","title":"EPB pre-start calculation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen."}],"actor":{"text":"EPB reporter.","evidenceIds":["e1"]},"action":{"text":"Calculate the measures chosen by the architect and, where applicable, the technical building systems designer to meet EPB requirements.","evidenceIds":["e1"]},"timing":[{"text":"Before works start.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §2; verify calculation method and transitional rules.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-30","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11.1.6/1 of the Energy Decree. Art. 12 of the decree of 17 February 2017, in force on 30 March 2017, only added sentences to § 1, second paragraph. The calculation before the works start (§ 2, first paragraph) was not changed then and is probably older. The same decree did change art. 11.1.7, on filing that calculation with the start declaration; the record does not state that rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f

- inputSha256: `8440136f1ad0170ebf11dfd88648926e30d8a1fabb91aa6f9cbf49f442fddb77`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3a48d10a537099036346479e (context), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (cited), flemish-energy-decree-2009/p-af4eb344086023abca8b3123 (context), be-2023047706-gazette-article/p-b4b06a8076b9e8f833dc9576 (context), be-2023047706-gazette-article/p-af446f433f9a341a6f493464 (cited), be-2023047706-gazette-article/p-ead5ed42d988c93e85d3cc5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f","kind":"obligation","title":"Monthly reporting by renewable energy and electricity storage installers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4604fcb2b9680c3277e80445","versionId":"1490002","versionStart":"2023-12-17","quote":"Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen."},{"id":"e2","sourceId":"be-2023047706-gazette-article","passageId":"p-af446f433f9a341a6f493464","quote":"de woorden \"en installateurs van elektriciteitsopslagfaciliteiten\" ingevoegd"}],"actor":{"text":"Installers of renewable-energy systems and electricity-storage facilities","evidenceIds":["e1"]},"action":{"text":"Send each relevant network operator a list of installed renewable electricity production installations and electricity storage facilities.","evidenceIds":["e1"]},"conditions":[{"text":"Installer carried out work in that operator's area during the preceding month.","evidenceIds":["e1"]}],"timing":[{"text":"Monthly, concerning the preceding month.","evidenceIds":["e1"]}],"limitations":["Article 4.1.18/2. Flemish Government may specify form and content; no particular submission day or portal inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 4.1.18/2 of the Energy Decree. Art. 13 of the decree of 10 November 2023 added installers of electricity storage and the storage facilities to the list. The monthly report on renewable installations is older: the decree of 24 February 2017 inserted the article. The decree of 2023 was published on 7 December 2023 and gives no separate start for art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e

- inputSha256: `9cd6518250829ed1e78e217fb1f8bc61f4c43cc8b1292a376d7c353a19968d30`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8f33e9edb49017a8d2c32ce2 (context), flemish-energy-decree-2009/p-9cf48cdf4d190e5c6b76ea97 (cited), flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (context), flemish-energy-decree-2009/p-1cdbd8cded5838463b086d65 (context), flemish-energy-decree-2009/p-d9c3f983b90c968cc3232d7d (cited), flemish-energy-decree-2009/p-78aaf81bf0959296453059e5 (context), flemish-housing-codex-decree-2020-07-17/p-f7af7cec48783efbb477651c (context), flemish-housing-codex-decree-2020-07-17/p-cb700930d884947b7c4bbfaf (cited), flemish-housing-codex-decree-2020-07-17/p-bc376175ba195842233c202c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e","kind":"reference","title":"Energy Decree art. 9.1.4, § 3: energy houses may supply three categories of personal data to Wonen in Vlaanderen, for their loan task (art. 9.1.1, 1°) or to let it check the conditions of the subsidies of art. 5.52/1 of the Flemish Housing Code 2021; Wonen in Vlaanderen is the GDPR controller for further processing to check the loan conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"1° de identificatiegegevens van de kredietnemers;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9cf48cdf4d190e5c6b76ea97","versionId":"1540857","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-d9c3f983b90c968cc3232d7d","versionId":"1450013","versionStart":"2022-06-14","quote":"De Vlaamse Regering kan aan de energiehuizen de volgende taken opdragen:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-d9c3f983b90c968cc3232d7d","versionId":"1450013","versionStart":"2022-06-14","quote":"1° het als kredietbemiddelaar of kredietgever verstrekken van de leningen, vermeld in de artikelen 8.2.2, 8.3.1/1 en 8.4.2 of in artikel 5.71/1 van de Vlaamse Codex Wonen van 2021;"},{"id":"e9","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-cb700930d884947b7c4bbfaf","versionId":"1540986","versionStart":"2026-03-30","quote":"Om het recht op wonen te bevorderen, kan de Vlaamse Regering, afhankelijk van de kredieten die daartoe op de begroting van het Vlaamse Gewest worden ingeschreven, een subsidie verstrekken aan private initiatiefnemers die kwaliteitsvolle en betaalbare huurwoningen realiseren die worden verhuurd als sociale huurwoning of als geconventioneerde huurwoning."},{"id":"e10","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-cb700930d884947b7c4bbfaf","versionId":"1540986","versionStart":"2026-03-30","quote":"De Vlaamse Regering stelt de subsidievoorwaarden vast en bepaalt minstens de volgende voorwaarden:"}],"actor":{"text":"Energy houses (energiehuizen), which may supply the data; Wonen in Vlaanderen, which receives them.","evidenceIds":["e1"]},"action":{"text":"May supply to Wonen in Vlaanderen: the identification data of the borrowers; the identification data and type of the building or building unit; the conditions and features of the granted loan. For the further processing of those data in the context of checking compliance with the loan conditions the Flemish Government sets under the Flemish Housing Code 2021, Wonen in Vlaanderen is the controller within the meaning of art. 4(7) of the GDPR.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"For one of two purposes: the energy houses' loan task of art. 9.1.1, 1° (granting, as credit intermediary or lender, the loans of arts. 8.2.2, 8.3.1/1 and 8.4.2 of the decree or of art. 5.71/1 of the Flemish Housing Code 2021); or to let Wonen in Vlaanderen check whether an applicant for or beneficiary of the subsidies of art. 5.52/1 of the Flemish Housing Code 2021 meets the conditions the Government sets to implement that article. Art. 5.52/1 lets the Government grant a subsidy to private initiators that build quality, affordable rental homes let as social or conventioned rental homes, on subsidy conditions it sets.","evidenceIds":["e1","e7","e8","e9","e10"]},{"text":"The Government may determine for which loan type the data must be supplied to Wonen in Vlaanderen; for such a loan type the supply becomes mandatory. It may also set further conditions and modalities for the data exchange. Those decisions were not read.","evidenceIds":["e4","e6"]}],"limitations":["Split in LR5 from lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103; passages: p-9cf48cdf4d190e5c6b76ea97, p-d9c3f983b90c968cc3232d7d, p-cb700930d884947b7c4bbfaf (flemish-housing-codex-decree-2020-07-17).","Text read in the archived Codex Vlaanderen consolidation of the Energy Decree (flemish-energy-decree-2009); no authentic Belgian Official Gazette publication was read. No later version of the quoted articles is archived. Art. 9.1.4 version 1540857 (from 21 March 2026), art. 9.1.1 version 1450013 (from 14 June 2022). Art. 5.52/1 of the Flemish Housing Code 2021 read in the archived Codex Vlaanderen consolidation (version 1540986, from 30 March 2026): a subsidy the Government may grant to private initiators that build quality, affordable rental homes let as social or conventioned rental homes, on conditions the Government sets. The Government's subsidy and loan conditions were not read.","The controller designation covers further processing to check the loan conditions only; it is not a general designation for all subsidy administration. No data entitlement for a contractor or for Flie.","Relevance to Flie: indirect; a construction company acting as a private initiator under art. 5.52/1 of the Flemish Housing Code may be the subject of such a check, but bears no duty here.","LR5 improvement 2026-12-24: split from the compound record lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103, which three initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review) found joined the mandatory § 2 supply with this permitted § 3 supply; this record states § 3 only, with its two purposes and the narrow controller purpose. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103","evidenceIds":["e1"],"note":"Atomic successor: art. 9.1.4, § 3 (permitted supply to Wonen in Vlaanderen; Wonen in Vlaanderen controller for checking loan conditions)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-30","evidenceIds":["e9","e10"],"note":"Latest start among the parts: art. 5.52/1 of the Flemish Housing Code 2021, which describes the subsidy whose conditions are checked. Art. 9.1.4, § 3 of the Energy Decree, which holds the rule on the data, has its present version since 21 March 2026, and art. 9.1.1 since 14 June 2022. The dates are those the Codex shows; the amending acts are not archived. Earlier wordings may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e

- inputSha256: `6bfa2e38a7e1ece796b262ac4c1c8a0bdb74a818d6480dc9525ab57df8fd812a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e","kind":"financial","title":"Energy Decree art. 7.1.1, § 1, fourth paragraph and fifth paragraph, first to fourth sentences (version from 17 December 2023): a production installation with a start date before 1 January 2013 receives additional green electricity certificates for five years after its support period, on the basis of a banding factor (at most 1) for the part of the original or extra investments not yet depreciated, with extra investments counted only if made and commissioned before 1 July 2013, of at least EUR 100,000 and exclusively for essential components; the period can be extended once by five years with a new banding factor of at most Btot","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"b) 100.000 euro bedraagt; en"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar."}],"actor":{"text":"A renewable electricity production installation in the Flemish Region with a start date before 1 January 2013 (certificates go to its owner or the person the owner designated, art. 7.1.1, § 1, first paragraph).","evidenceIds":["e1"]},"action":{"text":"By derogation from the second and third paragraphs, the installation receives additional green electricity certificates during five years after the end of its support period (including any third-paragraph extension), on the basis of a banding factor calculated for the part of the original investment or of extra investments not yet depreciated at that moment; a banding factor is also calculated, without investment costs, when no undepreciated investment remains.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Extra investments are counted only if made and commissioned before 1 July 2013, if they amount to at least EUR 100,000 and if they concern exclusively essential components for green electricity production; point a) of the list is annulled and must not be applied.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Five years after the end of the period of the second and third paragraphs; once extendable by five years if the fourth-paragraph conditions are still met.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Per 1,000 kWh of renewable electricity: 1 multiplied by the banding factor, which for the first five-year period is at most 1; for the extension period a new banding factor is calculated, at most Btot for the current calendar year.","evidenceIds":["e5","e6"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab, which the Opus initial review claude-w25-rev-a (package lp-ade25fb89094ce3583c34134) found joined the supplementary-support entitlement and its calculation with the application deadlines, VEKA's assessment and the applicant's duties, and lacked the forfeiture of third-paragraph rights; the Opus review claude-w25-rev-b also asked for the forfeiture. Quotations re-checked against the archived text. This record states the entitlement and its calculation; the applications, their deadlines, VEKA's assessment and the forfeiture are lk-003a09e8-9209-43c0-9849-2c79fbee8326.","Text: Energy Decree art. 7.1.1, § 1, Codex version 1490020, in force from 17 December 2023; no future version is archived. Point a) of the fourth paragraph is shown as annulled by Constitutional Court judgment no. 8/2014 of 23 January 2014, which is not archived; the annulment is taken from the Codex text only.","Other paragraphs are held elsewhere: the first and second paragraphs (lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a), the third-paragraph extension (lk-56143df6-ea03-4c15-8497-a063fcaeabde) and the EUR 4,000 fee of § 1/1 (lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f). Energiebesluit art. 6.2/1.8 (VEKA calculates the banding factors for these projects) and the banding-factor caps the minister may set were seen only in passing and are not stated here. The Government's power to cap certificates for these periods is lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76.","Low construction relevance: only where a construction company owns a renewable installation with a start date before 2013.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab","evidenceIds":["e1"],"note":"Atomic successor: art. 7.1.1, § 1, fourth paragraph and fifth paragraph, first to fourth sentences (entitlement and calculation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.1 of the Energy Decree. Art. 22 of the decree of 10 November 2023 changed only § 2, sixth paragraph, so the additional five-year periods of § 1, fourth and fifth paragraphs, existed before; their earlier wording is not archived. The application periods depend on the end of the earlier support period of each installation, not on this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d0f5f39c-e254-47e7-8348-151b36b490dd

- inputSha256: `15a7a98e9db51aaad60ee7f0dcc1cb19f8d089cf8544bfb6fccc781082023df7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (cited), flemish-energy-decree-2010/p-a7fb04f81bac8b86c5357a5c (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0f5f39c-e254-47e7-8348-151b36b490dd","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 47°/2/1 (version from 20 July 2026 to 31 December 2026 and version from 1 January 2027, same wording): the main purpose (hoofdbestemming) of a building unit made up of parts with different purposes is set by the total usable floor area of each purpose: industry if industrial parts take more than 70% of the usable floor area, otherwise the non-industrial purpose with the largest usable floor area, and non-residential if no largest area can be determined","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-468516ec0598161f706a8331","versionId":"1552302","versionStart":"2027-01-01","quote":"47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting."}],"actor":{"text":"Whoever must classify a mixed-use building unit for the Energiebesluit, such as the owner of a unit subject to a renovation obligation.","evidenceIds":["e1","e3"]},"action":{"text":"Determine the main purpose of a unit with parts of different purposes from the total usable floor area per purpose, applying the 70% industry rule first.","evidenceIds":["e1","e2"]},"conditions":[{"text":"More than 70% of the usable floor area in parts with the purpose industry: the main purpose is industry.","evidenceIds":["e1","e2"]},{"text":"In all other cases: the purpose of the non-industrial parts with the largest usable floor area; if no largest usable floor area can be determined, the main purpose is non-residential.","evidenceIds":["e1","e2"]},{"text":"The guidance page uses the main purpose to decide whether the residential or the non-residential renovation obligation applies, and says that a unit whose industrial parts exceed 70% is outside the renovation obligation in any case (guidance).","evidenceIds":["e3","e4"]}],"limitations":["Source: Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION), art. 1.1.1 in version 1545945 (20 July 2026 to 31 December 2026) and version 1552302 (from 1 January 2027), same wording. flemish-residential-renovation-obligation is a text-only snapshot of the Vlaanderen.be page 'Renovatieverplichting voor residentiële gebouwen' (authority INSTRUCTION): the administration's explanation, not law; it cannot change what the instruments require, and its snapshot date was not verified.","The page's statement that a unit more than 70% industrial is outside the renovation obligation is consistent with, but not stated in, the instrument: industrial building units are excluded from the definition of a non-residential unit (72°/0/1, d), lk-9d89f00d-ec0b-467a-8b86-fcef4c3470f1) and a residential building is a building intended for individual or collective habitation (87°). 'Usable floor area' (bruikbare vloeroppervlakte) and 'industrie' as a purpose were not looked up.","LR5 improvement 2026-12-24: split from the compound record lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the main-purpose classification. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","evidenceIds":["e3","e4"],"note":"Atomic successor: the main-purpose classification of art. 1.1.1, § 2, 47°/2/1"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 1.1.1 of the Energiebesluit, whose § 2, 47°/2/1 sets the 70% industry test and the largest-area test. The version from 1 January 2027 has the same words. The definition may be older: earlier versions are not archived. The Vlaanderen.be page that applies the test to the renovation obligation is guidance and its snapshot has no verified date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of art. 1.1.1 of the Energiebesluit ends on 31 December 2026, but the version from 1 January 2027 repeats the quoted words; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862

- inputSha256: `583e5d64ec281ae0e3cce6339f543523fad92388a40028dd1412692f67225086`
- dependencyDigests: `{"lk-bef28461-6110-44bb-8e48-ac38a28beea2": "98cd492d53ba30875464c1434d36a1acc09741a4a4a4b6d32b16315973c27361"}`
- passages: flemish-energy-decree-2009/p-6f61802173ef2376a0b6dd32 (context), flemish-energy-decree-2009/p-b6117e7715c8c1b35795051d (cited), flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-70cbff03ee4356d3001f642d (context), flemish-energy-decree-2009/p-a59fa9b37008724f03ca598a (cited), flemish-energy-decree-2009/p-03db8e089df0b72a85c6dd32 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862","kind":"financial","title":"Flemish VEKA information request enforcement","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b6117e7715c8c1b35795051d","versionId":"1540873","versionStart":"2026-03-21","quote":"Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a59fa9b37008724f03ca598a","versionId":"1462766","versionStart":"2023-01-08","quote":"De personeelsleden van het VEKA zijn bevoegd voor de controle op de naleving van de voorwaarden en de verplichtingen die opgelegd zijn op basis van artikelen 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 en 7.7.2 en titel VIII van dit decreet en de uitvoeringsbesluiten ervan en voor het opleggen van de administratieve geldboetes."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a59fa9b37008724f03ca598a","versionId":"1462766","versionStart":"2023-01-08","quote":"De personeelsleden van het VEKA kunnen daartoe aan de betrokkenen alle gegevens en inlichtingen vragen die nodig zijn voor de uitoefening van hun taken. De betrokkene aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken, moet binnen de door de bevoegde personeelsleden bepaalde redelijke termijn alle medewerking verlenen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"A natural or legal person (the 'betrokkene') from whom competent VEKA staff, in controlling compliance with the conditions and obligations imposed under arts. 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 and 7.7.2 and title VIII of the decree and their implementing decisions, requested data and information under art. 13.1.3, second paragraph. VEKA imposes the fine.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Article 13.4.2/2 allows VEKA to impose an administrative fine of EUR 500–500,000 for missing the VEKA-set information deadline and sets a new deadline. Continued default may lead to a coercive fine of EUR 100 per day beyond the new deadline.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The data or information were requested under art. 13.1.3, second paragraph: VEKA staff may ask those concerned for all data and information needed for the exercise of their tasks in that control. The fine is not a general penalty for any missing document outside that control.","evidenceIds":["e1","e4","e5"]},{"text":"The person did not supply the requested data or information within the term VEKA set; art. 13.1.3 requires that term to be reasonable.","evidenceIds":["e1","e5"]}],"timing":[{"text":"With the fine VEKA sets a new term to supply the data; the coercive payment runs per day by which that new term is exceeded.","evidenceIds":["e2","e3"]},{"text":"A reasoned request for remission, reduction or deferral of payment of the fine may be sent by registered letter to the officials the Government designates, within fifteen days from the posting of the registered notification letter of art. 13.4.4, § 1; the request suspends the decision. The decision is notified within thirty days from posting of the request, extendable once by thirty days by reasoned registered letter; if no decision is sent in time, the request is deemed granted (art. 13.4.4, § 2).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Scope: only data and information requested under art. 13.1.3, second paragraph, within VEKA's control of the listed articles and title VIII (see conditions). Not a generic penalty for every missing document.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-24: added the art. 13.1.3 control scope and reasonable-term requirement (conditions), the art. 13.4.4, § 2 remission procedure (timing) and a link to record lk-bef28461-6110-44bb-8e48-ac38a28beea2, after initial reviews (Opus claude-w25-rev-a f1, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review). Art. 13.1.3 version 1462766 (from 8 January 2023), art. 13.4.4 version 1540874 (from 21 March 2026). Fine, new term and coercive payment are one escalation for one actor and one default, so the record is not split. Administrative fine: Criminal Code art. 78 does not apply."],"relationships":[{"type":"DEPENDS_ON","target":"lk-bef28461-6110-44bb-8e48-ac38a28beea2","evidenceIds":["e4","e5"],"note":"The fine sanctions not supplying data requested under art. 13.1.3, second paragraph, whose cooperation duty that record holds."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e6","e7","e8","e9"],"note":"Latest start among the parts: the archived Codex Vlaanderen versions of arts. 13.4.2/2 (fine and payment per day) and 13.4.4 (request for remission) of the Energy Decree. Art. 13.1.3, on the request for information, has its present version since 8 January 2023. The date is the one the Codex shows; the act that made this version is not archived. An earlier wording of the fine may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324

- inputSha256: `13e3642d9305c650401391b6b2f9ea173f5f268d77fac34bd06ac41c4a8af4bb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dff95e214e92422782bc4f16 (context), flemish-energy-decree-2009/p-2fe9eb14015243bfad0b59f3 (cited), flemish-energy-decree-2009/p-3a48d10a537099036346479e (cited), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (context), be-2023047706-gazette-article/p-c58c5847237e06471b869985 (context), be-2023047706-gazette-article/p-956818bc6db8c4f747c37df3 (cited), be-2023047706-gazette-article/p-36ba02aae65ab15322bb8e2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324","kind":"prohibition","title":"Gas connection restriction for large projects from 2021","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2fe9eb14015243bfad0b59f3","versionId":"1490000","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3a48d10a537099036346479e","versionId":"1490001","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet."},{"id":"e5","sourceId":"be-2023047706-gazette-article","passageId":"p-956818bc6db8c4f747c37df3","quote":"Artikel 9 tot en met 12 treden in werking op 1 januari 2025."}],"actor":{"text":"Gas distribution network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide gas connection for covered new large subdivisions, group housing developments or apartment buildings only for collective heating via cogeneration or combined with a renewable-energy system as primary heating.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Environmental permit application for subdivision or planning acts from 1 January 2021; provision also applies where the final complex-project decision functions as environmental permit.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"By derogation from arts. 4.1.15, 4.1.16 and 4.1.16/1, art. 4.1.16/2 (version from 1 January 2025) provides that gas distribution network operators no longer provide a connection to the gas distribution network for residential and non-residential buildings for which an environmental permit for urban-planning acts concerning new construction is applied for from 1 January 2025. For those buildings the collective CHP or renewable route of this article no longer opens a gas connection (record lk-789e0dd9-9b48-4409-8c6b-958874cefd6c).","evidenceIds":["e4"]}],"limitations":["Article 4.1.16/1. The size of the subdivisions, group-housing projects and apartment buildings covered and the qualifying renewable systems are set by Energiebesluit art. 3.1.62, §§ 1 to 3, held in records lk-d1b8049e-b80e-4a65-a17c-92f3d54e6b18, lk-7f59a4c3-1b3a-4d90-8c72-f69e4a3b51d2 and lk-b2ea670d-8a72-4d3e-9b01-fc6475a18e32. Art. 4.1.16/2 is stated as an exception.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","LR5 improvement 2026-12-24: added the art. 4.1.16/2 derogation as an exception (e4, version 1490001 from 1 January 2025) and replaced the verify note on sizes and renewable systems with the three Energiebesluit art. 3.1.62 records, after initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83). Arts. 4.1.15 and 4.1.16 were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Latest start among the parts: art. 4.1.16/2 of the Energy Decree, which the record states as an exception, and the present version of art. 4.1.16/1 (arts. 11, 12 and 46 of the decree of 10 November 2023). The restriction for large projects is older: it covers permit applications from 1 January 2021 and was inserted by the decree of 30 October 2020. Before 2025 it applied without this exception as stated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d68e318d-61a7-478f-8970-40b77e9f23e9

- inputSha256: `c5184f071da512ad61fecbc8209aed6f7532206a328bcd54023c972d500d0728`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-aa72138201df27a64d741adc (context), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d68e318d-61a7-478f-8970-40b77e9f23e9","kind":"financial","title":"Network liability aggregate compensation cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen."}],"actor":{"text":"Network users claiming compensation under the referenced liability provisions","evidenceIds":["e1"]},"action":{"text":"Limit aggregate compensation to full restoration of damage and allocate the incident cap proportionally when exceeded.","evidenceIds":["e1"]},"exceptions":[{"text":"The incident cap does not apply to personal injury.","evidenceIds":["e1"]}],"quantities":[{"text":"EUR 2,000,000 per incident across all damage claims.","evidenceIds":["e1"]}],"limitations":["Article 4.1.11/2: verify referenced subsections and contractual derogations; not a universal damages cap.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 4.1.11/2 of the Energy Decree. The date is the one the Codex shows; the act that made this version is not archived. The cap of 2,000,000 euro is probably older: art. 4.1.11/1 has held the same cap since 1 January 2015, and art. 4.1.11/2 indexes other amounts from that day. The indexation from 1 January 2027 in the same article concerns arts. 4.1.11/7 to 4.1.11/7/1, not this cap."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d6a6cec7-dfc1-4f42-984a-b512588011af

- inputSha256: `e0f7081179411741a52a559fb4cd0eb20188828f31c1ef1172cccf667cb9e8c8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3697a1e0154b824ae878e05b (context), flemish-energy-decree-2009/p-9a082e4e22c8a6cf80bc3cc0 (cited), flemish-energy-decree-2009/p-6fc34a970760033eaa13d604 (cited), flemish-energy-decree-2009/p-19dc293f32e12baa6e8247a5 (context), flemish-energy-decree-2009/p-993b342f0413da1bdfa88b0d (cited), flemish-energy-decree-2009/p-32c81d04375ffa92739fc286 (context), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (context), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (cited), flemish-energy-decree-2009/p-e999eaa65e1db548029a86ee (context), flemish-energy-decree-2009/p-c62be3865430a1f96ce48a88 (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (cited), flemish-energy-decree-2009/p-3c97ca3c283912f4ee4719c3 (cited), flemish-energy-decree-2009/p-5d326a5954229dc86cf02802 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6a6cec7-dfc1-4f42-984a-b512588011af","kind":"financial","title":"Energy Decree art. 13.4.14, § 1/1: if the annual energy-consumption reports of art. 7.7.2, § 10 are not made, VEKA gives the legal person with that reporting duty formal notice to comply within a set term and, once the term has expired, imposes a coercive payment of EUR 100 per day (by derogation from art. 13.4.11, § 1, 3°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9a082e4e22c8a6cf80bc3cc0","versionId":"1540884","versionStart":"2026-03-21","quote":"Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"§10. De Vlaamse Regering kan, ter bevordering van hernieuwbare energiebronnen en het rationeel energieverbruik, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen of publiekrechtelijke rechtspersonen, vermeld in paragraaf 1:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor wat betreft de jaarlijkse elektriciteitsafname;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"6° de beheerders van netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"8° de beheerder van een waterstofleiding of -net voor de distributie of het ver-voer van waterstof;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor wat betreft de jaarlijkse afname van waterstof."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-993b342f0413da1bdfa88b0d","versionId":"1542368","versionStart":"2026-05-07","quote":"Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de verplichtingen, vermeld in paragraaf 1."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-ae189a9619895107a530e8d3","versionId":"1540881","versionStart":"2026-03-21","quote":"§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-ae189a9619895107a530e8d3","versionId":"1540881","versionStart":"2026-03-21","quote":"3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-6fc34a970760033eaa13d604","versionId":"1540884","versionStart":"2026-03-21","quote":"§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn."},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-99e5af68e6edc6cf584259e7","versionId":"1540878","versionStart":"2026-03-21","quote":"Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief."},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden."},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-3c97ca3c283912f4ee4719c3","versionId":"1540878","versionStart":"2026-03-21","quote":"Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt."}],"actor":{"text":"The legal person on which the Flemish Government imposed the reporting duty of art. 7.7.2, § 10: distribution system operators; the operator of the local electricity transport network and the transmission system operator; closed distribution system operators; operators of the networks of art. 2, 41° and 42° of the federal Electricity Act; heat or cold network operators; operators of the networks of art. 1, 10° and 56° of the federal Gas Act; the gas transmission system operator; the operator of a hydrogen pipeline or network; the operator of a small-scale hydrogen storage installation. Not the enterprises, non-commercial institutions or public-law legal persons whose buildings' consumption is reported. VEKA gives the notice and imposes the payment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Having established that the reports were not made, VEKA gives formal notice to comply with the reporting duty within a term it sets. If the legal person remains in default and that term has expired, VEKA imposes an administrative fine in the form of a coercive payment of EUR 100 for each day by which the term is exceeded.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government has imposed on the legal person the duty to report the annual energy consumption linked to the EAN codes of the buildings of the enterprises, non-commercial institutions or public-law legal persons of art. 7.7.2, § 1, including the identification of the customers concerned; art. 7.7.2, § 10 only empowers the Government to impose it. Whether and how it did so was not read.","evidenceIds":["e3","e13"]},{"text":"VEKA has established that the reports were not made, has given formal notice with a term, and the term has expired with the legal person still in default.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The procedure of art. 13.4.8 applies by analogy (art. 13.4.14, § 2): the amount is notified by registered mail with the reasons and the applicable articles; the person may send counter-arguments to VEKA by registered mail within thirty days of that notice, after which the decision is final; the fine must be paid within sixty days of the notice, and VEKA may grant a payment extension for a term it sets.","evidenceIds":["e16","e17","e18","e19","e20"]}],"quantities":[{"text":"Coercive payment of EUR 100 per day by which the term set in the notice is exceeded. It applies by derogation from art. 13.4.11, § 1, 3°, under which VEKA otherwise imposes, after a hearing or due summons, a fine of EUR 150 to EUR 20,000 per breach on any natural or legal person for not performing reporting obligations under the decree.","evidenceIds":["e2","e14","e15"]}],"limitations":["Split in LR5 from lk-c4884cdb-4c93-4a83-9165-2bcf92755208; passages: p-9a082e4e22c8a6cf80bc3cc0, p-993b342f0413da1bdfa88b0d, p-ae189a9619895107a530e8d3, p-6fc34a970760033eaa13d604, p-99e5af68e6edc6cf584259e7, p-3c97ca3c283912f4ee4719c3.","Text read in the archived Codex Vlaanderen consolidation of the Energy Decree (flemish-energy-decree-2009); no authentic Belgian Official Gazette publication was read. No later version of the quoted articles is archived. Art. 13.4.14 version 1540884 (from 21 March 2026), art. 7.7.2 version 1542368 (from 7 May 2026), art. 13.4.11 version 1540881 and art. 13.4.8 version 1540878 (both from 21 March 2026).","The Government implementing decision on the art. 7.7.2, § 10 reporting duty was not read; its content, frequency and addressees stay unknown. The payment has no stated maximum in the archived text. This is an administrative coercive payment, not a criminal fine; Criminal Code art. 78 does not apply.","Relevance to Flie: none for a construction company as such; the duty and the payment fall on network and pipeline operators.","LR5 improvement 2026-12-24: split from the compound record lk-c4884cdb-4c93-4a83-9165-2bcf92755208, which three initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review) found joined § 1 with this § 1/1 rule and gave it the wrong addressee; this record names the art. 7.7.2, § 10 reporting operators. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c4884cdb-4c93-4a83-9165-2bcf92755208","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 13.4.14, § 1/1 (formal notice and EUR 100 a day coercive payment for the art. 7.7.2, § 10 reporting duty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-05-07","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Latest start among the parts: the archived Codex Vlaanderen version of art. 7.7.2 of the Energy Decree, whose § 10 holds the power to impose the reporting duty. Arts. 13.4.8, 13.4.11 and 13.4.14, on the notice, the payment and the procedure, have their present versions since 21 March 2026. The amending acts are not archived. The reporting duty may have been possible under an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76

- inputSha256: `84ebac5aea514091d9f36bc3bd6615972b7c067620e02adf5b52add69db5a602`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (context), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (cited), flemish-energy-decree-2009/p-73726890726178f5fbbe549b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76","kind":"reference","title":"Energy Decree art. 7.1.1, § 2, fifth paragraph (version from 17 December 2023): the Flemish Government may limit the award of green electricity certificates on the basis of the number of full-load hours used in the funding-gap method for the technology, and may cap the number of certificates for new installations and for extension requests concerning the periods of art. 7.1.1, § 1, fourth and fifth paragraphs, of existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-825cb6ff052f0bb67672f56b","versionId":"1490020","versionStart":"2023-12-17","quote":"De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten."}],"actor":{"text":"The Flemish Government (delegated power).","evidenceIds":["e1"]},"action":{"text":"May limit the award of green electricity certificates on the basis of the number of full-load hours used in the funding-gap (onrendabele top) calculation method for the renewable technology; may also cap the number of certificates at a set quantity for new installations and for extension requests concerning the periods of art. 7.1.1, § 1, fourth and fifth paragraphs, of existing installations.","evidenceIds":["e1"]},"limitations":["LR5 improvement 2026-12-24: split from lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b, which the Opus initial review claude-w25-rev-a (package lp-ade25fb89094ce3583c34134) found joined the certificate entitlement of art. 7.1.1, § 2 with the Flemish Government's separate powers to limit or cap the award, mixing the beneficiary and the Government as actor; the Opus review claude-w25-rev-b asked to record the art. 11.1.3 carve-out as an exception and the Government powers as powers. Quotations re-checked against the archived text. This record states the fifth paragraph of § 2 only; the entitlement it qualifies is lk-dcf99cc7-bdd1-4287-8618-990ab9fbf4f0.","Text: Energy Decree art. 7.1.1, Codex version 1490020, in force from 17 December 2023; no future version is archived.","A delegated power, not a rule that applies by itself: its effect depends on implementing rules in the Energiebesluit, which were not read for this record, so whether and how the Government has limited or capped awards is UNKNOWN here.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2bb5489-4344-4934-9ac8-a2b8017c3d3b","evidenceIds":["e1"],"note":"Atomic successor: art. 7.1.1, § 2, fifth paragraph (Government power to limit or cap certificates)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.1 of the Energy Decree. The power of § 2, fifth paragraph, is probably older: the archived amending decrees of 17 December 2021 (art. 4) and 10 November 2023 (art. 22) changed only the sixth paragraph. It is a power of the Government; the date does not show that a limit or cap was set."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43

- inputSha256: `464fe19f5431e45b251c94e445410945712cf8bda49081cceefebfb1c87246d7`
- dependencyDigests: `{"lk-29509f3e-b1ae-4902-b79d-996a23c66c11": "f92730811678b759cab775b2bc9967a1692dba38305c6a9c3a353a3e9a834cbf"}`
- passages: flemish-energy-decree-2009/p-7cf65eddd6ef23384d538859 (context), flemish-energy-decree-2009/p-915fff20ce85f1ea509c6954 (cited), flemish-energy-decree-2009/p-eb020533096177daaadc3140 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43","kind":"reference","title":"Energiedecreet art. 12.5.1, § 2, first and second paragraphs (version from 21 March 2026): every holder of a real right may authorise a third party to consult and supplement the data in the database for energy use and energy production","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-915fff20ce85f1ea509c6954","versionId":"1540864","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht."}],"actor":{"text":"Every holder of a real right (houder van een zakelijk recht).","evidenceIds":["e1"]},"action":{"text":"May authorise a third party to consult and supplement the data in the database for energy use and energy production. The same sentence follows both the general access list and the list for data processed for purpose 8°/1.","evidenceIds":["e1","e2","e3"]},"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 12.5.1, Codex Vlaanderen version 1540864 from 21 March 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","The text grants this to 'elke houder van een zakelijk recht'; whether the building owner, named separately from the real-right holder in both access lists, may also authorise a third party is not stated and stays UNKNOWN. The Government sets the conditions for access to, obtaining and use of the data (lk-f5e4498b-7b72-44ae-af21-8c5942dd5dd2); whether it has set rules on such authorisations was not checked. A third party, such as a contractor or software provider, has access only if so authorised and within those conditions. Flie has no access right of its own under this article.","LR5 improvement 2026-12-24: split from the compound record lk-3d7e5b10-34c7-4af0-9d8b-479ece923758, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 12.5.1 with different actors and consequences; this record states the real-right holder's entitlement to authorise a third party (§ 2, first and second paragraphs, second sentence). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3d7e5b10-34c7-4af0-9d8b-479ece923758","evidenceIds":["e1"],"note":"Atomic successor: the real-right holder's entitlement to authorise a third party (§ 2, first and second paragraphs, second sentence)"},{"type":"DEPENDS_ON","target":"lk-29509f3e-b1ae-4902-b79d-996a23c66c11","evidenceIds":["e1","e2"],"note":"The authorisation is given by a real-right holder named in the access list stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 12.5.1 of the Energy Decree, the only archived version. The authorisation sentence follows two access lists, and all three quotes come from this version. Earlier wording of § 2 and the amending decree are not archived, so holders of a real right may already have had this right before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
...
```

### flemish-energy-decree-2009 p-ff5763e6b81d210559a1a562 (cited by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
§ 1. Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met
200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5000 euro..
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als de natuurlijke persoon of de rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen, als bedoeld in het eerste lid. Als nog steeds niet aan de verplichting werd voldaan, bedraagt in afwijking van het eerste lid, 2°, de maximumboete voor residentiële gebouweenheden in dat geval bij herhaling 10.000 euro.Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2/2.1 vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-6aa9115e9b0b8acc9f73d64f (context by lk-c5af2f61-6be1-4376-878e-21772141d5a0)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-c5e3b566-26f9-47e7-bc26-42472b19ecb2)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-ff0f15a36ec0b5a096c3dfcb (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 8. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald is bij de artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

### flemish-energy-decree-2009 p-3084e3419ea2cb18623c37c2 (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 1. Tenzij dit decreet in een specifieke procedure voorziet, kan de Vlaamse Nutsregulator elke natuurlijke persoon of rechtspersoon schriftelijk in gebreke stellen bij niet-naleving van de bepalingen van titel IV, IV/1, V, VI hoofdstuk I tot en met IV van titel VII en artikel 13.1.2, van dit decreet en de bijbehorende uitvoeringsbesluiten, met inbegrip van de tariefmethodologie, vermeld in artikel 4.1.30, de technische reglementen en het technisch reglement warmte- of koudenetten.
```

### flemish-energy-decree-2009 p-9d3fc8f968acf69ff3990a5d (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 2. De Vlaamse Nutsregulator kan de persoon die in gebreke werd gesteld overeenkomstig § 1 en werd gehoord of daartoe naar behoren werd opgeroepen, een van de administratieve geldboetes, vermeld in artikel 13.3.2, 13.3.3, 13.3.4 of 13.3.6, opleggen. De Vlaamse Nutsregulator zorgt ervoor dat er in deze gevallen geen kennelijke wanverhouding bestaat tussen de feiten die aan de administratieve boete ten grondslag ligt en de administratieve boete die op grond van die feiten wordt opgelegd.
De Vlaamse Nutsregulator legt de persoon die in gebreke werd gesteld wegens niet-naleving van de artikelen 7.1.10, 7.1.11 of 7.2.3, en werd gehoord of daartoe naar behoren werd opgeroepen, de administratieve boete op, voorzien in artikel 13.3.5.
```

### flemish-energy-decree-2009 p-0c8acf75d03b48670a47760c (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 3. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn, de hoogte van de administratieve boete en in voorkomend geval de berekening ervan, en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-e48599abf57e0ea9ceae1a1a (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 4. ...
```

### flemish-energy-decree-2009 p-eb590e63e26543e5a031a654 (cited by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 5. Na de ontvangst van de kennisgeving, vermeld in § 3, moet de administratieve geldboete binnen zestig dagen betaald worden.
De Vlaamse Nutsregulator kan uitstel van betaling verlenen voor een door haar bepaalde termijn.
```

### flemish-energy-decree-2009 p-6029deef505bd42ffa38142d (context by lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a)

```text
§ 6. Als de betrokkene nalaat de administratieve geldboete binnen de in § 5 bepaalde termijn te betalen, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot met bevel tot betaling of bij aangetekende brief.
```

### flemish-energy-decree-2009 p-e193d2346025027068b11802 (context by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
De Vlaamse Regering kan voor de toekenning van tegemoetkomingen als vermeld in deze titel of groenestroomcertificaten en warmte-krachtcertificaten als vermeld in titel VII, persoonsgegevens van natuurlijke personen opvragen die verband houden met de voorwaarden die de Vlaamse Regering krachtens dit decreet vaststelt en die noodzakelijk zijn om de tegemoetkoming of certificaten toe te kennen aan de aanvrager. Met behoud van de toepassing van artikel 12.6.1, §3, omvat dit minstens identiteitsgegevens van de aanvrager, adresgegevens, het rekeningnummer waarop de premie wordt uitbetaald en andere gegevens die noodzakelijk zijn om aan de inhoudelijke voorwaarden te voldoen.
De Vlaamse Regering kan de medewerking van de diensten van de Vlaamse overheid, van de distributienetbeheerder of zijn werkmaatschappij of van de energiehuizen opleggen voor taken krachtens dit decreet voor de verwerking van de persoonsgegevens, vermeld in het eerste lid.
De dienst die de Vlaamse Regering aanwijst, gebruikt het uniek loket, vermeld in artikel 12.6.1, tenzij het anders bepaald is door de Vlaamse Regering. De persoonsgegevens worden verwerkt conform artikel 12.4.1 en 12.6.1.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (cited by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (context by lk-c842127b-68c0-49d5-850c-4cd7da99f0f3)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (cited by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-fe25fae5f847acfd06b32048 (context by lk-c8d94c80-1136-486b-83b3-5419b952d05e)

```text
§ 3. In het kader van de toewijzingsprocedure van een aannemingsopdracht bezorgt de opdrachtgever of de architect aan de gecontracteerde aannemers de beschikbare gegevens over het behalen van de EPB-eisen.
```

### flemish-energy-decree-2009 p-3a48d10a537099036346479e (cited by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f, lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet.
```

### flemish-energy-decree-2009 p-4604fcb2b9680c3277e80445 (cited by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f, lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen.
```

### flemish-energy-decree-2009 p-af4eb344086023abca8b3123 (context by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Conform artikel 4.1.22/11 van dit decreet verleent de netbeheerder aan openbare centra voor maatschappelijk welzijn in de volgende gevallen toegang tot technische gegevens, relationele gegevens en meetgegevens van afnemers om de taken uit te voeren die aan de openbare centra voor maatschappelijk welzijn worden opgelegd door of krachtens dit decreet of de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn:
1° een afnemer voert gedurende een maand geen opladingen in de digitale aardgasmeter in voorafbetaling uit en dreigt binnen een termijn van tien dagen zonder aardgaslevering te vallen in de periode van november tot en met maart;
2° een elektriciteitsafnemer met een digitale elektriciteitsmeter in voorafbetaling waarbij de vermogensbegrenzer is uitgeschakeld, voert gedurende een maand geen opladingen uit en dreigt binnen een termijn van tien dagen zonder elektriciteitslevering te vallen in de periode van november tot en met maart;
3° een afnemer is begin september van de elektriciteits- of aardgastoevoer afgesloten wegens wanbetaling;
4° een afnemer wordt beleverd via een digitale elektriciteits- of aardgasmeter in voorafbetaling;
5° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie kan in de komende periode mogelijk afgesloten worden van de energietoevoer;
6° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie is in de loop van de voorgaande week afgesloten van de energietoevoer;
7° voor een afnemer is een positief advies van de lokale adviescommissie verkregen en de afnemer in kwestie is in de loop van de voorgaande week opnieuw aangesloten aan de energietoevoer.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
In de gevallen, vermeld in het eerste lid, geeft de netbeheerder het openbaar centrum voor maatschappelijk welzijn toegang tot al de volgende persoonsgegevens van de afnemer:
1° de naam;
2° het adres;
3° het rijksregisternummer;
4° het EAN-nummer;
5° de energiedrager;
6° het sociaal of standaardtarieftype.
De openbare centra voor maatschappelijk welzijn verwerken de gegevens, vermeld in het eerste en het derde lid, om de taken uit te voeren die hun worden opgelegd door of krachtens dit decreet of de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn. Voor de verwerkingen van persoonsgegevens in het kader van de voormelde doeleinden is het openbaar centrum voor maatschappelijk welzijn de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming. Voormelde persoonsgegevens worden bewaard gedurende 24 maanden.
```

### be-2023047706-gazette-article p-b4b06a8076b9e8f833dc9576 (context by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Art. 12. In artikel 4.1.16/2 van hetzelfde decreet, ingevoegd bij het decreet van 18 maart 2022 en gewijzigd bij het decreet van 17 juni 2022, wordt de zinsnede "4.1.13," opgeheven.
```

### be-2023047706-gazette-article p-af446f433f9a341a6f493464 (cited by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Art. 13. In artikel 4.1.18/2 van hetzelfde decreet, ingevoegd bij het decreet van 24 februari 2017, worden de volgende wijzigingen aangebracht:
1° tussen de woorden "hernieuwbare energiesystemen" en het woord "maandelijks" worden de woorden "en installateurs van elektriciteitsopslagfaciliteiten" ingevoegd;
2° tussen het woord "elektriciteitsproductie" en de woorden "die door hen werden geïnstalleerd" worden de woorden "en elektriciteitsopslagfaciliteiten" ingevoegd.
```

### be-2023047706-gazette-article p-ead5ed42d988c93e85d3cc5b (context by lk-ce155b0f-d903-4867-b279-9b2bbc8bdf5f)

```text
Art. 14. In artikel 4.1.22/5, eerste lid, 3°, van hetzelfde decreet, ingevoegd bij het decreet van 26 april 2019 en gewijzigd bij het decreet van 2 april 2021, worden de woorden "beheerder van het transmissienet" vervangen door het woord "transmissienetbeheerder".
```

### flemish-energy-decree-2009 p-8f33e9edb49017a8d2c32ce2 (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;
4° de energiegegevens van het gebouw;
5° het certificaatnummer van het energieprestatiecertificaat;
6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt.
De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd.
Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA.
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (cited by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-1cdbd8cded5838463b086d65 (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-d9c3f983b90c968cc3232d7d (cited by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
De Vlaamse Regering kan aan de energiehuizen de volgende taken opdragen:
1° het als kredietbemiddelaar of kredietgever verstrekken van de leningen, vermeld in de artikelen 8.2.2, 8.3.1/1 en 8.4.2 of in artikel 5.71/1 van de Vlaamse Codex Wonen van 2021;
2° het verlenen van advies over en het voeren van sensibiliserings- en communicatieacties over rationeel energiegebruik, rationeel energiebeheer, hernieuwbare energietechnologieën of de woningkwaliteit;
3° het bevorderen van de woningkwaliteit en het bevorderen van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën, inclusief de begeleiding bij de uitvoering van werken en diensten bij huishoudelijke afnemers daaromtrent;
4° het verlenen van informatie aan huishoudelijke afnemers over de werking van de energiemarkt;
5° het optreden als uniek loket voor door de Vlaamse Regering door of krachtens dit decreet vastgestelde taken en opdrachten.
```

### flemish-energy-decree-2009 p-78aaf81bf0959296453059e5 (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
Het tarief van de heffing bedraagt per afnamepunt per maand dat de afnemer in het heffingsjaar is aangesloten geweest op een van de netten, vermeld in artikel 14.1.1, § 1:
1° voor de volgende afnemers die aangesloten zijn op laagspanning:
a) voor residentiële afnemers: 0 eurocent per maand;
b) voor niet-residentiële afnemers: 7,87 euro per maand;
2° voor de afnemers die aangesloten zijn op middenspanning: 150,00 euro per maand;
3° voor afnemers die aangesloten zijn op hoogspanning: 875,00 euro per maand.
Indien in de loop van een maand een afnamepunt aangesloten op één van de netten, vermeld in artikel 14.1.1, § 1, wordt weggenomen, dan wordt het tarief, vermeld in het eerste lid, toegepast pro rata temporis voor de periode dat het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
Indien in de loop van een maand een nieuw afnamepunt wordt aangesloten op één van de netten, vermeld in artikel 14.1.1, § 1, dan is de heffing voor dat afnamepunt voor het eerst verschuldigd vanaf de eerste dag van de maand volgende op de aansluiting.
Indien in de loop van een maand een afnamepunt dat is aangesloten op één van de netten, vermeld in artikel 14.1.1, § 1, wordt aangepast waardoor het van spanningsniveau verandert, dan is het tarief van de spanningscategorie waartoe het na wijziging behoort, als vermeld in het eerste lid, voor het eerst verschuldigd vanaf de eerste dag van de maand volgende op de wijziging.
Wat het onderscheid betreft tussen residentiële en niet-residentiële afnemers als vermeld in het eerste lid, 1°, wordt dit onderscheid met betrekking tot elk afnamepunt op laagspanning als vermeld in artikel 14.1.1, voor toepassing van elke heffingsmaand gemaakt aan de hand van de situatie zoals deze van toepassing was op de eerste dag van die maand. Het afnamepunt in kwestie behoudt deze status tot en met de laatste dag van diezelfde maand.
```

### flemish-housing-codex-decree-2020-07-17 p-f7af7cec48783efbb477651c (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
...
```

### flemish-housing-codex-decree-2020-07-17 p-cb700930d884947b7c4bbfaf (cited by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
In dit artikel wordt verstaan onder private initiatiefnemer:
1° een rechtspersoon, met uitsluiting van een sociale woonorganisatie;
2° een natuurlijke persoon;
3° meerdere personen als vermeld in 1° of 2°, onder de voorwaarden die de Vlaamse Regering vaststelt.
Om het recht op wonen te bevorderen, kan de Vlaamse Regering, afhankelijk van de kredieten die daartoe op de begroting van het Vlaamse Gewest worden ingeschreven, een subsidie verstrekken aan private initiatiefnemers die kwaliteitsvolle en betaalbare huurwoningen realiseren die worden verhuurd als sociale huurwoning of als geconventioneerde huurwoning. Die subsidie kan zowel worden toegekend voor de realisatie van de huurwoningen als voor eventuele werken als vermeld in artikel 5.23 die gekoppeld zijn aan de realisatie van de woningen die worden verhuurd als sociale of als geconventioneerde huurwoning.
De Vlaamse Regering stelt de subsidievoorwaarden vast en bepaalt minstens de volgende voorwaarden:
1° de termijn waarvoor de private initiatiefnemer zich verbindt om de woning te verhuren en de korting, vermeld in punt 3°, toe te passen;
2° de minimale grootte van het project dat door de private initiatiefnemer wordt gerealiseerd;
3° de maximale huurprijs en een korting op de huurprijs;
4° de voorwaarden waaraan de private initiatiefnemer voldoet;
5° de voorwaarden waaronder de geconventioneerde huurwoning wordt verhuurd.
De Vlaamse Regering bepaalt de wijze waarop gecontroleerd wordt of een huurder in aanmerking komt voor een geconventioneerde huurwoning.
De Vlaamse Regering kan binnen de afgebakende doelgroep van woonbehoeftige gezinnen en alleenstaanden, vermeld in artikel 1.3, §1, eerste lid, 14°/1, bijzondere doelgroepen bepalen tot wie de projectgebonden oproep tot kandidaatstelling, vermeld in het zevende lid, zich kan richten. Alleen een gemeente, een Openbaar Centrum voor Maatschappelijk Welzijn, een vereniging zonder winstoogmerk of een instelling van openbaar nut waarop het Wetboek van vennootschappen en verenigingen van 23 maart 2019 van toepassing is, of een sociale onderneming voor zover ze erkend is volgens het Wetboek van vennootschappen en verenigingen van 23 maart 2019, of een autonoom gemeentebedrijf als vermeld in deel 2, titel 3, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur kunnen onder de voor- waarden die de Vlaamse Regering bepaalt, geconventioneerde huurwoningen verhuren aan de bijzondere doelgroepen.
De geconventioneerde huurwoningen worden toegewezen door het beslissingsorgaan van de private initiatiefnemer of de persoon of personen die hij daartoe aanstelt, of een gemeente, een Openbaar Centrum voor Maatschappelijk Welzijn, een vereniging zonder winstoogmerk of een instelling van openbaar nut waarop het Wetboek van vennootschappen en verenigingen van 23 maart 2019 van toepassing is, of een sociale onderneming voor zover ze erkend is volgens het Wetboek van vennootschappen en verenigingen van 23 maart 2019, of een autonoom gemeentebedrijf als vermeld in deel 2, titel 3, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur, rekening houdend met:
1° de interesse van de aanvrager van een geconventioneerde huurwoning in een of meerdere woningen in het project;
2° de toewijzingsregels die de Vlaamse Regering vaststelt, waarbij ze rekening houdt met de bijzondere doelstellingen van het woonbeleid, vermeld in artikel 1.6, §2;
3° de voorrangsregel die de Vlaamse Regering vaststelt over de lokale binding van de aanvrager van een geconventioneerde huurwoning met de gemeente waar de geconventioneerde woning ligt, als de gemeente beslist om die voorrangsregel toe te passen;
4° in voorkomend geval, het reglement, vermeld in artikel 5.52/3, eerste lid, dat de gemeente of het intergemeentelijk samenwerkingsverband heeft opgemaakt onder de voorwaarden die de Vlaamse Regering vaststelt.
De kandidaatstelling voor een geconventioneerde huurwoning gebeurt na een projectgebonden oproep of in voorkomend geval, volgens de wijze die opgenomen is in het reglement, vermeld in zesde lid, 4°.
De private initiatiefnemer, een gemeente, een Openbaar Centrum voor Maatschappelijk Welzijn, een vereniging zonder winstoogmerk of een instelling van openbaar nut waarop het Wetboek van vennootschappen en verenigingen van 23 maart 2019 van toepassing is, of een sociale onderneming voor zover ze erkend is volgens het Wetboek van vennootschappen en verenigingen van 23 maart 2019, of een autonoom gemeentebedrijf als vermeld in deel 2, titel 3, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur gebruikt de typehuurovereenkomst, vermeld in 4.42, §3, als hij een geconventioneerde huurwoning verhuurt aan een huurder die in aanmerking komt voor een geconventioneerde huurwoning. De voorwaarden waaraan de huurder voldoet om in aanmerking te komen voor een geconventioneerde huurwoning zijn dezelfde als de voorwaarden die de Vlaamse Regering krachtens artikel 4.42, §2, bepaalt.
```

### flemish-housing-codex-decree-2020-07-17 p-bc376175ba195842233c202c (context by lk-ce2c2dd5-0667-49be-9727-2a7a2d73db6e)

```text
De Vlaamse Regering bepaalt de typehuurovereenkomsten die worden gebruikt voor de verhuur van de geconventioneerde huurwoningen aan woonmaatschappijen, een gemeente, een Openbaar Centrum voor Maatschappelijk Welzijn, een vereniging zonder winstoogmerk of een instelling van openbaar nut waarop het Wetboek van vennootschappen en verenigingen van 23 maart 2019 van toepassing is, of een sociale onderneming voor zover ze erkend is volgens het Wetboek van vennootschappen en verenigingen van 23 maart 2019, of een autonoom gemeentebedrijf als vermeld in deel 2, titel 3, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur, waarbij minstens de volgende voorwaarden worden opgenomen:
1° een regeling voor de duurtijd van de huurovereenkomst;
2° een regeling voor de opzegmogelijkheden van de huurder en de verhuurder.
De Vlaamse Regering bepaalt de sancties op de niet-naleving van de subsidievoorwaarden.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e, lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76; excerpt; retrieve the complete passage with source.passages)

```text
[... 420 characters before]
 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem
[... 765 characters after]
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (cited by lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e, lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (cited by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
```

### flemish-energy-decree-2010 p-a7fb04f81bac8b86c5357a5c (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (cited by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Indien het label niet tijdig behaald wordt, kan een administratieve geldboete opgelegd worden van 500 euro tot 200.000 euro. Er wordt dan een nieuwe termijn opgelegd waarbinnen het label moet behaald worden.
Bijzondere situaties
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Geldt de renovatieverplichting voor een residentieel beschermd gebouw (erfgoed)?
Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen.
Vallen een vakantiewoning of een tweede verblijf onder de renovatieverplichting?
Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven.
Geldt de renovatieverplichting ook bij de aankoop van 1 appartement binnen een gebouw met mede-eigendom?
Ja. Het renoveren tot label D of beter is een wettelijke verplichting voor elk appartement dat vanaf 2023 wordt aangekocht, ook als de andere appartementen niet van eigenaar veranderen. Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.
Wettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1).
Het weigeren van deze werken is voor de andere eigenaren geen goede zaak. Op termijn zal ook hun appartement verkocht worden en onder de renovatieverplichting vallen. Het blokkeren van de nodige energetische renovatiewerken aan de gemeenschappelijke delen doet dus de toekomstige waarde van alle appartementen in het gebouw verminderen.
Als op de algemene vergadering niet de nodige meerderheid zou behaald worden om wettelijk verplichte werken uit te voeren, bvb. dakisolatie of de renovatieverplichting, kan de mede-eigenaar naar de vrederechter gaan om een beslissing die hem een persoonlijk nadeel oplevert, nietig te laten verklaren.
Wat als er ook een niet-residentiële functie voorkomt in de woning of het appartement, bijv. een dokterspraktijk?
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten. Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming gelijk is aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel kan bepaald worden, is de hoofdbestemming van de gebouweenheid niet-residentieel en valt de gebouweenheid onder de niet-residentiële renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
```

### flemish-residential-renovation-obligation p-dd6f01cf80e41036f8b8a44a (context by lk-d0f5f39c-e254-47e7-8348-151b36b490dd)

```text
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Lees deze pagina in:
English
Ook interessant
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woningTest-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Verplichtingen voor niet-residentiële gebouwen
Verplichtingen voor niet-residentiële gebouwenVerplichtingen voor niet-residentiële gebouwen
Minimaal EPC-label vanaf 2030
Minimaal EPC-label vanaf 2030Minimaal EPC-label vanaf 2030
Sluit definitie
```

### flemish-energy-decree-2009 p-6f61802173ef2376a0b6dd32 (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 2. Overtredingen van de door de Vlaamse Regering in toepassing van artikel 12.2.1 en artikel 12.2.3, opgelegde rapporteringstermijn worden door het VEKA bestraft met een administratieve geldboete van 250 euro per dag.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (cited by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-70cbff03ee4356d3001f642d (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 3. De Vlaamse Regering kan aan de instrumenterende ambtenaar en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in paragraaf 1, 2 en 2/1 en in artikel 11.2.1.
```

### flemish-energy-decree-2009 p-a59fa9b37008724f03ca598a (cited by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
De personeelsleden van het VEKA zijn bevoegd voor de controle op de naleving van de voorwaarden en de verplichtingen die opgelegd zijn op basis van artikelen 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 en 7.7.2 en titel VIII van dit decreet en de uitvoeringsbesluiten ervan en voor het opleggen van de administratieve geldboetes.
De personeelsleden van het VEKA kunnen daartoe aan de betrokkenen alle gegevens en inlichtingen vragen die nodig zijn voor de uitoefening van hun taken. De betrokkene aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken, moet binnen de door de bevoegde personeelsleden bepaalde redelijke termijn alle medewerking verlenen.
```

### flemish-energy-decree-2009 p-03db8e089df0b72a85c6dd32 (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§1. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 1.1.3, 113° /2 van dit decreet informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte bepaling van de startdatum in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context by lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

### flemish-energy-decree-2009 p-dff95e214e92422782bc4f16 (context by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
De distributienetbeheerder is aan de netgebruiker die, conform artikel 4.1.22/2, eerste lid, 7°, om de plaatsing van een digitale meter heeft verzocht, een vergoeding verschuldigd van 100 euro bij overschrijding van de termijn, vastgesteld door de Vlaamse Regering, conform artikel 4.1.22/2, vierde lid, voor het plaatsen van de digitale meter.
```

### flemish-energy-decree-2009 p-2fe9eb14015243bfad0b59f3 (cited by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming.
Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning.
De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen.
```

### be-2023047706-gazette-article p-c58c5847237e06471b869985 (context by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
Art. 45. In de bijlage bij hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° aan punt 1.7 wordt een punt 1.7.11 toegevoegd, dat luidt als volgt:
"1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis - ηinst,aangifte). Af,gross
waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.";
2° aan punt 2.7 wordt een punt 2.7.11 toegevoegd, dat luidt als volgt:
"2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte - ηinst,vaststelling). Af,gross
waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.".
```

### be-2023047706-gazette-article p-956818bc6db8c4f747c37df3 (cited by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
Art. 46. Artikel 9 tot en met 12 treden in werking op 1 januari 2025.
```

### be-2023047706-gazette-article p-36ba02aae65ab15322bb8e2a (context by lk-d3d15e59-e5ce-4a2d-b261-cf4a66a79324)

```text
Artikel 33 treedt in werking op de eerste dag van de zesde maand die volgt op de maand van de bekendmaking van dit decreet in het Belgisch Staatsblad.
Kondigen dit decreet af, bevelen dat het in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 10 november 2023.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
_______
Nota
(1) Zitting 2023-2024
Documenten: - Ontwerp van decreet : 1788 - Nr. 1
- Verslag : 1788 - Nr. 2
- Tekst aangenomen door de plenaire vergadering : 1788 - Nr. 3
Handelingen - Bespreking en aanneming: Vergadering van 8 november 2023.
```

### flemish-energy-decree-2009 p-aa72138201df27a64d741adc (context by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
§ 4. De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding.
```

### flemish-energy-decree-2009 p-ef313a77c9eba4eba35507b0 (cited by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen.
De bepalingen van onderafdeling III tot en met V, VII en VIII sluiten de toepassing van andere wettelijke bepalingen niet uit. De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De bedragen, vermeld in artikel 4.1.11/3 tot en met 4.1.11/5, worden vanaf 1 januari 2015 jaarlijks van rechtswege geïndexeerd door vermenigvuldiging met het gezondheidsindexcijfer voor de maand juni van het jaar n-1 en die te delen door het gezondheidsindexcijfer voor de maand juni 2013.
De bedragen, vermeld in artikel 4.1.11/7 tot en met 4.1.11/7/1, worden vanaf 1 januari 2027 jaarlijks van rechtswege geïndexeerd door de vermenigvuldiging van die bedragen met het gezondheidsindexcijfer van de maand december van het jaar n-1, gedeeld door het gezondheidsindexcijfer van de maand december 2025.
Onder gezondheidsindexcijfers als vermeld in het derde en vierde lid, wordt verstaan : het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, eerste lid, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij wet van 30 maart 1994.
```

### flemish-energy-decree-2009 p-05bd152b59ac465bac020be7 (context by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
De netbeheerder is een forfaitaire vergoeding verschuldigd aan de netgebruiker die op zijn net is aangesloten als de leverancier van die netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen aan de netgebruiker conform de bepalingen die zijn vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, op voorwaarde dat dit te wijten is aan een technische oorzaak waardoor gedurende minstens tien opeenvolgende dagen geen klantenwissel of wissel van toegangshouder mogelijk is of waardoor geen doorsturing van technische, relationele of meetgegevens aan de toegangshouder mogelijk is of waardoor een foutcode in de systemen van de distributienetbeheerder optreedt of waarbij meerdere van deze problemen zich tegelijk manifesteren. Indien de netbeheerder de nodige gegevens in de situaties, vermeld in het eerste lid, niet tijdig kan bezorgen, dan meldt hij dit aan de leverancier.
De leverancier meldt, zodra het hem bekend is, aan de netbeheerder dat hij aan de netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen conform de bepalingen vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, om de reden vermeld in het eerste lid. De vergoeding is verschuldigd zodra een termijn van 180 dagen verstreken is die begint te lopen op de dag na die melding. De vergoeding bedraagt per dag:
1° 1,5 euro voor toegangspunten voor elektriciteit;
2° 1,5 euro voor toegangspunten voor aardgas.
De vergoeding is verschuldigd tot de dag waarop de netbeheerder de nodige gegevens ter beschikking stelt aan de leverancier conform het protocol dat de netbeheerders en de toegangshouders gebruiken voor de communicatie over de status, de relationele gegevens waaronder de stamgegevens, en de meetgegevens, de allocatie- en reconciliatiegegevens, de foutenafhandeling en de nettarieffacturatiegegevens.
De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-3697a1e0154b824ae878e05b (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 7. Op het dwangbevel zijn de bepalingen van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging van toepassing.
```

### flemish-energy-decree-2009 p-9a082e4e22c8a6cf80bc3cc0 (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro.
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan.
§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-19dc293f32e12baa6e8247a5 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§9. De Vlaamse Regering kan de tegemoetkomingen, vermeld in titel VIII van dit decreet beperken tot de ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen die een energiebeleidsovereenkomst hebben gesloten.
```

### flemish-energy-decree-2009 p-993b342f0413da1bdfa88b0d (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§10. De Vlaamse Regering kan, ter bevordering van hernieuwbare energiebronnen en het rationeel energieverbruik, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen of publiekrechtelijke rechtspersonen, vermeld in paragraaf 1:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor wat betreft de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het ver-voer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor wat betreft de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de verplichtingen, vermeld in paragraaf 1.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-32c81d04375ffa92739fc286 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§1. Eigenaars en exploitanten van datacentra met een elektrisch vermogen van de geïnstalleerde informatietechnologie van ten minste 500 kW bezorgen jaarlijks uiterlijk op 15 mei de volgende informatie over de energieprestaties van die datacentra overeenkomstig verordening (EU) 2024/1364:
1° de naam van het datacentrum;
2° de naam en contactgegevens van de eigenaar en de exploitanten van het datacentrum;
3° de datum waarop het datacentrum zijn activiteiten is begonnen;
4° de gemeente waarin het datacentrum ligt;
5° het type datacentrum, namelijk:
a) bedrijfsdatacentrum;
b) colocatiedatacentrum;
c) cohostingdatacentrum;
6° het jaar en de maand van indienstname;
7° het redundantieniveau van de elektrische infrastructuur op hoogspanningsniveau, laagspanningsniveau, of kastniveau;
8° het redundantieniveau van de koelinfrastructuur op ruimteniveau of kastniveau;
9° de technische gegevens van het datacentrum:
a) de totale vloeroppervlakte van het datacentrum;
b) de vloeroppervlakte van de computerruimte van het datacentrum;
c) het geïnstalleerde vermogen;
d) de bandbreedte voor inkomend dataverkeer in gigabytes;
e) de bandbreedte voor uitgaand dataverkeer in gigabytes;
f) het inkomend dataverkeer in exabytes;
g) het uitgaand dataverkeer in exabytes;
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ae189a9619895107a530e8d3 (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:
1° bij het zonder machtiging van de betrokken netbeheerder handelingen uitvoeren op het distributienet of op het plaatselijk vervoernet voor elektriciteit;
2° bij het zonder machtiging de aansluiting op het distributienet of op het plaatselijk vervoernet voor elektriciteit manipuleren;
3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;
4° bij het bezorgen van informatie die niet consistent of in overeenstemming met de werkelijkheid is in het kader van meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement.
```

### flemish-energy-decree-2009 p-e999eaa65e1db548029a86ee (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 2. Het opleggen van de administratieve boete wordt aan de betrokkene meegedeeld in een met redenen omklede aangetekende brief, met verwijzing naar de bepalingen die van toepassing zijn en de hoogte van de administratieve boete.
```

### flemish-energy-decree-2009 p-c62be3865430a1f96ce48a88 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro.
Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd.
Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2009 p-3c97ca3c283912f4ee4719c3 (cited by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 2. Na de kennisgeving, vermeld in § 1, moet de administratieve geldboete binnen zestig dagen betaald worden.
Het VEKA kan uitstel van betaling verlenen voor een termijn die het zelf bepaalt.
```

### flemish-energy-decree-2009 p-5d326a5954229dc86cf02802 (context by lk-d6a6cec7-dfc1-4f42-984a-b512588011af)

```text
§ 3. Indien de betrokkene in gebreke blijft bij het betalen van de administratieve geldboete, wordt de geldboete bij dwangbevel ingevorderd.
Het dwangbevel wordt geviseerd en uitvoerbaar verklaard door een ambtenaar die daartoe door de Vlaamse Regering wordt aangewezen.
Het dwangbevel wordt betekend bij gerechtsdeurwaardersexploot of per aangetekende zending. Op het dwangbevel zijn de bepalingen van toepassing van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging.
```

### flemish-energy-decree-2009 p-73726890726178f5fbbe549b (context by lk-da12d64c-c1c1-4a54-842e-73fbc65bcd76)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 2, derde lid, bepalen dat aan installaties waaraan groenestroomcertificaten werden toegekend, na afloop van de periode waarin de installatie voor steun in aanmerking komt op grond van § 2, derde lid, extra groenestroomcertificaten worden toegekend. Installaties die als brandstof gebruikmaken van biomassa komen echter niet in aanmerking voor een dergelijke verlenging.
De Vlaamse Regering legt de periode en de voorwaarden vast voor de toekenning van die extra certificaten, inclusief de manier waarop de bandingfactoren voor die extra steunperiode worden berekend.
Het aantal extra groenestroomcertificaten dat kan worden toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in een dergelijke installatie, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor. De bandingfactor is maximaal gelijk aan Btot
```

### flemish-energy-decree-2009 p-7cf65eddd6ef23384d538859 (context by lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43)

```text
§ 1. Het VEKA houdt een databank voor energiegebruik en energieproductie bij. De databank bevat gegevens met betrekking tot de gebouwen in het Vlaamse Gewest, hun ligging, hun verwarmingsinstallaties, de bijhorende energieopwekkingsinstallaties, en de energieproductie en het energieverbruik bij die gebouwen. De Vlaamse Regering bepaalt welke gegevens in die databank worden bijgehouden, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokken gebouweigenaars, huurders en houders van een zakelijk recht en van de personen op wie in het kader van deze databank verplichtingen rusten, kunnen de identificatiegegevens waaronder het ondernemingsnummer, het rijksregisternummer of het BIS-nummer, de naam en het adres opgevraagd en verwerkt worden.
De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° aan de rapporteringsvereisten inzake energie- en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen inzake energieen klimaatbeleid volgen;
4° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
5° data voor communicatie en sensibilisering ter beschikking stellen;
6° informatievragen van derden over energie en klimaat beantwoorden;
7° de evolutie van de verduurzaming van de verwarming van het gebouwenpark volgen;
8° het volgen en handhaven van verplichtingen die aan installateurs, gebouweigenaars, huurders en houders van een zakelijk recht worden opgelegd voor de verwarmingsinstallaties in het gebouw;
8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;
8°/2 de verplichtingen volgen en handhaven die aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen wor-den opgelegd krachtens artikel 7.7.2;
9° energiefraude opsporen en detecteren;
10° de evolutie van hernieuwbaar en niet-hernieuwbaar energiegebruik van het residentiële en niet-residentiële gebouwenpark volgen;
11° de evolutie van hernieuwbare energieproductie van het residentiële en niet-residentiële gebouwenpark volgen;
12° gegevens ter beschikking stellen voor het opmaken van een energieprestatiecertificaat voor residentiële en niet-residentiële gebouwen;
13° de renovatieverplichting die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, volgen en handhaven;
14° de minimale eis voor het energieprestatielabel die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, bijsturen;
15° de verplichtingen volgen en handhaven voor energiedeskundigen, die gel-den bij de opmaak van een energieprestatiecertificaat voor niet-residenti-ele gebouwen.
```

### flemish-energy-decree-2009 p-915fff20ce85f1ea509c6954 (cited by lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43)

```text
§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (context by lk-dc6db03b-fc46-4ffe-8fb3-3cc5788dde43)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

