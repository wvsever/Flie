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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-ba84c5a5-395e-476f-94b1-af3f48ea459e

- inputSha256: `6548f38fdef2ed05c143492ff139db44e22a74739959da385bf28769e671ba03`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-1fd32dd4fc0e234a7335fedf (context), flemish-lez-annex-gazette-2017-05-09/p-5a24c18fa7385dedfed53476 (cited), flemish-lez-annex-gazette-2017-05-09/p-09a6a6b0461c84ae4c73a773 (cited), flemish-lez-annex-gazette-2017-05-09/p-0c2f586908b881f0bf2c4cd6 (cited), flemish-lez-annex-gazette-2017-05-09/p-f00357eef8c3a12f286811fe (context), flemish-lez-annex-gazette-2017-05-09/p-da358b1d98c4f1b5676e02df (context), flemish-lez-annex-gazette-2017-05-09/p-2739fe79039ae3954330dc69 (cited), flemish-lez-annex-gazette-2017-05-09/p-849456f3a559f90c6c222c76 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba84c5a5-395e-476f-94b1-af3f48ea459e","kind":"deadline","title":"Public contracts, abnormally low or high prices (royal decree of 18 April 2017 on award in the classic sectors, art. 36 §§ 1, 2 and 6, original 2017 text): when prices or costs seem abnormally low or high the contracting authority questions the tenderer, who must give written justification of the price composition within twelve days unless the invitation sets a longer period (a shorter period only in the negotiated procedure without prior publication, expressly reasoned in the documents); the tenderer bears the burden of proving it sent the justification, which may cover the economy of the construction process, technical solutions or favourable conditions, originality and lawful state aid, and the authority also asks for written justification of compliance with environmental, social and labour law obligations including welfare, wages and social security; unless the documents provide otherwise the article does not apply to the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication for supplies or services below the EU threshold or works below EUR 500,000","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5a24c18fa7385dedfed53476","quote":"abnormaal laag of hoog lijken, voert de aanbestedende overheid een"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"§ 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"overheid de inschrijver om de nodige schriftelijke verantwoording over"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"de samenstelling van de abnormaal geachte prijs of kost te verstrekken"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"onderhandelingsprocedure zonder voorafgaande bekendmaking, kan"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"in een kortere termijn voorzien."},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"De inschrijver draagt de bewijslast van de verzending van de"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"1° de doelmatigheid van het bouwproces, van het productieproces"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-09a6a6b0461c84ae4c73a773","quote":"2° de gekozen technische oplossingen of de uitzonderlijk gunstige"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"schriftelijke verantwoordingen over te maken inzake de eerbiediging"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"milieurecht, met inbegrip van de verplichtingen die van toepassing zijn"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"op het vlak van welzijn, lonen en sociale zekerheid."},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2739fe79039ae3954330dc69","quote":"§ 6. Behoudens andersluidende bepaling in de opdrachtdocumenten"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2739fe79039ae3954330dc69","quote":"is het onderhavige artikel niet toepasselijk op de mededingingsproce-"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2739fe79039ae3954330dc69","quote":"geraamde waarde lager is dan 500.000 euro."},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e19","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf"},{"id":"e20","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"dagen worden ingekort."},{"id":"e21","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0c2f586908b881f0bf2c4cd6","quote":"verantwoordingen te vragen voor prijzen voor verwaarloosbare posten."},{"id":"e22","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer whose price or cost the contracting authority considers abnormally low or high.","evidenceIds":["e1","e3"]},"action":{"text":"Provides the written justification of the composition of the price or cost, and of compliance with environmental, social and labour law obligations, when asked, and is able to prove it sent the justification.","evidenceIds":["e2","e3","e4","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"The authority's price or cost examination shows prices or costs that seem abnormally low or high.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, the article does not apply to the listed negotiated procedures for supplies or services below the EU publication threshold or works below EUR 500,000.","evidenceIds":["e14","e15","e16"]},{"text":"In the negotiated procedure without prior publication the documents may set a shorter period by an expressly reasoned clause.","evidenceIds":["e6","e7"]},{"text":"Where the contracting authority questions the tenderer again, which it does in writing, the twelve-day period may be shortened.","evidenceIds":["e19","e20"]},{"text":"The contracting authority is not obliged to ask for justification of prices for negligible items.","evidenceIds":["e21"]}],"timing":[{"text":"Twelve days, unless the invitation sets a longer period.","evidenceIds":["e5"]},{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e17","e18"]}],"quantities":[{"text":"EUR 500,000 estimated value for works contracts in the § 6 exception.","evidenceIds":["e16"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 36 § 2 and the § 6 exception read the same in passages p-192d808ca745b0c4706b5b08 and p-552e2b0f3068709d0ce9e77e; the consolidation also shows art. 36 provisions on notifying the competition authority, the Social Intelligence and Investigation Service or the European Commission when an offer is rejected, which are not covered here. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Art. 36 §§ 3 to 5 (assessment of the justification, rejection of the tender as substantially irregular where a non-negligible item or the total is abnormal, the special rule for works tenders that deviate from the average, and notifications) were read as context and are not claimed here.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e22"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07

- inputSha256: `6e8748f00a428d20c3ff1988274a6f1407f66e0b7b206e64fd9322a8b6573207`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-cbf922c2045ded7e6d6817dc (context), flemish-lez-annex-gazette-2017-05-09/p-d60e06081e473f398427c76d (cited), flemish-lez-annex-gazette-2017-05-09/p-36642f1a8210bc9dd6dc06b3 (cited), flemish-lez-annex-gazette-2017-05-09/p-e39928ee6b3f46ff69625d9e (cited), flemish-lez-annex-gazette-2017-05-09/p-49364c6f33dc6e241634c6d9 (cited), flemish-lez-annex-gazette-2017-05-09/p-d8024e1f5bab4b8dfd02c109 (cited), flemish-lez-annex-gazette-2017-05-09/p-a67a6466945163eaf69864b4 (cited), flemish-lez-annex-gazette-2017-05-09/p-e6d7a51edcc3fa4369de8802 (cited), flemish-lez-annex-gazette-2017-05-09/p-0301210d17a517658b3ae347 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07","kind":"obligation","title":"Public contracts, electronic signature of tenders through the submission report (royal decree of 18 April 2017 on award in the classic sectors, arts. 42 and 43, original 2017 text): in the open procedure and the simplified negotiated procedure with prior publication the tender, its annexes and the ESPD need no individual signature when uploaded to the e-procurement platform but are signed globally by signing the submission report (indieningsrapport); unless the contract documents provide otherwise that report must carry a qualified electronic signature; a change to or withdrawal of a tender after signature needs a new, equally signed submission report stating precisely the object and scope of the change, a withdrawal must be unconditional, and without that signature the change or withdrawal is null by law while the tender itself stands; in the simplified negotiated procedure with prior publication, the competitive procedure with negotiation and the innovation partnership only the reports of the initial and final tender must be signed, and in the negotiated procedure without prior publication the authority specifies whether and how to sign; the rules do not apply to electronic auctions","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d60e06081e473f398427c76d","quote":"making, is de individuele handtekening van de inschrijver niet vereist"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d60e06081e473f398427c76d","quote":"worden op een globale manier ondertekend op het erbij horende"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d60e06081e473f398427c76d","quote":"voorafgaande bekendmaking, moeten alleen de indieningsrapporten"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d60e06081e473f398427c76d","quote":"die betrekking hebben op de initiële offerte en de definitieve offerte"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-36642f1a8210bc9dd6dc06b3","quote":"kandidaat, wat betreft de aanvraag tot deelneming, niet vereist. Dit is"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e39928ee6b3f46ff69625d9e","quote":"het innovatiepartnerschap, moeten evenwel alleen de indieningsrap-"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d8024e1f5bab4b8dfd02c109","quote":"Art. 43. § 1. Behoudens andersluidende bepaling in de opdrachtdo-"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d8024e1f5bab4b8dfd02c109","quote":"cumenten, moet het in artikel 42 bedoelde indieningsrapport onderte-"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d8024e1f5bab4b8dfd02c109","quote":"kend worden door middel van een gekwalificeerde elektronische"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a67a6466945163eaf69864b4","quote":"van de offerte, wordt een nieuw indieningsrapport opgemaakt dat"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a67a6466945163eaf69864b4","quote":"Het voorwerp en de draagwijdte van de wijzigingen moeten"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a67a6466945163eaf69864b4","quote":"De intrekking moet onvoorwaardelijk zijn."},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a67a6466945163eaf69864b4","quote":"rechtswege de nietigheid van de wijziging of intrekking met zich mee."},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a67a6466945163eaf69864b4","quote":"Deze nietigheid slaat slechts op de wijzigingen of de intrekking en niet"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e6d7a51edcc3fa4369de8802","quote":"§ 3. Dit artikel is niet van toepassing op elektronische veiling,"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-49364c6f33dc6e241634c6d9","quote":"§ 3. In geval van een onderhandelingsprocedure zonder vooraf-"},{"id":"e19","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-49364c6f33dc6e241634c6d9","quote":"gaande bekendmaking, preciseert de aanbestedende overheid of een"},{"id":"e20","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-49364c6f33dc6e241634c6d9","quote":"handtekening vereist is, het type van handtekening, alsook de te"},{"id":"e21","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer or candidate submitting through the electronic procurement platform.","evidenceIds":["e1","e5"]},"action":{"text":"Signs the submission report, which globally signs the uploaded tender, annexes and ESPD, with a qualified electronic signature, and signs a new submission report for any later change or withdrawal.","evidenceIds":["e1","e2","e7","e8","e9","e10"]},"conditions":[{"text":"A qualified electronic signature is required unless the contract documents provide otherwise.","evidenceIds":["e7","e8","e9"]},{"text":"Changes after signature must state their object and scope precisely; a withdrawal must be unconditional.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"In the simplified negotiated procedure with prior publication, the competitive procedure with negotiation and the innovation partnership, only the submission reports of the initial and final tender must be signed.","evidenceIds":["e3","e4","e6"]},{"text":"Article 43 does not apply to electronic auctions.","evidenceIds":["e15"]},{"text":"In the negotiated procedure without prior publication the contracting authority specifies whether a signature is required, the type of signature and the documents to sign (art. 42 § 3).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e16","e17"]}],"quantities":[{"text":"An unsigned report for a change or withdrawal makes only that change or withdrawal null, not the tender.","evidenceIds":["e13","e14"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): arts. 42 §§ 1-2 and 43 read the same in passages p-a45b6c5197432dda2f1bfa26 and p-7e1eff995420e17f4edc2de4; art. 42 § 3 (in the negotiated procedure without prior publication the contracting authority specifies whether and how documents are signed) is in the 2017 text as well, passage p-49364c6f33dc6e241634c6d9, where a line break splits 'vooraf-gaande'; it is now quoted. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e21"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts. Electronic platforms became compulsory in stages (art. 132: up to 1 January 2020); before that the signing rule applied only where a platform was used."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561

- inputSha256: `6f8b184a1789fb5633c37f644450c055d9f1fe3a6d8f782734d6558c86c3b962`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-7117402a9f57ed2dbc9bba2a (context), flemish-lez-annex-gazette-2017-05-09/p-ea09b41830c5252fc7f75080 (cited), flemish-lez-annex-gazette-2017-05-09/p-379eca751aab85c6a8155cb4 (cited), flemish-lez-annex-gazette-2017-05-09/p-7ae819b931ad93c189726700 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-bcb88c2d59e42c4ac86a0bca (context), public-procurement-award-royal-decree-2017-04-18/p-73d7ba13df13a0bc2e96fc1e (cited), public-procurement-award-royal-decree-2017-04-18/p-5f9485a3b41c75bc72a8d808 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561","kind":"obligation","title":"Public supply and services contracts, what tender prices include (royal decree of 18 April 2017 on award in the classic sectors, art. 32 §§ 2-3, original 2017 text): unless the contract documents provide otherwise, supply prices include packaging (unless it stays the supplier's property), loading, transport, insurance and customs clearance, unloading, unpacking and placing at the delivery point (if the documents state the exact place and access), documentation, assembly and commissioning and training for use; services prices include administration and secretariat, travel, transport and insurance, documentation, delivery of documents, packaging, training for use and, where applicable, the safety and health measures imposed by law","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"§ 2. Behoudens andersluidende bepaling in de opdrachtdocumenten"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"opdrachten voor leveringen, alle kosten, metingen en prestaties die"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"1° de verpakkingen, behalve wanneer ze eigendom blijven van de"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"2° het lossen, uitpakken en stapelen op de plaats van levering, op"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"voorwaarde dat de opdrachtdocumenten de juiste plaats van levering"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"4° het monteren en het bedrijfsklaar maken;"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ea09b41830c5252fc7f75080","quote":"5° de voor het gebruik noodzakelijke vorming."},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"§ 3. Behoudens andersluidende bepaling in de opdrachtdocumenten"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"opdracht voor diensten, alle kosten, metingen en prestaties die inherent"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"1° de administratie en het secretariaat;"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"2° de verplaatsing, het vervoer en de verzekering;"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"7° in voorkomend geval, de maatregelen die door de wetgeving"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-379eca751aab85c6a8155cb4","quote":"inzake de veiligheid en de gezondheid van de werknemers worden"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-73d7ba13df13a0bc2e96fc1e","quote":"(1)<KB 2018-04-15/01, art. 32, 003; Inwerkingtreding : 28-04-2018>"}],"actor":{"text":"Tenderer for a public supply or services contract.","evidenceIds":["e2","e9"]},"action":{"text":"Includes in its unit and lump-sum prices all costs and what the 2017 Dutch text calls 'metingen en prestaties' (now 'maatregelen en lasten', measures and charges) inherent in performance, notably those listed for supplies (packaging, transport, unloading and placing, assembly and commissioning, training) and for services (administration, travel and transport, insurance, training, safety and health measures).","evidenceIds":["e2","e3","e4","e6","e7","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Applies unless the contract documents provide otherwise.","evidenceIds":["e1","e8"]},{"text":"Unloading, unpacking and placing at the delivery point are included on condition that the contract documents state the exact place of delivery and the access.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Packaging that remains the property of the tenderer is not included.","evidenceIds":["e3"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e14","e15"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 32 §§ 2 and 3 read the same in passage p-bcb88c2d59e42c4ac86a0bca except for one phrase: the 2017 Dutch text quoted here says 'alle kosten, metingen en prestaties' (the French 'tous les frais, mesures et impositions'), and the consolidation marks an amendment to 'alle kosten, maatregelen en lasten' in both paragraphs, the wording § 1 already had in 2017. The lists of included items are the same. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e16"],"note":"The latest change of art. 32 of the royal decree of 18 April 2017 on the award of public contracts is the wording 'maatregelen en lasten' in §§ 2 and 3, from art. 32 of the royal decree of 15 April 2018 according to the Justel footnote. A nearly identical wording applied from 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e489909a-8156-41e2-92ce-6751b24e87be

- inputSha256: `ca07bbcc9330a56a4a731dd1c361951772c70492d87a1b3a1f1f577c6a9690e7`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e6d7a51edcc3fa4369de8802 (context), flemish-lez-annex-gazette-2017-05-09/p-0301210d17a517658b3ae347 (cited), flemish-lez-annex-gazette-2017-05-09/p-12c7fb09e2b81de2b392dd10 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-7e1eff995420e17f4edc2de4 (context), public-procurement-award-royal-decree-2017-04-18/p-f83a5ffc4f008b41a1c90a60 (cited), public-procurement-award-royal-decree-2017-04-18/p-c1c6268f7de6dbcc907edb18 (context), public-procurement-award-royal-decree-2017-04-18/p-c8751efddf98a2ae60a79ee7 (context), public-procurement-award-royal-decree-2017-04-18/p-b5c0e98fdb7893931b1a52a4 (cited), public-procurement-award-royal-decree-2017-04-18/p-a45b6c5197432dda2f1bfa26 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e489909a-8156-41e2-92ce-6751b24e87be","kind":"obligation","title":"Public contracts, joint and several liability of a group of economic operators (royal decree of 18 April 2017 on award in the classic sectors, art. 44 § 1, second paragraph, second sentence, and third paragraph): where a group (combinatie) of economic operators submits the tender, its participants are jointly and severally liable, except an architect in a group that also includes a contractor; the provision stands in chapter 7, which art. 41 applies to procedures using the electronic platforms of art. 14 § 7 of the Act of 17 June 2016; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"Het eerste lid is van toepassing op elke deelnemer aan een"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"combinatie van ondernemers wanneer de offerte wordt neergelegd"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"van toepassing op een architect die zou behoren tot een combinatie"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0301210d17a517658b3ae347","quote":"waarin eveneens een aannemer aanwezig is."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f83a5ffc4f008b41a1c90a60","quote":"Het eerste lid is van toepassing op elke deelnemer aan een combinatie van ondernemers wanneer de offerte wordt neergelegd door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk aansprakelijk."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f83a5ffc4f008b41a1c90a60","quote":"De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet van toepassing op een architect die zou behoren tot een combinatie waarin eveneens een aannemer aanwezig is."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b5c0e98fdb7893931b1a52a4","quote":"is van toepassing bij alle plaatsingsprocedures waarbij gebruik wordt gemaakt van de in artikel 14, "},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e14","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Participants in a group (combinatie) of economic operators that submits a tender, for example construction companies tendering together.","evidenceIds":["e1","e2","e9"]},"action":{"text":"Are jointly and severally liable (hoofdelijk aansprakelijk).","evidenceIds":["e3","e9"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e12"]},{"text":"The tender is submitted by the group; the provision stands in chapter 7 (arts. 41 to 47), which applies to all award procedures in which the electronic platforms of art. 14 § 7 of the Act are used.","evidenceIds":["e1","e2","e11"]}],"exceptions":[{"text":"The joint and several liability does not apply to an architect belonging to a group that also includes a contractor.","evidenceIds":["e4","e5","e6","e10"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so this article does not apply to them (art. 4 § 3).","evidenceIds":["e13","e14"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e7","e8","e15"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026, no amendment marker in arts. 40 to 44): the wording quoted from the 2017 publication is the same as in the consolidation. The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette.","The decree does not say towards whom, for which obligations or for how long the liability runs; whether it extends to the performance of the contract under the general implementing rules (royal decree of 14 January 2013) or the contract documents was not researched. Whether a group outside the chapter 7 scope (for example under the expired transitional arts. 128 and 129) is so liable was not researched. Signature and representation are in lk-46f93450-2161-4571-ae98-b1e7d7436053 and lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act of 17 June 2016 not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Negative scenario: an architect tendering in a group with a building contractor is not jointly and severally liable under this rule; the contractor participants remain so.","LR5 improvement 2026-12-16: split from the compound record lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found combined the art. 40 designation of a representative, the art. 44 § 1 signature rule and the joint and several liability of group members; this record states the joint and several liability with the architect exception, with the Title 2 scope of the Act, the low-value exclusion and the entry into force. Quotations re-checked against the archived 2017 publication and the consolidation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0","evidenceIds":["e3"],"note":"Atomic successor: art. 44 § 1, second paragraph, second sentence, and third paragraph (joint and several liability, architect exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts. The EUR 30,000 limit comes from art. 92 of the Act of 17 June 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1

- inputSha256: `f593c78316a80cefbb6f094b90893f0e27b0d43d79d92abd7a43b737be8fdf2f`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-19706df581ce402624f0b1ac (context), flemish-lez-annex-gazette-2017-05-09/p-033a39c99d4c1cd9ca8deae2 (cited), flemish-lez-annex-gazette-2017-05-09/p-7117402a9f57ed2dbc9bba2a (cited), flemish-lez-annex-gazette-2017-05-09/p-ea09b41830c5252fc7f75080 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1","kind":"obligation","title":"Public works contracts, what tender prices include (royal decree of 18 April 2017 on award in the classic sectors, art. 32 § 1, original 2017 text): unless the contract documents provide otherwise, unit and lump-sum prices of a works contract include all costs, measures and charges inherent in performance, notably the safety and health measures imposed by law, shoring, sheet piling and dewatering against ground collapse, protecting and if needed moving and replacing cables and pipes met during excavation (unless the owners legally bear that), removing soil, rubble, vegetation and rocks or masonry blocks up to half a cubic metre within the excavation, transporting spoil, all general, ancillary and maintenance costs during execution and guarantee period, and all work that by its nature depends on or relates to the described work","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"Art. 32. § 1. Behoudens andersluidende bepaling in de opdrachtdo-"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"de opdrachten voor werken, alle kosten, maatregelen en lasten die"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"1° in voorkomend geval, de maatregelen opgelegd door de regelge-"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"ving inzake veiligheid en gezondheid van de werknemers bij de"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"2° alle werken en leveringen die nodig zijn om de grondafkalvingen"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"zoals stempelingen, beschoeiingen en bemalingen;"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"3° het ongeschonden bewaren en het eventueel verplaatsen en"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"terugplaatsen van kabels en leidingen waarop bij grond-, graaf- of"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"hiervoor niet op de eigenaars van die kabels en leidingen rust;"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-033a39c99d4c1cd9ca8deae2","quote":"4° het verwijderen binnen de grenzen van de grond-, graaf- of"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"het volume een halve kubieke meter niet overschrijdt;"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"5° het vervoeren en wegbrengen van graafspecie hetzij buiten het"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"6° alle algemene, bijkomende en onderhoudskosten gedurende de"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"uitvoerings- en waarborgtermijn."},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"Zijn eveneens inbegrepen in de prijs van de opdracht, alle werkzaam-"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-7117402a9f57ed2dbc9bba2a","quote":"heden die uit hun aard afhangen van of samenhangen met deze die in"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e19","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer for, and contractor of, a public works contract.","evidenceIds":["e2"]},"action":{"text":"Includes in its unit and lump-sum prices all costs, measures and charges inherent in performing the works, among them the listed safety measures, ground support and dewatering, protection of cables and pipes, removal of excavated material, transport of spoil, general and maintenance costs and related work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e10","e12","e13","e14","e15","e16"]},"conditions":[{"text":"Applies unless the contract documents provide otherwise.","evidenceIds":["e1"]}],"exceptions":[{"text":"Protection, moving and replacing of cables and pipes is included only insofar as the legal burden does not rest on their owners.","evidenceIds":["e9"]},{"text":"Rock: unless the documents state the excavation is in rocky ground, only single rock, masonry or concrete blocks of at most half a cubic metre are included.","evidenceIds":["e11"]}],"timing":[{"text":"General, ancillary and maintenance costs are included for the execution period and the guarantee period.","evidenceIds":["e13","e14"]},{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Half a cubic metre per block.","evidenceIds":["e11"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 32 § 1 reads the same in passage p-bcb88c2d59e42c4ac86a0bca. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e19"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e

- inputSha256: `97b35bc16133b8921084be43720d9d466bbd39b29c4e155cfdf7401e00066936`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-457a6acd79b8b23d9632a0ef (context), flemish-lez-annex-gazette-2017-05-09/p-b22c4f417ebb9b93ec036023 (cited), flemish-lez-annex-gazette-2017-05-09/p-ab684ce4056121bc8b8ce5e3 (cited), flemish-lez-annex-gazette-2017-05-09/p-5fef2aae42475087eae9e453 (cited), flemish-lez-annex-gazette-2017-05-09/p-9ae9a77aece34810d33adbd7 (cited), flemish-lez-annex-gazette-2017-05-09/p-83c3ab12dcf276c043059954 (cited), flemish-lez-annex-gazette-2017-05-09/p-d4700640592ffe8ec17bb3ae (context), public-procurement-award-royal-decree-2017-04-18/p-dd1abbbe8eba569f4e9c555b (context), public-procurement-award-royal-decree-2017-04-18/p-1e2472f6449727724a0f92d9 (cited), public-procurement-award-royal-decree-2017-04-18/p-1ba4b37dde6bdfced1c23de8 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e","kind":"obligation","title":"Public tenders, relying on the capacity of other entities such as subcontractors (royal decree of 18 April 2017, art. 73, and Report to the King): a tenderer may rely on other entities' capacity whatever the legal link, but must prove it will actually have their resources, and the Report recommends written proof that they will take an appropriate share of the work; for qualifications or professional experience it may rely on them only if they actually perform the work; the tenderer states which part of the contract relies on third-party capacity and which entities, with a separate ESPD per entity where an ESPD is required; an entity under a mandatory or tax/social-debt exclusion ground or failing the selection criterion must be replaced, failing which the tenderer is not selected; naming the entity does not affect the tenderer's liability","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-b22c4f417ebb9b93ec036023","quote":"cependant apporter au pouvoir adjudicateur la preuve qu’il disposera de"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ab684ce4056121bc8b8ce5e3","quote":"prouve par un écrit qu’il est en mesure de recourir aux services des"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ab684ce4056121bc8b8ce5e3","quote":"d’autres entités que lorsque ces dernières exécutent effectivement les"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5fef2aae42475087eae9e453","quote":"fait appel, le pouvoir adjudicateur doit exiger son remplacement. Par"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5fef2aae42475087eae9e453","quote":"fait appel est demandé, l’absence de remplacement donne lieu à la"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ae9a77aece34810d33adbd7","quote":"1° d’indiquer la part du marché pour laquelle il fait appel à la"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ae9a77aece34810d33adbd7","quote":"2° d’identifier l’entité à laquelle il est fait appel."},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-83c3ab12dcf276c043059954","quote":"fournir son DUME ainsi qu’un DUME distinct contenant les informa-"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"ongeacht de juridische aard van zijn band met die entiteiten"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"A candidate or tenderer (for example a construction company) that relies on the capacity of subcontractors or other entities to meet selection criteria.","evidenceIds":["e1","e10"]},"action":{"text":"Prove that the resources of the other entities will actually be available, state the share of the contract and identify the entities, file a separate ESPD per entity where required, and replace an entity if the authority demands it.","evidenceIds":["e1","e2","e4","e6","e7","e8"]},"conditions":[{"text":"For educational and professional qualifications or relevant professional experience, reliance is allowed only if the other entity actually performs the works or services concerned.","evidenceIds":["e3"]},{"text":"Replacement is mandatory for an entity under a mandatory exclusion ground or a tax/social-debt exclusion ground, or failing the selection criterion; not replacing it leads to non-selection.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Naming the entities does not affect the tenderer's own liability.","evidenceIds":["e9"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passages p-b22c4f417ebb9b93ec036023, p-ab684ce4056121bc8b8ce5e3, p-5fef2aae42475087eae9e453, p-9ae9a77aece34810d33adbd7, p-83c3ab12dcf276c043059954; operative text p-1e2472f6449727724a0f92d9. The separate ESPD applies at least for contracts for which an ESPD must be completed (see lk-2af511a5)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e11"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2

- inputSha256: `64c8c5760d0e69eee1c19fcfa0a328a59eef6f5f20357944165c71a14c2cdee2`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-3ab7955e842b6ea0ebe994ec (cited), flemish-lez-annex-gazette-2017-05-09/p-3ba1bca38735eacaa8a3eecc (cited), flemish-lez-annex-gazette-2017-05-09/p-11cdc574b61bbf80c622841f (cited), flemish-lez-annex-gazette-2017-05-09/p-a6f7cbcec8421c8fdc626118 (context), public-procurement-award-royal-decree-2017-04-18/p-d9f5a5b765ecb7394c2e5e14 (context), public-procurement-award-royal-decree-2017-04-18/p-f36d9c0f56e935158f68afe9 (cited), public-procurement-award-royal-decree-2017-04-18/p-090569e22b364bda5a499fc2 (context), flemish-lez-annex-gazette-2017-05-09/p-b79e558547c053d3de6a8e02 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2","kind":"threshold","title":"Public tenders, bill of quantities corrections by the tenderer (royal decree of 18 April 2017, art. 79, and Report to the King): the tenderer fills in the summary bill of quantities or inventory and corrects errors in lump-sum quantities (now without needing express permission) and omissions; errors in presumed quantities may be corrected only where the contract documents allow it, also for works, and only if the correction is at least ten percent up or down of the item quantity; corrections are justified in a note attached to the tender, but a missing note is not a substantial irregularity","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3ba1bca38735eacaa8a3eecc","quote":"est dès lors permise même si les documents du marché n’en font pas"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3ba1bca38735eacaa8a3eecc","quote":"soient autorisées dans les documents du marché et ce, également pour"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3ba1bca38735eacaa8a3eecc","quote":"que la correction en plus ou en moins atteigne au moins dix pour cent"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-11cdc574b61bbf80c622841f","quote":"constitue pas une irrégularité substantielle. A défaut de note justifica-"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f36d9c0f56e935158f68afe9","quote":"op voorwaarde dat de voorgestelde verbetering minstens tien percent in meer of in min van de hoeveelheid van de post in kwestie bedraagt"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-f36d9c0f56e935158f68afe9","quote":"Hij voegt bij zijn offerte een nota ter verantwoording van deze verbeteringen."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3ab7955e842b6ea0ebe994ec","quote":"Le paragraphe 2 traite de la correction par le soumissionnaire de"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderers for works contracts with a summary bill of quantities (samenvattende opmeting) or inventory.","evidenceIds":["e7"]},"action":{"text":"Correct errors in lump-sum quantities and omissions, correct presumed quantities only where allowed and the change is at least ten percent, and attach a justification note.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"conditions":[{"text":"Correction of presumed quantities must be allowed by the contract documents, also for works.","evidenceIds":["e2"]}],"exceptions":[{"text":"Failing to attach the justification note is not a substantial irregularity; the authority may ask for justification or disregard an unverifiable correction.","evidenceIds":["e4"]}],"quantities":[{"text":"At least ten percent of the item quantity, up or down (previously 25 %).","evidenceIds":["e3","e5"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passages p-3ab7955e842b6ea0ebe994ec, p-3ba1bca38735eacaa8a3eecc, p-11cdc574b61bbf80c622841f; operative text p-f36d9c0f56e935158f68afe9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e8"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442

- inputSha256: `9286d74152fe8c95dd2f3db564b5430a89132721827495be2ec1f5b04ff2307e`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-88f2fc01995b0e113c286e84 (context), flemish-lez-annex-gazette-2017-05-09/p-4805d187b001b0e2ec68406f (cited), flemish-lez-annex-gazette-2017-05-09/p-cbf922c2045ded7e6d6817dc (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-8275e343a24204ee65edf0b4 (context), public-procurement-award-royal-decree-2017-04-18/p-c8751efddf98a2ae60a79ee7 (cited), public-procurement-award-royal-decree-2017-04-18/p-b5c0e98fdb7893931b1a52a4 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442","kind":"obligation","title":"Public contracts, group of economic operators designates its representative (royal decree of 18 April 2017 on award in the classic sectors, art. 40): the participants in a group (combinatie) of economic operators must designate the participant who will represent the group towards the contracting authority; where the ESPD must be completed, this designation is entered in its part II.B; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4805d187b001b0e2ec68406f","quote":"Art. 40. De deelnemers aan een combinatie van ondernemers zijn"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4805d187b001b0e2ec68406f","quote":"gehouden tot het aanduiden van diegene onder hen die de combinatie"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4805d187b001b0e2ec68406f","quote":"zal vertegenwoordigen ten opzichte van de aanbestedende overheid."},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4805d187b001b0e2ec68406f","quote":"Wanneer het UEA moet worden ingevuld is deze vermelding opgeno-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4805d187b001b0e2ec68406f","quote":"men in het deel II.B van het UEA."},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-c8751efddf98a2ae60a79ee7","quote":"De deelnemers aan een combinatie van ondernemers zijn gehouden tot het aanduiden van diegene onder hen die de combinatie zal vertegenwoordigen ten opzichte van de aanbestedende overheid."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Participants in a group (combinatie) of economic operators, for example construction companies tendering together, taking part in a procurement procedure.","evidenceIds":["e1","e8"]},"action":{"text":"Designate the participant who will represent the group towards the contracting authority.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e9"]},{"text":"Where the ESPD (UEA) must be completed, the designation is entered in its part II.B.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so this article does not apply to them (art. 4 § 3).","evidenceIds":["e10","e11"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e6","e7","e12"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026, no amendment marker in arts. 40 to 44): the wording quoted from the 2017 publication is the same as in the consolidation. The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette.","Scope: art. 40 stands in Title 1, chapter 6 of the decree (the ESPD and the implicit sworn statement) and applies in all award procedures within Title 2 of the Act; art. 4 § 2 (social and other specific services) and § 4 (lawyers) are not relevant to works. The decree states no consequence of a missing designation; whether it is an irregularity was not researched. Signature and liability of group participants are in lk-46f93450-2161-4571-ae98-b1e7d7436053 and lk-e489909a-8156-41e2-92ce-6751b24e87be.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act of 17 June 2016 not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","Negative scenario: a construction company tendering alone is not bound by this rule; nor are partners in a contract below EUR 30,000 (art. 4 § 3).","LR5 improvement 2026-12-16: split from the compound record lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found combined the art. 40 designation of a representative, the art. 44 § 1 signature rule and the joint and several liability of group members; this record states art. 40, with the Title 2 scope of the Act, the low-value exclusion and the entry into force. Quotations re-checked against the archived 2017 publication and the consolidation.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8caeeb73-5f58-47b5-babf-2ba5eab45ae0","evidenceIds":["e1"],"note":"Atomic successor: art. 40 (designation of the group's representative)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts. The EUR 30,000 limit comes from art. 92 of the Act of 17 June 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0336978c-ec5a-4f14-8f14-d83dcb530332

- inputSha256: `8a052c153a6a31103cb110e55d03ea054a514f504d3a68303230205c4a30c61c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1a9578bb24cdca5cb7a4eb6e (context), flemish-vlarem-ii-1995/p-86de77c570fa47688dc2326d (cited), flemish-vlarem-ii-1995/p-58ad85b3ac3610b519ef8cfa (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (context), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0336978c-ec5a-4f14-8f14-d83dcb530332","kind":"obligation","title":"VLAREM II art. 5.17.4.3.4, first to third paragraphs (version from 1 January 2025), above-ground fixed tanks for dangerous liquids (rubric 17, subsection 5.17.4.3): before placement the tank and foundations are checked against the decree, and after installation but before use the tank, pipes and fittings, overfill warning or protection, fire-fighting equipment and, where present, leak detection, bund, liquid-tight track, hydrocarbon separator or collection system and vapour recovery are checked, under the supervision of an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of group 2 dangerous liquids for heating buildings, a recognised fuel-oil technician","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:\n1° de houder;\n2° de leidingen en het toebehoren;\n3° het overvulwaarschuwings- of overvulbeveiligingssysteem;\n4° de brandbestrijdingsmiddelen;\n5° in voorkomend geval, het lekdetectiesysteem;\n6° in voorkomend geval, de inkuiping;\n7° in voorkomend geval, de vloeistofdichte piste;\n8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;\n9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator placing an above-ground fixed tank for dangerous liquids in a rubric 17 installation (the paragraphs are passive; the operator is the addressee by context); the checks are supervised by an environmental expert in the discipline of tanks for gases or dangerous substances, a competent expert or, for storage of group 2 dangerous liquids for heating buildings, a recognised fuel-oil technician.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Have the tank and its foundations checked against the decree before placement, and have the listed items checked after installation but before the tank is used.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground tanks.","evidenceIds":["e6","e5"]},{"text":"Items checked before use: the tank; pipes and fittings; overfill warning or overfill protection system; fire-fighting equipment; where present, the leak-detection system, the bund, liquid-tight track, hydrocarbon separator or collection system and vapour-recovery facilities.","evidenceIds":["e3"]},{"text":"Supervision: an environmental expert in the discipline of tanks for gases or dangerous substances, or a competent expert; for storage of group 2 dangerous liquids intended for heating buildings, also a recognised fuel-oil technician.","evidenceIds":["e4"]},{"text":"Replacement of an existing tank: the new tank meets all requirements of the chapter except the separation distances (art. 5.17.4.3.19 § 6, tanks existing under §§ 1 and 2), or except the distance and prohibition rules and separation distances (art. 5.17.4.3.20 § 2, tanks classified in rubric 17.2 or 17.3 only from 1 June 2015); the checks therefore apply to a replacement tank.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Before placement; and after installation but before first use. Article version from 1 January 2025.","evidenceIds":["e1","e2","e3"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); art. 5.17.4.3.4 is shown only in the version from 1 January 2025 with no end date; later amendments and the authentic Gazette text were not verified. The environmental permit may set other or additional conditions.","Existing tanks: art. 5.17.4.3.19 (existing tanks of groups 1 to 3, construction and installation rules not applicable under § 3; version from 6 December 2026 in the archive) and art. 5.17.4.3.20 (tanks classified in rubric 17.2 or 17.3 only from 1 June 2015) set the transitional regime; this article concerns placing and commissioning a tank, and those articles set no separate commissioning check for an existing tank.","Which regime applies to a depot tank follows from art. 1.1.2 and the product's CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the certificate and label after checks are in arts. 5.17.4.3.17 and 5.17.4.3.18 (lk-9ade937a-2bd6-4335-a24d-b09763fd62d7, split).","For Flie: the date of the commissioning check and the supervising person's certificate could be kept as office documents; Flie does not certify anything.","LR5 improvement 2026-12-15: split from the compound record lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of two articles (art. 5.6.1.3.4 for rubric 6.4 and art. 5.17.4.3.4 for rubric 17), which differ in wording; this record states only the commissioning checks of art. 5.17.4.3.4 for dangerous liquids, where leak detection is checked only where present and the fuel-oil technician route covers group 2 liquids for heating. The section scope article and the replacement rules for existing tanks were added from the binding text; the operator's duty to give access to the permit is a separate successor.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1","evidenceIds":["e2","e3","e4"],"note":"Rubric 17 checks part of the compound record. e1, e2, e3, e4, e5 repeat the original's e6, e7, e8, e9, e12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e9","e7"],"note":"Latest start among the parts the record relies on: the rule on existing tanks, art. 5.17.4.3.19, is quoted in its version from 6 December 2026. VLAREM II art. 5.17.4.3.4 itself has stood in this wording since 1 January 2025, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c

- inputSha256: `08503f84fa987accaa83f657305927fe68e40b3777e0907909a80f55abdf79d5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7092cbc74343af72c257c494 (context), flemish-vlarem-ii-1995/p-57bd58de6c89a0dc0bd54b02 (cited), flemish-vlarem-ii-1995/p-e62d95ccffd0aba44f67e897 (context), flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (cited), flemish-vlarem-ii-1995/p-c9ed5dd257ba3d9fa7a8bb6b (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c","kind":"obligation","title":"VLAREM II art. 5.17.4.3.2 § 2 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): all metal parts of fixed tanks for group 1 dangerous liquids (flammable liquids of CLP hazard category 1, 2 or 3 with a flash point below 55 °C), including a floating roof, are brought to equipotential; whether the existing-tank exemption of art. 5.17.4.3.19 § 3 covers this bonding rule is not settled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57bd58de6c89a0dc0bd54b02","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.2. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d11404f59a251fa2544769c6","versionStart":"2015-06-01","quote":"§2. Alle metalen gedeelten van de houders, bestemd voor de opslag van gevaarlijke vloeistoffen van groep 1, het vlottend dak van de houders inbegrepen, worden op equipotentiaal gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores group 1 dangerous liquids in above-ground fixed tanks.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Brings all metal parts of the tank, including any floating roof, to equipotential.","evidenceIds":["e2"]},"conditions":[{"text":"Group 1 dangerous liquids are flammable liquids of hazard category 1, 2 and 3 under the CLP Regulation with a flash point below 55 °C (art. 1.1.2, version from 12 December 2026).","evidenceIds":["e5"]}],"exceptions":[{"text":"Existing group 1 tanks (art. 5.17.4.3.19 § 1: permitted on 1 January 1993 or with a renewal pending then, in use on 1 September 1991 without ARAB classification, or notified before 1 July 1993): the section's provisions on the construction and installation method of the tanks do not apply (§ 3). Reading, not settled by the text: equipotential bonding may be a rule on the installation method and so be covered. A replacement tank meets all provisions of the chapter except the separation distances (§ 6).","evidenceIds":["e6","e7","e8"]},{"text":"Newly classified tanks: for above-ground tanks holding substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); a replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2). Reading, not settled: bonding may fall under the disapplied construction and installation rules.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.2 § 2 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026 and art. 5.17.4.3.20 in its version from 23 February 2017. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given tank is classified, and in which class, is not established here.","Related electrical and explosion-protection rules elsewhere in section 5.17.4 were not read for this record.","For Flie: a depot tank record could carry this rule as advice and keep the expert certificates the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-4d5b82ac-534d-4181-af60-a68009b434b2, which joined art. 5.17.4.3.2 and art. 5.17.4.3.6 with two actors and left the existing-tank rules of art. 5.17.4.3.19 out of its exceptions; this record states only art. 5.17.4.3.2 § 2, with the transitional rules for existing and newly classified tanks. The original keeps its text and history.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d5b82ac-534d-4181-af60-a68009b434b2","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e1","e11","e5"],"note":"Latest start among the parts the record relies on: the definition quoted from art. 1.1.2 stands in its version from 12 December 2026, and the rule on existing tanks, art. 5.17.4.3.19, in its version from 6 December 2026. VLAREM II art. 5.17.4.3.2 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac

- inputSha256: `a22c7462a805e5b960b31d1abc9819193af9ad3fde33e5afe58883c5259fa420`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (context), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (cited), flemish-vlarem-ii-1995/p-99410550b1163d0829f676d5 (context), flemish-vlarem-ii-1995/p-f809e4d717a0251868026453 (cited), flemish-vlarem-ii-1995/p-1a9578bb24cdca5cb7a4eb6e (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac","kind":"prohibition","title":"VLAREM II art. 5.17.4.3.1 § 2, second paragraph (above-ground stores of dangerous liquids, version from 1 January 2025): stores of group 1 dangerous liquids in portable containers may not be set up in basement floors; the text names no permit exception, and whether the transitional rules for existing tanks (art. 5.17.4.3.19) and newly classified tanks (art. 5.17.4.3.20), written for 'houders' (tanks), reach a store of portable containers is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8d0bf10539dc2ec82eda533","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f809e4d717a0251868026453","versionStart":"2025-01-01","quote":"Het is verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan te leggen in kelderverdiepingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"Operator of a classified store of group 1 dangerous liquids in portable containers.","evidenceIds":["e2","e4"]},"action":{"text":"Does not set up a store of group 1 dangerous liquids in portable containers (verplaatsbare recipiënten) in a basement floor (kelderverdieping).","evidenceIds":["e2"]},"conditions":[{"text":"Group 1 dangerous liquids are flammable liquids of hazard category 1, 2 and 3 under the CLP Regulation with a flash point below 55 °C (art. 1.1.2, version from 12 December 2026). Which product is group 1 follows its CLP classification and flash point.","evidenceIds":["e3"]},{"text":"Section 5.17.4 applies to the installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1), within subsection 5.17.4.3 on storage of dangerous liquids in above-ground tanks; short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree, unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Not settled: art. 5.17.4.3.19 § 3 disapplies the distance and prohibition rules for existing tanks ('houders'), which § 1 defines by permit, use or notification dates (including gasoil or heating-oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995), and art. 5.17.4.3.20 § 1 disapplies them for above-ground tanks newly classified in rubric 17.2 or 17.3 from 1 June 2015, while § 4 makes such tanks outside a tank park meet art. 5.17.4.3.1 by 1 June 2020 unless the permit says otherwise. This paragraph concerns portable containers (verplaatsbare recipiënten), not tanks; whether those transitional rules reach a basement store of portable containers is not settled by the text and stays unknown.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still shows the quoted versions with no later or future version; art. 5.17.4.3.19 is quoted in its version from 6 December 2026, art. 5.17.4.3.20 in its version from 23 February 2017 and art. 1.1.2 in its versions from 12 December 2026 (archived separately). The amending decrees in the Belgian Official Gazette were not read.","Section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); short-term storage linked to transport, including loading and unloading, is excluded unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage (art. 5.17.4.1.2 § 2). Subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given store is classified, and in which class, was not verified.","Unlike the fixed-tank ban in the first paragraph (lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a), this paragraph names no exception in the environmental permit; none is asserted here.","Relevant to a contractor's depot or workshop layout (e.g. jerrycans of petrol for small machines); other provisions on storage in portable containers were not examined for this record.","For Flie: a depot or workshop record could carry this rule as advice; Flie must not classify a product's group, decide whether a tank is 'existing' or 'newly classified', or block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-639f2579-f4a1-4a6c-8e50-935d48f454ac compound (two prohibitions of art. 5.17.4.3.1 § 2 with different objects and exception regimes) and its newly-classified-tank exemption wrong for tanks outside a tank park (art. 5.17.4.3.20 § 4). This successor states one prohibition with the section scope, its exclusions and the transitional rules; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-639f2579-f4a1-4a6c-8e50-935d48f454ac","evidenceIds":["e1","e2"],"note":"Successor of the compound predecessor for the portable-container basement ban, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e1","e11","e3"],"note":"Latest start among the parts the record relies on: the definition quoted from art. 1.1.2 stands in its version from 12 December 2026, and the rule on existing tanks, art. 5.17.4.3.19, in its version from 6 December 2026. VLAREM II art. 5.17.4.3.1 itself has stood in this wording since 1 January 2025, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1bde7f94-4577-4f89-83b7-68769142d845

- inputSha256: `f63ef22e3eaea2de2b49252602d2e9962dc5f4d6a2d0a3c0d2948fdfda81998f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (context), flemish-vlarem-ii-1995/p-77bb25f05e5556b37ad3644c (cited), flemish-vlarem-ii-1995/p-e0fc41042f289e9b6cc62c2b (context), flemish-vlarem-ii-1995/p-19c33a7693cedd7fb89de47d (cited), flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-787889894b7e882c81664931 (context), flemish-vlarem-ii-1995/p-8e10d44fe97ae6b4ad961648 (cited), flemish-vlarem-ii-1995/p-208db21550fbfa9cd702403b (context), flemish-industrial-emissions-decree-2026-10-01/p-49d53191dccdae7fa7027151 (context), flemish-industrial-emissions-decree-2026-10-01/p-d236574b34ed7305239333dd (cited), flemish-industrial-emissions-decree-2026-10-01/p-b8a7618044f530a947146eec (context), flemish-industrial-emissions-decree-2026-10-01/p-95dd417bfc112566aac2abbb (context), flemish-industrial-emissions-decree-2026-10-01/p-0b38ace441c1329b577b77a9 (cited), flemish-industrial-emissions-decree-2026-10-01/p-4570b75ce20a367b3bf6f4f7 (context), flemish-vlarem-ii-1995/p-2d73abee04813caf6198ec99 (context), flemish-vlarem-ii-1995/p-a7f34f85cb4f973eccddc3b3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1bde7f94-4577-4f89-83b7-68769142d845","kind":"obligation","title":"VLAREM II art. 4.1.9.2.3 § 2 (version from 3 November 2026): the environmental coordinator of a class 1 or class 2 installation marked A or B in column 5 of the classification list advises on every planned investment that can be environmentally relevant; the advice is sought in good time and put before the body that takes the decision, and the coordinator is heard at his request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77bb25f05e5556b37ad3644c","versionStart":"2026-11-03","quote":"Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19c33a7693cedd7fb89de47d","versionStart":"2026-11-03","quote":"De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.\nDe exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e10d44fe97ae6b4ad961648","versionStart":"2026-11-03","quote":"De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e10d44fe97ae6b4ad961648","versionStart":"2026-11-03","quote":"Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord."},{"id":"e5","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-d236574b34ed7305239333dd","quote":"wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-industrial-emissions-decree-2026-10-01","passageId":"p-0b38ace441c1329b577b77a9","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7f34f85cb4f973eccddc3b3","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.3. (vanaf 2026-11-03)"}],"actor":{"text":"The environmental coordinator whom the operator of a first- or second-class installation or activity marked A or B in column 5 of the classification list appoints; the second paragraph is passive and does not name who seeks the advice.","evidenceIds":["e1","e2"]},"action":{"text":"Gives advice on every planned investment that can be environmentally relevant; the advice is sought in good time and submitted to the body that takes the decision, and the coordinator is heard at his request.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The installation or activity is of the first or second class and marked A or B in column 5 of the classification list, so that a coordinator is appointed (art. 4.1.9.1.1 and art. 4.1.9.2.1 § 1).","evidenceIds":["e1","e2"]},{"text":"The planned investment can be relevant from an environmental point of view.","evidenceIds":["e3"]}],"timing":[{"text":"Section 4.1.9 in this wording applies from 3 November 2026 (decree of 1 October 2026, replacing section 4.1.9).","evidenceIds":["e5","e6"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data: the cited articles carry a version from 3 November 2026 with no end date, enacted by art. 15 of the Flemish government decree of 1 October 2026 on industrial emissions (in force 3 November 2026), which replaced section 4.1.9. The authentic Official Gazette text was not compared beyond the archived copies; force on 11 December 2026 was not re-verified.","The other parts of art. 4.1.9.2.3 are stated elsewhere: the tasks and the quarterly own check (§ 1) in lk-5ac71299-6e0b-4c6e-930e-5a045d314341 and the annual report (§ 3) in lk-8af59d96-0650-48cf-8368-a91e046d33e5; the operator's support and the coordinator's protection (DABM arts. 3.2.4 and 3.2.5) in lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be. 'Good time' is not defined.","Negative scenario: an investment with no possible environmental relevance needs no coordinator advice under this paragraph; an operator of an installation not marked A or B appoints no coordinator under art. 4.1.9.2.1 unless another rule or the permit requires one.","For a Flemish construction company with a classified depot that must appoint a coordinator: a purchase approval flow for machines or depot works could prompt the office to ask for the coordinator's advice; Flie does not judge relevance.","LR5 improvement 2026-12-11: split from lk-a5644624-215d-4807-9741-623cc4e49322 (investment advice only), adding the second paragraph of § 2 that the original left out.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a5644624-215d-4807-9741-623cc4e49322","evidenceIds":["e1","e2","e3"],"note":"Investment-advice part of the compound record; e1 to e3, e5 and e6 repeat the original's e1, e2, e9, e11 and e12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e4","e5","e6"],"note":"Section 4.1.9 of VLAREM II, with art. 4.1.9.2.3, was replaced by the Flemish government decree of 1 October 2026 on industrial emissions, in force on 3 November 2026. That decree was published only on 20 November 2026. The earlier section held comparable rules in another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce

- inputSha256: `be1edc3b23bca31bdc3d908f56d644ab66d2fb4cb7d0af30de24c94c24d6cfa3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (cited), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce","kind":"obligation","title":"VLAREM II art. 6.13.2.5, fourth paragraph, 3° (non-classified transformers, batteries and charging installations of chapter 6.13, from 12 December 2022): chimneys and discharge ducts for extracted vapours and mists from rooms housing fixed transformers, fixed non-dry batteries or fixed charging installations are built of materials of fire class A1","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"3° de schoorstenen en lozingskanalen van de opgezogen dampen en nevels zijn opgetrokken uit materialen die ingedeeld zijn in brandklasse A1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"ART 6.13.2.5. (vanaf 2022-12-12)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of rooms housing fixed transformers, fixed batteries that are not dry batteries, or fixed battery-charging installations within the scope of chapter 6.13 (non-classified installations); the article is worded passively.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Builds chimneys and discharge ducts for extracted vapours and mists of materials classified in fire class A1.","evidenceIds":["e10"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 and its section 6.13.2 apply to mobile transformers of 100 kVA or more on a site for actual construction, demolition or road works, other transformers of 100 kVA up to 1000 kVA, fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000, and fixed installations (charging points and the like) of more than 10 kW total installed power for charging batteries, whether or not part of a vehicle (art. 6.13.1.1, 1° to 4°, and art. 6.13.2.1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Split in LR5 from lk-de557c70-7e07-4158-83a1-c55b6ebec0b9; passages: p-3f0768264cf97e3ae5065c08 (art. 6.13.2.5), p-36e238dc91ad289c98f8ff58 (art. 6.13.1.1), p-8aebb31d879d55fb1eab2bea (art. 6.13.2.1), p-b91530af477835aa355d543a (Part 6 heading).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Transitional rules: no transitional provision for existing rooms was found in chapter 6.13 as archived (arts. 6.13.1.1 to 6.13.2.6, from 12 December 2022, read); only art. 6.13.2.2 gives existing transformers until a first renewal, change, replacement or move for the liquid-tight bund. Whether another transitional rule applies is unknown.","Art. 5.12.0.4 sets similar duties for rooms of classified rubric 12 installations; only its fire-permit item is proposed, in lk-b98fd70f-b0bb-47ee-beab-49e468d8cebf. The Synergrid C2/112 exception of art. 6.13.2.5 has no counterpart in art. 5.12.0.4.","LR5 improvement 2026-12-15: split from the compound record lk-de557c70-7e07-4158-83a1-c55b6ebec0b9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found merged two articles with different scopes (art. 6.13.2.5 and art. 5.12.0.4) and five separate duties, letting the C2/112 exception read as applying to rubric 12; this record states 3°, A1 chimneys and ducts, with the scope of arts. 6.13.1.1 and 6.13.2.1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-de557c70-7e07-4158-83a1-c55b6ebec0b9","evidenceIds":["e10"],"note":"Atomic successor: art. 6.13.2.5, fourth paragraph (3°, A1 chimneys and ducts)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e11","e12","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ec33937-3aae-4fac-9572-6c731d53ea80

- inputSha256: `66530a64779bd0bfac829b5b599c884d6b493e914ce7749f6e1edfb68c2d96c9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5216def3cde0038e31859ab6 (context), flemish-vlarem-ii-1995/p-70c0024b3babbd976ae52dc5 (cited), flemish-vlarem-ii-1995/p-7994c675b60f28b2be8bcd8a (cited), flemish-vlarem-ii-1995/p-f31bf73fdc503018778accd1 (context), flemish-vlarem-ii-1995/p-8c3bc4961222336ccb1fb5e0 (cited), flemish-vlarem-ii-1995/p-851406d9466061975007eb50 (cited), flemish-vlarem-ii-1995/p-030fe5f1abc5bcd896afc365 (cited), flemish-vlarem-ii-1995/p-70e86f6c159526a5ea369499 (context), flemish-vlarem-ii-1995/p-880f808d7ad283d5f0e9d0ad (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (context), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (cited), flemish-vlarem-ii-1995/p-1feb00f985dafda0c2b9a34d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ec33937-3aae-4fac-9572-6c731d53ea80","kind":"obligation","title":"VLAREM II art. 6.12.7 and annex 6.12 (chapter 6.12: outdoor building, demolition and infrastructure works carried out by a contractor, art. 6.12.1): the executor of the works makes procedures and instructions available to its own staff and third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing; they contain at least the relevant elements of annex 6.12, a list of elements to be considered (regular clearing of rubble, wetting, enclosing the dust source, extra care in dry or windy weather, rules for grabs, wheel loaders and trucks, dust hoods, extraction and water for tools)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-70c0024b3babbd976ae52dc5","versionStart":"2016-09-05","quote":"De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c3bc4961222336ccb1fb5e0","versionStart":"2016-09-05","quote":"In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c3bc4961222336ccb1fb5e0","versionStart":"2016-09-05","quote":"1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).\n2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.\n3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.\n4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-851406d9466061975007eb50","versionStart":"2016-09-05","quote":"a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-851406d9466061975007eb50","versionStart":"2016-09-05","quote":"d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-851406d9466061975007eb50","versionStart":"2016-09-05","quote":"3° Laden en lossen van vrachtwagens :\na) het overladen van de laadbak wordt vermeden;\nb) de belading kan gebeuren onder continue verneveling."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030fe5f1abc5bcd896afc365","versionStart":"2016-09-05","quote":"a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030fe5f1abc5bcd896afc365","versionStart":"2016-09-05","quote":"stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030fe5f1abc5bcd896afc365","versionStart":"2016-09-05","quote":"a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7994c675b60f28b2be8bcd8a","versionStart":"2016-09-05","quote":"De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-851406d9466061975007eb50","versionStart":"2016-09-05","quote":"2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-851406d9466061975007eb50","versionStart":"2016-09-05","quote":"2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba0b0de9b2f5ff9755e3678c","versionStart":"2016-09-05","quote":"Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-70c0024b3babbd976ae52dc5","versionStart":"2016-09-05","quote":"ART 6.12.7. (vanaf 2016-09-05)"}],"actor":{"text":"The executor of the works, for outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1); indoor works are outside chapter 6.12.","evidenceIds":["e1","e13"]},"action":{"text":"Make procedures and instructions available to its own staff and to third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).","evidenceIds":["e13"]},{"text":"The procedures and instructions contain at least the relevant elements of annex 6.12, which lists elements 'to be considered' when drawing them up.","evidenceIds":["e1","e2"]},{"text":"General elements of the annex: clear rubble regularly and prefer low-dust methods; wet worked parts with a fire hose or mist cannon; enclose the dust source; work with extra care in dry or windy weather.","evidenceIds":["e3"]},{"text":"Loading elements of the annex: close a grab's shells when hoisting, slewing and lowering and open it as low as possible above a heap (< 1-2 m); do not overload a wheel loader's bucket, unload it as low as possible and at most 1 m above the heap; avoid overloading a truck's body, possibly load under continuous misting.","evidenceIds":["e11","e12","e4","e5","e6"]},{"text":"Tool elements of the annex: dust hood and extraction on grinding discs, sawing with water supply, breakers with dust extraction for demolition.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Applies to the executor from 1 January 2017.","evidenceIds":["e10"]}],"quantities":[{"text":"Annex 6.12 element for the instructions, not a standalone numerical rule: wheel loaders unload as low as possible and at most 1 metre above the storage heap; it binds through art. 6.12.7 only as far as it is a relevant element for the works.","evidenceIds":["e5","e1","e2"]}],"limitations":["Annex 6.12 elements are to be 'considered'; which are 'relevant' for a given site is the executor's judgement. The form (written, language, how they are made available) is not prescribed in these passages. The annex holds more detail than is quoted here (other rules for grabs and wheel loaders, grinding and milling, drilling, polishing, wetting during demolition).","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-15: the title and actor now carry the chapter 6.12 scope of art. 6.12.1 (outdoor building, demolition and infrastructure works by a contractor; indoor works are a negative case) and the wheel-loader quantity is qualified as an annex element to be considered where relevant, as raised by the GPT-6.2 final review of 14 December. The exception in art. 6.12.3 for sites whose works last less than a day ('Dit artikel is niet van toepassing', passage p-319024e51a70d8bfa3b292e9) is limited to that article and is not applied to art. 6.12.7."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e10","e1","e14"],"note":"The executor of the works must meet arts. 6.12.2 to 6.12.7 from 1 January 2017 (VLAREM II art. 6.12.8). The articles and annex 6.12 themselves stand in their version from 5 September 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a

- inputSha256: `8a2895fe85d9cc7bdbba8ca67361a3597d3fa405548aa9ab4806a884a40a1a7f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 1, first paragraph, 2° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): the transformers are protected against the ingress of rainwater or groundwater","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"2° de transformatoren zijn beschermd tegen het binnendringen van regenwater of grondwater;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of a transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA).","evidenceIds":["e3","e4"]},"action":{"text":"Protects the transformer against the ingress of rainwater or groundwater.","evidenceIds":["e7"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"Scope thresholds: mobile site transformers of 100 kVA or more; other transformers of 100 kVA up to and including 1000 kVA.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Transformers classified in rubric 12 of VLAREM I are covered instead by art. 5.12.0.2 (lk-ddb77f9f-4190-49b3-be58-f30eb8e41d9b), with almost the same wording; whether a given transformer is classified, or falls under art. 6.13.1.1, was not checked. The VLAREM I classification list was not read.","The open-air and closed-metal-cabinet exception of § 1, second paragraph, concerns only 3° and does not lift this requirement; § 2 lifts only the 1° ban for some PCB transformers, which still meet § 1. The article sets no transitional period for this requirement; none was found in chapter 6.13, and whether another transitional rule applies was not established.","The other requirements of art. 6.13.2.2 are stated in separate records: § 1, first paragraph, 1° and § 2 (PCB/PCT ban) in lk-61918ca0-8c5b-40d3-840a-f1462164a8a3; § 1, first paragraph, 3° and second paragraph (fire resistance of the room) in lk-fe5a8477-c0f9-457c-982e-07297d947d85; § 1, first paragraph, 4° (liquid-tight bund) in lk-f95631e8-ba65-4817-8479-089fe8b7ff1d.","For Flie: a contractor that sets up a mobile site transformer of 100 kVA or more could carry this condition as advice on the site or equipment record; Flie does not judge compliance or block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-222bbab8-d91c-4b3c-afc5-14136ee818d9 compound (four independently amendable requirements of art. 6.13.2.2 § 1 with their own exceptions and triggers). This successor states one requirement with the Part 6 and art. 6.13.1.1, 1°-2° scope; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-222bbab8-d91c-4b3c-afc5-14136ee818d9","evidenceIds":["e1","e2","e7"],"note":"Successor of the compound predecessor for one requirement of art. 6.13.2.2, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e1","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.2: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20d02243-ba79-4147-8ec6-4bad5a984ec8

- inputSha256: `34d568610bdfd16b51ee44b23eb2dbf50e8d66e297555f93a428497aa294d544`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6b2a4070f280e8cbac16ed84 (cited), flemish-vlarem-ii-1995/p-3f2c53b2bd5e63a355cdf2ec (cited), flemish-vlarem-ii-1995/p-f7e81a1f32572d4a67eeb4ca (context), flemish-vlarem-ii-1995/p-0d14201849589d34d5902ecc (context), flemish-vlarem-ii-1995/p-6d955f18dd8a3486c41e54da (cited), flemish-vlarem-ii-1995/p-9d5b8db765e4625fdbbf4195 (cited), flemish-vlarem-ii-1995/p-c0ebbb91eeef8868e78c4a0b (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-7b7d59c9bc4c308dcc9379fb (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-1ae450f7aacb3d9786fd9473 (cited), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-5fed1e84ae23034b34f2798d (cited), flemish-vlarem-ii-1995/p-13425bd33f9607c34f93a1eb (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-2c70b77fd2076f40bbceebdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20d02243-ba79-4147-8ec6-4bad5a984ec8","kind":"prohibition","title":"VLAREM II art. 5.38.0.3 § 1 (version from 1 October 2019), classified explosives installations (rubric 38, chapter 5.38): rooms where explosives are stored may not be heated with appliances that show a flame or a glowing surface","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f2c53b2bd5e63a355cdf2ec","versionStart":"2019-10-01","quote":"§ 1. De verwarming van lokalen waarin springstoffen worden opgeslagen mag niet geschieden met toestellen die een vlam of gloeiend oppervlak vertonen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d955f18dd8a3486c41e54da","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d5b8db765e4625fdbbf4195","quote":"§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen."},{"id":"e4","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-1ae450f7aacb3d9786fd9473","versionStart":"2026-11-03","quote":"38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 |"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b2a4070f280e8cbac16ed84","versionStart":"2019-10-01","quote":"ART. 5.38.0.3. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-5fed1e84ae23034b34f2798d","versionStart":"2026-11-03","quote":"Dit besluit treedt in werking op 3 november 2026."}],"actor":{"text":"The operator of an installation classified under rubric 38 (the paragraph is impersonal; the operator who heats the rooms is the addressee by context).","evidenceIds":["e1","e2"]},"action":{"text":"Do not heat rooms where explosives are stored with appliances that show a flame or a glowing surface.","evidenceIds":["e1"]},"conditions":[{"text":"Rooms where explosives are stored; rooms where explosives are only prepared, handled or processed are not named in § 1.","evidenceIds":["e1"]},{"text":"Scope: chapter 5.38 applies to installations in rubric 38 of the classification list (art. 5.38.0.1 § 1) and leaves the regulations implementing the law of 28 May 1956 on explosive and deflagrable substances and mixtures intact (art. 5.38.0.1 § 2).","evidenceIds":["e2","e3"]},{"text":"Rubric 38.1, as replaced from 3 November 2026 by art. 1 of the Flemish government decree of 11 September 2026: installations for preparing, handling or processing explosives, including recovery or destruction of explosive substances, class 1, except workshops of gunsmiths and other retailers for loading hunting cartridges and rooms for making and reloading ammunition for own use or traditional or historical shooting.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995), whose table of contents lists art. 5.38.0.3 from 1 October 2019 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) holds the same wording. Art. 5.38.0.1 carries no version date in the archive. The archived decree of 11 September 2026 on explosives (in force 3 November 2026) replaces only rubric 38.1 of annex 1 and does not amend chapter 5.38; the VLAREM II amending decrees of 12 September 2025 and 1 October 2026 do not touch art. 5.38.0.3. The authentic Gazette text was not compared.","Not archived: the other rows of rubric 38 (in particular any rubric for storing explosives) and the federal rules under the law of 28 May 1956; whether a contractor's store of explosives is a rubric 38 installation, and what the federal rules add, is unknown. No exception, permit derogation or transitional rule for existing installations is written in art. 5.38.0.3, and none was found in chapter 5.38 as archived (arts. 5.38.0.1 to 5.38.0.3 read).","For Flie: an office checklist for an explosives store could mention this rule; Flie must not judge whether a heater complies.","LR5 improvement 2026-12-15: split from the compound record lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found its four prohibitions of art. 5.38.0.3 §§ 1 to 4 have different room scopes and addressees; this record states only the heating ban (§ 1). The chapter scope of art. 5.38.0.1 and the rubric 38.1 wording from 3 November 2026 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00","evidenceIds":["e1"],"note":"Heating part of the compound record. e1 repeats the original's e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e4","e6"],"note":"Latest start among the parts: classification rubric 38.1, quoted for the scope, was replaced from 3 November 2026 (Flemish government decree of 11 September 2026, art. 2). VLAREM II art. 5.38.0.3 itself has stood in this wording since 1 October 2019, so for the main rule the date is later than strictly necessary. The Codex shows no start date for the scope article 5.38.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-248e436c-62af-413f-951b-9d93ac05ef40

- inputSha256: `3d39e40350760e8c7d07f34ba09e23ef182b2c2b07cc87d82394122cf3514a98`
- dependencyDigests: `{"lk-3528d15b-a00e-4345-9908-3b3cf410626b": "ccf8ad6b578bc8e4571757076dbe82b85d35052830c4912b6883cfc7ca707885"}`
- passages: flemish-vlarem-ii-1995/p-be11cca0d7a6db65f2079379 (context), flemish-vlarem-ii-1995/p-fbe9584ff3924bf4dd5e585c (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context), flemish-vlarem-ii-1995/p-f21fe0699a1505330706ad70 (context), flemish-vlarem-ii-1995/p-b4a152f70eb71fc613b22634 (cited), flemish-vlarem-ii-1995/p-3dbeac4de19d4fc5100f938e (cited), flemish-vlarem-ii-1995/p-61267683ac68e45bf6c59b04 (cited), flemish-vlarem-ii-1995/p-9d3751ae1c4e7764225ac315 (cited), flemish-vlarem-ii-1995/p-07565033fc984c268c7f7072 (context), flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (context), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-fbcb8e61ce7c94326655e4fd (cited), flemish-vlarem-ii-1995/p-541a8de9aa48dc2363a2edc8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-248e436c-62af-413f-951b-9d93ac05ef40","kind":"obligation","title":"VLAREM II art. 6.13.1.4 (Part 6, non-classified installations; from 12 December 2022): the installations listed in art. 6.13.1.1 meet section 4.5.5 (noise conditions for class 3 installations): the open-air specific noise of new installations and changes may not exceed the guide value of annex 4.5.4 minus 5 dB(A), indoor noise in inhabited rooms sharing a wall or floor is limited to the guide values of annex 2.2.2 minus 3 dB(A), and existing installations approach the guide values as closely as possible using best available techniques; whether the construction-works exclusion of art. 4.5.1.1 § 2 also covers these installations, in particular mobile site transformers, is not settled by the archived text","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fbe9584ff3924bf4dd5e585c","versionStart":"2022-12-12","quote":"De inrichtingen, vermeld in artikel 6.13.1.1, voldoen aan de bepalingen van afdeling 4.5.5."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:\n1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;\n3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;\n4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;\n5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4a152f70eb71fc613b22634","versionStart":"2012-03-31","quote":"§ 1. Het specifieke geluid in open lucht van nieuwe inrichtingen alsmede van veranderingen van bestaande inrichtingen mag op de in § 3 of 4 van artikel 1 van bijlage 4.5.1 bij dit besluit bepaalde meetpunten de met 5 dB(A) verminderde richtwaarde in bijlage 4.5.4 bij dit besluit niet overschrijden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dbeac4de19d4fc5100f938e","versionStart":"2012-03-31","quote":"het specifieke geluid gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-61267683ac68e45bf6c59b04","versionStart":"2012-03-31","quote":"§ 3. Het specifieke geluid in open lucht van bestaande inrichtingen wordt op de in § 3 of 4 van artikel 1 van bijlage 4.5.1 bij dit besluit bepaalde meetpunten zodanig beperkt dat de richtwaarde in bijlage 4.5.4 bij dit besluit zo goed mogelijk wordt benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d3751ae1c4e7764225ac315","versionStart":"2012-03-31","quote":"§ 4. Onverminderd de bepalingen van § 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fbcb8e61ce7c94326655e4fd","versionStart":"2012-03-31","quote":"§ 6. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde voor nieuwe inrichtingen is de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde verminderd met 5 dB(A) en voor bestaande inrichtingen de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fbe9584ff3924bf4dd5e585c","versionStart":"2022-12-12","quote":"ART 6.13.1.4. (vanaf 2022-12-12)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of an installation listed in art. 6.13.1.1.","evidenceIds":["e2","e1"]},"action":{"text":"Meet the noise conditions of section 4.5.5.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the installations listed in art. 6.13.1.1 (mobile site transformers of 100 kVA or more; other transformers of 100 to 1,000 kVA; fixed batteries above 10,000 Ah x V; fixed charging installations above 10 kW; fixed emergency-generator or fire-pump engines below 1 MW running under 100 hours a year), in Part 6 of VLAREM II on non-classified installations (see lk-3528d15b-a00e-4345-9908-3b3cf410626b).","evidenceIds":["e2","e3","e4"]},{"text":"Art. 4.5.5.1 § 1 (version from 31 March 2012): the specific open-air noise of new installations and of changes to existing installations may not exceed, at the measuring points of annex 4.5.1, art. 1, § 3 or 4, the guide value of annex 4.5.4 reduced by 5 dB(A).","evidenceIds":["e5"]},{"text":"Art. 4.5.5.1 § 2: for new installations and changes sharing a wall or floor with inhabited rooms, the specific noise measured in those rooms with windows and doors closed is limited to the guide values of annex 2.2.2 reduced by 3 dB(A).","evidenceIds":["e6"]},{"text":"Art. 4.5.5.1 § 6: where the open-air noise of an installation is incidental, fluctuating, intermittent or impulsive, the guide values of annex 4.5.5 are applied to the applicable value, which is the annex 4.5.4 guide value reduced by 5 dB(A) for new installations and the annex 4.5.4 guide value for existing installations. Art. 4.5.5.1 § 7 refers to decision schemes 4.5.6.4 and 4.5.6.5 in annex 4.5.6 (not read for this record).","evidenceIds":["e10"]}],"exceptions":[{"text":"Existing installations (art. 4.5.5.1 §§ 3 and 4): open-air and indoor specific noise is limited so that the guide values of annex 4.5.4 and annex 2.2.2 are approached as closely as possible, taking account of art. 4.5.1.1 and using best available techniques.","evidenceIds":["e7","e8"]},{"text":"Possible exclusion during construction works (art. 4.5.1.1 § 2, version from 26 November 2022; see lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3): unless this decree contains other provisions for certain categories of installations, the provisions of sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply except during the actual building, demolition or road works. The archived text does not settle whether this exclusion applies to the installations of art. 6.13.1.1, notably the mobile transformers of 1°, which are listed only when set up on a building site for actual building, demolition or road works. Reading A: art. 6.13.1.4 is an 'other provision' for this category, so section 4.5.5 applies to them also during the works. Reading B: art. 6.13.1.4 makes section 4.5.5 applicable as chapter 4.5 frames it, including art. 4.5.1.1 § 2, so section 4.5.5 does not apply during the actual works. Both readings stay open; the company's administrator decides which value it applies after consulting its own advisor (D-047877e9-2593-41f5-8123-bc55b8264a28).","evidenceIds":["e9","e1","e2"]}],"quantities":[{"text":"Minus 5 dB(A) (open air, new or changed) and minus 3 dB(A) (indoor, new or changed) against the annex guide values.","evidenceIds":["e5","e6"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force 12 December 2022 (as the archived table of contents notes); the articles carry no end date. Later amendments and the Official Gazette text were not verified.","Boundary: chapter 6 concerns installations that are not classified; transformers, batteries, charging installations and engines above the thresholds of rubric 12 are classified and follow chapter 5.12 (see lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7 on rubrics 12.1 and 12.2). The exact boundary for a given installation was not verified.","Section 4.5.5 is headed 'Voorwaarden voor inrichtingen van klasse 3' in the archived table of contents; art. 4.5.5.1 is quoted in its version from 31 March 2012 and art. 4.5.1.1 § 2 in its version from 26 November 2022. Annex 4.5.4 (open-air guide values) is archived separately as flemish-vlarem-ii-annex-4-5-4-2014-10-04 and summarised in lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d; its values are not restated here. Annexes 4.5.1 (measuring points), 4.5.5 (incidental and fluctuating noise), 4.5.6 (decision schemes) and 2.2.2 (indoor guide values) were not read for this record; whether a mobile site transformer on a building site is 'new' or 'existing' stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of chapter 6.13, section 6.13.1 (arts. 6.13.1.1 to 6.13.1.5); this record states only the cross-reference to section 4.5.5 (art. 6.13.1.4). Art. 4.5.5.1 was read and its content stated (reviewer minor finding: the original called section 4.5.5 unread).","LR5 improvement 2026-12-15: after two blind Opus final reviews (run-lr5-opus-w6-cab81-fin-a and -b), added art. 4.5.1.1 § 2 (construction-works exclusion, evidence e9) as an open exception with both readings for the art. 6.13.1.1 installations, added art. 4.5.5.1 §§ 6 and 7 (incidental, fluctuating, intermittent or impulsive noise; evidence e10), noted that annex 4.5.4 is archived, and removed the statement that art. 4.5.1.1 was not read. No open-question register entry was made in this improvement.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9","evidenceIds":["e1"],"note":"Noise part of the compound record. e1, e2 repeat the original's e4, e1."},{"type":"DEPENDS_ON","target":"lk-3528d15b-a00e-4345-9908-3b3cf410626b","evidenceIds":["e1"],"note":"The rule binds only the installations that art. 6.13.1.1 lists."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e11","e12","e1"],"note":"Start of the archived version of VLAREM II art. 6.13.1.4: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The noise rules of arts. 4.5.1.1 and 4.5.5.1 quoted with it are older (26 November 2022 at the latest). The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be

- inputSha256: `d675d9f6bfc4eff79c3f0fd4b1f33e9d27bae5c9c535e0c47f40ebf7611d6eee`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3354a2dfe06f314e9676a50d (context), flemish-vlarem-ii-1995/p-ab2bf27b160356dc1da3af6d (cited), flemish-vlarem-ii-1995/p-f44e99f616855a43b4e4b5c4 (context), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-d170a26c2397de0ee00c57f9 (cited), flemish-vlarem-ii-1995/p-cf76d19a3fef321c6c4375d7 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be","kind":"obligation","title":"VLAREM II art. 5.6.1.3.4, fourth paragraph (version from 1 January 2025), above-ground fixed tanks for flammable liquids (rubric 6.4, subsection 5.6.1.3): for the placement and commissioning checks the operator gives access to the environmental permit in force, or the acknowledgement, the permit application or the notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"ART. 5.6.1.3.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab2bf27b160356dc1da3af6d","versionStart":"2025-01-01","quote":"De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d170a26c2397de0ee00c57f9","quote":"Subafdeling 5.6.1.3. Opslag van brandbare vloeistoffen in bovengrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025"}],"actor":{"text":"The operator of a rubric 6.4 store placing an above-ground fixed tank for flammable liquids.","evidenceIds":["e2","e4"]},"action":{"text":"Give access to the environmental permit in force for the operation of the classified installation, or to the acknowledgement, the permit application or the notification.","evidenceIds":["e2"]},"conditions":[{"text":"Scope: section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 (art. 5.6.1.1.1 § 1); subsection 5.6.1.3 concerns storage in above-ground tanks.","evidenceIds":["e4","e3"]}],"timing":[{"text":"In connection with the checks of the same article (before placement and before use); article version from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); art. 5.6.1.3.4 is shown only in the version from 1 January 2025 with no end date; later amendments and the authentic Gazette text were not verified. The environmental permit may set other or additional conditions.","The paragraph does not say to whom access is given; read in its article, it is the person supervising the checks (environmental expert, competent expert or recognised fuel-oil technician). That reading is contextual, not stated.","Which regime applies to a depot tank (rubric 6.4 flammable liquids, or rubric 17 dangerous liquids) follows from art. 1.1.2 and the product's CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the certificate and label after periodic checks are in arts. 5.6.1.3.15 and 5.6.1.3.16 (lk-6fdadc6a-677f-4814-8051-e6d010cd6126).","For Flie: the permit or notification could be kept as an office document so it can be shown; Flie shows it to no one.","LR5 improvement 2026-12-15: split from the compound record lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of two articles (arts. 5.6.1.3.4 and 5.17.4.3.4); this record states only the operator's duty to give access to the permit or notification under art. 5.6.1.3.4, previously stored as a condition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1","evidenceIds":["e2"],"note":"Rubric 6.4 permit-access part of the compound record. e1, e2, e3 repeat the original's e1, e5, e11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e5","e2"],"note":"Start of the archived version of VLAREM II art. 5.6.1.3.4; the Flemish government decree of 6 September 2024 (art. 72) enters into force on the same day. The scope and replacement provisions quoted with it are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81

- inputSha256: `77e93a074228ef68782f3f0e4b2e8a90dd85a6e4ba05694deab73af1d9552781`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8ea3a6976d956aa61866630c (context), flemish-vlarem-ii-1995/p-753e7c0528b92092bdd12c7a (cited), flemish-vlarem-ii-1995/p-85cdfed268a1e836b8e40f53 (context), flemish-vlarem-ii-1995/p-129def66c2b5366e60362e59 (context), flemish-vlarem-ii-1995/p-0e7982394fbcb8339ab42f41 (cited), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (cited), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81","kind":"prohibition","title":"VLAREM II art. 6.4.0.1 § 2 (Part 6, environmental conditions for non-classified installations; version from 5 September 2016): asbestos applications other than those listed may be removed only by specialised companies; the listed applications may be removed by oneself as far as they can be taken away by simple handling (for example easy unscrewing): bonded asbestos that is undamaged or shows no visible free fibres, where removal does not change its state; damaged bonded asbestos or bonded asbestos with visible free fibres in an outdoor application with no third parties present, where removal does not change its state; and asbestos-containing cords, seals or gaskets, brake linings and similar materials. This environmental rule does not replace the federal well-being codex rules for employers","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753e7c0528b92092bdd12c7a","versionStart":"2016-09-05","quote":"§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753e7c0528b92092bdd12c7a","versionStart":"2016-09-05","quote":"1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753e7c0528b92092bdd12c7a","versionStart":"2016-09-05","quote":"Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e7982394fbcb8339ab42f41","versionStart":"2016-09-05","quote":"ART. 6.4.0.1. (vanaf 2016-09-05)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64355c1237098c156a1d4786","quote":"HOOFDSTUK 6.4. BEHEERSING VAN ASBEST"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"}],"actor":{"text":"Whoever removes asbestos-containing applications (the paragraph names no actor; for an employer whose workers remove asbestos, federal law applies in addition).","evidenceIds":["e1","e3"]},"action":{"text":"Leave the removal of asbestos applications that are not listed in § 2, or that cannot be taken away by simple handling, to specialised companies.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Scope: art. 6.4.0.1 sits in chapter 6.4 (control of asbestos) of Part 6 of VLAREM II, environmental conditions for non-classified installations; Part 6 conditions apply generally unless otherwise provided (art. 6.1.0.1). For classified installations art. 4.7.0.1 §§ 2 to 5 has the same wording (compared at the review of 10 December 2026, not quoted here).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Self-removal is allowed only as far as the application can be taken away by simple handling (for example easy unscrewing), and only for: 1° bonded asbestos that is not damaged or in which no free fibres are visible, where removal does not change its state; 2° bonded asbestos that is damaged or in which free fibres are visible, used in an outdoor application where no third parties are present, where removal does not change its state; 3° asbestos-containing cords, seals or gaskets, brake linings and similar materials.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article version from 5 September 2016.","evidenceIds":["e4"]}],"limitations":["Force: Codex copy of VLAREM II (versions in force on 6 December 2026 according to the source register); art. 6.4.0.1 is shown in the version from 5 September 2016 with no end date. Later amendments, the authentic Official Gazette text and the exact effective period were not verified. No transitional rule for existing situations is written in art. 6.4.0.1.","'Gespecialiseerde bedrijven' is not defined in art. 6.4.0.1; what counts as a specialised company is not stated here and stays unknown. The two alternatives of 1° ('not damaged' or 'no free fibres visible') are kept separate, as written.","Federal law is separate and not replaced: for employers whose workers work with asbestos, the codex on well-being at work, book VI, title 3, sets its own conditions (for example demolition and removal only by recognised undertakings except simple handlings, lk-2dc94770-8b07-43a6-ae27-e8f03239941e; conditions for simple handlings, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b). This regional environmental rule gives no permission under that federal law, and the two were not compared here.","Related: art. 6.4.0.1 § 5 bans high-speed mechanical tools, high-pressure water cleaners and air compressors for working, cutting, cleaning or removing asbestos-containing material (lk-b41805ad-658b-48e7-9833-2a7f554db564).","For Flie: a work order involving asbestos could carry an office note; Flie must not decide whether a worker may remove asbestos.","LR5 improvement 2026-12-15: split from the compound record lk-272079a2-7018-435d-83d3-c07b83c3affe after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 6.4.0.1 §§ 2 to 4; this record states only which applications may be removed by oneself and the reservation of other applications to specialised companies (§ 2). Reviewer findings applied: Part 6 scope stated; the permission is not presented as a permission for employers under federal law.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-272079a2-7018-435d-83d3-c07b83c3affe","evidenceIds":["e1","e2","e3"],"note":"Self-removal and specialised-company part of the compound record. e1, e2, e3 repeat the original's e1, e2, e3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e8","e4","e3"],"note":"Latest start among the quoted parts: art. 6.1.0.1, on the general application of Part 6, stands in its version from 23 February 2017. VLAREM II art. 6.4.0.1 § 2 itself has stood in this wording since 5 September 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-annex-gazette-2017-05-09 p-1fd32dd4fc0e234a7335fedf (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
Art. 35. Le pouvoir adjudicateur soumet les offres introduites à une Art. 35. De aanbestedende overheid onderwerpt de ingediende
vérification des prix ou des coûts. Pour ce faire, il peut, conformément offertes aan een prijs-of kostenonderzoek. Daartoe kan de aanbested-
à l’article 84, alinéa 2, de la loi, inviter le soumissionnaire à fournir ende overheid, overeenkomstig artikel 84, tweede lid, van de wet, de
toutes les informations nécessaires. inschrijvers verzoeken alle nodige inlichtingen te verstrekken.
```

### flemish-lez-annex-gazette-2017-05-09 p-5a24c18fa7385dedfed53476 (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
Art. 36. § 1er. Lorsque les prix ou les coûts semblent anormalement Art. 36. § 1. Indien uit het prijs- of kostenonderzoek overeenkomstig
bas ou élevés lors de la vérification des prix ou des coûts effectuée artikel 35 blijkt dat er prijzen of kosten worden aangeboden die
conformément à l’article 35, le pouvoir adjudicateur procède à un abnormaal laag of hoog lijken, voert de aanbestedende overheid een
examen de ces derniers. Lorsqu’il est fait usage de la procédure bevraging van deze laatste uit. Wanneer gebruik wordt gemaakt van de
concurrentielle avec négociation, la procédure négociée directe avec mededingingsprocedure met onderhandeling, de vereenvoudigde onder-
publication préalable et la procédure négociée sans publication préala- handelingsprocedure met voorafgaande bekendmaking en de onder-
ble, l’examen se fait sur la base des dernières offres introduites, ce qui handelingsprocedure zonder voorafgaande bekendmaking, wordt de
n’empêche nullement que le pouvoir adjudicateur puisse déjà procéder bevraging uitgevoerd op de laatst ingediende offertes. Dit belet niet dat
à cet examen à un stade antérieur de la procédure. de aanbestedende overheid deze bevraging reeds kan verrichten in een
vroeger stadium van de procedure.
```

### flemish-lez-annex-gazette-2017-05-09 p-09a6a6b0461c84ae4c73a773 (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
§ 2. Lors de l’examen des prix ou des coûts, le pouvoir adjudicateur § 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende
invite le soumissionnaire à fournir les justifications écrites nécessaires overheid de inschrijver om de nodige schriftelijke verantwoording over
relatives à la composition du prix ou du coût considéré comme anormal de samenstelling van de abnormaal geachte prijs of kost te verstrekken
dans un délai de douze jours, à moins que l’invitation ne détermine un binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere
délai plus long. Lorsqu’il est fait usage de la procédure négociée sans termijn bepaalt. Wanneer echter gebruik wordt gemaakt van de
publication préalable, le pouvoir adjudicateur peut prévoir un délai onderhandelingsprocedure zonder voorafgaande bekendmaking, kan
plus court dans les documents du marché, moyennant une disposition de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling
expressément motivée. in de opdrachtdocumenten, in een kortere termijn voorzien.
La charge de la preuve de l’envoi des justifications incombe au De inschrijver draagt de bewijslast van de verzending van de
soumissionnaire. verantwoording.
Les justifications concernent notamment : De verantwoording houdt met name verband met :
1° l’économie du procédé de construction, du procédé de fabrication 1° de doelmatigheid van het bouwproces, van het productieproces
des produits ou de la prestation des services; van de producten of van de dienstverlening;
2° les solutions techniques choisies ou les conditions exceptionnelle- 2° de gekozen technische oplossingen of de uitzonderlijk gunstige
ment favorables dont dispose le soumissionnaire pour exécuter les omstandigheden waarvan de inschrijver kan profiteren bij de uitvoe-
travaux, pour fournir les produits ou les services; ring van de werken, de levering van de producten of het verlenen van
de diensten;
3° l’originalité des travaux, des fournitures ou des services proposés 3° de originaliteit van de door de inschrijver aangeboden werken,
par le soumissionnaire; producten of diensten;
4° l’obtention éventuelle par le soumissionnaire d’une aide publique 4° de eventuele ontvangst van rechtmatig toegekende overheidssteun
```

### flemish-lez-annex-gazette-2017-05-09 p-0c2f586908b881f0bf2c4cd6 (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
octroyée légalement. door de inschrijver.
Lors de l’examen des prix ou des coûts visé à l’alinéa 1er, le pouvoir In het kader van de in het eerste lid bedoelde prijzen- of kostenbe-
adjudicateur invite le soumissionnaire à fournir des justifications écrites vraging verzoekt de aanbestedende overheid de inschrijver om de
concernant le respect des obligations visées à l’article 7, alinéa 1er, de la schriftelijke verantwoordingen over te maken inzake de eerbiediging
loi, applicables dans les domaines du droit environnemental, social et van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet, die
du travail en ce compris les obligations applicables en matière de van toepassing zijn in de domeinen van het sociaal, arbeids- en
bien-être, de salaires et de sécurité sociale. milieurecht, met inbegrip van de verplichtingen die van toepassing zijn
op het vlak van welzijn, lonen en sociale zekerheid.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55423
Le pouvoir adjudicateur n’est toutefois pas tenu de demander des De aanbestedende overheid is er echter niet toe gehouden om
justifications des prix de postes négligeables. verantwoordingen te vragen voor prijzen voor verwaarloosbare posten.
Si nécessaire, le pouvoir adjudicateur interroge à nouveau le Zo nodig ondervraagt de aanbestedende overheid de inschrijver
soumissionnaire par écrit. Dans ce cas, le délai de douze jours peut être opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf
réduit. dagen worden ingekort.
```

### flemish-lez-annex-gazette-2017-05-09 p-f00357eef8c3a12f286811fe (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
§ 3. Le pouvoir adjudicateur apprécie les justifications reçues et : § 3. De aanbestedende overheid beoordeelt de ontvangen verant-
woordingen en :
1° soit constate que le montant d’un ou de plusieurs poste(s) non 1° stelt ofwel vast dat het bedrag van een of meer niet-
négligeable(s) présente(nt) un caractère anormal et écarte l’offre en verwaarloosbare posten een abnormaal karakter vertoont en weert de
raison de l’irrégularité substantielle dont elle est entachée; offerte omwille van de substantiële onregelmatigheid waarmee deze
behept is;
2° soit constate que le montant total de l’offre présente un caractère 2° ofwel, stelt vast dat het totale offertebedrag een abnormaal
anormal et écarte l’offre en raison de l’irrégularité substantielle dont karakter vertoont en weert de offerte omwille van de substantiële
elle est entachée; onregelmatigheid waarmee deze behept is;
3° soit motive dans la décision d’attribution que le montant total de 3° ofwel, motiveert in de gunningsbeslissing dat het totale offertebe-
l’offre ne présente pas de caractère anormal. drag geen abnormaal karakter vertoont.
Le pouvoir adjudicateur écarte également l’offre s’il établit que son De aanbestedende overheid wijst de offerte eveneens af wanneer zij
montant total est anormalement bas parce qu’elle contrevient aux heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat
obligations en matière de droit environnemental, social ou du travail, de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet,
visées à l’article 7, alinéa 1er, de la loi et ce, en raison de l’irrégularité bedoelde verplichtingen op het gebied van het milieu-, sociaal- of
substantielle dont elle est entachée. Lorsque l’offre contrevient aux arbeidsrecht omwille van de substantiële onregelmatigheid waarmee
obligations applicables dans le domaine du droit social fédéral ou du deze behept is. Wanneer de offerte niet voldoet aan de verplichtingen
droit du travail fédéral, le pouvoir adjudicateur le communique op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de
conformément au paragraphe 5, alinéa 2. aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid.
Dans le cadre de l’évaluation, le pouvoir adjudicateur peut égale- In het kader van beoordeling kan de aanbestedende overheid ook
```

### flemish-lez-annex-gazette-2017-05-09 p-da358b1d98c4f1b5676e02df (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
également envoyée immédiatement au point de contact mentionné à kennisgeving wordt eveneens onverwijld doorgestuurd naar het in
l’article 163, § 2, de la loi. artikel 163, § 2, van de wet, bedoelde aanspreekpunt.
Lorsqu’une offre faite dans le cadre d’un marché public de travaux Wanneer een offerte in het kader van een overheidsopdracht voor
est rejetée sur base du caractère anormalement bas du prix ou du coût, werken wordt geweerd op basis van een abnormaal lage prijs dan wel
la Commission d’agréation des entrepreneurs en est informée immé- kost, wordt ook de Commissie voor de erkenning van aannemers
diatement. onverwijld daarvan op de hoogte gebracht.
```

### flemish-lez-annex-gazette-2017-05-09 p-2739fe79039ae3954330dc69 (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
§ 6. Sauf disposition contraire dans les documents du marché, le § 6. Behoudens andersluidende bepaling in de opdrachtdocumenten
présent article n’est applicable ni à la procédure concurrentielle avec is het onderhavige artikel niet toepasselijk op de mededingingsproce-
négociation, ni à la procédure négociée directe avec publication dure met onderhandeling, noch op de vereenvoudigde onderhande-
préalable, ni à la procédure négociée sans publication préalable pour lingsprocedure met voorafgaande bekendmaking, noch op de onder-
autant qu’il s’agisse d’un marché de fournitures ou de services dont le handelingsprocedure zonder voorafgaande bekendmaking, voor zover
montant estimé est inférieur aux seuils fixés pour la publi- het een opdracht voor leveringen of diensten betreft waarvan de
cité européenne ou d’un marché de travaux dont le montant estimé est geraamde waarde lager is dan de drempels voor de Europese
inférieur à 500.000 euros. bekendmaking dan wel een opdracht voor werken waarvan de
geraamde waarde lager is dan 500.000 euro.
```

### flemish-lez-annex-gazette-2017-05-09 p-849456f3a559f90c6c222c76 (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e)

```text
Art. 37. Le pouvoir adjudicateur peut confier aux personnes qu’il Art. 37. De aanbestedende overheid kan personen aanwijzen voor
désigne la mission d’effectuer toutes vérifications sur pièces comptables het uitvoeren van alle verificaties van de boekhoudkundige stukken en
et tous contrôles sur place de l’exactitude des indications fournies dans alle onderzoeken ter plaatse, teneinde de juistheid na te gaan van de
le cadre de la vérification ou de l’examen visé aux articles 35 ou 36. gegevens verstrekt in het kader van het in de artikelen 35 of 36
bedoelde onderzoek of bevraging.
Le pouvoir adjudicateur peut utiliser les informations ainsi recueillies De aanbestedende overheid mag de aldus ingewonnen inlichtingen
à d’autres fins que celle de la vérification des prix ou des coûts au cours voor andere doeleinden gebruiken dan voor het onderzoek van de
de la procédure de passation concernée. Il peut également, si nécessaire, prijzen of kosten in de loop van de betrokken plaatsingsprocedure. Zij
les utiliser dans la phase d’exécution du marché concerné. mag deze inlichtingen zo nodig ook gebruiken tijdens de uitvoerings-
fase van de betrokken opdracht.
CHAPITRE 6. — Le document unique de marché européen (DUME) HOOFDSTUK 6. — Het Uniform Europees Aanbestedingsdocument (UEA)
et la déclaration implicite sur l’honneur en de impliciete verklaring op erewoord
```

### flemish-lez-annex-gazette-2017-05-09 p-88da1fa39e3e3476f7dbdaa5 (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55451
```

### flemish-lez-annex-gazette-2017-05-09 p-932fa6f41f13f017f18a57fd (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 133. Le présent arrêté, à l’exception de l’article 126, entre en Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in
vigueur le 30 juin 2017. werking op 30 juni 2017.
L’article 126 entre en vigueur le 1er mai 2018. Artikel 126 treedt in werking op 1 mei 2018.
Disposition finale Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-d8f1908b26b2c0b4e13bbd70 (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 134. Le Premier Ministre est chargé de l’exécution du présent Art. 134. De Eerste Minister is belast met de uitvoering van dit
arrêté. besluit.
Donné à Bruxelles, le 18 avril 2017. Gegeven te Brussel, 18 april 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Premier Ministre, De Eerste Minister,
Ch. MICHEL Ch. MICHEL
Annexe 1re à l’arrête royal du 18 avril 2017 relatif à la passation des marchés publics dans les secteurs classiques
Organismes et personnes au sens de l’article 5, de l’arrêté royal
- Académie royale de Langue et de Littérature française
- Académie royale de Médicine de Belgique
- Académie royale des Sciences d’Outre-Mer
- Académie royale des Sciences, des Lettres et des Beaux-Arts de Belgique
- Agence bruxelloise de l’Energie ASBL
- Agence bruxelloise pour l’Entreprise
- Agence de Développement territorial pour la Région de Bruxelles-Capitale
- Agence de Stimulation économique
- Agence de Stimulation technologique
- Agence des Appels aux Services de Secours
- Agence fédérale de Contrôle nucléaire
```

### public-procurement-award-royal-decree-2017-04-18 p-bd5f373e33eabc4f9caef8d0 (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e, lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 132.Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1 in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte :
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen, treedt artikel 73, § 2, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 44, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-9f3d2d98d91bc5050790b0f1 (cited by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e, lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017.
```

### public-procurement-award-royal-decree-2017-04-18 p-044948be79411f54376923de (context by lk-ba84c5a5-395e-476f-94b1-af3f48ea459e, lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1, lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e, lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Artikel 126 treedt in werking op 1 mei 2018.
Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-cbf922c2045ded7e6d6817dc (context by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 41. Ce chapitre contient les règles relatives aux signatures Art. 41. Dit hoofdstuk bevat de regels inzake de elektronische
électroniques et aux moyens de communication. Il est applicable à handtekeningen en de communicatiemiddelen en is van toepassing bij
toutes les procédures de passation pour lesquelles il est fait usage des alle plaatsingsprocedures waarbij gebruik wordt gemaakt van de in
plateformes électroniques visées à l’article 14, § 7, de la loi. artikel 14, § 7, van de wet bedoelde elektronische platformen.
```

### flemish-lez-annex-gazette-2017-05-09 p-d60e06081e473f398427c76d (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
Art. 42. § 1er. Dans le cadre d’une procédure ouverte ou d’une Art. 42. § 1. In het kader van de openbare procedure of de
procédure négociée directe avec publication préalable, le soumission- vereenvoudigde onderhandelingsprocedure met voorafgaande bekend-
naire ne doit pas signer individuellement l’offre, ses annexes et le making, is de individuele handtekening van de inschrijver niet vereist
DUME, lorsque ce dernier doit être présenté, au moment où ces op het ogenblik van het opladen op het elektronisch platform bedoeld
derniers sont chargés sur la plateforme électronique mentionnée à in artikel 14, § 7, van de wet, wat betreft de offerte en haar bijlagen en,
l’article 14, § 7, de la loi. Ces documents sont signés de manière globale wanneer dit voorgelegd moet worden, het UEA. Deze documenten
par l’apposition d’une signature sur le rapport de dépôt y afférent. worden op een globale manier ondertekend op het erbij horende
indieningsrapport.
Néanmoins, dans le cadre de la procédure négociée directe avec In het kader van de vereenvoudigde onderhandelingsprocedure met
publication préalable, seuls les rapports de dépôt relatifs à l’offre voorafgaande bekendmaking, moeten alleen de indieningsrapporten
initiale et à l’offre finale doivent être signés. die betrekking hebben op de initiële offerte en de definitieve offerte
ondertekend zijn.
```

### flemish-lez-annex-gazette-2017-05-09 p-36642f1a8210bc9dd6dc06b3 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
§ 2. Dans le cadre d’une procédure restreinte, d’une procédure § 2. In het kader van een niet-openbare procedure, een mededin-
concurrentielle avec négociation, d’un dialogue compétitif et d’un gingsprocedure met onderhandeling, een concurrentiegerichte dialoog
partenariat d’innovation, le candidat ne doit pas signer individuelle- en een innovatiepartnerschap, is de individuele handtekening van de
ment la demande de participation. Il en va de même pour le DUME, kandidaat, wat betreft de aanvraag tot deelneming, niet vereist. Dit is
lorsqu’il doit être présenté. Les deux documents précités peuvent evenmin het geval, wanneer dit voorgelegd moet worden, voor het
toutefois être signés de manière globale par l’apposition d’une signa- UEA. Beide voormelde documenten kunnen niettemin, op het ogenblik
ture sur le rapport de dépôt lié à la demande de participation et ce, au van het opladen op het elektronisch platform bedoeld in artikel 14, § 7,
moment où ces derniers sont chargés sur la plateforme électronique van de wet, op een globale manier getekend worden op het indienings-
mentionnée à l’article 14, § 7, de la loi. Lorsque l’opérateur économique rapport dat samen gaat met de aanvraag tot deelneming. Als de
n’a pas recours à cette possibilité, le DUME lorsqu’il doit être présenté, ondernemer van deze mogelijkheid geen gebruik maakt, moet het UEA,
doit être joint à nouveau et être signé globalement par le biais du wanneer dit voorgelegd moet worden, opnieuw worden bijgevoegd en
rapport de dépôt visé à l’alinéa 2. globaal ondertekend naar aanleiding van het in het tweede lid bedoelde
indieningsrapport.
Lorsque dans une phase ultérieure, des offres et leurs annexes sont Wanneer in een volgende fase offertes en hun bijlagen worden
introduites dans le cadre d’une des procédures visées à l’alinéa 1er, ingediend in één van de in het eerste lid bedoelde procedures, wordt
aucune signature individuelle n’est exigée au moment du chargement evenmin een individuele handtekening vereist op het ogenblik van het
55426 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
sur la plateforme électronique mentionnée à l’article 14, § 7, de la loi. opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de
Ces documents sont signés de manière globale par l’apposition d’une wet. Deze documenten worden op een globale manier getekend op het
signature sur le rapport de dépôt y afférent. erbij horende indieningsrapport.
```

### flemish-lez-annex-gazette-2017-05-09 p-e39928ee6b3f46ff69625d9e (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
Néanmoins, dans le cadre de la procédure concurrentielle avec In het kader van de mededingingsprocedure met onderhandeling en
négociation et du partenariat d’innovation, seuls les rapports de dépôt het innovatiepartnerschap, moeten evenwel alleen de indieningsrap-
relatifs à l’offre initiale et à l’offre finale doivent être signés. porten die betrekking hebben op de initiële offerte en de definitieve
offerte ondertekend zijn.
```

### flemish-lez-annex-gazette-2017-05-09 p-49364c6f33dc6e241634c6d9 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
§ 3. Dans le cas d’une procédure négociée sans publication préalable, § 3. In geval van een onderhandelingsprocedure zonder vooraf-
le pouvoir adjudicateur précise si une signature est requise, le type de gaande bekendmaking, preciseert de aanbestedende overheid of een
signature, ainsi que les documents à signer. handtekening vereist is, het type van handtekening, alsook de te
ondertekenen documenten.
```

### flemish-lez-annex-gazette-2017-05-09 p-d8024e1f5bab4b8dfd02c109 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
Art. 43. § 1er. Sauf disposition contraire dans les documents du Art. 43. § 1. Behoudens andersluidende bepaling in de opdrachtdo-
marché, le rapport de dépôt visé à l’article 42 doit être revêtu d’une cumenten, moet het in artikel 42 bedoelde indieningsrapport onderte-
signature électronique qualifiée. kend worden door middel van een gekwalificeerde elektronische
handtekening.
```

### flemish-lez-annex-gazette-2017-05-09 p-a67a6466945163eaf69864b4 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07)

```text
§ 2. Les modifications à une offre qui interviennent après la signature § 2. Voor de wijzigingen aan een offerte die tussenkomen na de
du rapport de dépôt, ainsi que son retrait donnent lieu à l’envoi d’un ondertekening van het indieningsrapport, alsook voor de intrekking
nouveau rapport de dépôt qui doit être signé conformément au van de offerte, wordt een nieuw indieningsrapport opgemaakt dat
paragraphe 1er. overeenkomstig de eerste paragraaf getekend wordt.
L’objet et la portée des modifications doivent être indiqués avec Het voorwerp en de draagwijdte van de wijzigingen moeten
précision. nauwkeurig worden vermeld.
Le retrait doit être pur et simple. De intrekking moet onvoorwaardelijk zijn.
Lorsque le rapport de dépôt dressé à la suite des modifications ou du Wanneer het indieningsrapport dat opgesteld wordt ingevolge de
retrait visés à l’alinéa 1er, n’est pas revêtu de la signature visée au wijzigingen of de intrekking bedoeld in het eerste lid, niet voorzien is
paragraphe 1er, la modification ou le retrait est d’office entaché de van de in de eerste paragraaf bedoelde handtekening, brengt dit van
nullité. Cette nullité ne porte que sur les modifications ou le retrait et rechtswege de nietigheid van de wijziging of intrekking met zich mee.
non sur l’offre elle-même. Deze nietigheid slaat slechts op de wijzigingen of de intrekking en niet
op de offerte zelf.
```

### flemish-lez-annex-gazette-2017-05-09 p-e6d7a51edcc3fa4369de8802 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
§ 3. Le présent article n’est pas d’application aux enchères électroni- § 3. Dit artikel is niet van toepassing op elektronische veiling,
ques et ce, conformément à l’article 109, § 1er. overeenkomstig artikel 109, § 1.
```

### flemish-lez-annex-gazette-2017-05-09 p-0301210d17a517658b3ae347 (cited by lk-d6a72485-8e76-48fb-9e1d-f4da92a61d07, lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
Art. 44. § 1er. Les signatures visées à l’article 43 sont émises par la ou Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden
les personne(s) compétente(s) ou mandatée(s) à engager le soumission- afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om
naire. de inschrijver te verbinden.
L’alinéa 1er s’applique à chaque participant lorsque l’offre est déposée Het eerste lid is van toepassing op elke deelnemer aan een
par un groupement d’opérateurs économiques. Ces participants sont combinatie van ondernemers wanneer de offerte wordt neergelegd
solidairement responsables door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk
aansprakelijk.
La responsabilité solidaire visée à l’alinéa 2 ne s’applique pas à un De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet
architecte qui constituerait un groupement au sein duquel il y a un van toepassing op een architect die zou behoren tot een combinatie
entrepreneur. waarin eveneens een aannemer aanwezig is.
```

### flemish-lez-annex-gazette-2017-05-09 p-7117402a9f57ed2dbc9bba2a (cited by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1)

```text
souches, racines, taillis, décombres et déchets; wortels, kreupelhout, puin en afval;
b) de tout élément rocheux quel que soit son volume lorsque les b) van ieder rotsblok, ongeacht zijn volume, wanneer de opdracht-
documents du marché mentionnent que les terrassements, fouilles et documenten vermelden dat de grond-, graaf, of baggerwerken worden
dragages sont exécutés en terrain réputé rocheux, et à défaut de cette uitgevoerd in rotsachtig terrein en, bij gebrek aan deze vermelding, van
mention, de tout élément rocheux, de tout massif de maçonnerie ou de ieder uit één stuk bestaand rotsblok, metselwerk of betonblok waarvan
béton dont le volume d’un seul tenant n’excède pas un demi-mètre het volume een halve kubieke meter niet overschrijdt;
cube;
5° le transport et l’évacuation des produits de déblai, soit en dehors 5° het vervoeren en wegbrengen van graafspecie hetzij buiten het
du domaine du pouvoir adjudicateur, soit aux lieux de remploi dans domein van de aanbestedende overheid, hetzij naar de plaatsen voor
l’étendue des chantiers, soit aux lieux de dépôt prévus, suivant les hergebruik binnen de grenzen van de bouwplaatsen, hetzij naar de
prescriptions des documents du marché; stortplaatsen waarin de opdrachtdocumenten voorzien;
6° tous frais généraux, frais accessoires et frais d’entretien pendant 6° alle algemene, bijkomende en onderhoudskosten gedurende de
l’exécution et le délai de garantie. uitvoerings- en waarborgtermijn.
Sont également inclus dans le prix du marché tous les travaux qui, Zijn eveneens inbegrepen in de prijs van de opdracht, alle werkzaam-
par leur nature, dépendent de ou sont liés à ceux qui sont décrits dans heden die uit hun aard afhangen van of samenhangen met deze die in
les documents du marché. de opdrachtdocumenten zijn beschreven.
```

### flemish-lez-annex-gazette-2017-05-09 p-ea09b41830c5252fc7f75080 (cited by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561, lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1)

```text
§ 2. Sauf disposition contraire dans les documents du marché, sont § 2. Behoudens andersluidende bepaling in de opdrachtdocumenten
inclus dans les prix tant unitaires que globaux des marchés de zijn inbegrepen in de eenheidsprijzen en globale prijzen van de
fournitures, tous les frais, mesures et impositions quelconques inhé- opdrachten voor leveringen, alle kosten, metingen en prestaties die
rents à l’exécution du marché, notamment : inherent zijn aan de uitvoering van de opdracht, met name :
1° les emballages, sauf si ceux-ci restent propriété du soumission- 1° de verpakkingen, behalve wanneer ze eigendom blijven van de
naire, les frais de chargement, de transbordement et de déchargement inschrijver en het laden, de overslag, het overladen, het vervoer, de
intermédiaire, de transport, d’assurance et de dédouanement; verzekering en het inklaren;
2° le déchargement, le déballage et la mise en place au lieu de 2° het lossen, uitpakken en stapelen op de plaats van levering, op
livraison, à condition que les documents du marché mentionnent le lieu voorwaarde dat de opdrachtdocumenten de juiste plaats van levering
exact de livraison et les moyens d’accès; en de toegangsmogelijkheden vermelden;
3° la documentation relative à la fourniture; 3° de documentatie die met de levering verband houdt;
4° le montage et la mise en service; 4° het monteren en het bedrijfsklaar maken;
5° la formation nécessaire à l’usage. 5° de voor het gebruik noodzakelijke vorming.
```

### flemish-lez-annex-gazette-2017-05-09 p-379eca751aab85c6a8155cb4 (cited by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561)

```text
§ 3. Sauf disposition contraire dans les documents du marché, sont § 3. Behoudens andersluidende bepaling in de opdrachtdocumenten
inclus dans les prix tant unitaires que globaux des marchés de services, zijn inbegrepen in de eenheidsprijzen en globale prijzen van de
tous les frais, mesures et impositions quelconques inhérents à l’exécu- opdracht voor diensten, alle kosten, metingen en prestaties die inherent
tion du marché, notamment : zijn aan de uitvoering van de opdracht, met name :
1° la gestion administrative et le secrétariat; 1° de administratie en het secretariaat;
2° le déplacement, le transport et l’assurance; 2° de verplaatsing, het vervoer en de verzekering;
3° la documentation relative aux services; 3° de documentatie die met de diensten verband houdt;
4° la livraison de documents ou de pièces liés à l’exécution; 4° de levering van documenten of stukken die inherent zijn aan de
uitvoering;
5° les emballages; 5° de verpakkingen;
6° la formation nécessaire à l’usage; 6° de voor het gebruik noodzakelijke vorming;
7° le cas échéant, les mesures imposées par la législation en matière 7° in voorkomend geval, de maatregelen die door de wetgeving
de sécurité et de santé des travailleurs lors de l’exécution de leur travail. inzake de veiligheid en de gezondheid van de werknemers worden
opgelegd voor de uitvoering van hun werk.
55422 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
CHAPITRE 5. — Correction des erreurs et vérification des prix ou des coûts HOOFDSTUK 5. — Verbetering van fouten en nazicht van prijzen of kosten
```

### flemish-lez-annex-gazette-2017-05-09 p-7ae819b931ad93c189726700 (context by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561)

```text
Art. 33. Après avoir procédé à la rectification des offres conformé- Art. 33. Na de verbetering van de offertes overeenkomstig artikel 34,
ment à l’article 34, le pouvoir adjudicateur procède à une vérification gaat de aanbestedende overheid over tot het prijs- of kostenonderzoek
des prix ou des coûts de l’offre conformément à l’article 35 et, en cas de overeenkomstig artikel 35 en, in geval van vermoeden van abnormaal
suspicion de prix ou de coûts anormalement bas ou élevés, il procède à hoge of lage prijzen of kosten, gaat zij over tot de in artikel 36 bedoelde
un examen des prix et des coûts tel que visé à l’article 36. prijzen- of kostenbevraging.
```

### public-procurement-award-royal-decree-2017-04-18 p-bcb88c2d59e42c4ac86a0bca (context by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561)

```text
Art. 32.§ 1. Behoudens andersluidende bepaling in de opdrachtdocumenten zijn inbegrepen in de eenheidsprijzen en globale prijzen van de opdrachten voor werken, alle kosten, maatregelen en lasten die inherent zijn aan de uitvoering van de opdracht, met name :
1° in voorkomend geval, de maatregelen opgelegd door de regelgeving inzake veiligheid en gezondheid van de werknemers bij de uitvoering van hun werk;
2° alle werken en leveringen die nodig zijn om de grondafkalvingen en andere beschadigingen te voorkomen en eventueel te verhelpen zoals stempelingen, beschoeiingen en bemalingen;
3° het ongeschonden bewaren en het eventueel verplaatsen en terugplaatsen van kabels en leidingen waarop bij grond-, graaf- of baggerwerken kan worden gestuit, voor zover de wettelijke last hiervoor niet op de eigenaars van die kabels en leidingen rust;
4° het verwijderen binnen de grenzen van de grond-, graaf- of baggerwerken die eventueel noodzakelijk zijn voor de uitvoering van het werk :
a) van grond, slijk en kiezel, stenen, breukstenen, allerlei gesteente, overblijfselen van metselwerk, zoden, beplantingen, struiken, stronken, wortels, kreupelhout, puin en afval;
b) van ieder rotsblok, ongeacht zijn volume, wanneer de opdrachtdocumenten vermelden dat de grond-, graaf, of baggerwerken worden uitgevoerd in rotsachtig terrein en, bij gebrek aan deze vermelding, van ieder uit één stuk bestaand rotsblok, metselwerk of betonblok waarvan het volume een halve kubieke meter niet overschrijdt;
5° het vervoeren en wegbrengen van graafspecie hetzij buiten het domein van de aanbestedende overheid, hetzij naar de plaatsen voor hergebruik binnen de grenzen van de bouwplaatsen, hetzij naar de stortplaatsen waarin de opdrachtdocumenten voorzien;
6° alle algemene, bijkomende en onderhoudskosten gedurende de uitvoerings- en waarborgtermijn.
Zijn eveneens inbegrepen in de prijs van de opdracht, alle werkzaamheden die uit hun aard afhangen van of samenhangen met deze die in de opdrachtdocumenten zijn beschreven.
§ 2. Behoudens andersluidende bepaling in de opdrachtdocumenten zijn inbegrepen in de eenheidsprijzen en globale prijzen van de opdrachten voor leveringen, alle kosten, [1 maatregelen en lasten]1 die inherent zijn aan de uitvoering van de opdracht, met name :
1° de verpakkingen, behalve wanneer ze eigendom blijven van de inschrijver en het laden, de overslag, het overladen, het vervoer, de verzekering en het inklaren;
2° het lossen, uitpakken en stapelen op de plaats van levering, op voorwaarde dat de opdrachtdocumenten de juiste plaats van levering en de toegangsmogelijkheden vermelden;
3° de documentatie die met de levering verband houdt;
4° het monteren en het bedrijfsklaar maken;
5° de voor het gebruik noodzakelijke vorming.
§ 3. Behoudens andersluidende bepaling in de opdrachtdocumenten zijn inbegrepen in de eenheidsprijzen en globale prijzen van de opdracht voor diensten, alle kosten, [1 maatregelen en lasten]1 die inherent zijn aan de uitvoering van de opdracht, met name :
1° de administratie en het secretariaat;
2° de verplaatsing, het vervoer en de verzekering;
3° de documentatie die met de diensten verband houdt;
```

### public-procurement-award-royal-decree-2017-04-18 p-73d7ba13df13a0bc2e96fc1e (cited by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561)

```text
4° de levering van documenten of stukken die inherent zijn aan de uitvoering;
5° de verpakkingen;
6° de voor het gebruik noodzakelijke vorming;
7° in voorkomend geval, de maatregelen die door de wetgeving inzake de veiligheid en de gezondheid van de werknemers worden opgelegd voor de uitvoering van hun werk.
----------
(1)<KB 2018-04-15/01, art. 32, 003; Inwerkingtreding : 28-04-2018>
HOOFDSTUK 5. - Verbetering van fouten en nazicht van prijzen of kosten
```

### public-procurement-award-royal-decree-2017-04-18 p-5f9485a3b41c75bc72a8d808 (context by lk-e0d7d39f-078d-457f-ad0b-6feefbd2a561)

```text
Art. 33. Na de verbetering van de offertes overeenkomstig artikel 34, gaat de aanbestedende overheid over tot het prijs- of kostenonderzoek overeenkomstig artikel 35 en, in geval van vermoeden van abnormaal hoge of lage prijzen of kosten, gaat zij over tot de in artikel 36 bedoelde prijzen- of kostenbevraging.
```

### flemish-lez-annex-gazette-2017-05-09 p-12c7fb09e2b81de2b392dd10 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
§ 2. Lorsque le rapport de dépôt est signé par un mandataire, celui-ci § 2. Als de ondertekening van het indieningsrapport gebeurt door
mentionne clairement son (ses) mandant(s). Le mandataire joint l’acte een gemachtigde, vermeldt hij duidelijk zijn volmachtgever of volmacht-
électronique authentique ou sous seing privé qui lui accorde ses gevers. De gemachtigde voegt de elektronische authentieke of onder-
pouvoirs ou une copie scannée de la procuration. handse akte toe waaruit zijn bevoegdheid blijkt of een scan van het
afschrift van zijn volmacht.
Il fait, le cas échéant, référence au numéro de l’annexe du Moniteur In voorkomend geval verwijst hij naar het nummer van de bijlage
belge qui a publié l’extrait de l’acte concerné, en mentionnant la/les van het Belgisch Staatsblad waarin de akte bij uittreksel is bekendge-
page(s) et/ou le passage concernés. maakt, waarbij ook de betreffende bladzijde(n) en/of passage worden
opgegeven.
En vue de marchés ultérieurs, un mandant peut déposer la procura- Een volmachtgever kan met het oog op latere opdrachten de
tion donnée à cet effet à un ou plusieurs mandataires. Cette procuration volmacht deponeren die hij aan een of meer gemachtigden heeft
ne vaut que pour les marchés du pouvoir adjudicateur auquel elle est gegeven. Deze volmacht geldt alleen voor de opdrachten van de
remise. Le mandataire prévoit, dans chaque offre, une référence à ce aanbestedende overheid waarbij zij is gedeponeerd. De gemachtigde
dépôt. verwijst in iedere offerte naar die deponering.
Le rapport de dépôt signé électroniquement au nom d’une personne Het indieningsrapport dat namens een rechtspersoon elektronisch
morale, à l’aide d’un certificat attribué au nom de cette personne morale wordt ondertekend door middel van een certificaat op naam van deze
qui s’engage uniquement en son nom propre et pour son compte, ne rechtspersoon, die daarbij enkel een verbintenis aangaat in eigen naam
requiert pas de mandat supplémentaire. en voor eigen rekening, vereist geen bijkomende volmacht.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e1eff995420e17f4edc2de4 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
Art. 43. § 1. Behoudens andersluidende bepaling in de opdrachtdocumenten, moet het in artikel 42 bedoelde indieningsrapport ondertekend worden door middel van een gekwalificeerde elektronische handtekening.
§ 2. Voor de wijzigingen aan een offerte die tussenkomen na de ondertekening van het indieningsrapport, alsook voor de intrekking van de offerte, wordt een nieuw indieningsrapport opgemaakt dat overeenkomstig de eerste paragraaf getekend wordt.
Het voorwerp en de draagwijdte van de wijzigingen moeten nauwkeurig worden vermeld.
De intrekking moet onvoorwaardelijk zijn.
Wanneer het indieningsrapport dat opgesteld wordt ingevolge de wijzigingen of de intrekking bedoeld in het eerste lid, niet voorzien is van de in de eerste paragraaf bedoelde handtekening, brengt dit van rechtswege de nietigheid van de wijziging of intrekking met zich mee. Deze nietigheid slaat slechts op de wijzigingen of de intrekking en niet op de offerte zelf.
§ 3. Dit artikel is niet van toepassing op elektronische veiling, overeenkomstig artikel 109, § 1.
```

### public-procurement-award-royal-decree-2017-04-18 p-f83a5ffc4f008b41a1c90a60 (cited by lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om de inschrijver te verbinden.
Het eerste lid is van toepassing op elke deelnemer aan een combinatie van ondernemers wanneer de offerte wordt neergelegd door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk aansprakelijk.
De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet van toepassing op een architect die zou behoren tot een combinatie waarin eveneens een aannemer aanwezig is.
§ 2. Als de ondertekening van het indieningsrapport gebeurt door een gemachtigde, vermeldt hij duidelijk zijn volmachtgever of volmachtgevers. De gemachtigde voegt de elektronische authentieke of onderhandse akte toe waaruit zijn bevoegdheid blijkt of een scan van het afschrift van zijn volmacht.
In voorkomend geval verwijst hij naar het nummer van de bijlage van het Belgisch Staatsblad waarin de akte bij uittreksel is bekendgemaakt, waarbij ook de betreffende bladzijde(n) en/of passage worden opgegeven.
Een volmachtgever kan met het oog op latere opdrachten de volmacht deponeren die hij aan een of meer gemachtigden heeft gegeven. Deze volmacht geldt alleen voor de opdrachten van de aanbestedende overheid waarbij zij is gedeponeerd. De gemachtigde verwijst in iedere offerte naar die deponering.
Het indieningsrapport dat namens een rechtspersoon elektronisch wordt ondertekend door middel van een certificaat op naam van deze rechtspersoon, die daarbij enkel een verbintenis aangaat in eigen naam en voor eigen rekening, vereist geen bijkomende volmacht.
```

### public-procurement-award-royal-decree-2017-04-18 p-c1c6268f7de6dbcc907edb18 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
Art. 45. Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen.
Voor zover dit technisch noodzakelijk is, kan elke aanvraag tot deelneming of offerte met een in het eerste lid bedoelde macro, computervirus of schadelijke instructie, als niet ontvangen worden beschouwd. De aanvraag tot deelneming of de offerte wordt in dat geval geweerd en de kandidaat of inschrijver wordt hiervan op de hoogte gebracht volgens de bepalingen die van toepassing zijn op de informatie aan de kandidaten en inschrijvers.
Indien het in het eerste lid bedoelde stuk geen aanvraag tot deelneming of offerte betreft, kan het, voor zover dit technisch noodzakelijk is, als niet ontvangen worden beschouwd. In dit geval wordt de afzender daarvan onverwijld op de hoogte gebracht.
```

### public-procurement-award-royal-decree-2017-04-18 p-c8751efddf98a2ae60a79ee7 (cited by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 40. De deelnemers aan een combinatie van ondernemers zijn gehouden tot het aanduiden van diegene onder hen die de combinatie zal vertegenwoordigen ten opzichte van de aanbestedende overheid. Wanneer het UEA moet worden ingevuld is deze vermelding opgenomen in het deel II.B van het UEA.
HOOFDSTUK 7. - Regels van toepassing op de handtekeningen en op de communicatiemiddelen
```

### public-procurement-award-royal-decree-2017-04-18 p-b5c0e98fdb7893931b1a52a4 (cited by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 41. Dit hoofdstuk bevat de regels inzake de elektronische handtekeningen en de communicatiemiddelen en is van toepassing bij alle plaatsingsprocedures waarbij gebruik wordt gemaakt van de in artikel 14, § 7, van de wet bedoelde elektronische platformen.
```

### public-procurement-award-royal-decree-2017-04-18 p-a45b6c5197432dda2f1bfa26 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be)

```text
Art. 42. § 1. In het kader van de openbare procedure of de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, is de individuele handtekening van de inschrijver niet vereist op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet, wat betreft de offerte en haar bijlagen en, wanneer dit voorgelegd moet worden, het UEA. Deze documenten worden op een globale manier ondertekend op het erbij horende indieningsrapport.
In het kader van de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, moeten alleen de indieningsrapporten die betrekking hebben op de initiële offerte en de definitieve offerte ondertekend zijn.
§ 2. In het kader van een niet-openbare procedure, een mededingingsprocedure met onderhandeling, een concurrentiegerichte dialoog en een innovatiepartnerschap, is de individuele handtekening van de kandidaat, wat betreft de aanvraag tot deelneming, niet vereist. Dit is evenmin het geval, wanneer dit voorgelegd moet worden, voor het UEA. Beide voormelde documenten kunnen niettemin, op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet, op een globale manier getekend worden op het indieningsrapport dat samen gaat met de aanvraag tot deelneming. Als de ondernemer van deze mogelijkheid geen gebruik maakt, moet het UEA, wanneer dit voorgelegd moet worden, opnieuw worden bijgevoegd en globaal ondertekend naar aanleiding van het in het tweede lid bedoelde indieningsrapport.
Wanneer in een volgende fase offertes en hun bijlagen worden ingediend in één van de in het eerste lid bedoelde procedures, wordt evenmin een individuele handtekening vereist op het ogenblik van het opladen op het elektronisch platform bedoeld in artikel 14, § 7, van de wet. Deze documenten worden op een globale manier getekend op het erbij horende indieningsrapport.
In het kader van de mededingingsprocedure met onderhandeling en het innovatiepartnerschap, moeten evenwel alleen de indieningsrapporten die betrekking hebben op de initiële offerte en de definitieve offerte ondertekend zijn.
§ 3. In geval van een onderhandelingsprocedure zonder voorafgaande bekendmaking, preciseert de aanbestedende overheid of een handtekening vereist is, het type van handtekening, alsook de te ondertekenen documenten.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 91. De Federale Staat, de gemeenschappen en de gewesten, alsook de door hen bepaalde aanbestedende overheden, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 88 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden, en
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 7, 005; Inwerkingtreding : 01-01-2024>
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-e489909a-8156-41e2-92ce-6751b24e87be, lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### flemish-lez-annex-gazette-2017-05-09 p-19706df581ce402624f0b1ac (context by lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1)

```text
Art. 31. Les frais de réception, en ce compris les frais de réception Art. 31. De opleveringskosten, met inbegrip van de keuringskosten,
technique, sont inclus dans les prix unitaires et globaux du marché, à zijn inbegrepen in de eenheidsprijzen en globale prijzen van de
condition que les documents du marché déterminent le mode de calcul opdrachten op voorwaarde dat de opdrachtdocumenten de wijze
de ces frais. bepalen waarop deze kosten zullen worden berekend.
Les frais de réception comprennent notamment les indemnités de De keurings- en opleveringskosten omvatten onder meer de reis- en
parcours, de séjour et de vacation du personnel réceptionnaire. verblijfskosten en de vergoeding van het met de keuring of oplevering
belaste personeel.
```

### flemish-lez-annex-gazette-2017-05-09 p-033a39c99d4c1cd9ca8deae2 (cited by lk-e88d9151-760b-42ed-b9a7-e920d6fd85a1)

```text
Art. 32. § 1er. Sauf disposition contraire dans les documents du Art. 32. § 1. Behoudens andersluidende bepaling in de opdrachtdo-
marché, sont inclus dans les prix tant unitaires que globaux des cumenten zijn inbegrepen in de eenheidsprijzen en globale prijzen van
marchés de travaux, tous les frais, mesures et charges quelconques de opdrachten voor werken, alle kosten, maatregelen en lasten die
inhérents à l’exécution du marché, notamment : inherent zijn aan de uitvoering van de opdracht, met name :
1° le cas échéant, les mesures imposées par la législation en matière 1° in voorkomend geval, de maatregelen opgelegd door de regelge-
de sécurité et de santé des travailleurs lors de l’exécution de leur travail; ving inzake veiligheid en gezondheid van de werknemers bij de
uitvoering van hun werk;
2° tous les travaux et fournitures tels que étançonnages, blindages et 2° alle werken en leveringen die nodig zijn om de grondafkalvingen
épuisements, nécessaires pour empêcher les éboulements de terre et en andere beschadigingen te voorkomen en eventueel te verhelpen
autres dégradations et pour y remédier le cas échéant; zoals stempelingen, beschoeiingen en bemalingen;
3° la parfaite conservation, le déplacement et la remise en place 3° het ongeschonden bewaren en het eventueel verplaatsen en
éventuels des câbles et canalisations qui pourraient être rencontrés dans terugplaatsen van kabels en leidingen waarop bij grond-, graaf- of
les fouilles, terrassements ou dragages, pour autant que ces prestations baggerwerken kan worden gestuit, voor zover de wettelijke last
ne soient pas légalement à la charge des propriétaires de ces câbles et hiervoor niet op de eigenaars van die kabels en leidingen rust;
canalisations;
4° l’enlèvement, dans les limites des fouilles, terrassements ou 4° het verwijderen binnen de grenzen van de grond-, graaf- of
dragages éventuellement nécessaires à l’exécution de l’ouvrage : baggerwerken die eventueel noodzakelijk zijn voor de uitvoering van
het werk :
a) de terres, vases et graviers, pierres, moellons, enrochements de a) van grond, slijk en kiezel, stenen, breukstenen, allerlei gesteente,
toute nature, débris de maçonnerie, gazons, plantations, buissons, overblijfselen van metselwerk, zoden, beplantingen, struiken, stronken,
```

### flemish-lez-annex-gazette-2017-05-09 p-457a6acd79b8b23d9632a0ef (context by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
tes de l’Etat membre dans lequel il est établi et leur demander une wenden tot de bevoegde instanties van de Lidstaat waarin hij gevestigd
déclaration officielle l’attestant. Le modèle de ce type de déclaration est is om hen te vragen een officiële verklaring af te leveren waarin dit
mis à la disposition par le biais de la base de données des certificats en wordt bevestigd. Het model voor dit type van verklaring is ter
ligne, « e-Certis ». beschikking gesteld via de onlinedatabank van certificaten “e-Certis”.
```

### flemish-lez-annex-gazette-2017-05-09 p-b22c4f417ebb9b93ec036023 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Art. 73. Le présent article transpose l’article 63 de la directive Art. 73. Dit artikel geeft omzetting aan artikel 63 van de richtlijn
2014/24/UE et correspond à l’article 74 de l’arrêté royal du 15 juillet 2011. 2014/24/EU en stemt overeen met artikel 74 van het koninklijk besluit
Il traite du cas du candidat ou du soumissionnaire qui ne répond pas van 15 juli 2011. Het handelt over het geval van de kandidaat of
par lui-même aux critères de sélection et qui fait dès lors appel à la inschrijver die zelf niet beantwoordt aan de selectiecriteria en die
capacité d’entités tierces. bijgevolg beroep doet op de draagkracht van derde entiteiten.
Selon le paragraphe 1er, alinéa 1er, un candidat ou un soumission- Volgens paragraaf 1, eerste lid, kan een kandidaat of inschrijver voor
naire peut se prévaloir, pour un marché déterminé, de la capacité een bepaalde opdracht beroep doen op de draagkracht van andere
d’autres entités (sous-traitantes ou non) et ce, quelle que soit la nature entiteiten (onderaanneming of andere) en dit ongeacht de aard van de
des liens juridiques existant entre lui-même et ces entités. Il doit juridische band tussen hem en deze entiteiten. Hij moet niettemin aan
cependant apporter au pouvoir adjudicateur la preuve qu’il disposera de aanbestedende overheid het bewijs verstrekken dat hij voor de
réellement pour l’exécution du marché des moyens nécessaires mis à uitvoering van de opdracht reëel over de nodige middelen zal
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55375
disposition par de telles entités. Dans son arrêt Holst Italia du beschikken die door die entiteiten ter beschikking worden gesteld. Het
2 décembre 1999 (n° C-176/98) et plus récemment dans son arrêt Hof van Justitie had in zijn arrest Holst Italia van 2 december 1999 (nr. C-
« Ostas celtnieks” du 14 janvier 2016 (n° C-234/14), la Cour de justice 176/98) en meer recent in zijn arrest “Ostas celtnieks” van
de l’Union européenne a eu à se prononcer sur cette problématique. Elle 14 januari 2016 (nr. C-234/14), de gelegenheid om zich uit te spreken
s’est posée la question de savoir si un pouvoir adjudicateur peut omtrent deze problematiek. Zij heeft zich de vraag gesteld of een
imposer la manière dont les soumissionnaires disposent des moyens aanbestedende overheid de wijze waarop de inschrijvers beschikken
d’autres entités dans leur marché ou si ces derniers peuvent en décider over de middelen van andere entiteiten mag opleggen, of het aan de
librement. La Cour a conclu que « le soumissionnaire est libre de inschrijvers toekomt hierover vrij te beschikken. Het Hof heeft besloten
```

### flemish-lez-annex-gazette-2017-05-09 p-ab684ce4056121bc8b8ce5e3 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
choisir, d’une part, la nature juridique des liens qu’il entend établir avec dat de inschrijver “vrij [is] om te kiezen welke juridische aard de
les autres entités dont il fait valoir les capacités aux fins de l’exécution banden hebben die hij wenst aan te knopen met de andere entiteiten op
d’un marché déterminé et, d’autre part, le mode de preuve de wier draagkracht of bekwaamheden hij zich beroept om een bepaalde
l’existence de ces liens ». Elle considéra également que puisque les opdracht uit te voeren, en om te kiezen op welke wijze die banden
articles 47, paragraphe 2, et 48, paragraphe 3, de la directive 2004/18/CE kunnen worden aangetoond”. Bovendien overweegt het Hof dat de
prévoient expressément que « ce n’est qu’à titre d’exemple que la artikelen 47, tweede lid , en 48, derde lid, van richtlijn 2004/18/EG,
production de l’engagement d’autres entités de mettre à la disposition uitdrukkelijk bepalen “dat bijvoorbeeld de overlegging van de verbin-
du soumissionnaire les moyens nécessaires à l’exécution du marché tenis van andere entiteiten om aan de inschrijver de middelen die
constitue une preuve acceptable du fait qu’il disposera effectivement de noodzakelijk zijn voor de uitvoering van de opdracht ter beschikking te
ces moyens ». A toutes fins utiles, il est toutefois recommandé pour stellen, acceptabel bewijs is van het feit dat hij daadwerkelijk over die
éviter toute contestation ultérieure que le candidat ou soumissionnaire middelen zal beschikken”. Voor wat kan dienen wordt evenwel
prouve par un écrit qu’il est en mesure de recourir aux services des aangeraden, om elke latere betwisting uit te sluiten, dat de kandidaat of
entités auxquelles il se réfère et que, compte tenu des références inschrijver bewijst door middel van een geschrift dat hij in staat is op de
invoquées, ces entités prendront une part appropriée dans cette diensten van de entiteiten waarnaar hij verwijst beroep te doen en dat
exécution. deze entiteiten een passend deel van de uitvoering voor hun rekening
zullen nemen.
Enfin, en ce qui concerne les critères relatifs aux titres d’études et Bovendien mogen de kandidaten of inschrijvers, wat betreft de
professionnels ou à l’expérience professionnelle pertinente, les candi- criteria inzake studie- of beroepskwalificaties of andere pertinente
dats ou soumissionnaires ne peuvent avoir recours à la capacité beroepservaring, geen beroep doen op de draagkracht van andere
d’autres entités que lorsque ces dernières exécutent effectivement les entiteiten dan wanneer deze laatste ook effectief de werken of diensten
```

### flemish-lez-annex-gazette-2017-05-09 p-5fef2aae42475087eae9e453 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
travaux ou fournissent les services pour lesquels ces capacités sont waarvoor hun draagkracht nodig is zullen uitvoeren of leveren.
requises.
Selon l’alinéa 2, le pouvoir adjudicateur doit vérifier si les entités à la Volgens het tweede lid moet de aanbestedende overheid nagaan of
capacité desquelles il est fait appel ne se trouvent pas en situation de entiteiten op wiens draagkracht beroep wordt gedaan zich niet
d’exclusion. Lorsqu’un motif d’exclusion obligatoire ou un motif bevinden in een uitsluitingssituatie. Wanneer een verplichte uitslui-
d’exclusion relatif aux dettes fiscales ou sociales est détecté dans le chef tingsgrond vastgesteld werd, of een uitsluitingsgrond inzake fiscale of
de l’entité dont la capacité est invoquée ou que cette dernière ne sociale schulden, in hoofde van de entiteit op wiens draagkracht beroep
satisfait pas au critère de sélection relatif à la capacité à laquelle il est wordt gedaan, of dat deze laatste niet voldoet aan het selectiecriterium
fait appel, le pouvoir adjudicateur doit exiger son remplacement. Par betreffende de capaciteit waarop beroep wordt gedaan, moet de
contre, lorsqu’un motif d’exclusion facultatif est détecté dans le chef de aanbestedende overheid diens vervanging eisen. Wanneer het echter
cette entité, le pouvoir adjudicateur peut exiger son remplacement sans gaat om een facultatieve uitsluitingsgrond, staat het de aanbestedende
qu’il ne s’agisse ici d’une obligation. Il convient en outre de souligner overheid vrij al dan niet diens vervanging te eisen, zonder verplichting
que lorsque le remplacement de l’entité à la capacité de laquelle il est daartoe. Daar dient nog aan toegevoegd dat wanneer de vervanging
fait appel est demandé, l’absence de remplacement donne lieu à la gevraagd wordt van een entiteit op wiens draagkracht beroep wordt
non-sélection. gedaan, het uitblijven van deze vervanging aanleiding geeft tot een
beslissing tot niet-selectie.
L’alinéa 3 précise que la disposition s’applique également aux Het derde lid verduidelijkt dat de bepaling ook van toepassing is op
groupements d’opérateurs économiques qui entendent faire valoir la de combinaties van ondernemingen die de capaciteiten van de
capacité des participants au groupement ou celle d’entités tierces. deelnemers aan de combinatie of van derde entiteiten willen laten
gelden.
```

### flemish-lez-annex-gazette-2017-05-09 p-9ae9a77aece34810d33adbd7 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Le paragraphe 2 reprend le contenu de l’article 12, alinéa 2, de l’arrêté Paragraaf 2 herneemt de inhoud van artikel 12, tweede lid, van het
royal du 15 juillet 2011. Une nouveauté est toutefois introduite au koninklijk besluit van 15 juli 2011. Nieuw is echter dat bepaalde
niveau des informations à remplir dans le DUME, tout au moins inlichtingen ook in het UEA dienen ingevuld te worden, tenminste
lorsqu’un DUME doit être rempli, c’est-à-dire lorsque la valeur estimée wanneer het UEA moet worden ingevuld, namelijk voor de opdrachten
des marchés atteint le seuil fixé pour la publicité européenne (pour de waarvan de geraamde waarde de drempel voor de Europese bekend-
plus amples informations et pour les exceptions, voir commentaire making bereikt (zie voor nadere toelichting, alsook voor de uitzonde-
relatif à l’article 38). Il est dans ce cas en effet nécessaire de remplir la ringen, naar de commentaar bij artikel 38). In dat geval is het namelijk
partie II, C, du DUME. nodig deel II, C, van het UEA in te vullen.
En outre, selon ce même paragraphe, le candidat ou le soumission- Bovendien heeft de kandidaat of inschrijver volgens deze paragraaf
naire a l’obligation : ook de verplichting :
1° d’indiquer la part du marché pour laquelle il fait appel à la 1° aan te duiden voor welk deel van de opdracht hij op de
capacité d’un tiers; et draagkracht van een derde beroep doet;
2° d’identifier l’entité à laquelle il est fait appel. 2° de identiteit aan te geven van de entiteit op wie hij beroep doet.
Cependant, le présent paragraphe distingue les procédures en une Er is echter in deze paragraaf een onderscheid tussen de éénstaps- en
phase et les procédures en deux phases. Dans le premier cas, les de tweestapsprocedures. In het eerste geval moeten de vermeldingen
mentions doivent être reprises dans l’offre et dans le second cas, la hernomen zijn in de offerte en in het tweede geval moet deze zowel in
mention doit l’être tant dans la demande de participation que dans de aanvraag tot deelneming als in de offerte worden vermeld.
l’offre.
En outre, il est intéressant de rappeler que l’opérateur économique Het is interessant erop te wijzen dat de ondernemer die op
qui participe à titre individuel à une procédure de marchés publics mais individuele basis deelneemt aan een overheidsopdrachtenprocedure,
```

### flemish-lez-annex-gazette-2017-05-09 p-83c3ab12dcf276c043059954 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
qui recourt à la capacité d’une ou de plusieurs autres entités, doit maar een beroep doet op de draagkracht van een of meer andere
fournir son DUME ainsi qu’un DUME distinct contenant les informa- entiteiten, zijn UEA moet verstrekken, alsook een afzonderlijk UEA dat
tions pertinentes pour chacune des entités auxquelles il fait appel, à de nodige informatie bevat voor elk van de entiteiten op wie hij een
tout le moins pour les marchés pour lesquels le DUME doit être rempli. beroep doet, althans voor de opdrachten waarvoor een UEA moet
worden ingevuld.
L’alinéa 2 du paragraphe 2 dispose que la communication par Het tweede lid van paragraaf 2 stelt de communicatie door de
l’opérateur économique de l’identité de l’entreprise tierce et de la part ondernemer van de identiteit van de derde onderneming en van het
du marché pour laquelle il a l’intention de faire appel à la capacité de deel van de opdracht waarvoor hij voornemens is beroep te doen op de
cette entité ne préjuge pas la question de la responsabilité de capaciteit van deze entiteit niet vooruitloopt op de verantwoordelijk-
l’opérateur économique principal. Les alinéas 3 et 4 ne nécessitent pas heid van de hoofdondernemer. Het derde en vierde lid behoeven geen
de commentaires. nadere commentaar.
55376 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### flemish-lez-annex-gazette-2017-05-09 p-d4700640592ffe8ec17bb3ae (context by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Art. 74. Le présent article transpose partiellement l’article 71 de la Art. 74. Dit artikel geeft gedeeltelijk omzetting aan artikel 71 van de
directive 2014/24/UE et correspond à l’article 12, alinéa 1er, de l’arrêté richtlijn 2014/24/EU en stemt overeen met artikel 12, eerste lid, van het
royal du 15 juillet 2011. Il vise le cas de l’opérateur économique qui fait koninklijk besluit van 15 juli 2011. Het beoogt het geval van de
appel à la sous-traitance sans que la capacité du sous-traitant ne soit ondernemer die beroep doet op de onderaanneming zonder dat hierbij
invoquée. beroep wordt gedaan op de draagkracht van de onderaannemer.
L’alinéa 2 dispose que la communication par l’opérateur économique Het tweede lid stelt dat het doorgeven door de ondernemer van de
de l’identité du sous-traitant et de la part du marché qu’il a l’intention identiteit van de onderaannemer en van het deel van de opdracht dat
de sous-traiter ne préjuge pas la question de la responsabilité de hij voornemens is in onderaanneming te geven, niet vooruitloopt op de
l’opérateur économique principal. vraag van de verantwoordelijkheid van de hoofdondernemer.
CHAPITRE 13. — Modalités d’examen des offres et régularité des offres HOOFDSTUK 13. — Modaliteiten voor het onderzoek van de offertes
en regelmatigheid van de offertes
```

### public-procurement-award-royal-decree-2017-04-18 p-dd1abbbe8eba569f4e9c555b (context by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Art. 72. § 1. De aanbestedende overheid kan eisen dat de certificaten, verklaringen en andere bewijsmiddelen bedoeld in paragraaf 2 en in de artikelen 67, 68 en 70 worden voorgelegd om aan te tonen dat gronden voor uitsluiting als bedoeld in de artikelen 67 tot 69 van de wet ontbreken en dat de selectiecriteria overeenkomstig artikel 71 van de wet zijn vervuld.
De aanbestedende overheid eist geen andere bewijsmiddelen dan die bedoeld in dit artikel en in artikel 77 van de wet. In verband met artikel 78 van de wet kunnen ondernemers gebruik maken van alle passende middelen om ten aanzien van de aanbestedende overheid te bewijzen dat zij de nodige middelen tot hun beschikking zullen hebben.
§ 2. Onverminderd artikel 67, § 1, vierde lid, van de wet, wordt als voldoende bewijs dat de ondernemer niet verkeert in een van de in de artikelen 67, 68 en 69, eerste lid, 2°, van de wet bedoelde situaties door de aanbestedende overheid aanvaard :
1° voor de in artikel 67 van de wet bedoelde verplichte uitsluitingsgronden, een uittreksel uit het desbetreffende register, zoals een uittreksel uit het strafregister of, bij gebreke daarvan, een gelijkwaardig document dat is afgegeven door een bevoegde rechterlijke of administratieve instantie van het land van oorsprong of het land waar de ondernemer is gevestigd, waaruit blijkt dat aan de betrokken eisen is voldaan;
2° voor de artikelen 68 en 69, eerste lid, 2°, van de wet, een door de bevoegde instantie van het betrokken land afgegeven certificaat.
Wanneer dergelijke documenten of certificaten niet door het betrokken land worden uitgegeven, of indien deze documenten niet alle in de artikelen 67 en 68 van de wet en de in artikel 69, eerste lid, 2°, van de wet, bedoelde gevallen dekken, kunnen zij worden vervangen door een verklaring onder ede of, in landen waar niet voorzien is in verklaringen onder ede, door een plechtige verklaring die door betrokkene wordt afgelegd ten overstaan van een bevoegde rechterlijke of administratieve instantie, een notaris of een bevoegde beroepsorganisatie van het land van herkomst of van het land waar de ondernemer gevestigd is.
De ondernemer kan desgevallend aan de bevoegde overheden van de Lidstaat waarin hij gevestigd is een officiële verklaring vragen die bevestigt dat de in deze paragraaf bedoelde documenten of certificaten niet zijn afgegeven of dat zij niet alle gevallen bedoeld in de artikelen 67 en 68 van de wet en in artikel 69, eerste lid, 2°, van de wet dekken. Die officiële verklaringen worden beschikbaar gesteld via de onlinedatabank van certificaten, e-Certis, vermeld in artikel 76 van de wet.
```

### public-procurement-award-royal-decree-2017-04-18 p-1e2472f6449727724a0f92d9 (cited by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Art. 73. § 1. Overeenkomstig artikel 78 van de wet, kan een ondernemer zich eventueel en voor een welbepaalde opdracht beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn band met die entiteiten, met betrekking tot de in artikel 67 bedoelde criteria inzake economische en financiële draagkracht en de in artikelen 68 en 70 bedoelde criteria inzake technische bekwaamheid en beroepsbekwaamheid. Wat betreft de in artikel 68, § 4, 6°, bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren. Wanneer een ondernemer zich op de draagkracht van andere entiteiten wil beroepen, toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten.
De aanbestedende overheid gaat overeenkomstig de artikelen 73 tot 76 van de wet na of de entiteiten op wier draagkracht een ondernemer zich wil beroepen, aan de selectiecriteria voldoen en of voor hen uitsluitingsgronden bestaan, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet. De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt. De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemers zich beroepen op de draagkracht van de deelnemers aan de combinatie of van andere entiteiten.
§ 2. Wanneer de kandidaat of de inschrijver beroep doet op de draagkracht van andere entiteiten als bedoeld in paragraaf 1, antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 38 bedoeld UEA. Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt. Dit laatste gebeurt :
1° in zijn offerte ingeval de procedure slechts één fase met de indiening van offertes omvat;
2° zowel in zijn aanvraag tot deelneming als in zijn offerte ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat.
De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet.
In de situatie van het eerste lid, 2°, verifieert de aanbestedende overheid in de latere fases van de procedure of de inschrijver de in de inleidende zin van dat lid bedoelde vermeldingen in zijn offerte heeft opgenomen en of deze overeenstemmen met de vermeldingen in zijn aanvraag tot deelneming, die in de eerste fase tot zijn selectie hebben geleid.
De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld.
```

### public-procurement-award-royal-decree-2017-04-18 p-1ba4b37dde6bdfced1c23de8 (context by lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e)

```text
Art. 74. Ten aanzien van onderaannemers op wier draagkracht de ondernemer geen beroep doet, kan de aanbestedende overheid de inschrijver in de opdrachtdocumenten verzoeken om in zijn offerte te vermelden welk gedeelte van de opdracht hij eventueel voornemens is in onderaanneming te geven en welke onderaannemers hij voorstelt.
De in het eerste lid bedoelde vermelding laat de aansprakelijkheid van de inschrijver onverlet.
HOOFDSTUK 13. - Modaliteiten voor het onderzoek van de offertes en regelmatigheid van de offertes
```

### flemish-lez-annex-gazette-2017-05-09 p-3ab7955e842b6ea0ebe994ec (cited by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
Art. 79. Cet article reprend en les fusionnant les articles 83 et 84 de Art. 79. Dit artikel herneemt de artikelen 83 en 84 van het koninklijk
l’arrêté royal du 15 juillet 2011. Un seul et même article concerne besluit van 15 juli 2011 en voegt ze samen. Eén enkele bepaling regelt
désormais aussi bien les marchés de travaux que les marchés de nu de materie niet alleen voor de opdrachten voor werken maar ook
fournitures et de services. voor de opdrachten voor leveringen en diensten.
55380 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
Cette disposition porte sur le métré récapitulatif, tel qu’il est défini à Deze bepaling handelt over de samenvattende opmeting, zoals deze
l’article 2, 7°, ainsi que sur l’inventaire, tel qu’il est défini à l’article 2, 8°, is gedefinieerd in artikel 2, 7°, van dit ontwerp, alsook over de
du présent projet. inventaris, zoals deze is gedefinieerd in artikel 2, 8°, van dit ontwerp.
En vertu du paragraphe 1er, lorsque les documents du marché Krachtens de eerste paragraaf moet de inschrijver, wanneer de
comprennent un métré récapitulatif ou un inventaire, le soumission- opdrachtdocumenten een samenvattende opmeting of een inventaris
naire doit y porter les indications requises et y effectuer les opérations omvatten, er de nodige aanwijzingen in aanbrengen alsook de nodige
arithmétiques nécessaires. rekenkundige bewerkingen uitvoeren.
Le paragraphe 2 traite de la correction par le soumissionnaire de De tweede paragraaf heeft het over de verbetering door de inschrij-
diverses erreurs dans les quantités forfaitaires et présumées, ainsi que ver van diverse fouten in de forfaitaire en vermoedelijke hoeveelheden,
des omissions dans le métré récapitulatif ou dans l’inventaire. Ces alsook van de leemten in de samenvattende opmeting of in de
modifications font l’objet d’une note justificative du soumissionnaire inventaris. Deze wijzigingen zullen het voorwerp uitmaken van een
jointe à l’offre. rechtvaardigende nota van de inschrijver die aan de offerte wordt
toegevoegd.
Pour ce qui concerne les erreurs dans les quantités forfaitaires, il n’est Wat de fouten in de forfaitaire hoeveelheden betreft wordt niet langer
désormais plus nécessaire que cette possibilité de correction soit vereist dat deze mogelijkheid tot verbetering uitdrukkelijk voorzien
```

### flemish-lez-annex-gazette-2017-05-09 p-3ba1bca38735eacaa8a3eecc (cited by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
expressément autorisée dans les documents du marché. La correction zou zijn in de opdrachtdocumenten. De verbetering is bijgevolg
est dès lors permise même si les documents du marché n’en font pas toegelaten, zelfs als dit niet voorzien is door de opdrachtdocumenten.
mention. Pour rappel, une telle autorisation était nécessaire pour les Ter herinnering, een dergelijke toelating was noodzakelijk voor de
marchés de fournitures ou de services. opdrachten voor leveringen of diensten.
La règle a également été modifiée concernant les erreurs découvertes Er is ook een wijziging op het vlak van de ontdekte fouten in de
dans les quantités présumées. Il faut désormais que ces corrections vermoedelijke hoeveelheden. Voortaan moeten dergelijke verbeterin-
soient autorisées dans les documents du marché et ce, également pour gen toegelaten worden in de opdrachtdocumenten en dit eveneens voor
les marchés de travaux. Il s’agit dès lors d’une modification par rapport de opdrachten voor werken. Het betreft een wijziging ten opzichte van
à l’arrêté royal du 15 juillet 2011 qui ne prévoyait cette autorisation que het koninklijk besluit van 15 juli 2011 waarin deze toelating slechts
pour les marchés de fournitures et de services. voorzien was voor de opdrachten voor leveringen en diensten.
Une autre nouveauté réside dans le pourcentage utilisé pour la Een andere nieuwigheid heeft betrekking op het percentage dat
correction des erreurs découvertes dans les quantités présumées. Le gebruikt wordt voor de verbetering van de in de vermoedelijke
soumissionnaire ne corrige les quantités présumées qu’à la condition hoeveelheden ontdekte fouten. De inschrijver verbetert de vermoede-
que la correction en plus ou en moins atteigne au moins dix pour cent lijke hoeveelheden slechts op voorwaarde dat de voorgestelde verbe-
du poste considéré (et non vingt-cinq pour cent). Il s’agit d’un retour en tering in meer of min minstens tien procent bedraagt van de post in
arrière. En effet, ce pourcentage de dix pour cent était déjà prévu par kwestie (en niet vijfentwintig procent). Er wordt terug aangeknoopt
l’arrêté royal du 8 janvier 1996 relatif aux marchés publics de travaux, met de situatie zoals die voorheen van toepassing was. Inderdaad was
de fournitures et de services et aux concessions de travaux publics. in het koninklijk besluit van 8 januari 1996 betreffende de overheidsop-
drachten voor aanneming van werken, leveringen en diensten en de
concessies voor openbare werken, een percentage van tien procent
```

### flemish-lez-annex-gazette-2017-05-09 p-11cdc574b61bbf80c622841f (cited by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
voorzien.
A noter que la note justificative prévue à l’alinéa 2 vise à permettre au De rechtvaardigende nota waarvan sprake in het tweede lid moet de
pouvoir adjudicateur d’apprécier la pertinence des corrections appor- aanbestedende overheid toelaten de pertinentie van de door de
tées par le soumissionnaire. Il pourra ainsi soit accepter les corrections, inschrijver aangebrachte verbeteringen te beoordelen. Aldus kan zij
soit les rectifier, soit même les refuser. Il est important de souligner que deze ofwel aanvaarden, ofwel rechtzetten of zelfs weigeren. Het past te
le non-respect de l’obligation de joindre une note justificative ne melden dat de niet-eerbiediging van de verplichting tot het verstrekken
constitue pas une irrégularité substantielle. A défaut de note justifica- van een rechtvaardigende nota, niet van substantiële aard is. Bij gebrek
tive, le pouvoir adjudicateur peut demander au soumissionnaire de aan een dergelijke nota kan de aanbestedende overheid aan de
justifier ses corrections ou si celui-ci n’apporte pas de justification inschrijver vragen zijn verbeteringen te rechtvaardigen of in geval van
satisfaisante, le pouvoir adjudicateur peut renoncer à prendre en een onvoldoende uitleg, weigeren een verbetering in aanmerking te
considération une correction qu’il n’est pas possible de vérifier. nemen die zij niet kan natrekken.
CHAPITRE 3. — Interprétation, erreurs et omissions HOOFDSTUK 3. — Interpretatie, fouten en leemten
```

### flemish-lez-annex-gazette-2017-05-09 p-a6f7cbcec8421c8fdc626118 (context by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
Art. 80. Le présent article reprend presque sans le modifier, l’arti- Art. 80. Dit artikel herneemt quasi zonder wijziging het artikel 85,
cle 85, § 1er, de l’arrêté royal du 15 juillet 2011. Il mentionne l’ordre de § 1, van koninklijk besluit van 15 juli 2011. Het vermeldt de te volgen
priorité à suivre pour l’interprétation en cas de contradiction entre les orde van voorrang bij de interpretatie in geval van tegenspraak tussen
documents du marché. de opdrachtdocumenten.
Il prévoit, en son alinéa 1er, que les contradictions entre les Aldus voorziet het eerste lid dat de tegenspraak tussen opdrachtdo-
documents du marché doivent se résoudre par la hiérarchie des cumenten dient opgelost te worden met inachtneming van de hiërar-
documents mentionnés dans le présent article. Toutefois, les documents chie van de in dit artikel vermelde documenten. De opdrachtdocumen-
du marché peuvent prévoir un ordre de priorité différent. ten kunnen nochtans een andere voorrangsorde voorzien.
L’alinéa 2 précise également que les contradictions dans les plans ne Het tweede lid verduidelijkt eveneens dat de tegenspraak in de
portent pas préjudice au soumissionnaire puisque ce dernier peut plannen onderling de inschrijver niet schaadt gezien deze laatste kan
prétendre avoir établi son offre sur la base de la thèse qui s’avère être beweren dat hij zijn offerte heeft opgesteld op basis van de aanname die
pour lui la plus avantageuse. A noter néanmoins que les documents du voor hem het meest voordelig blijkt. Er dient niettemin te worden
marché peuvent en disposer autrement. Cette dernière précision vise à toegevoegd dat de opdrachtdocumenten daar anders kunnen over
rechercher l’intention réelle du pouvoir adjudicateur. beschikken. Deze laatste verduidelijking moet toelaten de juiste
bedoeling van de aanbestedende overheid te zoeken.
Il est important de souligner la suppression du paragraphe 2 de Er wordt op gewezen dat de tweede paragraaf van artikel 85 van het
l’article 85 de l’arrêté royal du 15 juillet 2011. Il n’est désormais plus koninklijk besluit van 15 juli 2011 werd geschrapt. Voortaan is dus niet
prévu que les indications portées dans le métré n’ont qu’un statut de langer bepaald dat de aanwijzingen die in de opmeting worden
simple « renseignement » et que le métré ne peut être invoqué que pour aangebracht slechts een statuut van gewone “inlichting” hebben, en dat
suppléer, le cas échéant, à une insuffisance des autres documents du die opmeting slechts kan worden ingeroepen om desgevallend een
```

### public-procurement-award-royal-decree-2017-04-18 p-d9f5a5b765ecb7394c2e5e14 (context by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
Art. 78. De offerte vermeldt :
1° de naam, voornamen, hoedanigheid of beroep, nationaliteit en woonplaats van de inschrijver of voor een rechtspersoon, de handelsnaam of benaming, rechtsvorm, nationaliteit, maatschappelijke zetel, het e-mailadres en, desgevallend, het ondernemingsnummer;
2° a) het totale offertebedrag, belasting over de toegevoegde waarde desgevallend inbegrepen, zoals eventueel gedetailleerd in de samenvattende opmeting of de inventaris;
b) de prijstoeslagen;
c) in voorkomend geval, de prijskortingen of verbeteringen voor het geheel of een deel van de offerte;
d) de prijskorting of verbetering in geval van toepassing van artikel 50;
e) elk ander prijsgegeven zoals voorzien door de opdrachtdocumenten;
3° het nummer en de benaming van de rekening bij een financiële instelling waarop de betaling van de opdracht moet gebeuren;
4° wat de onderaanneming betreft, de eventuele inlichtingen overeenkomstig artikel 74;
5° voor zover de opdrachtdocumenten zulks opleggen, de oorsprong van de te leveren producten en de te verwerken materialen die afkomstig zijn van buiten de Europese Unie, met vermelding per land van oorsprong van de waarde exclusief douanerechten die zij in de offerte vertegenwoordigen. Als de producten of materialen op het grondgebied van de Europese Unie worden afgewerkt of verwerkt, wordt enkel de waarde van deze grondstoffen vermeld;
6° in geval van offertes voor meerdere percelen, overeenkomstig artikel 49 de voorkeurvolgorde van de percelen.
Als de offerte wordt ingediend door een combinatie van ondernemers, zijn de bepalingen van het eerste lid, 1°, van toepassing op elke deelnemer aan de combinatie.
HOOFDSTUK 2. - Samenvattende opmeting en inventaris
```

### public-procurement-award-royal-decree-2017-04-18 p-f36d9c0f56e935158f68afe9 (cited by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
Art. 79. § 1. Indien bij de opdrachtdocumenten een samenvattende opmeting of inventaris is gevoegd, vult de inschrijver deze in en maakt hij de nodige berekeningen.
§ 2. De inschrijver voert, rekening houdende met de opdrachtdocumenten, zijn beroepskennis of persoonlijke vaststellingen, verbeteringen door voor :
1° de fouten die hij ontdekt in de forfaitaire hoeveelheden;
2° de fouten die hij ontdekt in de vermoedelijke hoeveelheden waarvoor de opdrachtdocumenten een dergelijke verbetering toelaten en op voorwaarde dat de voorgestelde verbetering minstens tien percent in meer of in min van de hoeveelheid van de post in kwestie bedraagt;
3° de leemten in de samenvattende opmeting of inventaris.
Hij voegt bij zijn offerte een nota ter verantwoording van deze verbeteringen.
HOOFDSTUK 3. - Interpretatie, fouten en leemten
```

### public-procurement-award-royal-decree-2017-04-18 p-090569e22b364bda5a499fc2 (context by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
Art. 80. Behoudens andersluidende bepaling in de opdrachtdocumenten is de volgende voorrangsorde bepalend voor de interpretatie in geval van tegenspraak tussen de opdrachtdocumenten :
1° de plannen;
2° het bestek;
3° de samenvattende opmeting of de inventaris.
Als de plannen tegenspraak vertonen, kan de inschrijver zich op de voor hem meest gunstige hypothese steunen, tenzij de andere opdrachtdocumenten daarover uitsluitsel geven.
```

### flemish-lez-annex-gazette-2017-05-09 p-b79e558547c053d3de6a8e02 (context by lk-fc09a5e5-51d0-4c05-9e08-074c41fc56d2)

```text
doit être indiquée, que pour autant que les documents du marché aient opzichte van de Europese Unie moet slechts worden aangegeven voor
fixé des exigences à ce propos. Ne sont pas considérés comme pays tiers zover de opdrachtdocumenten eisen hebben gesteld op dit vlak.
les Etats avec lesquels un traité ou un accord commercial en matière de Worden niet beschouwd als derde landen de Staten met wie een
marchés publics a été conclu; verdrag of een handelsakkoord werd afgesloten op het vlak van de
overheidsopdrachten.
Le 6° porte sur l’ordre de préférence devant permettre l’application Het punt 6° slaat op de voorkeursorde die moet toelaten het artikel 49
de l’article 49 dans le cas où le soumissionnaire présente des offres pour toe te passen in het geval waarin de inschrijver offertes aanbiedt voor
plusieurs lots. meerdere percelen.
L’alinéa 2 prévoit que chacun des participants à un groupement Het tweede lid voorziet dat elk van de deelnemers aan een
d’opérateurs économiques mentionne dans son offre des données combinatie van ondernemers in zijn offerte gelijkaardige gegevens
similaires à ce qui est prévu, pour le soumissionnaire, à l’alinéa 1er, 1°. vermeldt als deze die reeds zijn voorzien in het eerste lid, 1°, voor de
inschrijver.
Bien que la disposition reprise à l’article 81, dernier alinéa, de l’arrêté Alhoewel de bepaling in artikel 81, laatste lid van het koninklijk
royal du 15 juillet 2011 ait été supprimée, il reste possible pour un besluit van 15 juli 2011 werd geschrapt, blijft het voor een aanbested-
pouvoir adjudicateur de prévoir, dans les documents du marché, des ende overheid mogelijk in de opdrachtdocumenten de modaliteiten te
modalités de mise à disposition des documents, modèles, échantillons voorzien voor de terbeschikkingstelling van de documenten, de
et autres informations. modellen, de stalen en andere inlichtingen.
CHAPITRE 2. — Métré récapitulatif et inventaire HOOFDSTUK 2. — Samenvattende opmeting en inventaris
```

### flemish-lez-annex-gazette-2017-05-09 p-88f2fc01995b0e113c286e84 (context by lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
§ 2. Pour ce qui concerne les critères de sélection et le cas échéant les § 2. Wat de selectiecriteria betreft en, in voorkomend geval, de
règles et critères objectifs pour la limitation du nombre de candidats, objectieve regels en criteria voor de beperking van het aantal kandida-
pour les marchés visés au paragraphe 1er, alinéa 1er, les documents et ten, moeten de documenten en certificaten, wat de in paragraaf 1,
certificats justificatifs qui démontrent que l’opérateur économique ne se eerste lid, bedoelde opdrachten betreft, ten laatste op het uiterste
trouve pas dans une situation d’exclusion, sont présentés au plus tard tijdstip voor de indiening van de aanvragen tot deelneming of de
à la date ultime d’introduction des demandes de participation ou des offertes worden voorgelegd.
offres.
Le présent paragraphe ne porte pas préjudice à l’article 93, alinéa 2. Deze paragraaf doet geen afbreuk aan artikel 93, tweede lid.
```

### flemish-lez-annex-gazette-2017-05-09 p-4805d187b001b0e2ec68406f (cited by lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 40. Les participants à un groupement d’opérateurs économi- Art. 40. De deelnemers aan een combinatie van ondernemers zijn
ques doivent désigner celui d’entre eux qui représentera le groupement gehouden tot het aanduiden van diegene onder hen die de combinatie
à l’égard du pouvoir adjudicateur. Lorsque le DUME doit être rempli, zal vertegenwoordigen ten opzichte van de aanbestedende overheid.
cette mention est indiquée dans la partie II.B du DUME. Wanneer het UEA moet worden ingevuld is deze vermelding opgeno-
men in het deel II.B van het UEA.
CHAPITRE 7. — Règles applicables aux signatures HOOFDSTUK 7. — Regels van toepassing op de handtekeningen
et aux moyens de communication en op de communicatiemiddelen
```

### public-procurement-award-royal-decree-2017-04-18 p-8275e343a24204ee65edf0b4 (context by lk-fe8b2b49-1c6a-4ecf-951e-4e6fe5d99442)

```text
Art. 39.§ 1. Onverminderd artikel 73, §§ 3 en 4, van de wet, vormt het loutere feit van de indiening van de aanvraag tot deelneming of van de offerte, voor de opdrachten waarvan het geraamd bedrag lager is dan de drempels voor de Europese bekendmaking, de impliciete verklaring op erewoord van de kandidaat of van de inschrijver dat hij zich niet bevindt in één van de uitsluitingsgevallen bedoeld in de artikelen 67 tot 69 van de wet. Hetzelfde geldt voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de voormelde drempel en die worden geplaatst bij een onderhandelingsprocedure zonder voorafgaande bekendmaking in de in artikel 42, § 1, 1°, b) en d), 2°, 3°, 4°, b), en c), van de wet, bedoelde gevallen.
Wanneer de in het eerste lid bedoelde kandidaat of inschrijver zich in een uitsluitingsgeval bevindt en corrigerende maatregelen doet gelden overeenkomstig artikel 70 van de wet, slaat de impliciete verklaring op erewoord niet op elementen die verband houden met de betreffende uitsluitingsgrond. In dat geval legt hij de schriftelijke beschrijving van de genomen maatregelen voor.
Behoudens andersluidende bepaling in de opdrachtdocumenten, geldt de toepassing van de in het eerste lid bedoelde impliciete verklaring enkel in zoverre de documenten of certificaten betreffende de uitsluitingsgevallen voor de aanbestedende overheid kosteloos toegankelijk zijn via de in artikel 73, § 4, van de wet bedoelde databanken. Voor de elementen die niet vallen onder de impliciete verklaring moeten de ondersteunende documenten en certificaten waaruit blijkt dat de ondernemer zich niet bevindt in een uitsluitingssituatie [1 vóór de limietdatum en het limietuur]1 voor de indiening van de aanvragen tot deelneming of de offertes worden voorgelegd.
Voor de opdracht waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, mag de aanbestedende overheid de kandidaat of inschrijver niet verzoeken het UEA voor te leggen.
§ 2. Wat de selectiecriteria betreft en, in voorkomend geval, de objectieve regels en criteria voor de beperking van het aantal kandidaten, moeten de documenten en certificaten, wat de in paragraaf 1, eerste lid, bedoelde opdrachten betreft, [2 vóór de limietdatum en het limietuur]2 voor de indiening van de aanvragen tot deelneming of de offertes worden voorgelegd.
Deze paragraaf doet geen afbreuk aan artikel 93, tweede lid.
----------
(1)<KB 2018-04-15/01, art. 33, 003; Inwerkingtreding : 28-04-2018>
(2)<KB 2018-04-15/01, art. 34, 003; Inwerkingtreding : 28-04-2018>
```

### flemish-vlarem-ii-1995 p-1a9578bb24cdca5cb7a4eb6e (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.3.3. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-86de77c570fa47688dc2326d (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332)

```text
ART. 5.17.4.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° de brandbestrijdingsmiddelen;
5° in voorkomend geval, het lekdetectiesysteem;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-58ad85b3ac3610b519ef8cfa (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332)

```text
ART. 5.17.4.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-0336978c-ec5a-4f14-8f14-d83dcb530332, lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-7092cbc74343af72c257c494 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§3. Voor de opslag van gevaarlijke vloeistoffen van groep 1 wordt het luchttoevoer- en het luchtafvoersysteem afgesloten met een systeem dat vlamoverslag belet.
```

### flemish-vlarem-ii-1995 p-57bd58de6c89a0dc0bd54b02 (cited by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
ART. 5.17.4.3.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e62d95ccffd0aba44f67e897 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§1. De vaste houders worden gebouwd volgens bijlage 5.17.2.
```

### flemish-vlarem-ii-1995 p-d11404f59a251fa2544769c6 (cited by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
§2. Alle metalen gedeelten van de houders, bestemd voor de opslag van gevaarlijke vloeistoffen van groep 1, het vlottend dak van de houders inbegrepen, worden op equipotentiaal gebracht.
```

### flemish-vlarem-ii-1995 p-c9ed5dd257ba3d9fa7a8bb6b (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c)

```text
ART. 5.17.4.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-0a29ce9b-0e97-4dd9-bc65-c530dc02e11c, lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (context by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (cited by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-99410550b1163d0829f676d5 (context by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§1. De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f809e4d717a0251868026453 (cited by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is het verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in vaste houders aan te leggen in kelders, in bovengrondse lokalen, rechtstreeks onder een gebouw of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
Het is verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan te leggen in kelderverdiepingen.
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-1995 p-77bb25f05e5556b37ad3644c (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
ART. 4.1.9.1.1. (vanaf 2026-11-03)
De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-e0fc41042f289e9b6cc62c2b (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
ART. 4.1.9.2.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-19c33a7693cedd7fb89de47d (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§1. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “A” is aangeduid, stelt een milieucoördinator van het eerste niveau aan.
De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “B” is aangeduid, stelt een milieucoördinator van het tweede niveau aan.
```

### flemish-vlarem-ii-1995 p-045e57febad1369a0b37196c (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§2. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-787889894b7e882c81664931 (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§1. De milieucoördinator heeft on­der meer als taak:
1° bij te dragen tot de ontwikkeling, de in­voering, de toe­passing en de evaluatie van milieuvrien­delijke pro­ductiemethodes en producten;
2° te waken over de naleving van de mi­lieuwetgeving door meer bepaald op re­gel­mati­ge tijdstippen controle uit te oefe­nen op de werkplaatsen, de zuiverings­tech­ni­sche wer­ken en de afvalstromen;
3° de conform punt 2° vastge­stelde tekortkomin­gen te rapporteren aan de be­drijfsleiding en voor­stellen te doen om ze te verhelpen;
4° te waken over of in te staan voor de uit­voering van de voorgeschreven emissie- en immissie­metingen en de regis­tratie van de resultaten ervan;
5° te waken over het bijhouden van het af­valstof­fen­register en het materialenregister en de naleving van de meldingsplicht, vermeld in artikel 6, 23 tot en met 25 en 30 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
6° voorstellen te doen over en bij te dragen tot de in­terne en externe communicatie in ver­band met de ge­volgen voor mens en mi­lieu van de inrich­ting, de producten ervan, de afvalstoffen ervan en de voorzienin­gen en maatregelen om die gevolgen te be­perken;
7° medewerking te verlenen en informatie te verstrekken bij de uitvoering van de evaluaties, vermeld in artikel 5.4.11 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° als een milieubeheersysteem vereist is, minstens een ondersteunende rol op te nemen om het milieubeheersysteem op te stellen en op te volgen;
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voert de milieucoördinator ten minste eenmaal per trimester van een kalenderjaar zelf de controle, vermeld in het eerste lid, 2°, uit. Als de hierna vermelde inrichtingen of activiteiten beschikken over een milieubeheersysteem en een onlinecontrolesysteem dat dezelfde garanties biedt als de voormelde trimestriële controles, wordt de frequentie herleid tot ten minste één controle per kalenderjaar voor:
1° onbemande installaties voor waterwinning;
2° gasontspanningsstations;
3° windturbines;
4° zuiveringsinstallaties voor stedelijk afvalwater van agglomeraties met minder dan 2000 inwonersequivalenten;
5° brandstofverdeelinstallaties voor motorvoertuigen met uitsluitend vloeibare brandstoffen.
```

### flemish-vlarem-ii-1995 p-8e10d44fe97ae6b4ad961648 (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§2. De milieucoördinator geeft advies over elke voorgenomen investering die vanuit milieuoogpunt relevant kan zijn.
Dat advies wordt tijdig ingewonnen en het wordt voorgelegd aan het orgaan dat de beslissing neemt. Op verzoek van de milieucoördinator wordt die gehoord.
```

### flemish-vlarem-ii-1995 p-208db21550fbfa9cd702403b (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§3. De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging.
Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven.
De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan de bedrijfsleiding, de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, aan de vakbondsafvaardiging. Voor inrichtingen die in bedrijf worden genomen, wordt het eerste verslag bezorgd vóór 1 april van het jaar dat volgt op het eerste volledige jaar van bedrijvigheid.
Het verslag wordt ten minste gedurende vijf ­jaar die volgen op het jaar waarop de ge­gevens betrekking hebben, ter inzage gehouden van de toezichthouder.
```

### flemish-industrial-emissions-decree-2026-10-01 p-49d53191dccdae7fa7027151 (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 14. Artikel 4.1.8.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 2 april 2004, wordt vervangen door wat volgt:
"Art. 4.1.8.2. § 1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
§ 2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, § 1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, § 1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.";
```

### flemish-industrial-emissions-decree-2026-10-01 p-d236574b34ed7305239333dd (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 15. In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 mei 2025, wordt afdeling 4.1.9, die bestaat uit artikel 4.1.9.1.1 tot en met 4.1.9.3.1, vervangen door wat volgt:
"Afdeling 4.1.9 Bedrijfsinterne milieuzorg
Onderafdeling 4.1.9.1. Algemeen
```

### flemish-industrial-emissions-decree-2026-10-01 p-b8a7618044f530a947146eec (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 4.1.9.1.1. De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
Onderafdeling 4.1.9.2. De milieucoördinator
```

### flemish-industrial-emissions-decree-2026-10-01 p-95dd417bfc112566aac2abbb (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 75. Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-industrial-emissions-decree-2026-10-01 p-0b38ace441c1329b577b77a9 (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 76. De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-industrial-emissions-decree-2026-10-01 p-4570b75ce20a367b3bf6f4f7 (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
Art. 77. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Bijlage 1 bij het besluit van de Vlaamse Regering tot wijziging van diverse besluiten inzake leefmilieu wat betreft de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen
Bijlage 4.1.9.2.2 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 4.1.9.2.2: Studierichtingen zoals bedoeld in artikel 4.1.9.2.2, § 2 en § 3 van dit besluit en artikel 42, 2° van het VLAREL van 19 november 2010
Masteropleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
- de afstudeerrichting master of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
- manama-opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen.
Bacheloropleidingen:
-voor de professionele bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie;
o de afstudeerrichting "Milieu- en Duurzaamheidsmanagement", behorend tot de opleiding Bedrijfsmanagement, verbonden aan het studiegebied Handelswetenschappen en Bedrijfskunde;
o De afstudeerrichting "Integrale Veiligheid", behorend tot de opleiding Integrale Veiligheid, verbonden aan het studiegebied Industrie en Omgeving;
-voor de academische bachelor:
o opleidingen die verbonden zijn aan de studiegebieden Biotechniek, Industriële Wetenschappen en Technologie, Wetenschappen, Toegepaste Wetenschappen, Toegepaste Biologische Wetenschappen;
o de afstudeerrichting bachelor of science in het milieu- en preventiemanagement verbonden aan het studiegebied Sociale Gezondheidswetenschappen;
-voor de banaba:
o opleidingen met als toelatingsvoorwaarden opleidingen uit de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
Graduaatsopleidingen:
- opleidingen die verbonden zijn aan de studiegebieden Biotechniek en Industriële Wetenschappen en Technologie.
```

### flemish-vlarem-ii-1995 p-2d73abee04813caf6198ec99 (context by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
§8. Als de verandering van een ingedeelde inrichting of activiteit of de wijziging van de indelingslijst tot gevolg heeft dat een ingedeelde inrichting of activiteit voor het eerst inrichtingen of activiteiten omvat die in de vijfde kolom van de indelingslijst met de letter "A" zijn aangeduid, kan de milieucoördinator die op dat ogenblik is aangesteld voor een inrichting of activiteit die in de vijfde kolom van de indelingslijst met de letter "B" is aangeduid, voor het geheel van de inrichtingen en activiteiten die aan de milieucoördinatorplicht onderworpen zijn, verder aangesteld blijven.
```

### flemish-vlarem-ii-1995 p-a7f34f85cb4f973eccddc3b3 (cited by lk-1bde7f94-4577-4f89-83b7-68769142d845)

```text
ART. 4.1.9.2.3. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-eaa2ce0c302c741a4ec390a1 (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.13.1.2. (vanaf 2022-12-12)
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-915dd7f3d986d40fde72edae (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.13.1.5. (vanaf 2022-12-12)
Installaties die (technologische) warmte produceren in lokalen waar producten, gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, worden opgeslagen, mogen niet in direct contact staan met de opgeslagen producten en ook geen hogere oppervlaktetemperatuur dan 100 ° C bezitten.
```

### flemish-vlarem-ii-1995 p-8aebb31d879d55fb1eab2bea (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a)

```text
ART 6.13.2.1. (vanaf 2022-12-12)
Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°.
```

### flemish-vlarem-ii-1995 p-3dfc7ebd22b1cfd32256f987 (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a)

```text
ART 6.13.2.2. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-4e2c2e692efa65a0db5cc381 (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce)

```text
ART 6.13.2.4. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde batterijen en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden bestendig en doeltreffend verlucht conform NBN EN 62485-3.
```

### flemish-vlarem-ii-1995 p-3f0768264cf97e3ae5065c08 (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce)

```text
ART 6.13.2.5. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen.
In de lokalen, vermeld in het eerste lid, zijn draagbare en mobiele blustoestellen aanwezig naar rato van minimaal 1 bluseenheid per 150 m2, met minstens 2 bluseenheden per constructieniveau. Ten minste de helft van de mobiele blustoestellen heeft een capaciteit van 1 of 1,5 bluseenheid.
Het tweede lid is niet van toepassing op transformatoren in afgesloten elektriciteitscabines die voldoen aan de technische voorschriften voor de aansluiting van een elektriciteitscabine, vermeld in de voorschriften van C2/112 van Synergrid. Een staving met een keuring van een erkend controleorganisme, of met een keuring of document van de distributienetbeheerder waarin beschreven is dat aan de voorschriften van C2/112 voldaan wordt, wordt altijd ter beschikking van de toezichthouder gehouden.
In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:
1° met behoud van de toepassing van het Algemeen Reglement voor de Arbeidsbescherming en de codex over het welzijn op het werk mogen werkzaamheden met gereedschappen die vonken, gensters, een blanke vlam of een hittepunt met een temperatuur van boven de 400 ° C opwekken, alleen uitgevoerd worden met een vuurvergunning. Een vuurvergunning is een voorafgaandelijk geschreven machtiging die de werkgever of zijn aangestelde verleent, waarin alle afspraken en voorwaarden opgenomen zijn om een bepaald werk veilig uit te voeren;
2° het is verboden te roken. Dat rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en in de lokalen aangeplakt;
3° de schoorstenen en lozingskanalen van de opgezogen dampen en nevels zijn opgetrokken uit materialen die ingedeeld zijn in brandklasse A1.
```

### flemish-vlarem-ii-1995 p-1e1c7f43835c4003fa42e83b (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce)

```text
ART 6.13.2.6. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-5d416e57c6fb490d3907595e (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
6.10.2.6. (23/01/2011 - ...)
6.10.2.7.
6.10.2.7. (23/01/2011 - ...)
6.10.2.8.
6.10.2.8. (15/10/2023 - ...)
6.10.2.9.
6.10.2.9. (31/07/2022 - ...)
[Afdeling 6.10.3. Bepalingen over bestaande vast opgestelde zendantennes (ing. BVR 16 december 2011, art.6)]
6.10.3.1.
6.10.3.1. (31/07/2022 - ...)
6.10.3.2.
6.10.3.2. (31/07/2022 - ...)
6.10.3.3.
6.10.3.3. (31/07/2022 - ...)
6.10.3.4.
6.10.3.4. (31/07/2022 - ...)
[HOOFDSTUK 6.11. VERBRANDING IN OPEN LUCHT (ing. BVR 16 mei 2014, art. 525, I: 4 oktober 2014)]
6.11.1.
6.11.1. (05/09/2016 - ...)
[HOOFDSTUK 6.12. BEHEERSING VAN STOFEMISSIES TIJDENS BOUW-, SLOOP- EN INFRASTRUCTUURWERKEN (ing. BVR 18 maart 2016, art. 168, I: 5 september 2016)]
```

### flemish-vlarem-ii-1995 p-12b7ee8841ef85945cd4f3bf (cited by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
6.12.1.
6.12.1. (05/09/2016 - ...)
6.12.2.
6.12.2. (05/09/2016 - ...)
6.12.3.
6.12.3. (05/09/2016 - ...)
6.12.4.
6.12.4. (05/09/2016 - ...)
6.12.5.
6.12.5. (... - ...)
6.12.6.
6.12.6. (05/09/2016 - ...)
6.12.7.
6.12.7. (05/09/2016 - ...)
6.12.8.
6.12.8. (05/09/2016 - ...)
[HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
[Afdeling 6.13.1. Gemeenschappelijke bepalingen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.1.1.
6.13.1.1. (12/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-36ab80914d25af064a88eda1 (context by lk-1c826bf5-d630-44b4-9401-6c7eb476f5ce, lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
6.13.1.2.
6.13.1.2. (12/12/2022 - ...)
6.13.1.3.
6.13.1.3. (12/12/2022 - ...)
6.13.1.4.
6.13.1.4. (12/12/2022 - ...)
6.13.1.5.
6.13.1.5. (12/12/2022 - ...)
[Afdeling 6.13.2. Transformatoren, vast opgestelde batterijen en vaste inrichtingen voor het laden van batterijen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.2.1.
6.13.2.1. (12/12/2022 - ...)
6.13.2.2.
6.13.2.2. (12/12/2022 - ...)
6.13.2.3.
6.13.2.3. (12/12/2022 - ...)
6.13.2.4.
6.13.2.4. (12/12/2022 - ...)
6.13.2.5.
6.13.2.5. (12/12/2022 - ...)
6.13.2.6.
```

### flemish-vlarem-ii-1995 p-5216def3cde0038e31859ab6 (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART 6.12.6. (vanaf 2016-09-05)
Op bouwwerven rijden voertuigen niet sneller dan 20 kilometer per uur, zodat het opwaaien van stof wordt beperkt. Bij wegwerkzaamheden rijden voertuigen met een brutogewicht van 3500 kg of meer niet sneller dan 30 kilometer per uur en voertuigen met een brutogewicht van minder dan 3500 kg niet sneller dan 40 kilometer per uur, zodat het opwaaien van stof wordt beperkt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-f31bf73fdc503018778accd1 (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
| | afstand (m) tot
| jaarlijkse doorzet | 10-6 | 10-7
verdeelzuil | 50 m³ | 0 | 8
250 m³ | 5 | 12
750 m³ | 10 | 17
1000 m³ | 11 | 18
2500 m³ | 15 | 20
4° risicoafstanden individuele onderdelen alleen toe te passen als de opslaghouder verder dan 15 m van de tankwagen en het vulpunt is gesitueerd:
a) Vulpunt en opstelplaats tankwagen
| | Afstand (m)
| | Met periodiek geteste terugslagklep | Zonder periodiek geteste terugslagklep
| jaarlijkse doorzet | 10-6 | 10-7 | 10-6 | 10-7
vulpunt en opstelplaats tankwagen | 50 m³ | 4 | 23 | 4 | 24
250 m³ | 20 | 42 | 20 | 48
750 m³ | 25 | 46 | 28 | 54
1000 m³ | 32 | 47 | 36 | 56
2500 m³ | 42 | 50 | 48 | 58
b) opslagzone
| | afstand (m) tot
| Inhoud tank | 10-6 | 10-7
```

### flemish-vlarem-ii-1995 p-8c3bc4961222336ccb1fb5e0 (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
Bovengrondse lpg-houder | 3 m³ | 19 | 50
5 m³ | 19 | 56
10 m³ | 23 | 85
20 m³ | 31 | 118
40 m³ | 48 | 176
Ondergrondse lpg-houder | 3 m³ | 6 | 34
5 m³ | 6 | 40
10 m³ | 7 | 50
20 m³ | 11 | 63
40 m³ | 13 | 101
BIJLAGE 5.17.13. (vanaf 2016-09-05)
...
BIJLAGE 6.12 (vanaf 2016-09-05)
In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer
Algemeen
1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).
2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.
3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.
4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden.
Maatregelen ter beperking van stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen
```

### flemish-vlarem-ii-1995 p-851406d9466061975007eb50 (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
1° Grijpers :
a) hijsen, zwenken en vieren :
1. grijpers die bovenaan geopend zijn, worden niet overladen zodat morsen vermeden wordt;
2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;
3. bij het zwenken worden bruuske bewegingen vermeden zodat stofverspreiding wordt beperken;
b) openen :
1. de grijper wordt traag geopend;
2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;
3. bij een storttrechter (hopper) wordt de grijper pas geopend als hij tot onder de bovenwand van de storttrechter is gezakt;
4. na het ontladen wordt de grijper voldoende lang in de recipiënt gelaten om een stofarme ontlading te garanderen.
2° Wielladers :
a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;
b) bruuske bewegingen met geladen wielladers worden vermeden;
c) geladen wielladers rijden met een aangepaste snelheid;
d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;
e) wielladers worden tijdig gereinigd zodat het stof verwijderd is.
3° Laden en lossen van vrachtwagens :
a) het overladen van de laadbak wordt vermeden;
b) de belading kan gebeuren onder continue verneveling.
Maatregelen ter beperking van stofverspreiding bij sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen
```

### flemish-vlarem-ii-1995 p-030fe5f1abc5bcd896afc365 (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
1° Slijpen en frezen :
a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging. De stofkap wordt zo aangebracht dat de zuigmond van de afzuigapparatuur dicht aansluit bij de slijpschijf;
b) de opening tussen de afzuiging en de zaagsnede wordt klein gehouden zodat het stof optimaal wordt afgezogen;
c) de afzuiging wordt voorzien van een stoffilter;
d) de slijpschijf wordt gekoeld met water, waardoor de ontwikkeling van stof wordt beperkt;
e) er wordt gewerkt in dezelfde richting als de draairichting van de schijf, zodat het stof niet via de gefreesde of geslepen sleuf naar buiten wordt gedreven;
f) door de te slijpen of te frezen delen te bevochtigen wordt de stofontwikkeling tijdens de werken beperkt indien het materiaal dit toelaat.
2° Boren :
a) boorwerken worden uitgevoerd met gereedschappen die voorzien zijn van een stofafzuiging;
b) door de te boren delen te bevochtigen wordt de stofontwikkeling tijdens de boorwerken beperkt indien het materiaal dit toelaat.
3° Zagen :
stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat.
4° Polijsten :
bij het instrooien van de slijtlaag worden voorgemengde zand-cementmengsels toegepast. Zo wordt vermeden dat die mengsels op de werf aangemaakt moeten worden.
5° Sloopwerken :
a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;
b) door de te slopen delen te bevochtigen wordt de stofontwikkeling tijdens de sloopwerken beperkt.
```

### flemish-vlarem-ii-1995 p-70e86f6c159526a5ea369499 (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART. 2.2.0.1. (vanaf 2017-02-27)
De milieukwaliteitsnormen voor geluid en beleidstaken ter zake worden vastgesteld in uitvoering van de wet van 18 juli 1973 op de geluidshinder.
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context by lk-1ec33937-3aae-4fac-9572-6c731d53ea80)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

### flemish-vlarem-ii-1995 p-e6e80961ced80856567e1114 (cited by lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a)

```text
§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:
1° transformatoren die pcb's of pct's bevatten, zoals askareltransformatoren, zijn verboden;
2° de transformatoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme, waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen. Daarvoor wordt onder de transformator in een vloeistofdichte inkuiping voorzien die bij een lekkage de diëlektrische vloeistof opvangt. Bij een bestaande transformator wordt die inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De voorwaarde, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-e0ec376cb411efd47c1f27e0 (context by lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a)

```text
§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid van EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd. Eventuele lekken worden onmiddellijk gedicht. De toezichthouder wordt op de hoogte gebracht van elk vastgesteld lek en van de getroffen maatregelen;
3° alle materialen die met pcb's of pct's verontreinigd zijn, met inbegrip van poetsdoeken, werkkledij en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb's en pct's of het wegnemen van de buitenplaten, de zogenaamde ontkuiping, wordt uitsluitend uitgevoerd door een firma die daarvoor vergund is. Door mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie, maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gelden voor de bestaande transformatoren die pcb's bevatten, de volgende voorwaarden:
a) het bijvullen van transformatoren met pcb's is verboden;
b) het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet als het doel ervan is ervoor te zorgen dat de pcb's die de apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, op voorwaarde dat de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a, lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-6b2a4070f280e8cbac16ed84 (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART. 5.38.0.3. (vanaf 2019-10-01)
Brandvoorkoming en -bestrijding
```

### flemish-vlarem-ii-1995 p-3f2c53b2bd5e63a355cdf2ec (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
§ 1. De verwarming van lokalen waarin springstoffen worden opgeslagen mag niet geschieden met toestellen die een vlam of gloeiend oppervlak vertonen.
```

### flemish-vlarem-ii-1995 p-f7e81a1f32572d4a67eeb4ca (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
§ 2. In de lokalen waarin springstoffen worden opgeslagen, bereid, behandeld of verwerkt is het verboden te roken alsmede werkzaamheden met de open vlam of die vonken kunnen veroorzaken uit te voeren.
```

### flemish-vlarem-ii-1995 p-0d14201849589d34d5902ecc (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART. 5.38.0.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-6d955f18dd8a3486c41e54da (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9d5b8db765e4625fdbbf4195 (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen.
```

### flemish-vlarem-ii-1995 p-c0ebbb91eeef8868e78c4a0b (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART. 5.40.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 40 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventueel toe­passelijke sectorale en bij­zondere voor­waarden zijn onverminderd van toepas­sing.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-7b7d59c9bc4c308dcc9379fb (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
- Er is op 2 juni 2026 bij de Milieu- en Natuurraad van Vlaanderen een aanvraag ingediend voor advies. De Minaraad heeft op 9 juni 2026 laten weten geen advies te verlenen.
- Er is op 2 juni 2026 bij de Sociaal-Economische Raad van Vlaanderen een aanvraag ingediend voor advies. De SERV heeft op 15 juni 2026 laten weten geen advies te verlenen.
- De Raad van State heeft advies 79.799/1/V gegeven op 14 augustus 2026, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-1ae450f7aacb3d9786fd9473 (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART 1. (vanaf 2026-11-03)
In bijlage 1 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, wordt rubriek 38.1 vervangen door wat volgt:
“
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | | | B
".
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-5fed1e84ae23034b34f2798d (cited by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART 2. (vanaf 2026-11-03)
Dit besluit treedt in werking op 3 november 2026.
```

### flemish-vlarem-ii-1995 p-13425bd33f9607c34f93a1eb (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART. 5.32.10.7. (vanaf 2019-10-01)
Specifieke luchtemmissievoorwaarden voor indoorkartings met vaar- of motorvoertuigen met ontploffingsmotoren
Binnen een periode van zes maanden na het verkrijgen van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden op initiatief van en op kosten van de exploitant door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, metingen van CO uitgevoerd in de racehal. Die metingen worden bij normale werking en in de meest slechte omstandigheden uitgevoerd. Deze metingen worden ter evaluatie voorgelegd aan de gezondheidsinspectie en aan de milieudienst van de gemeente.
Tijdens het racen moet de racehal steeds optimaal geventileerd worden om de schadelijke uitlaatgassen af te voeren. Het gehalte aan koolmonoxide (CO) wordt als indicator beschouwd. De ventilatie, hetzij natuurlijk, hetzij door middel van extractoren of mechanische ventilatie, moet zo efficiënt zijn dat nergens in de racehal een CO-gehalte van 50 ppm overschreden wordt en dat over een glijdende uitmiddelingstijd van 8 uren de concentratie maximaal 25 ppm bedraagt. Zo nodig wordt een pauze voorzien om de hal optimaal te verluchten.
In de racehal wordt een CO-detector met alarm geplaatst op een voor de binnenluchtkwaliteit representatief punt, op afstand van de ventilatie-openingen. De detector geeft een auditief en visueel signaal bij een concentratie van 50 ppm CO in de lucht van de racehal. Bij die concentratie worden onmiddellijk alle activiteiten stilgelegd tot normalisatie van de luchtkwaliteit. De detector wordt jaarlijks door een installateur gekeurd.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-2c70b77fd2076f40bbceebdf (context by lk-20d02243-ba79-4147-8ec6-4bad5a984ec8)

```text
ART 3. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-be11cca0d7a6db65f2079379 (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.13.1.3. (vanaf 2022-12-12)
De inrichtingen, vermeld in artikel 6.13.1.1, zijn uitgevoerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-fbe9584ff3924bf4dd5e585c (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 6.13.1.4. (vanaf 2022-12-12)
De inrichtingen, vermeld in artikel 6.13.1.1, voldoen aan de bepalingen van afdeling 4.5.5.
```

### flemish-vlarem-ii-1995 p-f21fe0699a1505330706ad70 (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART. 4.5.5.1. (vanaf 2012-03-31)
```

### flemish-vlarem-ii-1995 p-b4a152f70eb71fc613b22634 (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 1. Het specifieke geluid in open lucht van nieuwe inrichtingen alsmede van veranderingen van bestaande inrichtingen mag op de in § 3 of 4 van artikel 1 van bijlage 4.5.1 bij dit besluit bepaalde meetpunten de met 5 dB(A) verminderde richtwaarde in bijlage 4.5.4 bij dit besluit niet overschrijden.
```

### flemish-vlarem-ii-1995 p-3dbeac4de19d4fc5100f938e (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 2. Onverminderd de bepalingen van § 1 moet het specifieke geluid binnenshuis van nieuwe inrichtingen alsmede van veranderingen van bestaande inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan de volgende bepaling:
het specifieke geluid gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A).
```

### flemish-vlarem-ii-1995 p-61267683ac68e45bf6c59b04 (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 3. Het specifieke geluid in open lucht van bestaande inrichtingen wordt op de in § 3 of 4 van artikel 1 van bijlage 4.5.1 bij dit besluit bepaalde meetpunten zodanig beperkt dat de richtwaarde in bijlage 4.5.4 bij dit besluit zo goed mogelijk wordt benaderd, rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
```

### flemish-vlarem-ii-1995 p-9d3751ae1c4e7764225ac315 (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 4. Onverminderd de bepalingen van § 3 wordt het specifieke geluid binnenshuis van bestaande inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken zodanig beperkt dat de richtwaarden van bijlage 2.2.2 bij dit besluit zo goed mogelijk worden benaderd rekening houdend met de bepalingen van artikel 4.5.1.1 en met gebruik van de beste beschikbare technieken.
```

### flemish-vlarem-ii-1995 p-07565033fc984c268c7f7072 (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 5. ...
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-fbcb8e61ce7c94326655e4fd (cited by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 6. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde voor nieuwe inrichtingen is de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde verminderd met 5 dB(A) en voor bestaande inrichtingen de in bijlage 4.5.4 bij dit besluit aangegeven richtwaarde.
```

### flemish-vlarem-ii-1995 p-541a8de9aa48dc2363a2edc8 (context by lk-248e436c-62af-413f-951b-9d93ac05ef40)

```text
§ 7. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.4 en 4.5.6.5 in bijlage 4.5.6 bij dit reglement.
```

### flemish-vlarem-ii-1995 p-3354a2dfe06f314e9676a50d (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART. 5.6.1.3.3. (vanaf 2025-01-01)
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit conform bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd
```

### flemish-vlarem-ii-1995 p-ab2bf27b160356dc1da3af6d (cited by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART. 5.6.1.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° de brandbestrijdingsmiddelen;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-f44e99f616855a43b4e4b5c4 (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART. 5.6.1.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-d170a26c2397de0ee00c57f9 (cited by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
5.6.1.2.12.
5.6.1.2.12. (01/01/2025 - ...)
5.6.1.2.13.
5.6.1.2.13. (01/01/2025 - ...)
[Subafdeling 5.6.1.3. Opslag van brandbare vloeistoffen in bovengrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.3.1.
5.6.1.3.1. (01/01/2025 - ...)
5.6.1.3.2.
5.6.1.3.2. (01/06/2015 - ...)
5.6.1.3.3.
5.6.1.3.3. (01/01/2025 - ...)
5.6.1.3.4.
5.6.1.3.4. (01/01/2025 - ...)
5.6.1.3.5.
5.6.1.3.5. (01/01/2025 - ...)
5.6.1.3.6.
5.6.1.3.6. (01/06/2015 - ...)
5.6.1.3.7.
5.6.1.3.7. (01/06/2015 - ...)
5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cf76d19a3fef321c6c4375d7 (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
5.6.1.3.8. (23/02/2017 - ...)
5.6.1.3.9.
5.6.1.3.9. (01/06/2015 - ...)
5.6.1.3.10.
5.6.1.3.10. (01/06/2015 - ...)
5.6.1.3.11.
5.6.1.3.11. (01/01/2025 - ...)
5.6.1.3.12.
5.6.1.3.12. (01/06/2015 - ...)
5.6.1.3.13.
5.6.1.3.13. (01/06/2015 - ...)
5.6.1.3.14.
5.6.1.3.14. (01/01/2025 - ...)
5.6.1.3.15.
5.6.1.3.15. (01/01/2025 - ...)
5.6.1.3.16.
5.6.1.3.16. (01/01/2025 - ...)
5.6.1.3.17.
5.6.1.3.17. (01/10/2019 - ...)
5.6.1.3.18.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-26d53fa4-5069-4973-bd6f-4b86a26ec8be)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-8ea3a6976d956aa61866630c (context by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technologieën, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°.
```

### flemish-vlarem-ii-1995 p-753e7c0528b92092bdd12c7a (cited by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-85cdfed268a1e836b8e40f53 (context by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakking.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-129def66c2b5366e60362e59 (context by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
§ 4. Als het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden.
```

### flemish-vlarem-ii-1995 p-0e7982394fbcb8339ab42f41 (cited by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
ART. 6.4.0.1. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (cited by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
```

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (context by lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81)

```text
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
```

