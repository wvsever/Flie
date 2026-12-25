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
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63

- inputSha256: `53c15538ca18c61954df10a04a94a17c359d1117ae8edeeb4402307f9a967b60`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-3709920ea9fab16f4df46f88 (context), subcontracting-act-2024-05-15/p-8383256fe7bcaaf3ae981428 (cited), subcontracting-act-2024-05-15/p-b4a69e132765653031ca59fe (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), social-penal-code-2010/p-33834809459aa3876bca6877 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63","kind":"amendment","title":"Social Penal Code art. 163: unlawful wage deductions punished at level 3, fine multiplied by workers concerned (Act of 15 May 2024, art. 77)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"a) inhoudingen heeft verricht op het loon van de werknemer, met uitzondering van de wettelijk toegestane inhoudingen;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"b) wettelijk toegestane inhoudingen heeft verricht op het loon van de werknemer zonder de beperkingen terzake te respecteren;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"Voor de in dit artikel bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een administratieve geldboete van 800 tot 8000 euro."},{"id":"e8","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e9","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e12","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e19","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"c) inhoudingen heeft verricht op het loon van de werknemer ter uitvoering van een overdracht van loon vastgelegd bij een onderhandse akte in de zin van artikelen 28 en volgende van de voornoemde wet van 12 april 1965, wanneer de werknemer zich heeft verzet tegen de overdracht van loon en hij zijn werkgever in kennis heeft gesteld van zijn verzet tegen de procedure inzake overdracht van loon;"},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"d) de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, onder welke benaming ook en voor welk doel ook, stortingen heeft opgelegd op te zijnen behoeve overhandigde fooien of bedieningsgeld of andere dan in c) bedoelde inhoudingen heeft verricht."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"geldt de regel zowel voor de strafrechtelijke\nals voor de administratieve geldboete."},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."}],"actor":{"text":"The employer, its appointee or mandatary.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level-3 sanction when, contrary to the Wage Protection Act, it (a) makes deductions from wages other than legally permitted ones, (b) makes permitted deductions beyond their limits, (c) makes deductions under a wage assignment by private deed after the worker has objected to the assignment and notified the employer of the objection, or (d) imposes payments on, or makes deductions other than those in (c) from, tips or service money of a worker paid wholly or partly by tips or service money.","evidenceIds":["e1","e2","e3","e20","e21"]},"timing":[{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e14","e15","e16"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119).","evidenceIds":["e16","e11","e17","e18","e19"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned (art. 163, as amended); under art. 103 of the Code the multiplication applies to the criminal and the administrative fine alike, and the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e4","e22","e23"]},{"text":"Level 3 fines in art. 101, before surcharges: criminal fine EUR 200 to 2,000 or administrative fine EUR 100 to 1,000 until 31 August 2026 (Act of 15 May 2024, art. 45); criminal fine EUR 1,600 to 16,000 or administrative fine EUR 800 to 8,000 from 1 September 2026 (Act of 16 March 2026, art. 21), where the level 3 sanction may instead be a probation sentence, a work penalty or a penalty based on the gain.","evidenceIds":["e5","e6","e7"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Relevant if Flie ever computes deductions (e.g. for damaged equipment or vehicle use); the Wage Protection Act's list of permitted deductions (art. 23, archived as wage-protection-act-1965) was read on 9 December 2026 (see the follow-up below).","Follow-up 2026-12-09: the Wage Protection Act is archived as `wage-protection-act-1965` (Justel consolidated) and art. 23 was read now, together with art. 163 of the consolidated Social Penal Code (`social-penal-code-2010`). Art. 23 allows only deductions under tax and social security law and supplementary social security agreements, fines under the work rules, compensation and damages under art. 18 of the Employment Contracts Act, cash advances, guarantees and overpaid flexitime wage, and, where a royal decree on a proposal of the joint committee allows it, a worker's contribution for the benefits in kind of art. 6; the total of the deductions is capped at one fifth of the cash wage due at each payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits, except for fraud or a worker who leaves voluntarily before the art. 18 compensation is settled. Art. 163 of the code punishes at level 3 deductions contrary to the Wage Protection Act and multiplies the fine by the number of workers concerned (Justel footnote: in force 1 July 2024), which confirms the claims. Claims unchanged.","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16-gazette-nl), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, the Act of 19 December 2025 (social-penal-code-aggravation-act-2025-12-19) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05), all legislation, were read. They settle the level 3 amounts in both periods and the change date: 1 September 2026 follows from art. 64 of the 2026 Act and the Criminal Code introduction Acts, not only from the Justel footnote, and the amounts before that date are those of art. 101 as replaced by art. 45 of the Act of 15 May 2024 (already archived, now cited). Quantity and timing claims were added; the existing claims are unchanged. Art. 41 of the 2026 Act (not quoted) also lists art. 163, second paragraph, among the infringements whose concurrence with an art. 177, § 1, infringement raises that one to level 4; this was not analysed. Still open: how the change of penalty regime on 1 September 2026 applies to an offence committed before or across that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","LR5 improvement 2026-12-11: points c) and d) of the level-3 paragraph inserted by art. 77 were added to the action, and the art. 103 rule (multiplication for criminal and administrative fines, cap at one hundred times the maximum fine) to the quantity, from the archived Act of 15 May 2024 and consolidated Social Penal Code. No amendment of art. 103 was found in the archived Acts of 19 December 2025 and 16 March 2026; whether another act changes it is not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e17","e18","e19","e16"],"note":"Start of the latest amounts that this record states: the new level 3 fines of art. 101 of the Social Penal Code and the 2.5 surcharge decimes (arts. 21 and 2 of the Act of 16 March 2026). Art. 64 of that Act makes them start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence itself is older: art. 77 of the Act of 15 May 2024 has applied since 1 July 2024. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba48a37d-152b-41f7-8455-d6961b84bf49

- inputSha256: `158d2983f8874d831fcdbfd4e0442fb240ae9eb556b664c88fa7e5ad572d568b`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-8383256fe7bcaaf3ae981428 (context), subcontracting-act-2024-05-15/p-b4a69e132765653031ca59fe (cited), subcontracting-act-2024-05-15/p-6cf1d3c210e7256c773b1650 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), final-pay-statement-royal-decree-1966-09-27/p-f1efd229c12c643d038c57ac (context), final-pay-statement-royal-decree-1966-09-27/p-bb015348b19fff40ff78cf77 (cited), final-pay-statement-royal-decree-1966-09-27/p-5f3f2c3409dae2115b7b58be (context), performance-statement-royal-decree-1984-01-18/p-9098e6d15470d9a07f7c461b (context), performance-statement-royal-decree-1984-01-18/p-34f01c2983b667a71b5770ab (cited), performance-statement-royal-decree-1984-01-18/p-d0f1a5019edeb954f863ac3a (context), social-penal-code-2010/p-efe4a55e0569a28a7524854c (context), social-penal-code-2010/p-6fb1c35fceb643d364384483 (cited), social-penal-code-2010/p-605ade538bc3eed6f942a3fc (context), social-penal-code-2010/p-33834809459aa3876bca6877 (context), wage-protection-act-1965/p-6a410b15810918ced20ab331 (context), wage-protection-act-1965/p-2b225a83c3dc96caba21ac85 (cited), wage-protection-act-1965/p-6e8e86bf24c49b52c1ad940b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba48a37d-152b-41f7-8455-d6961b84bf49","kind":"amendment","title":"Social Penal Code art. 164: level 3 for not giving a pay slip at each final wage payment or not informing the worker of daily and weekly working time performed (Act of 15 May 2024, art. 78)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b4a69e132765653031ca59fe","quote":"de woorden \"van niveau 2\" worden vervangen door de woorden \"van niveau 3\";"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b4a69e132765653031ca59fe","quote":"d) geen loonafrekening heeft overhandigd aan de werknemer bij elke definitieve betaling van het loon;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-b4a69e132765653031ca59fe","quote":"e) de werknemer niet heeft ingelicht, hetzij in papieren vorm, hetzij in elektronische vorm, over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e5","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een administratieve geldboete van 800 tot 8000 euro."},{"id":"e7","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e8","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e11","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e18","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e19","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-bb015348b19fff40ff78cf77","quote":"De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevat"},{"id":"e20","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-34f01c2983b667a71b5770ab","quote":"Deze inlichtingen worden gegeven aan de werknemer bij elke definitieve betaling samen met de afrekening"},{"id":"e21","sourceId":"social-penal-code-2010","passageId":"p-6fb1c35fceb643d364384483","quote":"1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de"},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-6fb1c35fceb643d364384483","quote":"Voor de in het eerste lid, 1° en 2°, bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"geldt de regel zowel voor de strafrechtelijke"},{"id":"e24","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."},{"id":"e25","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"Bij toepassing van een arbeidsstelsel op basis van artikel (20,"},{"id":"e26","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"20bis, en 26bis van de arbeidswet van 16 maart 1971) (en van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten), moet de werknemer worden ingelicht"}],"actor":{"text":"The employer, its appointee or its mandatary (art. 164, first paragraph, 1°, of the Social Penal Code).","evidenceIds":["e1","e21"]},"action":{"text":"Is punished with a level-3 sanction when it does not hand a pay slip to the worker at each final wage payment, or does not inform the worker, on paper or electronically, of the state of his performance regarding the daily and weekly working time he must work. Art. 78 of the Act of 15 May 2024 raised the sanction of art. 164, first paragraph, from level 2 to level 3 and added these two offences to it as points d) and e).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Art. 164, first paragraph, 1°, punishes these acts only where they are committed contrary to the Act of 12 April 1965 on the protection of pay (Wage Protection Act), so each offence exists only where the underlying duty of that Act applies.","evidenceIds":["e21"]},{"text":"Point e) therefore applies only where the information duty of art. 9quater of the Wage Protection Act applies: where a working-time regime based on arts. 20, § 2, 20bis and 26bis of the Labour Act of 16 March 1971 or on art. 11bis, third paragraph, of the Act of 3 July 1978 on employment contracts is applied. Without such a regime, a missing statement of daily and weekly hours is not an offence under point e).","evidenceIds":["e21","e3","e25","e26"]},{"text":"The underlying duties are in the Wage Protection Act and its implementing decrees: the royal decree of 27 September 1966 lists the particulars of the statement handed to the worker at each final wage payment (point d), and the royal decree of 18 January 1984 has the statement of hours given at each final payment together with that statement (point e); both are read in lk-cfd33865-c150-446c-87a8-20548505243c and lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b.","evidenceIds":["e19","e20"]}],"timing":[{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e13","e14","e15"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119).","evidenceIds":["e15","e10","e16","e17","e18"]}],"quantities":[{"text":"Level 3 fines in art. 101, before surcharges: criminal fine EUR 200 to 2,000 or administrative fine EUR 100 to 1,000 until 31 August 2026 (Act of 15 May 2024, art. 45); criminal fine EUR 1,600 to 16,000 or administrative fine EUR 800 to 8,000 from 1 September 2026 (Act of 16 March 2026, art. 21), where the level 3 sanction may instead be a probation sentence, a work penalty or a penalty based on the gain.","evidenceIds":["e4","e5","e6"]},{"text":"For the offences of art. 164, first paragraph, 1° and 2°, the fine is multiplied by the number of workers concerned (art. 164, last paragraph); under art. 103 of the Code the multiplication applies to the criminal and the administrative fine alike, and the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e22","e23","e24"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The full text of art. 164 of the Social Penal Code (social-penal-code-2010) and the underlying information duty in the Wage Protection Act (wage-protection-act-1965) were read on 9 December 2026 (see the follow-up below); the date from which these offences apply is known only from the Justel footnote.","Flie's own time records may help an employer inform workers of their hours; whether they satisfy the duty is not established.","Follow-up 2026-12-09: art. 164 of the consolidated Social Penal Code (`social-penal-code-2010`) and art. 9quater of the Wage Protection Act (`wage-protection-act-1965`) were read now. Art. 164 punishes at level 3 the employer that, contrary to the Wage Protection Act, (a) omits the required particulars of the statement given at each final wage payment, (b) and (c) breaches duties on wage assignment and private payment, (d) gives no pay slip at each final payment, or (e) does not inform the worker on paper or electronically of the state of his performance regarding the daily and weekly working time; and anyone who obstructs the worker's right to check the measuring or weighing that sets the wage; the fine is multiplied by the number of workers concerned. The Justel footnote gives 1 July 2024 for the change to level 3 (Act of 15 May 2024, art. 78). Art. 9quater makes the information duty apply where a working-time regime under arts. 20, § 2, 20bis and 26bis of the Labour Act or art. 11bis, third paragraph, of the Employment Contracts Act is used. This confirms the claim; note for a reviewer that the information duty, and thus point e), concerns those regimes only. Claims unchanged.","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16-gazette-nl), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, the Act of 19 December 2025 (social-penal-code-aggravation-act-2025-12-19) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05), all legislation, were read. They settle the level 3 amounts in both periods and the change date: 1 September 2026 follows from art. 64 of the 2026 Act and the Criminal Code introduction Acts, not only from the Justel footnote, and the amounts before that date are those of art. 101 as replaced by art. 45 of the Act of 15 May 2024 (already archived, now cited). Quantity and timing claims were added; the existing claims are unchanged. The royal decrees of 27 September 1966 (final-pay-statement-royal-decree-1966-09-27) and 18 January 1984 (performance-statement-royal-decree-1984-01-18), legislation, were also read for the underlying duties; a condition claim cites them and points to the propositions that read them in full. The royal decree of 20 September 2009 (pay-statement-data-royal-decree-2009-09-20) adds particulars of the pay statement and is read in lk-cfd33865-c150-446c-87a8-20548505243c. Still open: how the change of penalty regime on 1 September 2026 applies to an offence committed before or across that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","Fable review 2026-12-10: the action said the level-3 sanction for these two offences was 'raised from level 2'. Art. 78 raises the level of art. 164, first paragraph, from 2 to 3 (1°) and adds points d) and e) to it (2° and 3°), so the two offences are new in art. 164 and enter it at level 3; the action now says so. Whether they were punishable under another provision before 1 July 2024 was not examined.","LR5 improvement 2026-12-11: on two reviews (one MAJOR, one MINOR on the same points), the limit of point e) to the working-time regimes named in art. 9quater of the Wage Protection Act moved from a limitation note into the conditions; the actor now names the employer's appointee and mandatary (art. 164, 1°); and the multiplication of the fine by the number of workers concerned, capped by art. 103 at one hundred times the maximum fine, is now a quantity claim. All quotations are from art. 164 and art. 103 of the consolidated Social Penal Code (social-penal-code-2010, amendments to 1 June 2026) and art. 9quater of wage-protection-act-1965. A search of the archived Act of 16 March 2026 found no amendment of art. 103 or art. 164.","LR5 improvement 2026-12-11: arts. 20, 20bis and 26bis of the Labour Act (labour-act-1971) and art. 11bis of the Employment Contracts Act (employment-contracts-act-1978) are archived but were not analysed for this record; which regimes they cover in their current versions, whether art. 9quater's cross-references still point to the same paragraphs after later amendments, and whether a given employer applies such a regime remain unknown here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e10","e16","e17","e18","e15"],"note":"Start of the latest amounts that this record states: the new level 3 fines of art. 101 of the Social Penal Code and the 2.5 surcharge decimes (arts. 21 and 2 of the Act of 16 March 2026). Art. 64 of that Act makes them start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence itself is older: art. 78 of the Act of 15 May 2024 has applied since 1 July 2024. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b

- inputSha256: `8dbbd9b56186a89dcf0322f909bc186f2791982197435c111ec7a19f6ef90934`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ff764d49b8bd4664402c844 (context), subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (cited), subcontracting-act-2024-05-15/p-a98a1dacbdc691482eaab98d (cited), subcontracting-act-2024-05-15/p-dc9193a8cf6c5a3f37123e4d (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context), wage-protection-act-1965/p-fb9c11f47c62cace6f69b970 (cited), wage-protection-act-1965/p-f60d41fe83b190fc6ddd74eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b","kind":"obligation","title":"Wage Protection Act art. 35/15 § 6: listed removals company informs its workers with a client list and signed receipt","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze werkzaamheden"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-fb9c11f47c62cace6f69b970","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e11","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling."},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten."}],"actor":{"text":"A company listed in the wage-debt database that performs removals as contractor or (direct or indirect) subcontractor.","evidenceIds":["e1","e2"]},"action":{"text":"Informs its workers of the listing and gives them a list identifying the principal (and, as subcontractor, the contractor and earlier subcontractors), and has the workers sign a receipt.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The company's identification data have been entered in the wage-debt database by the social inspectors of the Directorate-General for Supervision of Social Laws, for one or more recent infringements of non-payment of wages, under rules set by the King (§§ 2 and 4); the King defines 'recent infringement' (§ 2), and the company is informed of its listing in writing by the inspectors (§ 5). Whether the royal decrees defining 'recent infringement' and setting the entry rules exist was not verified, so whether any company can yet be listed is unknown.","evidenceIds":["e1","e11","e12","e13"]}],"timing":[{"text":"Without delay, in writing or electronically.","evidenceIds":["e1"]},{"text":"Entry into force: art. 161 of the Act of 15 May 2024, which inserts art. 35/15 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/15 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e6","e7","e8","e9","e10"]}],"quantities":[{"text":"List contents: legal persons' name and registered-office address; natural persons' surname, first name and physical address.","evidenceIds":["e3","e4"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Fable against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/15 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","LR5 improvement 2026-12-11: added a condition, citing art. 35/15 §§ 2, 4 and 5 in passage p-4ee3ee9cb436da1745fa55c1, that the duty is triggered by entry in the wage-debt database under rules set by the King and notified in writing; the existence of the implementing royal decrees was not verified. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e10"],"note":"Art. 35/15 of the Wage Protection Act of 12 April 1965 was inserted by art. 161 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8bd5893-1177-4075-94ac-944be24cb219

- inputSha256: `3bbdc7f80219a07926d2244bd956c0df576aef2627762502c1a96e78b9e8b7e2`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-6cf1d3c210e7256c773b1650 (context), subcontracting-act-2024-05-15/p-d57dc85892447f3059d853f3 (cited), subcontracting-act-2024-05-15/p-973ace6a12a1f75abfb7d92e (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), social-penal-code-2010/p-33834809459aa3876bca6877 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8bd5893-1177-4075-94ac-944be24cb219","kind":"amendment","title":"Social Penal Code art. 166/1 (new): failure to grant due eco-cheques on time punished at level 2 (Act of 15 May 2024, art. 80)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d57dc85892447f3059d853f3","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die heeft nagelaten de werknemer de ecocheques toe te kennen die hij verschuldigd is, of die heeft nagelaten de ecocheques toe te kennen op de datum waarop dit moet gebeuren."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d57dc85892447f3059d853f3","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro."},{"id":"e4","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 400 tot 4000 euro;"},{"id":"e5","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een administratieve geldboete van 200 tot 2000 euro."},{"id":"e6","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e7","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e10","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e17","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"geldt de regel zowel voor de strafrechtelijke"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."}],"actor":{"text":"The employer, its appointee or mandatary.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level-2 sanction for not granting eco-cheques owed to a worker, or not granting them on the due date.","evidenceIds":["e1"]},"timing":[{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e12","e13","e14"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119).","evidenceIds":["e14","e9","e15","e16","e17"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned; under art. 103 of the Social Penal Code the multiplication applies to the criminal and the administrative fine alike, and the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e2","e18","e19"]},{"text":"Level 2 fines in art. 101, before surcharges: criminal fine EUR 50 to 500 or administrative fine EUR 25 to 250 until 31 August 2026 (Act of 15 May 2024, art. 45); criminal fine EUR 400 to 4,000 or administrative fine EUR 200 to 2,000 from 1 September 2026 (Act of 16 March 2026, art. 21), where the level 2 sanction may instead be a probation sentence, a work penalty or a penalty based on the gain.","evidenceIds":["e3","e4","e5"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Whether eco-cheques are owed depends on a sector or company agreement. In construction, the PC 124 sector eco-cheques for manual workers ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa), while the PC 200 sector eco-cheques for white-collar staff continue (lk-2e2aca63-c412-4f4c-877f-2a95b418d83a).","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16-gazette-nl), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, the Act of 19 December 2025 (social-penal-code-aggravation-act-2025-12-19) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05), all legislation, were read. They settle the level 2 amounts in both periods and the change date: 1 September 2026 follows from art. 64 of the 2026 Act and the Criminal Code introduction Acts, not only from the Justel footnote, and the amounts before that date are those of art. 101 as replaced by art. 45 of the Act of 15 May 2024 (already archived, now cited). Quantity and timing claims were added; the existing claims are unchanged. Still open: how the change of penalty regime on 1 September 2026 applies to an offence committed before or across that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","LR5 improvement 2026-12-11: the multiplier claim now includes the cap of art. 103 of the consolidated Social Penal Code (social-penal-code-2010, amendments to 1 June 2026): one hundred times the maximum fine, for criminal and administrative fines alike."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e9","e15","e16","e17","e13"],"note":"Act of 16 March 2026 amending the Social Penal Code, art. 64: the new level 2 penalties start with the new Criminal Code, on 1 September 2026 (art. 38 and art. 119 of the two introduction Acts of 29 February 2024). The offence itself, art. 166/1 of the Social Penal Code, applies since 1 July 2024, with the earlier penalty amounts until 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1

- inputSha256: `a725fa493e7f41292e3eb1a78e041cb629ec9e965d36f910e814687e42b16f49`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (cited), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1","kind":"financial","title":"Act of 27 June 1969 art. 30quinquies §§ 1-2, 4-6 and 10 (Act of 15 May 2024 art. 201): joint liability for social debts in removals, released by correct 35% withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De opdrachtgever die voor de in "},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-84a7113fb4adee4aa17f1235","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"iste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning."},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e19","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in "},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e22","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen."},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"Als sociale schulden worden ook beschouwd de sommen die opge"},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"ist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e26","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e27","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e28","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e29","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Principal (anyone who gives an order to have work carried out for a price, § 1, 2°) engaging a removals contractor, and contractor engaging a subcontractor.","evidenceIds":["e1","e2","e3","e25"]},"action":{"text":"Is jointly liable for its co-contractor's social debts where that co-contractor has social debts when the contract is concluded, including debts arising during performance and debts of partners in a temporary, silent or ordinary partnership acting as (sub)contractor.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"The co-contractor has social debts at the time the contract is concluded (§ 2, first and second paragraphs). § 2, seventh paragraph defines own social debts ('eigen sociale schulden') as the sums that may be owed to the NSSO (RSZ); an employer that has not sent the NSSO all required declarations up to and including those for the penultimate expired quarter is a debtor, and the King draws up a list of debtors and may set an amount below which an employer is not a debtor. § 2, eighth paragraph adds that sums claimed under the joint liability in the situations of the fifth and sixth paragraphs also count as social debts. The archived text read does not say expressly that the seventh-paragraph definition governs 'sociale schulden' in the first and second paragraphs. For the seventh paragraph an employer is not a debtor if it has sent all required declarations up to and including those for the penultimate expired quarter and owes no more than EUR 2,500 in contributions, surcharges, fixed indemnities, late-payment interest or legal costs (§ 4).","evidenceIds":["e2","e3","e13","e23","e24","e14","e15","e16"]}],"exceptions":[{"text":"Not applicable to a natural-person principal having the work done exclusively for private purposes (§ 10).","evidenceIds":["e7"]},{"text":"The § 2 joint liability is not applied where the withholding and payment of § 5 were correctly made at every payment of part or all of the price to a contractor or subcontractor that had social debts at the time of payment (§ 5, fourth paragraph). Under § 5, first and second paragraphs, the principal or contractor must at such a payment withhold 35% of the amount it owes, excluding VAT, and pay it to the NSSO, under arrangements set by the King; the withholding and payment are limited, where applicable, to the amount of the debts of the contractor or subcontractor at the time of payment (third paragraph). That withholding duty is described here only as the condition of this release.","evidenceIds":["e17","e18","e19","e26"]}],"timing":[{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts, both stated in this record. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e27","e28","e29"]}],"quantities":[{"text":"Liability capped at the total price of the activities entrusted, excluding VAT.","evidenceIds":["e4"]},{"text":"Where the withholding and payment were not correctly made at every payment, any amounts paid to the NSSO are deducted from the amount for which the principal or contractor is held liable under § 2 (§ 5, fifth paragraph).","evidenceIds":["e20","e21"]},{"text":"When the § 2 joint liability is applied, the amounts claimed under it and the surcharges may not exceed the debt of the co-contractor for which the liability is invoked (§ 6, second paragraph).","evidenceIds":["e22"]}],"limitations":["Quote e7 is truncated before an encoding-damaged character; full § 10 wording ends 'uitsluitend voor privédoeleinden laat uitvoeren'. Contractors without staff or identified without own debts can be listed as debtor after 30 days from a registered notice (§ 2, fifth and sixth paragraphs).","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. A construction company that orders such removals activities for a price from a contractor is itself a principal under § 2 (§ 1, 2°), and a company that performs removals is a contractor; it is not relevant only by analogy.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged.","LR5 improvement 2026-12-11: added from the archived art. 30quinquies (passages p-995d9c210ad6d865ec04df83 and p-3474fdf43876c74eaf8a053b) the definition of social debts (§ 2, seventh paragraph) and the EUR 2,500 / filed-declarations test (§ 4) as a condition, the release from § 2 liability by correct 35% withholding and payment at every payment (§ 5, first to fourth paragraphs) as an exception, and the deduction of amounts paid (§ 5, fifth paragraph) and the cap on claimed amounts and surcharges (§ 6, second paragraph) as quantities; title widened accordingly. Quotes e18 to e21 stop before and start after the encoding-damaged section sign in 'de in § 2 bedoelde'; e15 starts after the damaged letter in 'gevraagde'. Paragraph numbers were counted in the archived text. Other claims unchanged; the royal decrees on the withholding arrangements and the list of debtors were not read.","LR5 improvement 2026-12-11: the condition now says that § 2, seventh paragraph defines own social debts ('eigen sociale schulden') rather than presenting it as the general meaning of the § 2 trigger, and adds § 2, eighth paragraph (sums claimed under joint liability in the situations of the fifth and sixth paragraphs also count as social debts; quotes e23 and e24 stop at and start after the damaged letter in 'opgeëist'); the actor quotes the § 1, 2° definition of principal, and the second limitation, which said the article was relevant 'by analogy or for companies that also perform removals', now says that a construction company ordering removals activities is itself a principal. This record overlaps with lk-8fe7085e, lk-15d6c77e, lk-796e26dc and lk-61327fd3; no relationships were recorded for that overlap."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e12"],"note":"Start under art. 204 of the Act of 15 May 2024: chapter 12 starts on a date set by royal decree and at the latest on 1 January 2027. It inserts art. 30quinquies in the Act of 27 June 1969 (art. 201), and the French Justel text shows 1 January 2027 for that article. No archived decree sets an earlier date. This is a future rule until that day. An RSZ notice of 23 October 2026 (guidance, not law) says that some duties for removals are temporarily suspended; no archived legal text postpones the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de295ba2-36d2-4202-ab97-a43c50bc7f52

- inputSha256: `e34ec08f8a67ba63835898d6e0522a1ebcc5715d9b7b81039acd48cd4fa8082c`
- dependencyDigests: `{"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1": "a725fa493e7f41292e3eb1a78e041cb629ec9e965d36f910e814687e42b16f49"}`
- passages: subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (cited), subcontracting-act-2024-05-15/p-3d8208a517e8d0226602b717 (cited), subcontracting-act-2024-05-15/p-159be62291c5d2c48b943b8f (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (context), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (cited), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de295ba2-36d2-4202-ab97-a43c50bc7f52","kind":"financial","title":"Wage Protection Act art. 35/6/8 §§ 1-2: principal's joint wage liability and 65%/50% invoice withholding for listed removals contractor","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"zijn ingevoerd in de databank bedoeld in artikel 35/15"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning."},{"id":"e15","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e17","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-941cdaff49f9648ee7c2d504","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"}],"actor":{"text":"Principal (opdrachtgever) that directly or indirectly engages a removals contractor or subcontractor whose identification data are in the wage-debt database (art. 35/15). A principal is anyone who orders a contractor to carry out work, or have it carried out, for payment (art. 35/6/6, § 1, 2°), so a construction company that orders removals work is itself a principal.","evidenceIds":["e1","e2","e18"]},"action":{"text":"Is jointly liable for wages owed to that contractor's or subcontractor's workers for work done for it; where its own direct contractor is listed, must withhold a share of existing unpaid and future invoices for work after the start and pay it to the Fund for closed enterprises (FSO).","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Listing before the start of the work: liability covers all work since the start; listing after the start: liability runs from the date of the art. 49/4 Social Penal Code notice (§ 2).","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having removals done exclusively for private purposes (§ 7).","evidenceIds":["e7"]}],"timing":[{"text":"Entry into force: art. 152 of the Act of 15 May 2024, which inserts art. 35/6/8 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/8 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The 50% branch requires a withholding obligation for social debts 'in de zin van artikel 30quinquies van de wet van 27 juni 1969', as both indents of § 1, second paragraph, state expressly; the 65% branch applies where no such obligation exists. Art. 30quinquies (whose § 5 imposes the removals withholding obligation) is inserted by art. 201 in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Until art. 30quinquies is in force, no withholding obligation in the sense of that article can exist, so only the 65% rate can apply; a withholding obligation under another provision, such as art. 30bis, does not meet the condition of the 50% branch.","evidenceIds":["e3","e4","e13","e14"]},{"text":"From 1 January 2027 at the latest (the default under D-047877e9) the 50% rate can apply. Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts. Read that way no art. 30quinquies withholding obligation would arise and the rate would stay 65%. The notice does not name the joint liability for wages or the withholding of art. 35/6/8 itself, cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. The default stays the legal instrument's value; the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e4","e13","e15","e16","e17"]}],"quantities":[{"text":"Withhold 65% of the invoice amount where no withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 exists, or 50% where one does; until art. 30quinquies is in force (1 January 2027 at the latest) only 65% can apply (see timing, also for the RSZ suspension notice).","evidenceIds":["e3","e4","e13"]}],"limitations":["The percentages apply 'ten aanzien van de onderaannemer' in the text even for the direct contractor case; wording read as printed. Royal decrees on transfer method, imputation and refund were not found in the archive (see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. It applies directly to a construction company that orders such removals work for payment, which is then the principal, and it matters to companies that also perform removals; check that the ordered work falls within the removals activities defined there.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/8 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the royal decrees on the transfer of the withheld sums, their imputation and refund under art. 35/6/8, if any exist. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","LR5 improvement 2026-12-11: added a timing claim and a DEPENDS_ON link to lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1: the 50% branch presupposes the art. 30quinquies § 5 withholding obligation, in force at the latest on 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Both indents of art. 35/6/8 § 1, second paragraph, name the withholding obligation expressly as one for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 (corrected on 11 December 2026, see the next note). Other claims unchanged.","LR5 improvement 2026-12-11 (second pass): the earlier note wrongly said that art. 35/6/8 does not name art. 30quinquies and left open whether an art. 30bis obligation could meet the condition. Both the 65% and the 50% indents of § 1, second paragraph (passage p-54e582109b981e4c1ed91ad2, identical in the consolidated Wage Protection Act, passage p-a5fba820a0b29a2be5a4385d) read 'voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969'. Quotes e3 and e4 now include these words; the timing claim and the quantity now state that only an art. 30quinquies obligation leads to the 50% rate, that an art. 30bis obligation does not, and that until art. 30quinquies is in force (at the latest 1 January 2027, art. 204) only the 65% rate can apply. The DEPENDS_ON note is aligned. Other claims unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1","evidenceIds":["e4","e14"],"note":"Both indents of art. 35/6/8 § 1, second paragraph, refer to a withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969; the 50% rate therefore needs that obligation (for removals, art. 30quinquies § 5), whose entry into force and release effect are recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e12","e13"],"note":"Art. 35/6/8 of the Wage Protection Act of 12 April 1965 was inserted by art. 152 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. The wording has contained the 50% rate since that day, but that rate needs a withholding duty under art. 30quinquies of the Act of 27 June 1969, which starts on 1 January 2027 at the latest (art. 204); before then only 65% can apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `92929135008c0c26cebc44d6cda9f56ab8f3d0d9b1840d2f10a04dc8ab61410b`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e7"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the whole-Sunday work of art. 2 of the decree is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e5","e27"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop or activity of this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e28"],"note":"Art. 2 of the royal decree of 3 December 1987 applies since 15 December 1987 and its list was last amended from 11 June 1989. The latest part used is art. 3ter, one of the exclusions the record lists, last amended with effect from 1 February 2011. The other quoted parts are older, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67be3567-b749-4481-b104-157b6a8b0aef

- inputSha256: `1fb5ec47c654bdd8edd5c982c40f84b7ce4c9434c354338c5e46f55448a8e1b3`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (cited), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context), sunday-work-distribution-royal-decree-1987-12-03/p-65e47cfa2a861006a01cfa35 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-05d1359daafc6e0b4957deeb (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-a78e32927b256e29166ba5f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67be3567-b749-4481-b104-157b6a8b0aef","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 3: for special and passing circumstances or an event, whole-day work on three Sundays a year and on three more under pay agreements, for volunteers only; narrower for young workers (Labour Act, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :\n- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week."},{"id":"e5","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :\n- zij vrijwilligers zijn;"},{"id":"e6","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;\n- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert."},{"id":"e7","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte."},{"id":"e8","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e9","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003"},{"id":"e10","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-65e47cfa2a861006a01cfa35","quote":"Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-585fae5eb234cf519fc00fac","quote":"<KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"May employ workers the whole day on three Sundays per calendar year of their own choice, and on three additional Sundays under the conditions below.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Trigger: special and passing circumstances, or any event or braderie.","evidenceIds":["e2"]},{"text":"Three additional Sundays: the employer is bound by a collective agreement of its competent joint body that regulates pay and conditions for them. Failing that, and where a works council or union delegation exists in the undertaking, it must conclude a company collective agreement; failing that, and again where such a body exists, an individual arrangement that pays these Sundays at least 100% more than the wage for weekday work.","evidenceIds":["e3","e4"]},{"text":"The workers are volunteers, usually work in the shop that may be open under the Act of 22 June 1960 (the reference still printed in art. 3; that Act is reported to be repealed, see the limitations) and are on the staff register of the undertaking that operates the shop.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The decree derogates from the Sunday-work ban of art. 11 of the Labour Act. Section 1 of chapter III, which holds that ban and arts. 13 and 14 on which the decree is based, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), in so far as the normal operation of the business does not make it possible to do the work on another day of the week, with written notice within three days to the official designated by the King (art. 32, § 1 of the Labour Act, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The decree is based on arts. 13 and 14, § 1, not on art. 32; the Sunday work of art. 3 of the decree is therefore open to them only where a royal decree under art. 32, § 2, allows it. Such a decree is reported to allow Sunday work by young workers in retail shops; its text is not archived (see the limitations).","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e10","e33"]}],"timing":[{"text":"At least twenty-four hours ahead the employer informs the district head of the social-law inspection competent for the shop and the union delegation.","evidenceIds":["e7"]},{"text":"The decree is in force from 15 December 1987; the first paragraph of art. 3 was replaced by the royal decree of 27 November 2007, in force 21 December 2007.","evidenceIds":["e8","e9","e24"]}],"quantities":[{"text":"Three Sundays, plus three additional Sundays, per calendar year; at least 100% more pay under an individual arrangement.","evidenceIds":["e2","e3","e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","What applies to the three additional Sundays in an undertaking without a joint-body agreement and without a works council or union delegation is not stated in the text and stays unknown.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only three plus three Sundays a year (royal decree of 3 December 1987, art. 3).","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record. The right to catch-up rest after Sunday work under arts. 12 to 15 of the Labour Act (art. 16) is in lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","That the decree does not itself allow this work for young workers under art. 32, § 2, of the Labour Act is read from its preamble, which cites only arts. 13 and 14, § 1; the decree does not mention young workers. Reported by secondary sources, not verified in the archive: the King has used art. 32, § 2, of the Labour Act in the royal decree of 23 May 1972 on work by young workers on Sundays and public holidays; as amended by the royal decree of 19 April 2026 (Belgian Official Gazette of 7 May 2026, in force 17 May 2026), that decree allows young workers to work on Sunday in retail shops in general, no longer only in tourist areas and in certain periods, and without the earlier written notice to the inspectorate five days ahead, while the limit of one Sunday in two stays. Whether each shop or activity of this record is a retail shop within the meaning of that decree, and which minimum age applies there, is UNKNOWN; read the decree before employing or refusing a young worker on Sunday.","Art. 3 of the decree still refers to the Act of 22 June 1960 on the weekly rest day for deciding which shop may be open. Reported by secondary sources, not verified in the archive: that Act was repealed by the Act of 10 November 2006 on opening hours in trade, crafts and services, which now governs shop opening. How the reference in art. 3 is to be read since then was not established."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: three plus three Sundays a year (royal decree of 3 December 1987, art. 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-01","evidenceIds":["e34"],"note":"Art. 3 of the royal decree of 3 December 1987 has its current wording since 21 December 2007. The latest part used is art. 3ter, one of the exclusions the record lists, last amended with effect from 1 February 2011. The other quoted parts are older, so an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a8dd339-ff40-47c9-9824-77aeb099ac62

- inputSha256: `9143fbf8fa4baaf29e456a4fda86c3849c397bb490cf05a81798f5ee7418f0df`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-5e6dd55c3438e9e5ac0e2235 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (cited), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (context), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (cited), temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), nar-cao-108-temporary-work-coordinated/p-a18cd34f3949bfd235a7ad80 (context), nar-cao-108-temporary-work-coordinated/p-6bb8afec6307f1b31b379a9b (cited), nar-cao-108-temporary-work-coordinated/p-054acb0e74e41511bdc10c13 (context), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (cited), nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (cited), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (context), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-d781be73cd923d2bff0ec3e9 (cited), nar-cao-108-temporary-work-coordinated/p-15dfbb64c4fc9bdc94e334cb (cited), nar-cao-108-temporary-work-coordinated/p-94ecfe6e9944522d82898b76 (cited), nar-cao-108-temporary-work-coordinated/p-b99aed30b8f780e8b9797567 (context), nar-cao-108-temporary-work-coordinated/p-a7a549161fbbfccbd2a30704 (cited), nar-cao-108-temporary-work-coordinated/p-f2eb84e3e94e1cd80644d0d0 (cited), nar-cao-108-temporary-work-coordinated/p-d492200b2426ca6cc882ecaa (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62","kind":"obligation","title":"Temporary Work Act art. 4: a contract for temporary work must be in writing by the start of work and state reason, duration, replacement reason and trial period; otherwise open-ended rules apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-eddad8ff3baf7756a324d0fa","quote":"wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten."},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"ondertekend met behulp van de elektronische handtekening die wordt gecre"},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6bb8afec6307f1b31b379a9b","quote":"§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende"},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij"},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-"},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-"},{"id":"e16","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-15dfbb64c4fc9bdc94e334cb","quote":"§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de\nvervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen\ndrie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-\ndistrictshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,\nde bevoegde mijningenieur op de hoogte brengen."},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de\nbij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-"},{"id":"e21","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-697e132e7c3bb0be7991295f","quote":"ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-\nperkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen\nmet een totale duur van maximaal drie maanden zijn echter mogelijk."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-d781be73cd923d2bff0ec3e9","quote":"De onder artikel 3, § 3 bedoelde vervanging is niet onderworpen aan bepaalde voorwaarden of modaliteiten."},{"id":"e25","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"§ 3. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nwerknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de onderneming ressor-\nteert."},{"id":"e26","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen zeven dagen die volgen op de aanvraag ervan, kan de werkgever overgaan tot de vervanging"},{"id":"e27","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"binnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst\nvan de instemming, hetzij na verloop van de termijn van zeven dagen."},{"id":"e28","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-94ecfe6e9944522d82898b76","quote":"Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-\nheid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid."},{"id":"e29","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de\nrepresentatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-\nderneming ressorteert."},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-9ce80c73366a236fcae2029c","quote":"Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord\nbinnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-\nlijke arbeid"},{"id":"e31","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a7a549161fbbfccbd2a30704","quote":"gens het overlijden van de werknemer, wegens akkoord van de partijen om zonder opzeggingstermijn aan de\novereenkomst een einde te maken of wegens het ontslag van een werknemer om dringende reden, de werk-\ngever voorlopig overgaan tot de vervanging van de werknemer wiens arbeidsovereenkomst werd beëindigd\ngedurende een periode van ten hoogste vijftien dagen"},{"id":"e32","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"voorlopig een beroep doen op de tijdelijke ar-\nbeid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de\nrepresentatieve werknemersorganisaties"},{"id":"e33","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-\nnemers wordt gedaan."},{"id":"e34","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar"},{"id":"e35","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst"},{"id":"e36","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties"},{"id":"e37","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-d492200b2426ca6cc882ecaa","quote":"met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één\nmaand, die overschreden mag worden."},{"id":"e38","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f2eb84e3e94e1cd80644d0d0","quote":"ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-\ndrag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-\nmen."}],"actor":{"text":"Employer concluding a contract for the performance of temporary work directly with a worker (chapter I).","evidenceIds":["e1"]},"action":{"text":"Records the contract in writing at the latest when the worker starts, stating the reason and, where applicable, the duration and the reason for replacement, and the duration and rules of the trial period.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without such a writing the contract is governed only by the rules for open-ended contracts, but the worker may end it within seven days after starting without notice or indemnity.","evidenceIds":["e4","e5"]},{"text":"A contract signed with the eID electronic signature (or an equivalent one) equals a handwritten paper contract; the employer cannot be forced to introduce electronic contracts and the worker cannot be forced to conclude the contract with an electronic signature; a copy of the electronically signed contract must also be stored with an electronic archiving service provider, free of charge for the worker, for at least five years after the contract ends.","evidenceIds":["e10","e6","e7","e21","e22"]},{"text":"The reason and duration stated in the contract are bound by National Labour Council agreement no. 108 (coordinated with no. 108/2 of 24 July 2018), chapter II, for temporary work without an agency: replacing a worker dismissed with notice at most three months, and a worker dismissed for urgent reason at most six months, from the end of that contract (art. 3 §§ 1 and 2), and these replacements need the prior consent of the union delegation (where there is none, see the next condition), after which the employer informs the competent inspector (or mining engineer) within three working days of receiving it (art. 4 § 2); replacing a worker whose contract ended in another way at most three months from the end of that contract, without consent, extendable by at most three months in total with the same consent and notice (art. 3 § 3, art. 4 §§ 1 and 2); a temporary increase in work only with the prior consent of the union delegation (where there is none, see the next condition), on a request stating the number of workers concerned and the period, never covering more than one calendar month (except for work abroad, art. 5 § 4) and renewable, with notice to the art. 4 § 2 official within three working days of receiving the consent (art. 5 § 1); exceptional work at most three months (art. 6 § 2), with further steps for the work of art. 6 § 1, 5° (see below).","evidenceIds":["e11","e12","e13","e18","e14","e19","e20","e15","e16","e17","e23","e24","e37"]},{"text":"Without a union delegation the employer must first ask the consent of the workers' organisations represented in its joint committee, both for the replacements that need consent and for a temporary increase in work. It may start once they consent or if no answer comes within seven days after the request, and informs the art. 4 § 2 official within three working days of the consent or of the end of the seven days. If the organisations disagree, it asks that official within three working days to reconcile them, and without a favourable opinion of the official within seven days after he was informed it may not use temporary work (art. 4 § 3, art. 5 § 2).","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"Exceptional work of art. 6 § 1, 5° (short specialised assignments that need particular professional skill): the employer informs the competent official at least 24 hours ahead, first turns to the director of the subregional employment service, and asks the prior consent of the union delegation or, failing one, of the representative workers' organisations in its joint committee (art. 6 § 3).","evidenceIds":["e34","e35","e36"]}],"exceptions":[{"text":"Chapter I does not apply when the parties agree to apply the general rules of other employment-contract laws (art. 6).","evidenceIds":["e9"]},{"text":"Without a union delegation the employer may provisionally start temporary work for at most fifteen days from the day of the request to the workers' organisations: to replace a worker whose contract ended by death, by agreement without notice or by dismissal for urgent reason (art. 4 § 4), and for a temporary increase in work, but within one calendar year only for the first request per technical business unit and category of workers (art. 5 § 3). It stops this employment at once if temporary work turns out not to be allowed; the worker keeps the right to the wage due until the end of the term for which he was hired.","evidenceIds":["e31","e32","e33","e38"]}],"timing":[{"text":"The trial-period statement requirement applies from 10 November 2022.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-d048651c742be8156407bc54, p-eddad8ff3baf7756a324d0fa).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Flie does not draft contracts; this informs the onboarding checklist of a directly hired temporary worker.","9 December 2026, archived texts: National Labour Council agreement no. 108, coordinated with no. 108/2 (source nar-cao-108-temporary-work-coordinated), was read and the durations and consent of its arts. 3, 5 and 6 are recorded. Not recorded: the list of exceptional works in art. 6 § 1, whose points 2° and 4° have their own prior-agreement conditions (see lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6), and the route where no joint committee is competent or it does not function (organisations represented in the National Labour Council). To which works the second and fourth paragraphs of art. 6 § 3 (employment service, consent) apply is read from their place after the first paragraph, which names only art. 6 § 1, 5°. The saved file is the Council's coordinated text, not the Gazette publication of the binding royal decree.","LR5 improvement 2026-12-11: added from the archived coordinated text of agreement no. 108 that the replacements of art. 3 §§ 1 and 2 need the prior consent of the union delegation with notice to the inspector within three working days of receiving it (art. 4 § 2), and that for a temporary increase in work the request states the number of workers and the period and the art. 4 § 2 official is informed within three working days of the consent (art. 5 § 1). The royal decrees making agreements no. 108 and 108/2 generally binding are not archived; their publication wording is unknown.","9 December 2026, later saved texts: National Labour Council agreement no. 108/3 of 29 November 2022 is archived (source nar-cao-108-3-temporary-agency-work-2022) and was read in full. It changes only art. 34 § 1, 2° of agreement no. 108 (information on successive daily contracts) from 1 January 2023, so the provisions recorded here from the coordinated text up to no. 108/2 (arts. 1, 3, 5 and 6) are not affected by it. The royal decree making no. 108/3 generally binding is not archived.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e8"],"note":"Start of the latest wording of art. 4 of the Act of 24 July 1987 that is quoted: footnote (2), Act of 7 October 2022, in force 10 November 2022. The provisions of agreement no. 108 that the record also cites are older. An earlier wording of art. 4 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a

- inputSha256: `66d962317fc368009e7979c8d24bbb2955ea2439db23c61a6779363a3d8e2e5a`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (cited), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context), temporary-work-act-1987-recopy-2026-12/p-d3bf8d3e6aeba27b4bbdac5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a","kind":"definition","title":"Temporary Work Act, art. 8, § 1: an agency contract is irrebuttably presumed to be an employment contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-526a541b0af27172ebb57bf7","quote":"2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;"},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The agency worker and the temporary work agency that conclude a contract for temporary agency work.","evidenceIds":["e1"]},"action":{"text":"Their contract is presumed to be an employment contract. No proof against this presumption is admitted.","evidenceIds":["e1"]},"conditions":[{"text":"The contract is a contract for temporary agency work as defined in art. 7, 2°: the worker undertakes towards an agency to perform permitted temporary work for a user in return for pay.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e3"]}],"limitations":["Arts. 2, 3 and 5 of the Act also apply to the contract (art. 8, § 1, second paragraph); they are not restated.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the presumption of § 1.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the presumption of § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3"],"note":"Temporary Work Act of 24 July 1987, art. 8: the quoted paragraph has the wording of the Act of 30 August 2016 (art. 2), in force 1 October 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2

- inputSha256: `b7d4034a3916c293e52ea49688498189abe3701196e2371b0a01ea97c30358f5`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-8a7ad77b2c8fef9476fa4968 (cited), temporary-work-act-1987-recopy-2026-12/p-c64fa06d70d52f8315407d0a (cited), temporary-work-act-1987-recopy-2026-12/p-97300eded36644456ea2cf6c (cited), temporary-work-act-1987-recopy-2026-12/p-e37e1298db86f69481106bb8 (context), temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (context), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2","kind":"obligation","title":"Temporary Work Act, art. 9: what the agency contract must state, including the user, the reason, the qualification, the workplace, the working-time schedule, the pay and the trial period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, § 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"§ 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"2° door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"met dien verstande dat in artikel 9 en 9bis de woorden \"arbeidsovereenkomst voor uitzendarbeid\" worden begrepen als \"zendingsbrief\"."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Has the contract for temporary agency work state the name of the user, the reason, where applicable the duration and the reason for the replacement, the professional qualification of the worker, the place of work, the working-time schedule, the agreed pay and the allowances to which the worker is entitled, and the duration and detailed rules of the trial period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the contract is concluded to fill a vacancy with a view to permanent employment by the user (art. 1, § 1bis), the agency also includes the number of agency workers previously made available to that user for the vacancy. The user gives the agency this number, calculated under a generally binding collective agreement of the National Labour Council.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Under an open-ended agency contract (art. 8ter) these statements go into an assignment letter for each assignment. The agency gives it to the worker at the latest when the assignment begins, and \"contract for temporary agency work\" in arts. 9 and 9bis is read as \"assignment letter\".","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The statement on the trial period applies from 10 November 2022.","evidenceIds":["e9"]},{"text":"Art. 9bis applies from 1 September 2013.","evidenceIds":["e10"]},{"text":"Art. 8ter applies from 1 February 2017.","evidenceIds":["e11"]}],"limitations":["Art. 9 does not name who bears the duty. Naming the agency is a reading of arts. 8ter and 9bis, which place the assignment letter and the entry of the number with the agency.","Art. 8ter can be applied only if generally binding collective agreements under its §§ 2 and 3 exist (art. 8ter, § 5). Whether they exist was not checked, so whether the route with the assignment letter is open is UNKNOWN here.","The collective agreement on counting earlier agency workers was not read for this record.","The information that the user gives the agency under art. 17 is not covered.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e9","e10","e11"],"note":"Temporary Work Act of 24 July 1987, art. 9: the latest change to the list is by the Act of 7 October 2022 (art. 12), in force 10 November 2022. The other quoted parts are from 1 September 2013 and 1 February 2017. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0cd5753-09ea-433c-89df-54a9c6b62233

- inputSha256: `d4be5a46c410e0d9a3049d913b126f567b9136ace085cf3b8e98e98ed7138474`
- dependencyDigests: `{"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9": "16c1007347ce0c5d07c97018c000c8f914f70a92a5a409a04617dafb86d3d7c1"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0cd5753-09ea-433c-89df-54a9c6b62233","kind":"obligation","title":"Temporary Work Act, art. 8, § 4: the agency must be able to show the stored electronically signed contract to the designated officials immediately on request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Is able to show the stored copy of the electronically signed contract immediately.","evidenceIds":["e1"]},"conditions":[{"text":"The officials designated by the King ask for it.","evidenceIds":["e1"]},{"text":"The copy is stored with a provider of an electronic archiving service designated under art. 6, § 1, 17°, of the Act of 8 April 1965, or with the agency itself.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e2"]}],"limitations":["Which officials are designated was not read.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only showing the stored contract to inspectors (§ 4, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: showing the stored contract to inspectors (§ 4, third paragraph)."},{"type":"DEPENDS_ON","target":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","evidenceIds":["e1"],"note":"Presupposes the storage of the electronically signed contract."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e2"],"note":"Temporary Work Act of 24 July 1987, art. 8: the quoted paragraph has the wording of the Act of 30 August 2016 (art. 2), in force 1 October 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc

- inputSha256: `7b10871aea343f305953193ec7dd33541087dd7ca54ba2f06d5248cf61665b43`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (cited), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (context), nar-cao-108-temporary-work-coordinated/p-bf774832422e915526fe33ab (context), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (cited), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (context), nar-cao-108-temporary-work-coordinated/p-dd7cabfff44bb31ce61c24eb (context), nar-cao-108-temporary-work-coordinated/p-c4b58434123cc17c7bab6788 (context), nar-cao-108-temporary-work-coordinated/p-f9fa110eac293f01ec202c67 (cited), nar-cao-108-temporary-work-coordinated/p-5a58a8742ae155237802955a (cited), nar-cao-108-temporary-work-coordinated/p-6ae1f716bd9aa05acdf6ffac (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e16","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is."},{"id":"e17","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:"},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht"},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0bb63667885595a02d36714a","quote":"De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten\nvan de Europese Commissie"},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de\nduur verlengd worden zonder een totale duur van 12 maanden te overschrijden.\nIn geval van verlenging moet de procedure opnieuw worden gevolgd."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f9fa110eac293f01ec202c67","quote":"§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden."},{"id":"e25","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-5a58a8742ae155237802955a","quote":"De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd"},{"id":"e26","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0bb63667885595a02d36714a","quote":"de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van\nde Europese Commissie"},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen"},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-\ngen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e31","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014"},{"id":"e32","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e35","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers (in construction, Joint Committee 124, only in the cases named in the exceptions).","evidenceIds":["e1","e2","e27"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work (only the work on the list of § 4, see the conditions); agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e10","e11","e12","e13","e16"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e7","e8","e9"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"Exceptional work is not any unusual job: it means only the work named in a generally binding collective agreement of the National Labour Council, or named by the King where the Act of 5 December 1968 on collective agreements and joint committees does not apply (§ 4). The list is in art. 6 of agreement no. 108: it covers only listed work outside the employer's ordinary activities, for at most three months, or for stocktaking and balance sheets at most seven days per calendar year, and subject to the longer durations for agency workers (lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6). For agency workers, art. 13 replaces the three months for short specialised assignments that require particular professional skill (art. 6, § 1, 5°) by six months, extendable to at most twelve months in total if the procedure is followed again; art. 14 adds work in certain training and guidance projects, for at most six months, extendable by a second period of six months (art. 16); and art. 18 has its own rules, including on duration, for the services of the European Commission.","evidenceIds":["e16","e18","e19","e20","e21","e22","e23","e24","e25","e26"]},{"text":"The procedure and the duration for replacing a worker whose contract has ended (by dismissal or otherwise), a temporary increase in work and strike or lock-out cases are set by a generally binding collective agreement of the National Labour Council.","evidenceIds":["e6","e17"]}],"exceptions":[{"text":"Construction (Joint Committee 124): the agreement of 4 December 2014, generally binding by the royal decree of 26 October 2015, allows agency work in only three cases: replacing a permanent manual worker who is unfit for work, a temporary increase in the volume of work, and filling a vacancy with a view to permanent hiring by the user (art. 3; lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5). It covers undertakings under that committee and their manual workers. Under it they cannot use agency workers for exceptional work or to replace a worker whose contract has ended; for the latter, agreement no. 108 also excludes agency work for PC 124 undertakings (art. 7, § 4).","evidenceIds":["e27","e28","e29","e30"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e14","e15"]}],"limitations":["Read in the archived Dutch consolidation of the Act of 24 July 1987 (Justel, updated to 1 June 2026). Implementing royal decrees, including those for §§ 6 and 7, and case law were not read.","Agreement no. 108 is read in the National Labour Council's coordinated text (with no. 108/2 of 24 July 2018), not in the Gazette publication of the royal decree that makes it generally binding, which is not archived.","Rules of other instruments have their own records: the ban during temporary unemployment (lk-9d60611f-e0dc-492d-9e4f-2109e5797208) and after a collective dismissal (lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce) in PC 124; the PC 124 bar on workers dismissed in the previous 12 months (lk-58f62193-c9f4-47ed-8873-368de4650e07); the three cases in which PC 124 allows agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); the ban on general sector prohibitions in art. 23 of the Act (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f), whose effect on the three-case limit of PC 124 the texts read do not settle; and National Labour Council agreement no. 108 (lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-d159d78d-d242-44a5-999f-c713f03bc7b4, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e).","The Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer, so its bearing on these rules is not recorded.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the definition of temporary work in art. 1 of the Act.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the definition of temporary work in art. 1 of the Act."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-11-24","evidenceIds":["e31","e32","e33","e34","e35"],"note":"Latest start of the parts stated: the three permitted cases in construction. The PC 124 agreement of 4 December 2014 starts on 1 October 2014 (art. 17), but the royal decree making it generally binding was published on 24 November 2015 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The quoted paragraphs of art. 1 of the Act of 24 July 1987 were last changed from 1 September 2013. The German-speaking Community has its own later version of § 7, which this date does not cover. That agreement no. 108 started together with that change of the Act is a reading of its art. 43."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### subcontracting-act-2024-05-15 p-3709920ea9fab16f4df46f88 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 76. In artikel 162 van hetzelfde Wetboek, vervangen bij de wet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de bepalingen onder 1° en 3° opgeheven;
2° een lid wordt tussen het eerste lid en het tweede lid ingevoegd, luidende:
"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of lasthebber die:
1° het loon van de werknemer niet heeft uitbetaald of het niet geheel of gedeeltelijk heeft uitbetaald op de datum dat het loon invorderbaar is;
2° de vrijheid van de werknemer om naar goeddunken over zijn loon te beschikken, op enigerlei wijze heeft beperkt;
3° het verschuldigd vakantiegeld niet geheel of gedeeltelijk heeft uitbetaald of het niet heeft uitbetaald binnen de termijn en volgens de reglementaire voorschriften opgelegd bij de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.";
3° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"De sanctie is van niveau 4 wanneer enerzijds het in de betrokken sector toepasselijk minimumloon niet wordt uitbetaald aan de werknemer - of in geval van deeltijdse arbeid het gedeelte van het minimumloon dat in verhouding is verschuldigd - of niet wordt uitbetaald op de datum dat het loon invorderbaar is, en er, anderzijds, samenloop is met twee of meerdere inbreuken bedoeld bij de artikelen 138, 140 tot 142, 156, 157, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 226 of 233, § 1, 1°.".
```

### subcontracting-act-2024-05-15 p-8383256fe7bcaaf3ae981428 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 77. In artikel 163 van hetzelfde Wetboek, gewijzigd bij de wet van 13 april 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, worden de woorden "met de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen," en de woorden ", of met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers" opgeheven;
2° in het eerste lid wordt de bepaling onder 2° opgeheven;
3° en lid wordt tussen het eerste lid en het tweede lid ingevoegd, luidende:
"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers:
a) inhoudingen heeft verricht op het loon van de werknemer, met uitzondering van de wettelijk toegestane inhoudingen;
b) wettelijk toegestane inhoudingen heeft verricht op het loon van de werknemer zonder de beperkingen terzake te respecteren;
c) inhoudingen heeft verricht op het loon van de werknemer ter uitvoering van een overdracht van loon vastgelegd bij een onderhandse akte in de zin van artikelen 28 en volgende van de voornoemde wet van 12 april 1965, wanneer de werknemer zich heeft verzet tegen de overdracht van loon en hij zijn werkgever in kennis heeft gesteld van zijn verzet tegen de procedure inzake overdracht van loon;
d) de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, onder welke benaming ook en voor welk doel ook, stortingen heeft opgelegd op te zijnen behoeve overhandigde fooien of bedieningsgeld of andere dan in c) bedoelde inhoudingen heeft verricht.";
4° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"Voor de in dit artikel bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-b4a69e132765653031ca59fe (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 78. In artikel 164, eerste lid, van hetzelfde Wetboek, gewijzigd bij de wet van 13 april 2019, worden de volgende wijzigingen aangebracht:
1° de woorden "van niveau 2" worden vervangen door de woorden "van niveau 3";
2° de bepaling onder 1° wordt aangevuld met de bepaling onder d), luidende:
"d) geen loonafrekening heeft overhandigd aan de werknemer bij elke definitieve betaling van het loon;";
3° de bepaling onder 1° wordt aangevuld met de bepaling onder e), luidende:
"e) de werknemer niet heeft ingelicht, hetzij in papieren vorm, hetzij in elektronische vorm, over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten;".
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-395fbfc139c38c2a6c2e9791 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-ac77a407bfbb15bc1b8b2e39 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-7cee2da824e3d15a3b196ba7 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-8b17d2484ae1045d3b5bdad1 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-76e0edef65b72959877512c9 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-218d4803b037c7e835eeeef3 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### social-penal-code-2010 p-33834809459aa3876bca6877 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63, lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 104. Burgerrechtelijke aansprakelijkheid voor de betaling van de strafrechtelijk geldboete
De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de strafrechtelijke geldboeten waartoe zijn
aangestelden of lasthebbers zijn veroordeeld.
```

### subcontracting-act-2024-05-15 p-6cf1d3c210e7256c773b1650 (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49, lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 79. In artikelen 165 en 166 van hetzelfde Wetboek, worden de woorden ", van niveau 2" vervangen door de woorden "van niveau 3".
```

### final-pay-statement-royal-decree-1966-09-27 p-f1efd229c12c643d038c57ac (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers van de particuliere sector, bedoeld in artikel 1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, voor wie geen paritair comité bestaat of wier onderneming ressorteert onder een paritair comité dat op de datum waarop dit besluit in werking treedt geen beslissing heeft genomen bij toepassing van artikel 15, tweede lid, van die wet, of wiens beslissing op die datum niet algemeen verbindend is verklaard.
```

### final-pay-statement-royal-decree-1966-09-27 p-bb015348b19fff40ff78cf77 (cited by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 2. De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevatten:
1. naam en adres van de werkgever;
2. naam en beginletter van de voornaam van de werknemer;
3. inschrijvingsnummer van de werknemer bij de werkgever;
4. periode waarop de afrekening betrekking heeft;
5. omvang van de prestaties (uren, dagen, maanden, aantal stuks, enz.);
6. basisloon, welke ook de eenheid zij die gebruikt wordt om het vast te stellen (uur-, maand-, stuk-, prestatieloon, enz.);
7. a) in speciën verschuldigde sommen:
voor gepresteerde arbeid (5 X 6);
als toeslag voor overuren; voor feestdagen en inhaalrustdagen; ingevolge wettelijke en conventionele verplichtingen tot behoud van het loon tijdens de schorsing van de uitvoering van de overeenkomst;
als premiën, enz.;
b) voordelen in natura.
Alleen de sommen verschuldigd als premiën, enz., alsmede de voordelen in natura mogen onder één en dezelfde benaming gegroepeerd worden voor zover dit de duidelijkheid niet schaadt;
c) totaal brutoloon (7a + 7b);
8. inhoudingen voor de sociale zekerheid;
9. bedragen vrijgesteld van inhoudingen voor de sociale zekerheid;
10. belastbaar bedrag ((7 + 9) - 8);
11. bedrag van de bedrijfsvoorheffing (belastingwetgeving);
12. bedragen vrijgesteld van belastingen;
13. netto toegekende som ((10 + 12) - 11);
```

### final-pay-statement-royal-decree-1966-09-27 p-5f3f2c3409dae2115b7b58be (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
14. af te trekken bedragen (voorschotten, voordelen in natura, boeten, overdracht van en beslag op loon, enz.), zo nodig in bijlage gedetailleerd te vermelden;
15. in speciën te betalen netto-bedrag.
```

### performance-statement-royal-decree-1984-01-18 p-9098e6d15470d9a07f7c461b (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Tekst
```

### performance-statement-royal-decree-1984-01-18 p-34f01c2983b667a71b5770ab (cited by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Artikel 1. In geval van toepassing van een arbeidsstelsel gebaseerd op de artikelen 20, § 2, en 26bis van de Arbeidswet van 16 maart 1971, maakt de werkgever voor elke betrokken werknemer een staat op van zijn prestaties in verhouding met de dagelijkse en wekelijkse arbeidsduur die hij gehouden is te presteren.
Deze inlichtingen worden gegeven aan de werknemer bij elke definitieve betaling samen met de afrekening die bedoeld is in het artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon van de werknemers.
```

### performance-statement-royal-decree-1984-01-18 p-d0f1a5019edeb954f863ac3a (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 2. Wanneer het arbeidsstelsel geen overschrijding inhoudt van het werkrooster opgelegd door het arbeidsreglement, vermeldt de werkgever :
1° het aantal uren dat op het einde van de vorige betaalperiode gepresteerd werd boven of onder het gemiddelde bedoeld in het artikel 26bis, § 1, van de arbeidswet van 16 maart 1971;
2° het aantal uren dat gepresteerd is in de loop van de betaalperiode;
3° het aantal uren dat op het einde van de betaalperiode gepresteerd werd boven of onder het gemiddelde bedoeld in artikel 26bis, § 1, van de arbeidswet van 16 maart 1971.
```

### social-penal-code-2010 p-efe4a55e0569a28a7524854c (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
(1)<DDG 2018-04-23/18, art. 104, 037; Inwerkingtreding : 01-01-2019>
(2)<W 2024-05-15/19, art. 77, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-6fb1c35fceb643d364384483 (cited by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 164.Verplichtingen ter controle van het loon door de werknemers
Met een sanctie [1 van niveau 3]1 wordt bestraft :
1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de
bescherming van het loon der werknemers :
a) geen melding heeft gemaakt van de inlichtingen die de aan de werknemer uit de privésector overhandigde
afrekening moet bevatten bij elke definitieve betaling van het loon;
b) de werknemer geen kennisgeving overhandigt met vermelding van de periodieke inhoudingen op zijn loon en
van het totaalbedrag ervan ter uitvoering van de overdracht van loon vastgesteld bij een onderhandse akte in de
zin van artikelen 28 en volgende van de wet, wanneer de dienstbetrekking van de werknemer eindigt voordat de
inhoudingen het bedrag van de overdracht hebben bereikt of wanneer het bedrag van de overdracht is bereikt;
c) geen bewijs van de onderhandse betaling ter ondertekening heeft voorgelegd aan de werknemer;
[1 d) geen loonafrekening heeft overhandigd aan de werknemer bij elke definitieve betaling van het loon;]1
[1 e) de werknemer niet heeft ingelicht, hetzij in papieren vorm, hetzij in elektronische vorm, over de staat van
zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten;]1
2° iedere persoon die, in strijd met de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers, het recht van de werknemer heeft belemmerd om toezicht uit te oefenen op het meten, het wegen
of elke andere verrichting dienend om de hoeveelheid of de aard van de verrichte arbeid vast te stellen en aldus
het bedrag van het loon te bepalen.
Voor de in het eerste lid, 1° en 2°, bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.
```

### social-penal-code-2010 p-605ade538bc3eed6f942a3fc (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
----------
(1)<W 2024-05-15/19, art. 78, 068; Inwerkingtreding : 01-07-2024>
```

### wage-protection-act-1965 p-6a410b15810918ced20ab331 (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 9ter. <W 1985-01-22/30,art. 85, 002> In geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst.
Wanneer op de dag dat de arbeidsovereenkomst een einde neemt of op het einde van de bij collectieve arbeidsovereenkomst vastgestelde periode, de werknemer minder heeft gewerkt dan de overeengekomen gemiddelde arbeidsduur, blijft het hem uitbetaalde loon verworven en kan het niet in mindering worden gebracht van het nog verschuldigde loon.
Heeft hij daarentegen meer uren gepresteerd, dan is hem het loon voor die meer gepresteerde arbeidsuren verschuldigd.
```

### wage-protection-act-1965 p-2b225a83c3dc96caba21ac85 (cited by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 9quater. <W 1985-01-22/30, art. 84, § 1, 002> Bij toepassing van een arbeidsstelsel op basis van artikel (20, § 2, 20bis, en 26bis van de arbeidswet van 16 maart 1971) (en van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten), moet de werknemer worden ingelicht (, hetzij in papieren vorm, hetzij in elektronische vorm,) over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten. <W 1985-01-22/30, art. 84, § 2, 002> <W 1989-12-22/31, art. 184, 004; Inwerkingtreding : 09-01-1990> <L 2007-06-03/81, art. 21, 019; Inwerkingtreding : 02-08-2007>
(De Koning stelt de nadere regelen voor de toepassing van dit artikel vast.) <W 1985-01-22/30, art. 84, § 3, 002>
```

### wage-protection-act-1965 p-6e8e86bf24c49b52c1ad940b (context by lk-ba48a37d-152b-41f7-8455-d6961b84bf49)

```text
Art. 9quinquies. (ingevoegd bij W 1989-12-22/31, art. 185) De bepalingen van artikel 9ter zijn eveneens van toepassing op de werknemer die deeltijds is tewerkgesteld in een variabele werkregeling zoals bedoeld bij artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van het vorige lid hebben evenwel enkel betrekking op de betaling van het gewone loon voor de arbeidsduur zoals overeengekomen in de arbeidsovereenkomst.
```

### subcontracting-act-2024-05-15 p-1ff764d49b8bd4664402c844 (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
Art. 160. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/14 ingevoegd, luidende:
"Art. 35/14. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;
7° de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben.".
```

### subcontracting-act-2024-05-15 p-4ee3ee9cb436da1745fa55c1 (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
Art. 161. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/15 ingevoegd, luidende:
"Art. 35/15. § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
```

### subcontracting-act-2024-05-15 p-a98a1dacbdc691482eaab98d (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze werkzaamheden, evenals, in voorkomend geval, van elke andere onderaannemer die eventueel vóór haar tussenkomt in de keten van onderaanneming om dezelfde werkzaamheden uit te voeren.
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.".
Afdeling 6. - Wijzigingen van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen
```

### subcontracting-act-2024-05-15 p-dc9193a8cf6c5a3f37123e4d (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
Art. 162. In hoofdstuk II van titel IV van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen wordt een afdeling 10 ingevoegd met als opschrift "Betaling van sommen en informatieverstrekking bedoeld in artikel 35/6/8 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b, lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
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

### wage-protection-act-1965 p-d9e00b7aa8a31f8129089fe7 (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/15. [1 § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze we
[... 179 more characters]
```

### wage-protection-act-1965 p-fb9c11f47c62cace6f69b970 (cited by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>
HOOFDSTUK VII. - Toezicht
```

### wage-protection-act-1965 p-f60d41fe83b190fc6ddd74eb (context by lk-c8b88cce-5ca0-47d3-af0c-f76aff41e51b)

```text
Art. 36. De werkgevers, met uitzondering van de door artikel 1, tweede lid, 2°, bedoelde personen, moeten zich schikken naar de bepalingen van de besluiten genomen ter uitvoering van (het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten). <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
De Koning kan het geheel of een deel van de bepalingen van (het voormelde koninklijk besluit nr 5 van 23 oktober 1978) en van de uitvoeringsbesluiten ervan toepasselijk maken op de door artikel 1, tweede lid, 2°, bedoelde personen. <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
```

### subcontracting-act-2024-05-15 p-d57dc85892447f3059d853f3 (cited by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 80. In boek 2, hoofdstuk 3, afdeling 2, van hetzelfde Wetboek, wordt een artikel 166/1 ingevoegd, luidende:
"Art. 166/1. Ecocheques
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die heeft nagelaten de werknemer de ecocheques toe te kennen die hij verschuldigd is, of die heeft nagelaten de ecocheques toe te kennen op de datum waarop dit moet gebeuren.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-973ace6a12a1f75abfb7d92e (context by lk-c8bd5893-1177-4075-94ac-944be24cb219)

```text
Art. 81. In boek 2, hoofdstuk 3, afdeling 2, van hetzelfde Wetboek wordt een artikel 166/2 ingevoegd, luidende:
"Art. 166/2. De werkkledij
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, aan de werknemer geen vergoeding voor de levering, het onderhoud of de reiniging van de werkkledij heeft betaald.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-585b03addb79fc83d8697dbf (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 200. In dezelfde afdeling 5, wordt een artikel 137/7 ingevoegd, luidende:
"Art. 137/7. Aanwezigheidsregistratieplicht van de werknemers op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 1 wordt bestraft de werknemer bedoeld in artikel 181 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen die zich, in strijd met artikel 196 van diezelfde wet, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats niet registreert op het ogenblik ze beginnen en eindigen.".
Afdeling 2. - Hoofdelijke aansprakelijkheid voor de sociale bijdragen
```

### subcontracting-act-2024-05-15 p-995d9c210ad6d865ec04df83 (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 201. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 30quinquies ingevoegd, luidende:
"Art. 30quinquies. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### subcontracting-act-2024-05-15 p-3474fdf43876c74eaf8a053b (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-1740c7a92813cfe8a93dec38 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### subcontracting-act-2024-05-15 p-84a7113fb4adee4aa17f1235 (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2° het wordt aangevuld met een paragraaf 4, luidende:
" § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-security-act-1969-fr p-7677ad5d50d6f6ce928fb75b (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.
§ 7. Les associés d'une société simple momentanée, d'une société interne ou d'une société simple sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société simple est redevable en exécution de cet article.
§ 8. Pour les activités visées au § 1er, 1°, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, à l'Office national précité, à l'aide de l'application disponible sur le site portail de la sécurité sociale toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. Les données en question sont enregistrées dans une base de données.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité.
L'Office national de sécurité sociale est le responsable du traitement visé à l'article 4, 7), du règlement 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données et abrogeant la directive 95/46/CE (règlement général sur la protection des données) s'agissant du traitement des données identifiées aux alinéas 6 et 7 du présent article pour les finalités identifiées à l'alinéa 8 du présent article.
Les données relatives au donneur d'ordre sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse;
Les données relatives au lieu de travail sont:
- l'adresse du lieu de déménagement ou ses coordonnées GPS;
- l'adresse d'emménagement ou d'entreposage, à défaut ses coordonnées GPS.
Les données relatives aux sous-traitants sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse de celui-ci.
L'enregistrement des données visées au présent paragraphe, a pour finalité d'améliorer la sécurité des personnes physiques, de lutter contre le recours au travail non déclaré et la fraude sociale et de permettre l'application correcte de la responsabilité solidaire et des retenues sur factures visées aux paragraphes 2 à 6 du présent article ainsi que de l'enregistrement des présences.
```

### social-security-act-1969-fr p-ed06699d7ae481a01cdfcdba (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Au regard des finalités visées à l'alinéa 8, les données à caractère personnel, visées au présent paragraphe, ne sont pas conservées plus longtemps que nécessaire, avec une durée maximale de conservation ne pouvant excéder un an après la prescription de toutes les actions qui relèvent de la compétence du responsable du traitement et, le cas échéant, le paiement intégral de tous les montants y liés.
Sans préjudice de l'application de l'article 14 de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-Carrefour de la Sécurité sociale, les inspecteurs sociaux et les institutions de sécurité sociale peuvent, moyennant une délibération préalable de la chambre sécurité sociale et santé du comité de sécurité de l'information, visée à l'article 41 de la loi précitée, consulter les données reprises dans le système d'enregistrement, les échanger entre eux et les utiliser dans le cadre de l'exercice de leurs missions attribuées en vertu de la loi.
Les inspecteurs sociaux peuvent, de leur propre initiative ou sur demande, communiquer les données visées à l'alinéa précédent à des services d'inspection étrangers.
Le Roi détermine, après avis de l'Autorité de protection des données et par arrêté délibéré en Conseil des ministres, les conditions et les modalités selon lesquelles les données propres de chaque personne physique peuvent être consultées et rectifiées dans la base de données par lui-même/celui-ci.
Le Roi peut, après l'avis de l'Autorité de protection des données, déterminer de quelle manière et à quelles conditions l'Office national de la sécurité sociale doit respecter ses obligations d'information conformément au Chapitre 2 de la loi du 30 juillet 2018 relative à la protection des personnes physiques à l'égard des traitements de données à caractère personnel afin que toutes les personnes soient informées lorsque des données les concernant, sont enregistrées ou qu'il est envisagé de les transmettre à des tiers. Les informations fournies précisent l'identité de l'autorité responsable du traitement des données, le type de données traitées et les motifs d'une telle action.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 9. L'entrepreneur qui ne se conforme pas aux obligations du § 8, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 8, alinéa 2, est redevable à l'Office national d'une somme égale à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 10. Le présent article n'est pas applicable au donneur d'ordre-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1.798 du Code Civil.]1
----------
(1)<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>
Section 3. - Surveillance.
```

### social-security-act-1969-fr p-bfb1029941142701b8ffea48 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1)

```text
Art. 31.[1 Les infractions aux dispositions de la présente loi et de ses arrêtés d'exécution sont recherchées, constatées et sanctionnées conformément au Code pénal social.
Les inspecteurs sociaux disposent des pouvoirs visés aux articles 23 à 39 du Code pénal social lorsqu'ils agissent d'initiative ou sur demande dans le cadre de leur mission d'information, de conseil et de surveillance relative au respect des dispositions de la présente loi et de ses arrêtés d'exécution.]1
----------
(1)<L 2010-06-06/06, art. 52, 041; En vigueur : 01-07-2011>
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1, lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
Art. 152. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/8 ingevoegd, luidende:
"Art. 35/6/8. § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever 
[... 2125 characters after]
```

### subcontracting-act-2024-05-15 p-3d8208a517e8d0226602b717 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
[... 4904 characters before]
loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.".
```

### subcontracting-act-2024-05-15 p-159be62291c5d2c48b943b8f (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 153. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/9 ingevoegd, luidende:
"Art. 35/6/9. § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.".
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van 
[... 2394 more characters]
```

### wage-protection-act-1965 p-e628128c617d74346879ad0d (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
[... 4782 characters before]
rschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c302716a84d153a3d55b4b29 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 35/6/9. [1 § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 153, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-86e701ad5c57d198f3e831a4 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 35/6/5. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 17, 027; Inwerkingtreding : 30-12-2016>
Afdeling 1/2. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 149, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-941cdaff49f9648ee7c2d504 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 35/6/6. [1 § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c52db8eeea98f7f32638b2e6 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 35/6/7. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-9d33aedcb62812ea4d5bc82a (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Tekst
```

### sunday-work-distribution-royal-decree-1987-12-03 p-bd3fc185309b11d252f44ad5 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :
- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;
- het Paritair Comité voor de zelfstandige kleinhandel;
- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;
- het Paritair Comité voor de grote kleinhandelszaken;
- het Paritair Comité voor de warenhuizen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-dec4166fdf5f1ab63c6d56b9 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :
- de beenhouwerijen, de bakkerijen en de banketbakkerijen;
- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;
- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.
(- de dagbladondernemingen;
- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
- de winkels van genees- en heelkundige toestellen;
- de tabakswinkels;
- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-585fae5eb234cf519fc00fac (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :
- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,
- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week.) <KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>
Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :
- zij vrijwilligers zijn;
- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;
- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert.
Onverminderd de bepalingen van de wet van 22 juni 1960, brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-6248f754dc1d1100fc7dcdc9 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. Het koninklijk besluit van 30 december 1920 waarbij de aan winkeliers en haarkappers verleende toelating, om hun personeel 's zondagsmorgens voor de arbeid te mogen gebruiken, wordt ingetrokken voor de gemeenten Anderlecht, Oudergem, Brussel, Elsene, Etterbeek, Koekelberg, Laeken, Schaarbeek, Sint-Gillis, Sint-Jans-Molenbeek, Sint-Joost-ten-Node, Sint-Lambrechts-Woluwe, Sint-Pieters-Jette, Ukkel, Vorst en Watermaal-Bosvoorde en het koninklijk besluit van 9 oktober 1922 houdende verbod, voor haarkappers en winkeliers der steden Gent, Luik en voorsteden alsmede voor winkeliers der stad Antwerpen en voorsteden, om hun personeel voortaan 's zondagsmorgens voor de arbeid te gebruiken worden opgeheven.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-0fbcf171193685f95218915b (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5. Dit besluit treedt in werking op 15 december 1987.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-8762642ded1f0d5e368f3131 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-65e47cfa2a861006a01cfa35 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Aanhef
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op de artikelen 13 en 14, § 1;
Gelet op het advies van de Nationale Arbeidsraad;
.....
Gelet op de dringende noodzakelijkheid;
Overwegende dat de werkgevers en de werknemers uit de distributiesector onverwijld moeten ingelicht zijn van de bepalingen die de tewerkstelling van werknemers op zondag regelen en dit vooral met het oog op de eindejaarsfeesten;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
.....
```

### sunday-work-distribution-royal-decree-1987-12-03 p-05d1359daafc6e0b4957deeb (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Wijziging(en)
Koninklijk Besluit van 27-11-2007 gepubliceerd op 11-12-2007
Gewijzigd artikel :3
Koninklijk Besluit van 18-05-1989 gepubliceerd op 01-06-1989
Gewijzigd artikel :2
```

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd, lk-67be3567-b749-4481-b104-157b6a8b0aef)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### temporary-work-act-1987 p-5e6dd55c3438e9e5ac0e2235 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### nar-cao-108-temporary-work-coordinated p-a18cd34f3949bfd235a7ad80 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 1
```

### nar-cao-108-temporary-work-coordinated p-6bb8afec6307f1b31b379a9b (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende
gevallen:
- vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd;
- tijdelijke vermeerdering van werk;
- uitvoering van een uitzonderlijk werk;
- staking of lock-out bij de gebruiker, bedoeld door de bepalingen van de hoofdstukken II en III van de
wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen
van werknemers ten behoeve van gebruikers.
```

### nar-cao-108-temporary-work-coordinated p-054acb0e74e41511bdc10c13 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Deze overeenkomst regelt de na te leven informatieverstrekking en controle wanneer de activiteit wordt
uitgeoefend in het kader van een overeenkomst voor uitzendarbeid voor de vervanging van een vaste
werknemer, bij tijdelijke vermeerdering van werk, voor de uitvoering van een uitzonderlijk werk of in ge-
val van instroom.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-d781be73cd923d2bff0ec3e9 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen kunnen enkel gebeuren onder de hierna vermelde
voorwaarden en modaliteiten.
De onder artikel 3, § 3 bedoelde vervanging is niet onderworpen aan bepaalde voorwaarden of modaliteiten.
De verlenging met maximum drie maanden is echter onderworpen aan de hierna vermelde voorwaarden en
modaliteiten.
```

### nar-cao-108-temporary-work-coordinated p-15dfbb64c4fc9bdc94e334cb (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de
vervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen
drie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-
districtshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,
de bevoegde mijningenieur op de hoogte brengen.
```

### nar-cao-108-temporary-work-coordinated p-94ecfe6e9944522d82898b76 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de onderneming ressor-
teert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair comité niet werkt,
moet de werkgever vooraf de instemming vragen van de representatieve werknemersorganisaties die in de
Nationale Arbeidsraad vertegenwoordigd zijn.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen zeven dagen die volgen op de aanvraag ervan, kan de werkgever overgaan tot de vervanging van de
werknemer wiens arbeidsovereenkomst werd beëindigd, op voorwaarde dat hij de in § 2 bedoelde ambtenaar
ervan op de hoogte brengt binnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst
van de instemming, hetzij na verloop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op die van de aanvraag, verwittigt de werkgever binnen een termijn
van drie werkdagen de in § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/3. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-b99aed30b8f780e8b9797567 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 4
```

### nar-cao-108-temporary-work-coordinated p-a7a549161fbbfccbd2a30704 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 4. Bij ontstentenis van een vakbondsafvaardiging kan, wanneer de arbeidsovereenkomst beëindigd werd we-
gens het overlijden van de werknemer, wegens akkoord van de partijen om zonder opzeggingstermijn aan de
overeenkomst een einde te maken of wegens het ontslag van een werknemer om dringende reden, de werk-
gever voorlopig overgaan tot de vervanging van de werknemer wiens arbeidsovereenkomst werd beëindigd
gedurende een periode van ten hoogste vijftien dagen, die aanvangt op het ogenblik dat de aanvraag werd
gedaan tot de representatieve werknemersorganisaties waarvan sprake in het eerste lid van de vorige para-
graaf.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij
deze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het
bedrag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd ge-
nomen.
Commentaar
Indien het gaat om de vervanging van een werknemer in een onderneming die ressorteert onder een gemengd pari-
tair comité, spreekt het vanzelf dat de voorafgaande instemming van de representatieve werknemersorganisaties
gevraagd moet worden aan de organisaties van de beroepscategorie waartoe de betrokken werknemer behoort (ar-
beider of bediende).
Afdeling III - Tijdelijke vermeerdering van werk
```

### nar-cao-108-temporary-work-coordinated p-f2eb84e3e94e1cd80644d0d0 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Wanneer er geen vakbondsafvaardiging is, mag de werkgever, niettegenstaande de bepalingen van het eerste
en het derde tot en met het vijfde lid van de vorige paragraaf, voorlopig een beroep doen op de tijdelijke ar-
beid gedurende een periode van ten hoogste vijftien dagen, die aanvangt op de dag van de aanvraag aan de
representatieve werknemersorganisaties waarvan sprake in het eerste lid van dezelfde paragraaf.
Indien er in de loop van eenzelfde kalenderjaar meerdere aanvragen zijn, is deze bepaling enkel van toepas-
sing voor de eerste aanvraag die voor een technische bedrijfseenheid en voor een bepaalde categorie werk-
nemers wordt gedaan.
Ingeval de werkgever met toepassing van dit artikel geen beroep mag doen op tijdelijke arbeid, moet hij de-
ze voorlopige tewerkstelling onmiddellijk stopzetten, onverminderd het recht van de werknemer op het be-
drag van het loon dat verschuldigd blijft tot het verstrijken van de termijn waarvoor hij in dienst werd geno-
men.
```

### nar-cao-108-temporary-work-coordinated p-d492200b2426ca6cc882ecaa (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 4. In geval van tewerkstelling in het buitenland dient dezelfde procedure te worden gevolgd als voor de te-
werkstelling in het binnenland, met uitzondering evenwel van de in § 1, tweede lid bedoelde termijn van één
maand, die overschreden mag worden.
Gedurende de periode van tewerkstelling in het buitenland is de tijdelijke werknemer onderworpen aan het
algemeen stelsel van de sociale zekerheid of aan het stelsel van de overzeese sociale zekerheid.
Afdeling IV - Uitvoering van een uitzonderlijk werk
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 7
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 6
```

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (context by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-d3bf8d3e6aeba27b4bbdac5e (context by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-8a7ad77b2c8fef9476fa4968 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 8ter. [1 § 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1° de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2° door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
§ 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comité voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
§ 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anciënniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comité voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comité voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
§ 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
§ 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### temporary-work-act-1987-recopy-2026-12 p-c64fa06d70d52f8315407d0a (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9.De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft. [1 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]1
----------
(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-97300eded36644456ea2cf6c (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9bis. [1 Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, § 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking. Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-e37e1298db86f69481106bb8 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 10. Het loon van de uitzendkracht mag niet lager zijn dan datgene waarop hij recht zou hebben gehad, indien hij onder dezelfde voorwaarden als vast werknemer door de gebruiker was in dienst genomen.
Van het eerste lid kan worden afgeweken, indien gelijkwaardige voordelen worden toegekend door een collectieve arbeidsovereenkomst gesloten in het paritair comité voor de uitzendarbeid en algemeen verbindend verklaard door de Koning.
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-bf774832422e915526fe33ab (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 17
Bij ontstentenis van een vakbondsafvaardiging kan de tewerkstelling van uitzendkrachten in de gevallen bedoeld
bij de artikelen 13, 14 en 15 maar gebeuren voor zover de procedure wordt toegepast die bepaald is in artikel 8, §
3 tot § 8 van deze overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### nar-cao-108-temporary-work-coordinated p-dd7cabfff44bb31ce61c24eb (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 12
Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het
uitzonderlijk werk wordt verricht door uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-c4b58434123cc17c7bab6788 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 16
```

### nar-cao-108-temporary-work-coordinated p-f9fa110eac293f01ec202c67 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden.
```

### nar-cao-108-temporary-work-coordinated p-5a58a8742ae155237802955a (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 2. De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd mits de in
```

### nar-cao-108-temporary-work-coordinated p-6ae1f716bd9aa05acdf6ffac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
artikel 15 bedoelde procedure wordt nageleefd.
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 8
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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
Belgisch Staatsblad
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

