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
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c

- inputSha256: `84ae0d0b738a0850c458cc9da9d2373c1013021a97b999f452555d66cac7c8e5`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-25428e904880ffac285b217c (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-836b329444c6108bb751674c (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-757c592bf15353b75c1f9f09 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","kind":"reference","title":"Brussels ministerial decree of 4 April 2019: the Director-General of Brussels Economie et Emploi (Brussels regional public service) receives delegated powers and signature to grant or refuse, commit and pay, refuse as inadmissible or unfounded, and recover the flat-rate compensation aids for businesses affected by works on the public road under arts. 84 to 86 of the ordinance of 3 May 2018 and the government decree of 14 February 2019","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 "},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique ;"},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-2ab4bbef3a0bc34d9536efa4","quote":"Art. 3. Pour la d�cision d'octroi ou de refus des aides en ex�cution et en application des articles 84 � 86 l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral."},{"id":"e4","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1� \" le Directeur g�n�ral \" : le Directeur g�n�ral de Bruxelles Economie et Emploi du Service public r�gional de Bruxelles ;"},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le pr�sent arr�t� entre en vigueur le 4 avril 2019."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les comp�tences d�l�gu�es vis�es par le pr�sent arr�t� sont accord�es sous r�serve du droit d'�vocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-757c592bf15353b75c1f9f09","quote":"Art. 4. Pour l'engagement et la liquidation des cr�dits affect�s � l'ex�cution et � l'application des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-38e1f34dccaab145f18c3283","quote":"Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motiv�s par leur irrecevabilit� ou non-fond� en vertu des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la d�termination des modalit�s de contr�le et les conditions de restitutions des aides vis�es par les articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'ex�cution de la restitution des aides vis�es � l'article 6, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signature est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e11","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les d�l�gations accord�es par le pr�sent arr�t� au Directeur g�n�ral sont �galement accord�es � l'agent charg� de la suppl�ance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'emp�chement, et ce, conform�ment aux dispositions de l'article 7 de l'arr�t� du 25 mars 1999."},{"id":"e12","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur g�n�ral utilise les comp�tences d�l�gu�es par le pr�sent arr�t�, il fait pr�c�der la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e13","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les comp�tences d�l�gu�es par le pr�sent arr�t� le sont �galement � tous les chefs hi�rarchiques du Directeur g�n�ral."}],"actor":{"text":"Director-General of Brussels Economie et Emploi (and, under arts. 8 and 10, the deputy and hierarchical superiors).","evidenceIds":["e3","e4","e11","e13"]},"action":{"text":"Decides and signs, in the minister's name, on granting or refusing the flat-rate compensation aids for businesses affected by road works, on committing and paying the credits, on refusing applications as inadmissible or unfounded, on confirming infringements and on recovering aids.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10","e12"]},"exceptions":[{"text":"The minister responsible for the economy keeps a right to take over (evocation).","evidenceIds":["e6"]}],"timing":[{"text":"In force from 4 April 2019 (art. 14).","evidenceIds":["e5"]}],"limitations":["Research package rq-4a6da5b183e0814dd1bda2196d4889a4.","Package rq-4a6da5b183e0814dd1bda2196d4889a4 assigns only the preamble passage; arts. 2 to 10, 12 and 14 are cited as context. Art. 11 (the Director-General may sub-delegate in writing, with notice to the ministers and the Court of Audit) was read and is not used.","Source brussels-roadworks-delegation-ministerial-decree-2019-04-04: Justel French text (NUMAC 2021041400, published 17 May 2021). The archived HTML renders accented characters as U+FFFD; quotes keep the extracted characters.","Relevance for Flie is indirect: the aid goes to affected shops, not to the contractor; a company working for or near shopkeepers can only point them to the competent service. The conditions and amounts of the aid are in arts. 84-86 of the ordinance and the decree of 14 February 2019, not read here.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-172709be-0dd8-4438-a9f1-5e76e73dce22

- inputSha256: `b6d6c8e00afc9c51d6da3a829e14e8a64bd27725e783c4c3ff028f2c4c4750eb`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-60121aaf059fd7c3113c2539 (context), civil-code-book-7-act-2026/p-d27fa1d8533d104492d82cbb (cited), civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-172709be-0dd8-4438-a9f1-5e76e73dce22","kind":"reference","title":"Book 7: judicial termination of sequestration","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"De rechter kan het sekwester op vordering van elke belanghebbende be�indigen. Hij bepaalt aan wie het goed moet worden overhandigd."}],"actor":{"text":"Judge on application by an interested party.","evidenceIds":["e1"]},"action":{"text":"May end sequestration and determine to whom the property must be handed over.","evidenceIds":["e1"]},"limitations":["Archived Book 7 enactment: verify commencement, transitional rules and current text before applying.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","Replacement characters reflect the canonical extraction; inspect the readable archive before review."]}
```

## lk-1a0e6b24-778e-44cf-8bc0-aad162799b18

- inputSha256: `280669e07195d7563e5af0d79fcc13a1476b9d8f01bb2e92fb72d8d7f7c32058`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-b5eb8640b8bd10de19b9e754 (context), civil-code-book-7-act-2026/p-bdf044f7ab7e59dc5b980492 (cited), civil-code-book-7-act-2026/p-d1d700e7bfe239958ba97678 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a0e6b24-778e-44cf-8bc0-aad162799b18","kind":"deadline","title":"Book 7: hotel guest damage notification","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"De hotelgast geeft kennis van de opgelopen schade onmiddellijk nadat hij daarvan kennis heeft."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-bdf044f7ab7e59dc5b980492","quote":"Als de hotelgast niet onmiddellijk kennis geeft, verliest hij het recht om de hotelhouder voor de schade aansprakelijk te stellen, behoudens wanneer de schade is veroorzaakt door een toerekenbare niet-nakoming van de hotelhouder of zijn hulppersonen."}],"actor":{"text":"Hotel guest.","evidenceIds":["e1"]},"action":{"text":"Notify damage; failure to notify immediately entails loss of the specified right to hold the hotelkeeper liable.","evidenceIds":["e1"]},"exceptions":[{"text":"Damage caused by attributable non-performance of hotelkeeper or auxiliaries.","evidenceIds":["e2"]}],"timing":[{"text":"Immediately upon becoming aware of damage.","evidenceIds":["e1"]}],"limitations":["Archived Book 7 enactment: verify commencement, transitional rules, applicable contractual regime, current legislation and interpretation before applying. No present applicability is inferred.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9

- inputSha256: `18ca821171cc7932aa7fbe8133a5d6756d448ef5efe1b24a253aceef2fa3656f`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-e267b33b237d4a2f27e05cb0 (context), civil-code-book-7-act-2026/p-6d4cf7182e8a0e67d6a90262 (cited), civil-code-book-7-act-2026/p-cced0ed69bf11b4cf7fdee4b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9","kind":"financial","title":"Book 7 digital-product refunds after dissolution","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De onderneming rekent de consument voor die terugbetaling geen enkele kost aan."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden."}],"actor":{"text":"Undertaking supplying a covered digital product to a consumer.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.59 provides repayment of amounts received after dissolution, with proportional treatment of paid periods where the product had been conforming. Required refunds must be made without delay and within 14 days of notice of the consumer's decision invoking article 7.2.57, without fees and ordinarily using the same payment method.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"For qualifying partially conforming paid continuous contracts, refund the nonconforming period and prepaid remaining period rather than all payments.","evidenceIds":["e5"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.","Distinguish dissolution from ordinary cancellation. The exact statutory trigger and B2C scope require review.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-69ff8703-6f35-467e-831f-accd937bb11b

- inputSha256: `49ea35bff308a3d69cf71ac668dbdd0ebe144f8e53b90f0a6f96a4ac1b8399cf`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context), construction-liability-insurance-act-2019/p-51cb3af4b6e610df2a75dd09 (cited), construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69ff8703-6f35-467e-831f-accd937bb11b","kind":"deadline","title":"Surveyor insurance cancellation notice","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-51cb3af4b6e610df2a75dd09","quote":"De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt."}],"actor":{"text":"Insurance undertaking or surveyor-expert.","evidenceIds":["e1"]},"action":{"text":"Notify the Federal Council by registered mail before cancellation takes effect and communicate the cancellation date.","evidenceIds":["e1"]},"timing":[{"text":"At latest fifteen days before cancellation takes effect.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0

- inputSha256: `b7db074843dc6f25f4899ee60a1b262ec185982b0c71bd6f965bc24982d06f9b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (context), construction-liability-insurance-act-2019/p-64b3d5dff0545d8db522019b (cited), construction-liability-insurance-act-2019/p-c2e14b3ace1749ca47ec82f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0","kind":"deadline","title":"Professional insurance administrative fine procedure decision after prosecution referral","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-64b3d5dff0545d8db522019b","quote":"wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 van het Wetboek van economisch recht of de procedure voor de administratieve geldboete moet worden opgestart."}],"actor":{"text":"Competent officials under Economic Law Code article XV.60/4.","evidenceIds":["e1"]},"action":{"text":"Decide whether to start the administrative fine procedure.","evidenceIds":["e1"]},"conditions":[{"text":"This is one of the triggers under article 19/2; consult the preceding alternatives.","evidenceIds":["e1"]}],"timing":[{"text":"If the public prosecutor has made no decision within three months of receiving the infringement report.","evidenceIds":["e1"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition rejected by Fable; no executable rule. Empty claims do not establish absence of other conditions or exceptions."]}
```

## lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a

- inputSha256: `05c50974c414069e1c09b0515197ebb3ac4763a1a4389807ee9c1bd7346e7d65`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-a5640cb7f37f664b9a0f6970 (context), civil-code-book-7-act-2026/p-91183db713c34dbf3392c9a9 (cited), civil-code-book-7-act-2026/p-c828c2b1535ab4194a1e0fea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a","kind":"exception","title":"Book 7 conditional free and open-source software exclusion","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-91183db713c34dbf3392c9a9","quote":"software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;"}],"actor":{"text":"Undertaking supplying software to a consumer.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.40 excludes qualifying free/open-licensed software from the digital-product contract rules only under the stated price and personal-data conditions.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Free and open licence, no consumer price and personal data processed only for the specified security, compatibility or interoperability purposes.","evidenceIds":["e2"]}],"limitations":["Research package rq-a0bff649abcccae705c8ef04f7f374d5. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50. Archived Justel text lists subsequent amendments; verify current consolidated and authentic texts.","Not a general exemption from consumer law, GDPR, paid hosting/support or other obligations. Verify the actual service and data uses; no automatic applicability to Flie.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7

- inputSha256: `647667927046a2bf97b579b838cfa5229f3faebdc0f57e52a779ce329ba34191`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-0d8a5a7fd073816c3f34ca80 (context), civil-code-book-7-act-2026/p-40c9d47f5349a42df7fb80f4 (cited), civil-code-book-7-act-2026/p-599039b70c357e263520644f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7","kind":"obligation","title":"Book 7 digital-product changes beyond conformity maintenance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;"},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-40c9d47f5349a42df7fb80f4","quote":"Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat."}],"actor":{"text":"Undertaking supplying a digital product to a consumer for an agreed period.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.62 permits changes beyond maintaining conformity only if contractually permitted with valid reason, no extra costs, clear notice and applicable advance durable-medium information.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Specified bundled communications offerings excluded.","evidenceIds":["e5"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transition.","Check article 7.2.40 scope exclusions and article 7.2.62(2–4) on termination and retaining the conforming unchanged product. No automatic application to Flie.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-84de28ce-e750-4067-979b-662591f31b3c

- inputSha256: `b911992e4bbc44f371d3148789d26f6264b1bbfc273b7ed8e1422feb4baef16b`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context), construction-liability-insurance-act-2019/p-51cb3af4b6e610df2a75dd09 (cited), construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-84de28ce-e750-4067-979b-662591f31b3c","kind":"obligation","title":"Surveyor service contract council contact information","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-51cb3af4b6e610df2a75dd09","quote":"De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht."}],"actor":{"text":"Parties preparing a surveyor-expert services agreement.","evidenceIds":["e1"]},"action":{"text":"Include contact details for the Federal Council of surveyors-experts.","evidenceIds":["e1"]},"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548

- inputSha256: `6e34e3ab30a689c25098f86a7aab799ef87f127d74f5fbc5f1559ee683199576`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-7b5a14f1f0db0017e80fc5e4 (cited), construction-liability-insurance-act-2019/p-0739f9f17e6662ec5bc9d81c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548","kind":"obligation","title":"Professional insurance compensation fund joint contribution obligation","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-7b5a14f1f0db0017e80fc5e4","quote":"De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10."}],"actor":{"text":"Insurers offering the specified operating and construction professional civil liability insurance.","evidenceIds":["e1"]},"action":{"text":"Jointly contribute amounts required for the compensation fund's mission and operating costs for risks priced under article 10.","evidenceIds":["e1"]},"limitations":["Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-98f04a28-a263-43c6-9a57-8a463f6159c2

- inputSha256: `fb4ddaaa3749f970640f037d3b6306a1f6170070ac280624084bb79a0bbbb744`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-9bee65ebdc82a292a5ee8ae0 (context), public-procurement-act-2016/p-4d33ff4369b92fe151669e06 (cited), public-procurement-act-2016/p-27304a211036f3b04282f2a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-98f04a28-a263-43c6-9a57-8a463f6159c2","kind":"deadline","title":"Public procurement, yearly reporting of low-value contracts per supplier (Public Procurement Act of 17 June 2016, art. 165 § 2, from 1 January 2025): by 15 February each year every contracting authority or entity reports to the federal contact point the total value of low-value contracts concluded in the previous year, split per beneficiary enterprise (identified for Belgian enterprises by their enterprise number in the Crossroads Bank for Enterprises) and by works, supplies or services, using the federal electronic form; contracts awarded below EUR 3,000 are excluded and compliance indicators are published per authority","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163"},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten."},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen."},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder."},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>"},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-4d33ff4369b92fe151669e06","quote":"Zij maken hiervoor gebruik van het elektronisch formulier"}],"actor":{"text":"Every contracting authority or entity (aanbesteder) that concluded low-value contracts.","evidenceIds":["e1"]},"action":{"text":"Reports the total value of low-value contracts of the previous year, split per beneficiary enterprise and by works, supplies or services, using the federal electronic form.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"Compliance indicators are published per authority on an electronic platform.","evidenceIds":["e5"]}],"exceptions":[{"text":"Contracts with an award amount below EUR 3,000 are not covered.","evidenceIds":["e4"]}],"timing":[{"text":"By 15 February of each year, for contracts concluded in the previous year; paragraph in force from 1 January 2025.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"EUR 3,000 award amount floor.","evidenceIds":["e4"]}],"limitations":["Research package rq-81c1ec0e2346e387bee68c82ddccba4a (public-procurement-act-2016). Assigned passages p-4d33ff4369b92fe151669e06.","Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette.","Encoding: the Justel copy is ISO-8859-1 and the index reads it as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text; where wording with such characters matters, it is given here from the original read as ISO-8859-1.","Art. 165 is in title 4 and covers title 2 and title 3 buyers. The duty is the buyer's; contractors only appear in the data under their enterprise number. Combinations of operators that cannot be split are reported separately (second paragraph, not quoted).","For Flie: no duty for the company; the public buyer's reports may later be compared with the company's own records of small public jobs, which is the office's affair.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352

- inputSha256: `a2ab875c09adc4b6aaeb7e00882c3c60feef2c912d5092e4becf44bdf5d49315`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-60121aaf059fd7c3113c2539 (context), civil-code-book-7-act-2026/p-d27fa1d8533d104492d82cbb (cited), civil-code-book-7-act-2026/p-08a4d86b6805754460f6547b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352","kind":"obligation","title":"Book 7: sequestration handover following attachment release or forced sale","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-d27fa1d8533d104492d82cbb","quote":"Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast."}],"actor":{"text":"Sequestrator.","evidenceIds":["e1"]},"action":{"text":"Hand over property to the person subject to attachment when the underlying attachment is lifted.","evidenceIds":["e1"]},"conditions":[{"text":"Release of the underlying attachment terminates sequestration by operation of law.","evidenceIds":["e1"]},{"text":"For forced sale in the context of attachment, follow instructions of the bailiff or notary responsible for the sale.","evidenceIds":["e2"]}],"limitations":["Archived Book 7 enactment: verify commencement, transitional rules and current text before applying.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-e77c778a-4a46-495b-9a25-6b4567d86d1e

- inputSha256: `a36c50693864f40859b961391c9194bc3299f651663400baa4442c4629be2394`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (cited), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e77c778a-4a46-495b-9a25-6b4567d86d1e","kind":"obligation","title":"Act of 27 June 1969 art. 30bis § 7/1 (Act of 15 May 2024 art. 203): declaration-of-works data retained at most three years","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."}],"actor":{"text":"RSZ as controller of the art. 30bis, § 7 declaration-of-works processing.","evidenceIds":["e1"]},"action":{"text":"Processes identification data of principals, contractors and subcontractors, the nature of the works and the place of the works, for the purposes of art. 30bis, and keeps them at most three years.","evidenceIds":["e1","e2"]},"timing":[{"text":"At most three years after completion of the works, after the end of court proceedings for non-compliance, or after recovery of sums due under § 8.","evidenceIds":["e2","e3"]},{"text":"Art. 203 is in chapter 12, in force on a date set by royal decree, at the latest 1 January 2027.","evidenceIds":["e4"]}],"quantities":[{"text":"Maximum three years.","evidenceIds":["e2"]}],"limitations":["Retention duty is RSZ's, not the company's; it does not set Flie's own retention of declarations. Quote e2 is truncated before an encoding-damaged character ('beëindiging').","Art. 203 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f); the decree was not read.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition rejected by Opus, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Second-reader check 2026-12-08: a limitation named art. 201 where art. 203 of the Act of 15 May 2024, the article cited here, is meant; corrected."]}
```

## lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270

- inputSha256: `56b8cadaaedfca4a7f7feb8924b25dee5e32604d9a2f7e039b4a27fb2c4f2b00`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-4a2ae72016dec3d3deb5df04 (context), brussels-roadworks-decree-2019-gazette-annexes/p-83fb80ef806ce6b35bc6a99f (cited), brussels-roadworks-decree-2019-gazette-annexes/p-a7f55fe594409945144b87ef (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 8 (entry into force deferred by art. 49, par. 2, 2°, a)): the authority competent for road authorisations and concessions, parking permits, concessions and reservations, night-work authorisations, police orders limiting or banning traffic, supplementary traffic regulations and decisions imposing vehicle routes uploads those adopted after the decree's entry into force into the IT system (Osiris)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"L’autorité compétente pour adopter les décisions suivantes charge"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"dans le système informatique les décisions adoptées après l’entrée en"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"1° Les autorisations et les concessions de voirie;"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"2° Les permis et les concessions de stationnement;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"3° Les réservations de stationnement;"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"4° Les autorisations de travail de nuit;"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"5° Les ordonnances de police limitant ou interdisant la circulation en"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"6° Les règlements complémentaires sur la circulation routière;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"7° Toute décision imposant le respect d’itinéraires automobiles"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"a) L’article 8, relatif aux autres décisions à charger dans le système"}],"actor":{"text":"Authority competent to adopt the listed decisions (the passage does not name the authorities).","evidenceIds":["e1"]},"action":{"text":"Upload the listed decisions adopted after the decree's entry into force into the IT system.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Decisions covered: road authorisations and concessions; parking permits, concessions and reservations; night-work authorisations; police orders on traffic; supplementary traffic regulations; decisions imposing vehicle routes.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Art. 8 enters into force on a date still to be set.","evidenceIds":["e10"]}],"limitations":["Research package rq-a4b295691c8d6d286db00a0294be2349. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","A duty of authorities, not of contractors; it shows that parking reservations, night-work authorisations and police traffic orders are decisions separate from the site permit. Art. 8 is not in force (see the commencement limitation), so a contractor cannot assume those decisions are visible in Osiris.","Under art. 7, par. 2 (p-4a2ae72016dec3d3deb5df04, read as context), anyone may, after electronic identification, consult issued permits, art. 8 decisions, the annex 5 information and any diversions and signage plan once loaded.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-ed3839c4-8dd3-45a6-b4f3-534907370e31

- inputSha256: `e34b920f52373c529c4fdbbfd90ad9ebe6f6a0cbfd0d497c991e0741e7dca548`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-37159422a96ab75abb419214 (context), construction-liability-insurance-act-2019/p-13ad20cbb7c05652c4593104 (cited), construction-liability-insurance-act-2019/p-c50f0401c45e6bb5d5cf126a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed3839c4-8dd3-45a6-b4f3-534907370e31","kind":"financial","title":"Professional insurance architect settlement offer ceiling","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-13ad20cbb7c05652c4593104","quote":"De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-13ad20cbb7c05652c4593104","quote":"Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen."}],"actor":{"text":"Officials appointed by the minister responsible for Economy.","evidenceIds":["e1"]},"action":{"text":"May propose a settlement to the architect under Economic Law Code article XV.61.","evidenceIds":["e1"]},"quantities":[{"text":"Settlement amount cannot exceed maximum criminal fine for the established infringement plus statutory surcharges.","evidenceIds":["e2"]}],"limitations":["Archived 2019 act; check current consolidated legislation, scope, implementing measures and separate ten-year insurance regime.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101

- inputSha256: `279f429c444098a178dde1fd01020b0a76b891c3cbf5aeaa16211f239fbf4335`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-3a3533433baab0ee5b8417ee (context), civil-code-book-7-act-2026/p-390e0805b7582151bd7f8986 (cited), civil-code-book-7-act-2026/p-2cd9d0ddcc634f5eb610801b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101","kind":"deadline","title":"Book 7 digital-product defect proof presumption","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-390e0805b7582151bd7f8986","quote":"De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn."}],"actor":{"text":"Undertaking supplying a digital product to a consumer.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.49 presumes a digital defect appearing within one year of delivery existed at delivery for single or separate deliveries; for continuous supply the presumption runs throughout the agreed period.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Presumption does not apply when the undertaking proves technical incompatibility and clear precontractual disclosure.","evidenceIds":["e3"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.","Further cooperation and burden-shifting conditions in the same paragraph must be read in full. Not an entitlement to invasive diagnostics.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-f9547b27-8111-4f15-b752-f041d732adba

- inputSha256: `7e0a77714f2ddcb69ec5130d5211e3650ff052e0ef14e313887736da6dd45c2e`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-d9fb4c78db4e9194bc4c2584 (context), civil-code-book-7-act-2026/p-9ce86beda78f17f9b5f64360 (cited), civil-code-book-7-act-2026/p-c4d2c8801e3706b46a720969 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9547b27-8111-4f15-b752-f041d732adba","kind":"amendment","title":"Book 7 enactment: default risk allocation for contributions in ownership","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-9ce86beda78f17f9b5f64360","quote":"Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom."}],"actor":{"text":"Company receiving a contribution in ownership.","evidenceIds":["e1"]},"action":{"text":"Bears risk of contributed property according to Civil Code article 5.80.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless otherwise agreed.","evidenceIds":["e1"]}],"limitations":["Archived Book 7 enactment; check commencement and transitional articles, applicable contractual regime, mandatory exceptions and current amendments before applying. This does not establish present applicability.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-fb36561a-db60-4f6e-a37c-6223d45f0275

- inputSha256: `d10757beb1191a07b240c08fcba61191d1f08f91fca7cc6085b494a83c2efa8d`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-cd571fe52d5c5f6d690638b7 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2b813fd5b9b3d9befe825903 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-ec7fee2b29c314e6d8eb0a88 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-00cdacee434c2922e4c704be (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-79af082e491e321ae334be26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b5e7ddc50b35dbafd2cd0254 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-2f6139dd790f359fa7d47cfd (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-8b1f74bf98c2b0089274eb18 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-efcec649cbc9f88be2a4b7d7 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-77820d8495111190ac66684c (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b91bdcdd744c87fab167c66b (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1cf2ce81a45f4a49fec5c687 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-0e6386bf43d20f66067e2ac8 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-eb978c2e47064ac253163d52 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-f37b8afe4cb32f7085145de3 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb36561a-db60-4f6e-a37c-6223d45f0275","kind":"deadline","title":"Walloon global annual guarantee of cable and pipe managers: annual proof to the road or waterway manager, replenishment within 30 days after a draw, EUR 10,000 / 50,000 / 100,000 a year by number of municipalities served, tacit annual renewal (technical regulation of 20 March 2015, arts. 14 §§ 2-4 and 15 § 2)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement."},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"la justification de la constitution du cautionnement."},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"van de borgtocht aan de beheerder richten."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-0e6386bf43d20f66067e2ac8","quote":"le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m²."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement."},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"dans un délai de trente jours à dater du prélèvement."},{"id":"e9","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu"},{"id":"e10","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"binnen een termijn van dertig dagen"},{"id":"e11","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2bc894f3cfd2e49679c40cce","quote":"Le cautionnement global est reconduit tacitement d'année en année."},{"id":"e12","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 10.000/an de une à 5 communes;"},{"id":"e13","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 50.000/an de 6 à 25 communes;"},{"id":"e14","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 100.000/an de 26 à 262 communes."}],"actor":{"text":"The cable or pipe manager(s) holding a global guarantee covering all sites they execute in a year.","evidenceIds":["e1"]},"action":{"text":"Send the road or waterway manager, every year, proof that the global guarantee has been constituted, and restore or adapt it to its initial value after any draw.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"If the global guarantee is below EUR 4 per m² for a given site, the manager may require a specific guarantee of EUR 4 per m².","evidenceIds":["e6"]}],"timing":[{"text":"Within thirty days of a draw on the guarantee.","evidenceIds":["e7","e8","e9","e10"]},{"text":"The global guarantee is tacitly renewed from year to year.","evidenceIds":["e11"]}],"quantities":[{"text":"Annual amount by municipalities served: EUR 10,000 for 1 to 5, EUR 50,000 for 6 to 25, EUR 100,000 for 26 to 262.","evidenceIds":["e12","e13","e14"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is not archived and was not read. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Addressed to cable and pipe managers (utilities); a construction company is concerned only if it holds such a role or works under one, which this text does not settle.","Research proposition rejected by Fable; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## lk-fb78d612-27a7-4af7-adea-575cf340fdf1

- inputSha256: `7f481afb4a426bc9086e3c4adec5c247b7aac1a5d07c9e6bb3300fdcf7b3175f`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-e267b33b237d4a2f27e05cb0 (context), civil-code-book-7-act-2026/p-6d4cf7182e8a0e67d6a90262 (cited), civil-code-book-7-act-2026/p-cced0ed69bf11b4cf7fdee4b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb78d612-27a7-4af7-adea-575cf340fdf1","kind":"obligation","title":"Book 7 digital content retrieval after dissolution","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"geen nut heeft buiten de context van het geleverde digitale product;"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-6d4cf7182e8a0e67d6a90262","quote":"door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten;"}],"actor":{"text":"Undertaking and consumer following dissolution of a covered digital-product supply contract.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.59 provides retrieval on request of qualifying nonpersonal content supplied or created by the consumer, free of charge within a reasonable time, in a commonly used machine-readable format without barriers.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Specified contextual, activity-only and inseparably aggregated content exceptions apply to retrieval.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.","Not identical to GDPR portability. Jointly generated content has a different continued-use exception; review the full paragraph. Legacy encoding replacement in evidence.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la R�gion de Bruxelles-Capitale charg� de l'Economie,
D. GOSUIN
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-25428e904880ffac285b217c (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Pr�ambule
Le Ministre du Gouvernement de la R�gion de Bruxelles-Capitale charg� de l'Economie,
Vu la loi sp�ciale du 12 janvier 1989 relative aux Institutions bruxelloises, l'article 40, � 1er ;
Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 � 86 ;
Vu l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 18 juillet 2000 portant r�glement de son fonctionnement et r�glant la signature des actes du Gouvernement, les articles 5, 8�, et 10 ;
Vu l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 14 f�vrier 2019 relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique ;
Consid�rant l'ordonnance organique du 23 f�vrier 2006 portant les dispositions applicables au budget, � la comptabilit� et au contr�le ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 25 mars 1999 relatif aux d�l�gations de signature en mati�res financi�res accord�es aux fonctionnaires g�n�raux du Minist�re de la R�gion de Bruxelles-Capitale ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 13 juillet 2006 relatif au contr�le administratif et budg�taire ainsi qu'� l'�tablissement du budget ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 19 octobre 2006 portant sur les acteurs financiers ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 21 mars 2018 portant le statut administratif et p�cuniaire des agents du Minist�re de la R�gion de Bruxelles-Capitale, les articles 23 et 24 ;
Consid�rant que les Ministres du Gouvernement de la R�gion de Bruxelles-Capitale peuvent d�l�guer aux fonctionnaires g�n�raux du Service public r�gional de Bruxelles certaines de leurs comp�tences ;
Consid�rant que le Ministre peut autoriser les fonctionnaires g�n�raux, pour autant qu'il en donne connaissance, � d�l�guer ces comp�tences et � les laisser sous-d�l�guer aux agents statutaires et contractuels soumis � son autorit� hi�rarchique ;
Consid�rant que pour remplir la mission de mani�re efficace, dynamique et orient�e vers le client, la d�l�gation de d�cision et de signature sur le plan op�rationnel aux fonctionnaires g�n�raux est indispensable ;
Consid�rant que pour les m�mes raisons, il est indiqu� aux fonctionnaires g�n�raux de sous-d�l�guer leurs comp�tences, jusqu'au niveau le plus fonctionnel ;
Consid�rant que les d�cisions d�l�gu�es doivent toujours �tre prises dans les limites et le respect des conditions et des modalit�s fix�es dans la r�glementation aff�rente, arr�t�e par le Gouvernement de la R�gion de Bruxelles-Capitale,
Arr�te :
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-836b329444c6108bb751674c (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Liens
https://www.ejustice.just.fgov.be/eli/arrete/2019/04/04/2021041400/justel Copier le lien
Image de la publication officielle
PDF version consolid�e
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 2. Pour l'application du pr�sent arr�t�, l'on entend par :
1� " le Directeur g�n�ral " : le Directeur g�n�ral de Bruxelles Economie et Emploi du Service public r�gional de Bruxelles ;
2� " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3� " l'arr�t� du 25 mars 1999 " : l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 25 mars 1999 relatif aux d�l�gations de signature en mati�res financi�res accord�es aux fonctionnaires g�n�raux du Minist�re de la R�gion de Bruxelles-Capitale ;
4� " l'arr�t� du 14 f�vrier 2019 " : l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 14 f�vrier 2019 relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 3. Pour la d�cision d'octroi ou de refus des aides en ex�cution et en application des articles 84 � 86 l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 4. Pour l'engagement et la liquidation des cr�dits affect�s � l'ex�cution et � l'application des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Article 1er. Le pr�sent arr�t� s'applique � Bruxelles Economie et Emploi du Service public r�gional de Bruxelles, charg� de l'ex�cution des comp�tences relatives � l'�conomie, vis�e par l'article 6, � 1er, VI, tels que modifi� � ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 13. Le pr�sent arr�t� est communiqu� au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et � la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 14. Le pr�sent arr�t� entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 11. Le Directeur g�n�ral peut d�l�guer tout ou partie des comp�tences qui lui ont �t� d�l�gu�es par le pr�sent arr�t�, et ce, conform�ment aux dispositions de l'arr�t� du 25 mars 1999.
La d�l�gation a lieu par le biais d'un acte �crit que le Directeur g�n�ral communique sans d�lai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et � la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 12. Les comp�tences d�l�gu�es vis�es par le pr�sent arr�t� sont accord�es sous r�serve du droit d'�vocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motiv�s par leur irrecevabilit� ou non-fond� en vertu des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la d�termination des modalit�s de contr�le et les conditions de restitutions des aides vis�es par les articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
On entend par confirmation de l'infraction, la d�cision du Directeur g�n�ral par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 7. Pour l'ex�cution de la restitution des aides vis�es � l'article 6, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signature est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 8. Les d�l�gations accord�es par le pr�sent arr�t� au Directeur g�n�ral sont �galement accord�es � l'agent charg� de la suppl�ance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'emp�chement, et ce, conform�ment aux dispositions de l'article 7 de l'arr�t� du 25 mars 1999.
En cas d'absence temporaire ou d'emp�chement, l'agent concern� indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur g�n�ral, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 9. Lorsque le Directeur g�n�ral utilise les comp�tences d�l�gu�es par le pr�sent arr�t�, il fait pr�c�der la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 10. Les comp�tences d�l�gu�es par le pr�sent arr�t� le sont �galement � tous les chefs hi�rarchiques du Directeur g�n�ral.
```

### civil-code-book-7-act-2026 p-60121aaf059fd7c3113c2539 (context by lk-172709be-0dd8-4438-a9f1-5e76e73dce22, lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352)

```text
Art. 7.7.7. Kosten
De rechter bepaalt welke partij de kosten en het loon van de sekwester draagt en, desgevallend, zij die ze voorschiet.
```

### civil-code-book-7-act-2026 p-d27fa1d8533d104492d82cbb (cited by lk-172709be-0dd8-4438-a9f1-5e76e73dce22, lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352)

```text
Art. 7.7.8. Tenietgaan
De rechter kan het sekwester op vordering van elke belanghebbende be�indigen. Hij bepaalt aan wie het goed moet worden overhandigd.
Opheffing van het beslag dat de grondslag van het sekwester was, heeft van rechtswege de opheffing van het sekwester tot gevolg. De sekwester is verplicht het goed aan de beslagene te overhandigen. Bij gedwongen verkoop van het goed in het kader van beslag overhandigt hij het goed overeenkomstig de instructies van de gerechtsdeurwaarder of de notaris die met de gedwongen verkoop is belast.
Ondertitel 2. Dading
```

### civil-code-book-7-act-2026 p-08a4d86b6805754460f6547b (context by lk-172709be-0dd8-4438-a9f1-5e76e73dce22, lk-cbb7d5d4-c9ad-4ca7-bc9f-2263e8b3c352)

```text
Art. 7.7.9. Definitie
Dading is een contract waarbij de partijen, door wederzijdse toegevingen, een geschil be�indigen of vermijden.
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

### civil-code-book-7-act-2026 p-d1d700e7bfe239958ba97678 (context by lk-1a0e6b24-778e-44cf-8bc0-aad162799b18)

```text
Art. 7.4.53. Uitsluitingen
De artikelen 7.4.47 tot 7.4.52 zijn niet van toepassing op:
1� voertuigen en de zaken die tot hun lading behoren en ter plaatse zijn achtergelaten; en
2� levende dieren.
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
� 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1� uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2� het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3� de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, � 1.
� 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
� 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
� 2. Als de digitale inhoud op een materi�le gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materi�le gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
� 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
� 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode v��r de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
� 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecre�erd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1� geen nut heeft buiten de context van het geleverde digitale product;
2� alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1� tot 3�, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context by lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9, lk-fb78d612-27a7-4af7-adea-575cf340fdf1)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```

### construction-liability-insurance-act-2019 p-0739f9f17e6662ec5bc9d81c (context by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c, lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 12. � 1. De verzekeringsonderneming stelt uiterlijk op 31 maart van elk jaar aan de bevoegde Raad van de Orde van Architecten een elektronische lijst ter beschikking van de architecten die bij haar een verzekeringsovereenkomst gesloten hebben met vermelding van het ondernemingsnummer en de naam van de architect, zijn inschrijvingsnummer bij de Orde van Architecten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende zending te hebben verwittigd, uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die hun zetel hebben in een andere lidstaat van de Europese Economische Ruimte bezorgen aan de bevoegde Orde van Architecten een attest waaruit blijkt dat de dekking gelijkwaardig of in wezen vergelijkbaar is met een verzekering die conform deze wet en haar uitvoeringsbesluiten is. Een aanvullende garantie kan desgevallend worden ge�ist als de verzekeringsdekking niet in overeenstemming met deze wet blijkt te zijn.
De verzekeringsonderneming of de architect kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de bevoegde Raad van de Orde van Architecten per aangetekende brief te hebben verwittigd, uiterlijk vijftiendagen voor de inwerkingtreding van de opzegging waarvan hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de bevoegde Raad van de Orde van Architecten via een lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De architectuurovereenkomst vermeldt verplicht het inschrijvingsnummer van de architect bij de Orde van Architecten, evenals de contactgegevens van de bevoegde Raad van de Orde van architecten die kan worden geraadpleegd met het oog op de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van architect uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-51cb3af4b6e610df2a75dd09 (cited by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c)

```text
Art. 13. � 1. De verzekeringsonderneming moet uiterlijk op 31 maart van elk jaar aan de Federale Raad van landmeters-experten een elektronische lijst bezorgen van de landmeters-experten die een verzekeringsovereenkomst hebben afgesloten. Dit document bevat het ondernemingsnummer en de naam van de landmeter-expert, zijn inschrijvingsnummer bij de Federale Raad van landmeters-experten, het nummer van de verzekeringspolis en de begin- en einddatum van de verzekeringsdekking.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 2. De verzekeringsondernemingen die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte bezorgen de Federale Raad van landmeters-experten een attest dat het mogelijk maakt te bepalen of de dekking equivalent of in essentie vergelijkbaar is met een verzekering conform deze wet en haar uitvoeringsbesluiten. Er kan eventueel een bijkomende garantie ge�ist worden als de verzekeringsdekking niet conform blijkt met deze wet.
De verzekeringsonderneming of de landmeter-expert kan een verzekeringsovereenkomst niet opzeggen zonder hiervan de Federale Raad van landmeters-experten per aangetekende zending te hebben verwittigd uiterlijk vijftien dagen voor de inwerkingtreding van de opzegging, waarvan zij of hij tegelijkertijd de datum meedeelt.
De verzekeringsonderneming stelt trimestrieel de Federale Raad van landmeters-experten via een elektronische lijst in kennis van de verzekeringsovereenkomsten die opgezegd of geschorst zijn, of waarvan de dekking geschorst werd.
� 3. De overeenkomst voor het leveren van diensten als landmeter-expert vermeldt verplicht de contactgegevens van de Federale Raad van landmeters-experten die kan worden geraadpleegd in het kader van de naleving van de verzekeringsplicht.
� 4. Wanneer het beroep van landmeter-expert uitgevoerd wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, actieve vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-69ff8703-6f35-467e-831f-accd937bb11b, lk-84de28ce-e750-4067-979b-662591f31b3c)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-c50f0401c45e6bb5d5cf126a (context by lk-72120cff-50ba-4c97-a3db-e06d2dbf26e0, lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 19/1. [1 � 1. De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten, kunnen het voorwerp uitmaken van:
1� de toepassing van de transactieprocedure bedoeld in artikel 19;
2� een administratieve vervolging met toepassing van de procedure bedoeld in titel 1/2 van boek XV van het Wetboek van economisch recht;
3� een strafrechtelijke vervolging.
� 2. De vervolging gebeurt overeenkomstig titel 1/1 van boek XV van het Wetboek van economisch recht.]1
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

### civil-code-book-7-act-2026 p-a5640cb7f37f664b9a0f6970 (context by lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a)

```text
Art. 7.2.39. Toepassingsgebied
� 1. Deze afdeling is van toepassing op:
1� de verkoop van een consumptiegoed door een onderneming aan een consument;
2� de verkoop van een huisdier door een onderneming aan een consument; en
3� het contract tot levering van een digitaal product door een onderneming aan een consument.
� 2. De bepalingen van deze afdeling met betrekking tot de verkoop van een consumptiegoed zijn ook van toepassing op:
1� de levering van een te vervaardigen of voort te brengen consumptiegoed al dan niet volgens de specificaties van degene die ze bestelt; en
2� de levering van een digitaal product dat is ge�ntegreerd in of onderling verbonden is met een goed met digitale elementen, en dat wordt meegeleverd met dit goed met digitale elementen op grond van een koopcontract, ongeacht of het digitaal product wordt geleverd door de onderneming of een derde.
Bij twijfel of de levering van een verwerkt of het onderling verbonden digitaal product deel uitmaakt van het koopcontract, wordt het digitale product vermoed onder het koopcontract te vallen.
� 3. De regels van deze afdeling met betrekking tot de levering van een digitaal product zijn ook van toepassing op de verkoop van een materi�le gegevensdrager die uitsluitend dient als drager van digitale inhoud.
� 4. Wanneer een contract zowel de levering van een digitaal product als elementen van andere diensten of goederen omvat, zijn de regels van deze afdeling met betrekking tot digitale producten alleen van toepassing op de elementen van het contract die betrekking hebben op het digitaal product.
� 5. Deze afdeling is van toepassing gedurende de vrijwaringstermijnen bepaald in artikel 7.2.50.
Na het verstrijken van de vrijwaringstermijnen bepaald in artikel 7.2.50, behoudt de consument zijn rechten tegenover de onderneming op basis van de gemeenrechtelijke vrijwaring voor conformiteit bedoeld in de artikelen 7.2.30 tot 7.2.37, onverminderd een eventuele commerci�le garantie als bedoeld in de artikelen 7.2.63 tot 7.2.69.
```

### civil-code-book-7-act-2026 p-91183db713c34dbf3392c9a9 (cited by lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a)

```text
Art. 7.2.40. Uitsluitingen eigen aan de levering van een digitaal product
De regels met betrekking tot het contract tot levering van een digitaal product zijn niet van toepassing op contracten met betrekking tot:
1� het verstrekken van andere diensten dan digitale diensten, ongeacht of de ondernemer digitale formaten of middelen gebruikt om het resultaat van de dienst te behalen of aan de consument te leveren of door te geven;
2� elektronische communicatiediensten, met uitzondering van nummeronafhankelijke interpersoonlijke communicatiediensten als bedoeld in artikel 2, 5/4�, van de wet van 13 juni 2005 betreffende de elektronische communicatie;
3� gezondheidsdiensten die gezondheidswerkers aan pati�nten verstrekken om de gezondheidstoestand van deze laatsten te beoordelen, te behouden of te herstellen, waaronder het voorschrijven, het verstrekken en het leveren van geneesmiddelen en medische hulpmiddelen;
4� kansspelen in de zin van artikel 2, eerste lid, 1�, van de wet van 7 mei 1999 op de kansspelen, de weddenschappen, de kansspelinrichtingen en de bescherming van de spelers die elektronisch worden aangeboden of met andere communicatietechnologie�n en op individueel verzoek van een afnemer van zulke diensten;
5� financi�le diensten als bedoeld in artikel I.8, 18�, van het Wetboek van economisch recht;
6� software die de onderneming aanbiedt op basis van een vrije en open licentie waarvoor de consument geen prijs betaalt en wanneer de onderneming de persoonsgegevens die de consument verstrekt alleen verwerkt om de beveiliging, compatibiliteit of interoperabiliteit van die specifieke software te verbeteren;
7� de levering van digitale inhoud waarbij de digitale inhoud aan het grote publiek beschikbaar wordt gesteld op een andere wijze dan via het overbrengen van signalen als onderdeel van een optreden of evenement, zoals digitale filmvertoningen; en
8� de levering van digitale inhoud door overheidsorganen overeenkomstig de wet van 4 mei 2016 inzake open data en het hergebruik van overheidsinformatie.
```

### civil-code-book-7-act-2026 p-c828c2b1535ab4194a1e0fea (context by lk-7b6a8bb5-bd2f-4ae3-bfa2-77658c11b79a)

```text
Art. 7.2.41. Statuut
Deze afdeling is van dwingend recht ten voordele van de consument.
Onderafdeling 2. Conformiteitsbegrip
```

### civil-code-book-7-act-2026 p-0d8a5a7fd073816c3f34ca80 (context by lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7)

```text
Art. 7.2.61. Verhaal
Als de onderneming tegenover de consument aansprakelijk is wegens een conformiteitsgebrek dat toe te schrijven is aan een persoon in een eerdere schakel van de contractketen die tot de contractsluiting geleid heeft, kan de onderneming tegen deze persoon verhaal nemen op grond van diens contractuele aansprakelijkheid met betrekking tot het consumptiegoed, huisdier of digitale product, zonder dat een contractueel beding dat die aansprakelijkheid beperkt of opheft, haar kan worden tegengeworpen.
Onderafdeling 5. Wijziging van een digitaal product
```

### civil-code-book-7-act-2026 p-40c9d47f5349a42df7fb80f4 (cited by lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7)

```text
Art. 7.2.62. Wijziging van een digitaal product
� 1. Wanneer het contract bepaalt dat het digitale product geleverd of beschikbaar wordt gesteld aan de consument gedurende een bepaalde periode, kan de onderneming het digitale product maar onderwerpen aan wijzigingen die verder gaan dan wat nodig is om de conformiteit van het digitale product overeenkomstig de artikelen 7.2.42 tot 7.2.49 te handhaven, als aan de volgende voorwaarden is voldaan:
1� het contract staat dergelijke wijzigingen toe en geeft er een gegronde reden voor;
2� dergelijke wijzigingen worden aangebracht zonder extra kosten voor de consument;
3� de consument is op duidelijke en begrijpelijke wijze van de wijziging in kennis gesteld; en
4� de consument wordt in de gevallen bedoeld in paragraaf 2 binnen een redelijke termijn van tevoren op een duurzame gegevensdrager in kennis gesteld van de kenmerken en het tijdstip van de wijziging, en van zijn ontbindingsrecht overeenkomstig paragraaf 2 of van de mogelijkheid tot behoud van het digitale product zonder wijziging overeenkomstig paragraaf 4.
� 2. De consument heeft het recht het contract te ontbinden als de wijziging negatieve gevolgen heeft voor zijn toegang of het gebruik van het digitale product, tenzij die negatieve gevolgen onvoldoende ernstig zijn. In dat geval heeft hij het recht het contract kosteloos en binnen dertig dagen vanaf ontvangst van de informatie, of vanaf het tijdstip waarop de ondernemer het digitale product heeft gewijzigd, als dat later is, te ontbinden.
� 3. Als de consument het contract ontbindt overeenkomstig paragraaf 2, is artikel 7.2.59 van overeenkomstige toepassing.
� 4. De paragrafen 2 en 3 zijn niet van toepassing als de onderneming de consument de mogelijkheid heeft geboden om zonder extra kosten het digitale product zonder de wijziging te behouden, en het digitale product conform blijft.
� 5. Dit artikel is niet van toepassing wanneer een gebundelde aanbieding elementen van een internettoegangsdienst of een nummergebaseerde interpersoonlijke communicatiedienst omvat.
Onderafdeling 6. Commerci�le garantie
```

### civil-code-book-7-act-2026 p-599039b70c357e263520644f (context by lk-7b7f06bf-5699-47cd-99d8-a8bcce7afde7)

```text
Art. 7.2.63. Definitie
Een commerci�le garantie is iedere verbintenis van de onderneming met inbegrip van een producent, hierna de garant genoemd, om boven wat hij wettelijk verplicht is vanuit de conformiteitsgarantie, aan de consument de prijs terug te betalen of het goed op enigerlei wijze te vervangen, te herstellen of te onderhouden als het niet voldoet aan de specificaties of aan andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de reclame ten tijde van of v��r de contractsluiting.
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context by lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 10. � 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
� 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
� 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (cited by lk-8f886b24-61e7-48f6-8c7c-441b7dc1f548)

```text
Art. 11. � 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
� 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
� 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
� 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### public-procurement-act-2016 p-9bee65ebdc82a292a5ee8ae0 (context by lk-98f04a28-a263-43c6-9a57-8a463f6159c2)

```text
4� in voorkomend geval, de redenen voor het gebruik van niet-elektronische communicatiemiddelen bij het indienen van offertes;
5� in voorkomend geval, de in artikel 52, � 1, bedoelde passende maatregelen.
Indien de aankondiging van gegunde opdracht, opgesteld overeenkomstig artikel 143 of artikel 160, � 3, de in deze paragraaf vereiste informatie bevat, mogen de aanbestedende entiteiten naar die aankondiging verwijzen.
� 3. De in de paragrafen 1 en 2 bedoelde informatie of de belangrijkste elementen daarvan worden desgevraagd aan het in artikel 163, � 2, bedoelde aanspreekpunt, aan de gemeenschaps- of gewestregeringen of aan de betrokken toezichthoudende instanties bezorgd.
� 4. De aanbesteders documenteren het verloop van alle plaatsingsprocedures, ongeacht of deze al dan niet elektronisch worden verricht. Daartoe zien zij erop toe dat zij voldoende documentatie bijhouden om de besluiten in alle stadia van de plaatsingsprocedures te kunnen motiveren, zoals documentatie over de communicatie met ondernemers en interne beraadslagingen, het opstellen van de opdrachtdocumenten, de eventuele dialoog of onderhandeling, en de selectie en gunning van de opdracht. Deze documentatie wordt ten minste gedurende tien jaar bewaard vanaf de datum van sluiting van de opdracht en in ieder geval tot het einde van de waarborgtermijn, onverminderd het bepaalde in wetten, decreten en ordonnanties inzake archieven.
De onderhavige paragraaf is van toepassing op elke opdracht of raamovereenkomst die onder het toepassingsgebied van titel 2 of 3 valt, ook op de opdrachten waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking. De onderhavige paragraaf is echter niet van toepassing op de in de hoofdstuk 7 van titel 2 of in hoofdstuk 7 van titel 3 bedoelde overheidsopdrachten van beperkte waarde.
Statistische verplichtingen
```

### public-procurement-act-2016 p-4d33ff4369b92fe151669e06 (cited by lk-98f04a28-a263-43c6-9a57-8a463f6159c2)

```text
Art. 165. � 1. De aanbesteders bezorgen het in artikel 163, � 2, bedoelde aanspreekpunt desgevraagd alle statistische inlichtingen en gegevens die nodig zijn voor het opmaken van statistieken betreffende de overheidsopdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking.
� 2. [1 Uiterlijk op 15 februari van elk jaar, maken de aanbesteders aan het in artikel 163, � 2, bedoelde aanspreekpunt de totale waarde over van de opdrachten van beperkte waarde die het voorafgaande jaar werden gesloten. De totale waarde van deze opdrachten wordt per begunstigde onderneming opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten. De registratie van de begunstigde onderneming gebeurt op basis van hun identificatienummer, dat voor de Belgische ondernemingen overeenkomt met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen. Zij maken hiervoor gebruik van het elektronisch formulier dat met dit oogmerk is ontwikkeld en wordt ter beschikking gesteld door de federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten. De onderhavige paragraaf is niet van toepassing op de opdrachten waarvan het gunningsbedrag lager is dan 3.000euro.
Indien er meerdere begunstigde ondernemingen zijn ingevolge de tussenkomst van een combinatie van ondernemers en de aanbesteder de totale waarde van de opdracht niet kan opsplitsen per begunstigde onderneming voor de betreffende opdracht, maakt hij hier melding van. Meer bepaald vermeldt de aanbesteder het aantal opdrachten waarvoor het niet mogelijk was de waarde op te splitsen en de totale waarde van deze opdrachten, opgesplitst naargelang het gaat om opdrachten voor werken, leveringen of diensten.
De federale dienst bevoegd voor het digitaliseren van de processen en de transacties in verband met overheidsopdrachten publiceert, op een elektronisch platform, indicatoren omtrent de naleving van de in het eerste lid bedoelde verplichting. De gegevens worden gebundeld per aanbesteder. De methode om deze indicatoren te ontwikkelen wordt door de Koning bepaald na advies van het Comit� opgericht door artikel 163/1.]1
----------
(1)<W 2023-02-08/01, art. 10, 004; Inwerkingtreding : 01-01-2025>
Administratieve samenwerking
```

### public-procurement-act-2016 p-27304a211036f3b04282f2a8 (context by lk-98f04a28-a263-43c6-9a57-8a463f6159c2)

```text
Art. 166. De bevoegde overheden verstrekken, ieder wat hem betreft, de inlichtingen die opgevraagd worden in het kader van het informatiesysteem interne markt, hierna "IMI", ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie, teneinde de informatie uit te wisselen zoals bedoeld in de artikelen 53 tot 55, 67 tot 70, 73, 75, 77 en 84, voor de klassieke sectoren, en in de artikelen 133, 5�, 152 en 153, eerste lid, 3�, gelezen in samenhang met de artikelen 55, 77 en 84, voor de speciale sectoren.
Op vraag van een gemeenschaps- of gewestregering, of van het in artikel 163, � 2, bedoelde aanspreekpunt, verstrekken de aanbesteders de in het eerste lid bedoelde inlichtingen.
TITEL 5. - Slot-, wijzigings-, opheffings- en diverse bepalingen
HOOFDSTUK 1. - Diverse bepalingen
Berekening termijnen
```

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1� in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2� het wordt aangevuld met een paragraaf 4, luidende:
" � 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in Belgi� toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor priv�doeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (cited by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" � 7/1. De verwerking van gegevens, bedoeld in � 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be�indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 205. In artikel 30bis, � 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert";
2� de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### brussels-roadworks-decree-2019-gazette-annexes p-4a2ae72016dec3d3deb5df04 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Les impétrants, pour les chantiers qui les concernent, et les § 2. De verzoekers, voor de bouwplaatsen die hen aanbelangen, en de
administrateurs de voirie disposent d’un droit de consultation complet wegbestuurders beschikken over een volledig recht tot raadpleging van
des données, informations et documents chargés dans le système de gegevens, informatie en documenten die in het informaticasysteem
informatique. worden geladen.
Toute personne dispose, moyennant identification électronique préa- Elke persoon beschikt, middels een voorafgaande elektronische
lable, d’un droit de consultation limité aux données, informations et identificatie, over een recht tot raadpleging beperkt tot de volgende
documents suivants une fois ceux-ci chargés dans le système informa- gegevens, informatie en documenten eens ze in het informaticasysteem
tique : zijn geladen:
1° Les autorisations d’exécution de chantier délivrées; 1° De verstrekte uitvoerings-vergunningen;
2° Les décisions visées à l’article 8 du présent arrêté; 2° De in artikel 8 bedoelde beslissingen van dit besluit;
3° Les informations et la fiche descriptive visées à l’annexe 5, titre I 3° De in bijlage 5, titel I en II, van dit besluit, bedoelde informatie en
et II, du présent arrêté; beschrijvende fiche;
4° Le cas échéant, les déviations et le plan de signalisation. 4° Desgevallend de omleidingen en het signalisatieplan.
```

### brussels-roadworks-decree-2019-gazette-annexes p-83fb80ef806ce6b35bc6a99f (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 8. Autres décisions à charger Art. 8. Andere beslissingen die opgeladen moeten worden
L’autorité compétente pour adopter les décisions suivantes charge De autoriteit die bevoegd is om de volgende beslissingen aan te
dans le système informatique les décisions adoptées après l’entrée en nemen laadt de aangenomen beslissingen in het informaticasysteem na
vigueur du présent arrêté : de inwerkingtreding van dit besluit;
1° Les autorisations et les concessions de voirie; 1° Verkeersvergunningen en -concessies;
2° Les permis et les concessions de stationnement; 2° Parkeervergunningen en -concessies;
3° Les réservations de stationnement; 3° Parkeerreserveringen;
4° Les autorisations de travail de nuit; 4° Vergunningen voor nachtarbeid;
5° Les ordonnances de police limitant ou interdisant la circulation en 5° Politiebevelen tot beperking of verbieding van het wegverkeer;
voirie;
6° Les règlements complémentaires sur la circulation routière; 6° Aanvullende voorschriften betreffende het wegverkeer;
41250 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
7° Toute décision imposant le respect d’itinéraires automobiles 7° Elke beslissing die respect voor autowegen oplegt (uitzonderlijke
(convois exceptionnels, permis d’environnement, etc.). konvooien, milieuvergunningen, enz.).
```

### brussels-roadworks-decree-2019-gazette-annexes p-a7f55fe594409945144b87ef (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 9. Redevance Art. 9. Heffing
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

```

### construction-liability-insurance-act-2019 p-37159422a96ab75abb419214 (context by lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 18. Wanneer zij een inbreuk vaststellen op deze wet of haar uitvoeringsbesluiten, kunnen de in artikel 17, � 1, bedoelde ambtenaren aan de overtreder een waarschuwing richten waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.
```

### construction-liability-insurance-act-2019 p-13ad20cbb7c05652c4593104 (cited by lk-ed3839c4-8dd3-45a6-b4f3-534907370e31)

```text
Art. 19.De ambtenaren die zijn aangesteld door de minister bevoegd voor Economie kunnen aan de architect een transactie voorstellen, overeenkomstig artikel XV.61 van het Wetboek van economisch recht.
[1 Het bedrag van de transactie mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
De betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.]1
----------
(1)<W 2024-02-09/19, art. 190, 002; Inwerkingtreding : 31-03-2024>
```

### civil-code-book-7-act-2026 p-3a3533433baab0ee5b8417ee (context by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.48. Bewijslast bij een conformiteitsgebrek van een huisdier
Het conformiteitsgebrek bij een huisdier dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, bij de levering te hebben bestaan.
```

### civil-code-book-7-act-2026 p-390e0805b7582151bd7f8986 (cited by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.49. Bewijslast bij een conformiteitsgebrek van een digitaal product
� 1. Het conformiteitsgebrek bij een contract tot levering van een digitaal product dat een enkele levering of een reeks afzonderlijke leveringen omvat, dat binnen een jaar vanaf de levering aan het licht komt, wordt vermoed, tot bewijs van het tegendeel, te hebben bestaan bij de levering.
Bij continue levering gedurende een bepaalde periode is het vermoeden van toepassing gedurende deze periode.
� 2. Het vermoeden bedoeld in paragraaf 1, is niet van toepassing wanneer de onderneming aantoont dat de digitale omgeving van de consument niet compatibel is met de technische vereisten van het digitale product en de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze op de hoogte heeft gesteld van deze vereisten.
Om na te gaan of de oorzaak van een conformiteitsgebrek van het digitale product toe te schrijven is aan de digitale omgeving van de consument op de tijdstippen bepaald in paragraaf 1, werkt de consument samen met de onderneming, voor zover dit redelijkerwijze mogelijk en noodzakelijk is. De medewerkingsplicht wordt beperkt tot de technisch beschikbare middelen die voor de consument het minst ingrijpend zijn. Als de consument verzuimt samen te werken en als de onderneming de consument voor de contractsluiting op duidelijke en begrijpelijke wijze van deze vereiste op de hoogte heeft gesteld, draagt de consument de bewijslast van het bestaan van het conformiteitsgebrek op de tijdstippen bepaald in paragraaf 1.
Onderafdeling 3. Termijnen
```

### civil-code-book-7-act-2026 p-2cd9d0ddcc634f5eb610801b (context by lk-f6ac47c3-f0e8-47d1-99aa-ce85ef635101)

```text
Art. 7.2.50. Vrijwaringstermijnen
� 1. Bij de verkoop van een consumptiegoed door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar te rekenen vanaf de dag van de levering.
Als de consument kiest voor herstelling van een consumptiegoed overeenkomstig artikel 7.2.54, wordt de vrijwaringstermijn in het eerste lid eenmaal met een jaar verlengd.
In het geval van een goed met digitale elementen, wanneer het contract voorziet in continue levering van een digitaal product gedurende een bepaalde periode, is de onderneming ook aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of aan het licht komt binnen twee jaar na het tijdstip waarop het goed met digitale elementen werd geleverd. Als het contract voorziet in continue levering gedurende meer dan twee jaar, is de onderneming aansprakelijk voor elk conformiteitsgebrek van het digitaal product dat zich voordoet of kenbaar wordt in de periode gedurende welke het digitaal product volgens het contract moet worden geleverd.
In afwijking van het eerste en het derde lid kunnen de onderneming en de consument bij de verkoop van een tweedehands consumptiegoed een kortere termijn overeenkomen zonder dat die korter mag zijn dan een jaar.
� 2. Bij de verkoop van een huisdier door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van een jaar te rekenen vanaf de dag van de levering.
In afwijking van het eerste lid is de termijn twee jaar als de onderneming de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine-, of kwekerijvoorwaarden niet heeft nageleefd.
� 3. Bij een contract tot levering van een digitaal product door een onderneming aan een consument is de vrijwaring voor conformiteit zoals bedoeld in deze afdeling beperkt tot conformiteitsgebreken die aan het licht komen binnen een periode van twee jaar vanaf de dag van de levering, wanneer het contract voorziet in een enkele levering of in een reeks afzonderlijke leveringen, of binnen de contractueel bepaalde leveringstermijn, wanneer het contract voorziet in continue levering gedurende een periode.
� 4. De termijnen bedoeld in dit artikel worden geschorst tijdens de periode vereist voor de herstelling of de vervanging van het goed of in geval van voldoende ernstige onderhandelingen tussen de onderneming en de consument.
```

### civil-code-book-7-act-2026 p-d9fb4c78db4e9194bc4c2584 (context by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 20. In artikel 2277 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2018, worden de woorden "huren van huizen en pachten van landeigendommen" opgeheven.
Afdeling 3. - Wijzigingen van het Wetboek van vennootschappen en verenigingen
```

### civil-code-book-7-act-2026 p-9ce86beda78f17f9b5f64360 (cited by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 21. In artikel 1:10 van het Wetboek van vennootschappen en verenigingen, gewijzigd bij de wet van 28 april 2022, wordt paragraaf 1 als volgt vervangen:
" � 1. Tenzij anders is overeengekomen, draagt de vennootschap overeenkomstig artikel 5.80 van het Burgerlijk Wetboek het risico van het goed dat het voorwerp is van een inbreng in eigendom.".
```

### civil-code-book-7-act-2026 p-c4d2c8801e3706b46a720969 (context by lk-f9547b27-8111-4f15-b752-f041d732adba)

```text
Art. 22. In artikel 5:51, � 1, van hetzelfde Wetboek worden de woorden "de artikelen 1984 tot 2010" vervangen door de woorden "artikel 1.8".
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-cd571fe52d5c5f6d690638b7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible. Le montant s'élève à € 8/m² par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire:
1° soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d'un organisme public remplissant une fonction similaire;
2° soit d'un avis de débit remis par l'établissement de crédit ou l'entreprise d'assurances;
3° soit de la reconnaissance de dépôt délivrée par le caissier de l'État ou par un organisme public remplissant une fonction similaire;
4° soit de l'original de l'acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un organisme public remplissant une fonction similaire;
5° soit de l'original de l'acte d'engagement établi par l'établissement de crédit ou l'entreprise d'assurances accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation par l'indication sommaire des travaux couverts, ainsi que le nom, prénom et l'adresse complète du/des gestionnaires de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de câbles ou de canalisations, avec la mention « bailleur de fonds » ou « mandataire » suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2b813fd5b9b3d9befe825903 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l'objet d'un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-ec7fee2b29c314e6d8eb0a88 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§3. Le montant du cautionnement pour l'ensemble des chantiers exécutés annuellement est fixé en fonction du nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné:
– un montant de € 10.000/an de une à 5 communes;
– un montant de € 50.000/an de 6 à 25 communes;
– un montant de € 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-00cdacee434c2922e4c704be (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l’autorisation
d’exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d’urgence, il sera constitué dès que
possible. Le montant s’élève à S 8/m2 par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire :
1o soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d’un organisme public remplissant une
fonction similaire;
2o soit d’un avis de débit remis par l’établissement de crédit ou l’entreprise d’assurances;
3o soit de la reconnaissance de dépôt délivrée par le caissier de l’Etat ou par un organisme public remplissant une
fonction similaire;
4o soit de l’original de l’acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un
organisme public remplissant une fonction similaire;
MONITEUR BELGE — 02.09.2015 — BELGISCH STAATSBLAD 55951
5o soit de l’original de l’acte d’engagement établi par l’établissement de crédit ou l’entreprise d’assurances
accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation
par l’indication sommaire des travaux couverts, ainsi que le nom, prénom et l’adresse complète du/des gestionnaires
de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de
câbles ou de canalisations, avec la mention ″bailleur de fonds″ ou ″mandataire″ suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-79af082e491e321ae334be26 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. En cas de cautionnement global c’est-à-dire établi pour l’ensemble des chantiers exécutés annuellement par un
ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement,
la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l’objet d’un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur
initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b5e7ddc50b35dbafd2cd0254 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Le montant du cautionnement pour l’ensemble des chantiers exécutés annuellement est fixé en fonction du
nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné :
- un montant de S 10.000/an de une à 5 communes;
- un montant de S 50.000/an de 6 à 25 communes;
- un montant de S 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-2f6139dd790f359fa7d47cfd (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1 - Im Falle einer für eine einzelne Baustelle gebildeten Sicherheitsleistung, muss diese spätestens fünf Tage vor
Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur
Durchführung von Baustellen gebildet werden. Der Betrag beläuft sich auf S 8/m2 Baustellenfläche.
Dem Verwalter werden je nach Fall folgende Unterlagen zum Nachweis vorgelegt:
1o entweder die Bescheinigung der Einzahlung bei der Hinterlegungs- und Konsignationskasse oder einer
öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt;
2o oder den vom Kreditinstitut oder Versicherungsunternehmen ausgestellten Kontoauszug;
3o oder die vom Staatskassierer oder von einer öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt,
ausgestellte Hinterlegungsbescheinigung;
4o oder das von der Hinterlegungs- und Konsignationskasse oder einer öffentlichen Einrichtung, die eine ähnliche
Funktion erfüllt, betroffene Original der Urkunde der Solidarbürgschaft;
5o oder das Original der von dem eine Garantie gewährenden Kreditinstitut oder Versicherungsunternehmen
ausgestellten Verpflichtungserklärung.
Diese von dem Hinterleger unterzeichneten Unterlagen vermerken, zu wessen Gunsten die Sicherheitsleistung
angelegt wird, deren Zweckbestimmung unter kurz gefasster Angabe der gedeckten Arbeiten, sowie Name, Vorname
und vollständige Anschrift des Verwalters bzw. der Verwalter von Kabeln und Leitungen und gegebenenfalls der
Drittperson, die die Hinterlegung für Rechnung des Verwalters bzw. der Verwalter von Kabeln und Leitungen
durchgeführt hat, mit dem Vermerk je nach Fall ″Geldgeber″ oder ″Mandatträger″.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-8b1f74bf98c2b0089274eb18 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2 - Im Falle einer globalen, das heißt für die gesamten jährlich von einem oder mehreren Verwaltern von Kabeln
oder Leitungen durchgeführten Baustellen errichteten Sicherheitsleistung, übermittelt Letzterer bzw. übermitteln
Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung.
Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu
gebildet oder an den ursprünglichen Wert angepasst werden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-efcec649cbc9f88be2a4b7d7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3 - Der Betrag der Sicherheitsleistung für die gesamten jährlich durchgeführten Baustellen wird im Verhältnis zur
Anzahl der von dem betroffenen Verwalter von Kabeln oder Leitungen versorgten Gemeinden festgelegt:
- ein Betrag von S 10.000/Jahr für eine bis 5 Gemeinden;
- ein Betrag von S 50.000/Jahr für 6 bis 25 Gemeinden;
- ein Betrag von S 100.000/Jahr für 26 bis 262 Gemeinden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-77820d8495111190ac66684c (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1. In geval van borgtocht gesteld per werf moet de borgtocht worden gesteld door de begunstigde van de
machtiging tot uitvoering van een werf, uiterlijk vijf dagen vóór het begin van de werken en in geval van nood zal hij
zo vlug mogelijk worden gesteld. Het bedrag bedraagt S 8/m2 per oppervlakte van de werf.
Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :
1o hetzij een ontvangstbewijs van de Deposito- en Consignatiekas of van een openbare instelling die een
gelijkaardige functie vervult;
2o hetzij een debetbericht van de kredietinstelling of van de verzekeringsonderneming;
3o hetzij het deposito-attest van de Rijkskassier of van een openbare instelling die een gelijkaardige functie vervult;
4o hetzij de originele akte van solidaire borg, geviseerd door de Deposito- en Consignatiekas of een openbare
instelling die een gelijkaardige functie vervult;
5o hetzij het origineel van de verbintenisakte opgemaakt door de kredietinstelling of de verzekeringsonderneming
die een waarborg heeft toegestaan.
Deze documenten, ondertekend door de deponent, vermelden waarvoor de borgtocht werd gesteld en de
bestemming, bestaande uit de beknopte gegevens betreffende de gedekte werken, alsmede de naam, de voornaam en
het volledige adres van de beheerder(s) van de kabels en leidingen en eventueel deze van de derde die voor rekening
van de beheerder(s) van de kabels of leidingen het deposito heeft verricht, met de vermelding ″geldschieter″
of ″gemachtigde″, naargelang het geval.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b91bdcdd744c87fab167c66b (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. Bij een globale borgtocht, d.w.z. opgesteld voor het geheel van de werven die jaarlijks door één of meerdere
beheerders van de kabels of leidingen wordt uitgevoerd, zullen laatstgenoemden, jaarlijks, het bewijs van de stelling
van de borgtocht aan de beheerder richten.
Wanneer de borgtocht het voorwerp uitmaakt van een afhouding, moet hij binnen een termijn van dertig dagen
te rekenen van de afhouding, opnieuw op de oorspronkelijke waarde worden gebracht of aangepast.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1cf2ce81a45f4a49fec5c687 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Het bedrag van de borgtocht voor het geheel van de werven die jaarlijks worden uitgevoerd, wordt vastgelegd
in functie van het aantal gemeenten bediend door de betrokken beheerder van kabels of leidingen :
- een bedrag van S 10.000/jaar van één tot 5 gemeenten;
- een bedrag van S 50.000/jaar van 6 tot 25 gemeenten;
- een bedrag van S 100.000/jaar van 26 tot 262 gemeenten.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-0e6386bf43d20f66067e2ac8 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§4. Si le cautionnement global est inférieur à € 4/m² pour le chantier considéré, le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m².
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-eb978c2e47064ac253163d52 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 15. Libération du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-f37b8afe4cb32f7085145de3 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement chantier par chantier, à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire.
Il joint à cette demande l'attestation délivrée par le Comité technique, visée à l'article 35, §2 du décret.
Le gestionnaire délivre main levée au garant ou dépositaire des fonds à l'établissement de crédit ou à l'entreprise d'assurances dans les quinze jours qui suivent le jour de la réception de la demande.
Au-delà de ce délai, le bénéficiaire de l'autorisation d'exécution de chantier a droit au paiement des frais exposés pour le maintien de la garantie accordée par l'établissement de crédit ou par l'entreprise d'assurances.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

