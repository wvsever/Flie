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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-021ef13b-97e9-41c3-a37f-50087e3afef3

- inputSha256: `9bcf334f78fb53a7f33535a2eeffe3e4eae125634e4447ff6752ec8343274300`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context), economic-law-code-2013/p-71074d30dffcaa133224ee5c (context), economic-law-code-2013/p-7b215c1df0cb87ab329aef2c (cited), economic-law-code-2013/p-12e51d0ed85b22b3c23fbf38 (context), civil-code-book-8-evidence-2019/p-e660da28dda12ef184669002 (context), civil-code-book-8-evidence-2019/p-0561c3960c00b906561fe6a3 (cited), civil-code-book-8-evidence-2019/p-fe542389e1cf1c68da9757ac (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), civil-code-book-8-evidence-2019/p-03bb769e7e8e017a42b50c74 (context), civil-code-book-8-evidence-2019/p-cba0ef3347d569e175c31ff0 (cited), civil-code-book-8-evidence-2019/p-d03cf6d4da045900a87c2d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-021ef13b-97e9-41c3-a37f-50087e3afef3","kind":"prohibition","title":"A provider of a qualified or non-qualified electronic timestamp service may never, directly or indirectly, suggest that its service gives a certain date ('vaste dagtekening'), subject to Civil Code art. 8.22 (Code of Economic Law art. XII.25 § 10; sanction art. XV.123)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"van het Burgerlijk Wetboek mag een verlener van een dienst van gekwalificeerde of niet gekwalificeerde elektronische tijdstempel op geen enkel moment, rechtstreeks of onrechtstreeks, laten verstaan dat zijn dienst een vaste dagtekening verleent."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-7b215c1df0cb87ab329aef2c","quote":"Met een sanctie van niveau 5 wordt gestraft"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-7b215c1df0cb87ab329aef2c","quote":"wie rechtstreeks of onrechtstreeks te verstaan heeft gegeven dat zijn dienst een vaste dagtekening verleent in overtreding van artikel XII.25"},{"id":"e6","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-0561c3960c00b906561fe6a3","quote":"De onderhandse akte verkrijgt, ten aanzien van derden, geen vaste dagtekening dan:"},{"id":"e7","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-0561c3960c00b906561fe6a3","quote":"van de dag waarop zij is geregistreerd, ofwel"},{"id":"e8","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-0561c3960c00b906561fe6a3","quote":"van de dag waarop de hoofdinhoud ervan is vastgesteld in een authentieke akte, ofwel"},{"id":"e9","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-0561c3960c00b906561fe6a3","quote":"van de dag waarop minstens"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."},{"id":"e13","sourceId":"civil-code-book-8-evidence-2019","passageId":"p-cba0ef3347d569e175c31ff0","quote":"Inwerkingtreding : 1 november 2020"}],"actor":{"text":"Provider of a qualified or non-qualified electronic timestamp service.","evidenceIds":["e1"]},"action":{"text":"May at no time, directly or indirectly, suggest that its service gives a certain date ('vaste dagtekening').","evidenceIds":["e1"]},"exceptions":[{"text":"The prohibition applies subject to Civil Code art. 8.22, under which a private deed obtains a certain date towards third parties only from the day it is registered, from the day its main content is recorded in an authentic deed, or from the day at least one of the parties can no longer change the deed or its date (for example on the death of one of them).","evidenceIds":["e1","e6","e7","e8","e9"]},{"text":"Components for electronic timestamps supplied, free or for payment, by an administrative authority within the meaning of art. 14 of the coordinated Council of State Acts in performing tasks entrusted to it by or under a law are excluded from the scope of title 2 and its annexes (art. XII.24 § 3).","evidenceIds":["e11","e12"]}],"timing":[{"text":"§ 10 is in force from 28 September 2016.","evidenceIds":["e3"]},{"text":"The reference to Civil Code art. 8.22 was substituted by the Act of 13 April 2019 from 1 November 2020; the earlier reference was not read.","evidenceIds":["e2"]}],"quantities":[{"text":"Suggesting that a timestamp service gives a certain date in breach of art. XII.25 § 10 is punishable by a level 5 sanction (art. XV.123); the amounts of that level were not read here.","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9; passages: p-b49010060ccb2e281a2222a5 (art. XII.25), p-7b215c1df0cb87ab329aef2c (art. XV.123), p-a6bb4307c7c4ecf0a7782f2d (art. XII.24) and Civil Code Book 8 art. 8.22 (p-0561c3960c00b906561fe6a3, archived consolidation updated to 29 March 2024).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived; its title note gives text updates to 4 August 2026 and the archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID, so force on the review date (16 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence or mid-word. Read the original article before relying on the wording.","Scope: art. XII.24 § 2 states that title 2 of Book XII lays down rules supplementing Regulation (EU) 910/2014 for electronic signature, seal, archiving, registered delivery and timestamp services provided by a trust service provider established in Belgium, or for an archiving service operated for its own account by a public body or a person established in Belgium, and that it applies without prejudice to the Archives Act of 24 June 1955. Whether this wording limits the prohibition to services of providers established in Belgium, and how it applies to qualified services of providers established in other Member States, was not analysed and stays unknown.","Transitional rules: title 2 (arts. XII.24 ff.) was inserted by the Act of 21 July 2016 (not archived as such) from 28 September 2016; no other transitional article for this paragraph was found in the archived Code. A search is not proof.","The level 5 sanction scale (Code of Economic Law art. XV.70) and any criminal surcharges were not read.","For Flie: Flie offers no timestamp service to third parties; if it ever showed a time as proof of date to others, it must not suggest that it gives a certain date. This is an interpretation.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): split from the compound record lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9; this record states art. XII.25 § 10 (prohibition for timestamp providers) with its sanction only, with the title 2 scope article, its exclusion and the commencement rules. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e10"],"limits":"Title 2 frames its rules around services of trust service providers established in Belgium (art. XII.24 § 2); the effect for services of providers established elsewhere was not analysed."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e2","e13"],"note":"Start of the reference to Art. 8.22 of the Civil Code in Art. XII.25 § 10 of the Code of Economic Law, and of Book 8 of the Civil Code itself. The prohibition and its sanction (Art. XV.123) were inserted from 28 September 2016 with an earlier reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9","evidenceIds":["e1"],"note":"Successor of the compound record for art. XII.25 § 10, from the same archived text."}]}
```

## lk-02e5c0de-3190-48c0-a1ce-fd436148e27a

- inputSha256: `47d29e76153dff268addea7b3302e5f74829b7d1f3f91b162fbdd19832b6d455`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-3207ce69490222401948bf65 (context), economic-law-code-2013/p-db3b87b48527e264c759ada2 (cited), economic-law-code-2013/p-4d4c30621476a03101f36768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02e5c0de-3190-48c0-a1ce-fd436148e27a","kind":"obligation","title":"When a consumer pays in euro in the enterprise's physical presence, the enterprise also offers an electronic means of payment, from 1 July 2022 (Code of Economic Law art. VI.7/4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-db3b87b48527e264c759ada2","quote":"stelt de onderneming, wanneer de betaling in euro in gelijktijdige fysieke aanwezigheid van de consument en de onderneming plaatsvindt, aan de consument eveneens een elektronisch betaalmiddel ter beschikking."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-db3b87b48527e264c759ada2","quote":"het elektronisch betaalmiddel een ander betaalmiddel dan muntstukken en bankbiljetten uitgedrukt in euro, verstrekt door een betalingsdienstaanbieder"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-db3b87b48527e264c759ada2","quote":"(1)<Ingevoegd bij W 2022-03-17/07, art. 18, 111; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"An enterprise receiving payment in euro from a consumer in their simultaneous physical presence.","evidenceIds":["e1"]},"action":{"text":"Makes an electronic means of payment (any means other than euro coins and banknotes, provided by a payment service provider) available to the consumer as well.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force from 1 July 2022 according to the amendment note.","evidenceIds":["e3"]}],"limitations":["Research package rq-4e76a035358951e1333980724d68253d. The article starts 'Onverminderd artikel VII.30, § 3' (surcharge ban, separate proposition). The definition of payment service provider (art. I.9 2°) was not read.","For Flie: relevant if field staff collect payment from private customers on site; Flie does not process payments and must not present a recorded payment method as compliance evidence.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e3"],"note":"Start that Justel shows for the insertion of Art. VI.7/4 of the Code of Economic Law by the Act of 17 March 2022; no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03087b5d-8db7-44fa-9814-c928b4d74179

- inputSha256: `de310e194f5482e456d1c6b30c6d809d1b2c813d135e9e123a9d2898ce0475ed`
- dependencyDigests: `{"lk-a44e4890-285f-4c21-b672-bd07dcd46028": "4390cf87799506122578bca4522f2789b503578eb26c5ae0f75461118e80995f"}`
- passages: economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (context), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (context), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), economic-law-code-2013/p-65502869e973baea7c45e924 (cited), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (context), economic-law-code-2013/p-eb21379f0360e6394b80a747 (cited), economic-law-code-2013/p-ef3e957016008f2336def534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03087b5d-8db7-44fa-9814-c928b4d74179","kind":"exception","title":"A consumer cannot withdraw from an off-premises contract under which the consumer specifically asked the enterprise to visit for urgent repairs or maintenance, but keeps the right for additional services not explicitly requested and goods other than necessary replacement parts (Code of Economic Law art. VI.73, 8°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"Vallen niet onder de toepassing van dit hoofdstuk:"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de verzekeringsovereenkomsten;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"A consumer who specifically asked the enterprise to visit to carry out urgent repairs or maintenance, for example an emergency roof or plumbing repair.","evidenceIds":["e1","e2"]},"action":{"text":"Cannot exercise the art. VI.67 withdrawal right for that contract.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The withdrawal right still applies to additional services supplied during the visit that the consumer did not explicitly request, and to goods other than replacement parts necessarily used for the maintenance or repairs.","evidenceIds":["e3"]},{"text":"Chapter 3 (off-premises contracts) does not apply to contracts drawn up by a notary or bailiff as public officer or to legal assistance by a lawyer (art. VI.63/1), nor to the contracts listed in art. VI.66 § 1 (daily household deliveries on regular rounds, insurance contracts, charitable sales up to 50 euro, credit agreements under Book VII).","evidenceIds":["e5","e6","e7","e8","e9"]}],"timing":[{"text":"Item 8° carries no amendment marker; art. VI.73 was inserted by W 2013-12-21/23, in force 31 May 2014.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-d88fc745-93ff-4101-8a8c-4db10ba9586f; passages: p-8e598df035314ef254f43f61, p-65502869e973baea7c45e924, p-eb21379f0360e6394b80a747.","What is 'urgent' is not defined in the passages read and is decided by the company with its advisor.","For Flie: a work order created at a customer's urgent request could record that request and separate any extra work; Flie must not decide the qualification itself.","The enterprise must state in the pre-contract information that no withdrawal right exists or the circumstances in which it is lost (art. VI.64 § 1, 10°; lk-c2bbe524-2668-4e03-b520-33d2b4285f01); that is a separate duty, not a condition of this exception.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d88fc745-93ff-4101-8a8c-4db10ba9586f, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.73, 8° exclusion for urgent repairs requested by the consumer. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e4","e10"],"note":"Latest start among the parts this record states: the exclusion of notaries, bailiffs and lawyers in Art. VI.63/1 of the Code of Economic Law, inserted from 1 November 2018. The rule on urgent repairs in Art. VI.73, 8° applies from 31 May 2014. The exclusion of credit agreements in Art. VI.66 § 1, 4° has its present wording since 1 December 2016. Earlier wording of the exclusions may have applied before 1 November 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d88fc745-93ff-4101-8a8c-4db10ba9586f","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.73, 8° exclusion for urgent repairs requested by the consumer."},{"type":"EXCEPTION_TO","target":"lk-a44e4890-285f-4c21-b672-bd07dcd46028","evidenceIds":["e1","e2"],"note":"Excludes the art. VI.67 withdrawal right for urgent repairs or maintenance requested by the consumer, with a carve-back for extras."}]}
```

## lk-039e11d8-561d-4d4a-9bce-75c298cb312f

- inputSha256: `9b3e84b84b2b17d4ab60d36cf59060481eed50fd2034ebbd6e214dc16ba2780c`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-9d10be99b53e41ff53a7152e (context), economic-law-code-2013/p-f1df6a0a04fa197d28726208 (cited), economic-law-code-2013/p-184c695eafc28881d9907384 (context), economic-law-code-2013/p-17f8957966b486b82b52c300 (context), economic-law-code-2013/p-f2ccda100b61b2295dc41bb2 (cited), economic-law-code-2013/p-be44200b36f47bfd476261bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-039e11d8-561d-4d4a-9bce-75c298cb312f","kind":"definition","title":"Standards state the rules of good workmanship; compliance is voluntary unless a law, regulation or contract imposes it (Code of Economic Law art. VIII.1)","actor":{"text":"Any business applying standards (normen) to a product, process or service, including a construction company executing works.","evidenceIds":["e1"]},"action":{"text":"Treats a standard as stating the rules of good workmanship that applied to a given product, process or service when the standard was adopted; complying with it is voluntary.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Compliance becomes mandatory where a statutory, regulatory or contractual provision imposes the standard, for example a contract or specification that refers to an NBN or EN standard.","evidenceIds":["e2"]}],"limitations":["Research package rq-97c9e8cddfef9cbe4d3ffefaf289e354. Book VIII, Title 1 (standardisation); the institutional articles on the Bureau for Standardisation (arts. VIII.4, VIII.7, VIII.13 and VIII.21 in this batch) were read and not proposed.","The courts' use of standards as evidence of good workmanship in construction liability cases is not stated in this article and was not researched.","For Flie: a work order or quote could record which standards the contract refers to, as the company's own information; Flie must not decide that a standard is binding or that work complies with it.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f1df6a0a04fa197d28726208","quote":"Normen geven de regels van goed vakmanschap weer die, op het ogenblik dat ze worden aangenomen, gelden voor een bepaald product"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f1df6a0a04fa197d28726208","quote":"De naleving van de normen gebeurt op vrijwillige basis, tenzij de naleving ervan is opgelegd door een wettelijke, reglementaire of contractuele bepaling."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f2ccda100b61b2295dc41bb2","quote":"Inwerkingtreding : 12 december 2013"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e3"],"note":"Justel shows 12 December 2013 as the entry into force of the Act of 28 February 2013 that created the Code of Economic Law. Art. VIII.1 carries no amendment marker and no start date of its own, so it is read as original text of that Act. The commencement decree for Book VIII is not archived; older Acts may have held the same rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07f5495b-721d-4cfd-8f84-aa61708acfed

- inputSha256: `c33c0f40620c251451ff8aab4f4392663ae55f6d19276f394e7f4c6f0b58302d`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-5b2717aa984a06c7d2b8b7e3 (context), economic-law-code-2013/p-d9ba2664b8a7cd15329d2a95 (cited), economic-law-code-2013/p-442c4b84d595b22f136fa108 (context), economic-law-code-2013/p-60e437bbe9db01a9118aaf24 (context), economic-law-code-2013/p-bab0aa799dbf90193488db04 (cited), economic-law-code-2013/p-71dcf1325456ea3fb3f61659 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07f5495b-721d-4cfd-8f84-aa61708acfed","kind":"financial","title":"Breaching the consumer payment-reminder, information and damages-cap rules of arts. XIX.2-XIX.4 is a level-2 offence, and collecting a consumer debt from a non-debtor (art. XIX.5) a level-4 offence (Code of Economic Law arts. XV.125/2/1 and XV.125/2/2)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"Met een sanctie van niveau 2 worden gestraft, zij die de bepalingen overtreden:"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"met betrekking tot de verplichte verzending van een eerste herinnering en de bijbehorende verzendingsvoorwaarden, de voorwaarden van de kosteloosheid en de verplichte vermeldingen;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"van artikel XIX.3 met betrekking tot de informatieverplichting ten laste van de onderneming;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"met betrekking tot de bovengrens van de schadebedingen"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"Met een sanctie van niveau 4 worden gestraft, zij die de bepalingen overtreden:"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"van artikel XIX.5 met betrekking tot de verboden praktijken bij een minnelijke invordering van schulden van een consument;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-d9ba2664b8a7cd15329d2a95","quote":"W 2023-05-04/02, art. 11, 121; Inwerkingtreding : 01-09-2023"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"de sanctie van niveau 2 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 10 000 euro of tot 4 % van de totale jaaromzet"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"de sanctie van niveau 4 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 50 000 euro of tot 6 % van de totale jaaromzet"}],"actor":{"text":"Undertaking that claims payment of an overdue consumer debt (for example a construction company invoicing a private client).","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level-2 offence if it breaches art. XIX.2 §§ 1-3 (first reminder, its sending conditions, free of charge, mandatory content), art. XIX.3 (evidence and dispute information on request) or art. XIX.4 (cap on damages and permitted payments), and a level-4 offence if it breaches art. XIX.5 (collection from a person who is not the debtor).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Inserted by the law of 4 May 2023, in force 1 September 2023.","evidenceIds":["e7"]}],"quantities":[{"text":"Level 2: EUR 26 to EUR 10,000 or up to 4% of annual turnover if higher; level 4: EUR 26 to EUR 50,000 or up to 6% if higher.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-ba4c85f068f0c446efc200c20da504ea (passage p-d9ba2664b8a7cd15329d2a95, labelled 'Art. XV.125' by the index; the text is arts. XV.125/2/1 and XV.125/2/2). Art. XV.70 (passage p-bab0aa799dbf90193488db04, outside the package) is cited as context for the fine ranges; it was last replaced by the law of 8 May 2022, in force 28 May 2022.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Fine amounts are those of art. XV.70 as archived; the statutory surcharge multiplier (opdeciemen) that applies to criminal fines is not stated in the text and was not checked. Whether an administrative fine or settlement (arts. XV.60/1 ff., XV.61) is used instead was not researched.","Art. XV.125/2/2 also penalises at level 4 duties that bind professional debt collectors (registration, prior checks, formal notice, waiting periods, home visits, telephone calls, information); these are not repeated here because they target collectors, not the creditor collecting its own debt.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e7"],"note":"Start that Justel shows for the insertion of Arts. XV.125/2/1 and XV.125/2/2 of the Code of Economic Law by the Act of 4 May 2023; the quoted parts carry no later marker. The fine amounts of Art. XV.70 are older (28 May 2022). For contracts or debts from before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports, from the Chamber text of the bill, a later start of 1 December 2023 for contracts concluded earlier; not checked here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-09695876-f7b0-414a-bd77-ea33bb2be85a

- inputSha256: `7c07374012936ac85a9ee253671dec99077f824d27ab6f2809c889aee93dc85c`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-0866e8bde94bee302c133a4b (cited), economic-law-code-2013/p-e01c144b663840dae0fe59ff (cited), economic-law-code-2013/p-dac090bb612c628e4e235156 (context), economic-law-code-2013/p-2ad48cad04059ea7fd949dc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09695876-f7b0-414a-bd77-ea33bb2be85a","kind":"obligation","title":"An undertaking with a complaints service must give consumers, in addition to the art. III.74 company data, the service's telephone and fax number and e-mail address so that they can complain or ask for information about a concluded contract (Code of Economic Law art. XVI.2, first sentence)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"Teneinde de consument toe te laten bij een onderneming rechtstreeks een klacht in te dienen of informatie te vragen in verband met een reeds afgesloten overeenkomst"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"verstrekt de onderneming daartoe, aanvullend op de gegevens bedoeld in artikel III.74,"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"en voor zover een klachtendienst bestaat"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"diens telefoon- en faxnummer en elektronisch adres."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"W 2015-10-26/06, art. 64, 028; Inwerkingtreding : 09-11-2015"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-e01c144b663840dae0fe59ff","quote":"Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-0866e8bde94bee302c133a4b","quote":"Titel 2. [1 De behandeling van klachten door de ondernemingen]1"}],"actor":{"text":"Undertaking that has a complaints service for consumers, for example a construction firm handling client complaints after a works contract.","evidenceIds":["e2","e3","e8"]},"action":{"text":"Gives consumers, in addition to the art. III.74 company information, the telephone and fax number and e-mail address of its complaints service so that they can complain directly or ask for information about a contract already concluded.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Applies in so far as a complaints service exists.","evidenceIds":["e3"]}],"timing":[{"text":"The words 'in so far as a complaints service exists' carry the amendment mark of the law of 26 October 2015, in force 9 November 2015; the article was inserted by the law of 4 April 2014, in force 13 May 2014. The archived text does not show the earlier wording.","evidenceIds":["e6","e7"]}],"limitations":["Scope: art. XVI.2 is in Title 2 of Book XVI ('De behandeling van klachten door de ondernemingen'); Book XVI transposes Directive 2013/11/EU on consumer ADR and some provisions of Directive 2006/123/EC (art. XVI.1). No scope exclusion or exception specific to this article was found in Title 2; the definitions of 'consument' and 'onderneming' in Book I were not re-read for this record. Art. XVI.3 (respond to complaints as quickly as possible) is a separate duty. Art. XV.125 penalises breaches of arts. XVI.2 to XVI.4 with a level-2 sanction and bad-faith breaches with a level-3 sanction; the amounts and their reading under Criminal Code art. 78 are not stated here.","Transition: inserted by the Act of 4 April 2014 (art. 3), in force 13 May 2014; amended by the Act of 26 October 2015 (art. 64), in force 9 November 2015, according to the Justel notes. No transitional provision was found in the archived consolidated text; the amending Acts' own transitional provisions were not read and stay unknown.","Requiring a fax number may be outdated in practice, but the archived text still lists it.","The naming prohibition in the second sentence of the article is a separate record.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","LR5 improvement 2026-12-16: split from lk-8fb6b26b-d925-47ec-baad-2273ef287a16, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found filed the naming prohibition as a condition of the information duty; this record states the information duty. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-11-09","evidenceIds":["e6","e7"],"note":"Start of the condition \"in so far as a complaints service exists\" in Art. XVI.2 of the Code of Economic Law (Act of 26 October 2015). The rest of the sentence applies from 13 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8fb6b26b-d925-47ec-baad-2273ef287a16","evidenceIds":["e4"],"note":"Atomic successor: art. XVI.2, first sentence (contact details of the complaints service)."}]}
```

## lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76

- inputSha256: `168b040326a183c9e9937918448a8c31c1f2e756e756c117fc1862b2497b3241`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-33928fffd760cb8a5204a764 (context), economic-law-code-2013/p-f6a9eae3ff6fcaf681a8230a (cited), economic-law-code-2013/p-681bf3454a2014e4680937cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76","kind":"prohibition","title":"In contracts between enterprises, terms are presumed unfair unless proven otherwise that allow unilateral changes of price or conditions without valid reason, shift economic risk without consideration, exclude liability for intent or gross fault, limit evidence or set manifestly disproportionate damages (Code of Economic Law art. VI.91/5, from 1 December 2020)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"Worden behoudens bewijs van het tegendeel vermoed onrechtmatig te zijn de bedingen die ertoe strekken"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"de onderneming het recht te verlenen om zonder geldige reden de prijs, de kenmerken of de voorwaarden van de overeenkomst eenzijdig te wijzigen"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"zonder tegenprestatie het economische risico op een partij leggen indien die normaliter op de andere onderneming of op een andere partij bij de overeenkomst rust"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"de onderneming te ontslaan van haar aansprakelijkheid voor haar opzet, haar zware fout of voor die van haar aangestelden"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"de bewijsmiddelen waarop de andere partij een beroep kan doen te beperken"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"schadevergoedingsbedragen vast te stellen die kennelijk niet evenredig zijn aan het nadeel dat door de onderneming kan worden geleden"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 18, 080; Inwerkingtreding : 01-12-2020>"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"een overeenkomst van bepaalde duur stilzwijgend te verlengen of te vernieuwen, zonder opgave van een redelijke opzegtermijn"}],"actor":{"text":"An enterprise contracting with another enterprise.","evidenceIds":["e1"]},"action":{"text":"Avoids terms presumed unfair unless it proves otherwise, including terms that let it change price, characteristics or conditions unilaterally without valid reason, tacitly renew a fixed-term contract without a reasonable notice period, place economic risk on a party without consideration, exclude liability for its intent or gross fault, limit the other party's means of evidence, or set damages manifestly disproportionate to its possible loss.","evidenceIds":["e1","e2","e8","e3","e4","e5","e6"]},"timing":[{"text":"Inserted with effect from 1 December 2020 according to the amendment note.","evidenceIds":["e7"]}],"limitations":["Research package rq-75b08a008cd9829f652b6e21b16aa0fc lists this passage (p-f6a9eae3ff6fcaf681a8230a) under the mechanical label 'Art. VI.91'; the text is arts. VI.91/5 to VI.91/7. Same scope exclusions as arts. VI.91/1 (public contracts, financial services) and the same unread transitional rule as the companion proposition on arts. VI.91/1-VI.91/4.","For Flie: penalty, retention or risk-transfer clauses in subcontracts (for example for delay) are the company's own; Flie must not apply such a clause automatically as if it were valid.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-01","evidenceIds":["e7"],"note":"Start that Justel shows for the insertion of Art. VI.91/5 of the Code of Economic Law. The later change of 1 January 2023 concerns only item 5°, which is not quoted. The transitional rules of the Act of 4 April 2019 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9

- inputSha256: `687caf894d245a35900735756e3d0553480c64be50c46c0b048dc09e0b016ad7`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-1573eae39ef6933e42bf803b (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (cited), economic-law-code-2013/p-eb21379f0360e6394b80a747 (cited), economic-law-code-2013/p-ef3e957016008f2336def534 (cited), economic-law-code-2013/p-b5d668bce55299532df0fab5 (context), economic-law-code-2013/p-726448d68da9af4d4b143b3c (context), economic-law-code-2013/p-92adad804eed7cc165cff70c (cited), economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (context), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (context), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), economic-law-code-2013/p-65502869e973baea7c45e924 (cited), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9","kind":"obligation","title":"Where a consumer wants services under an off-premises contract with a payment obligation to start during the 14-day withdrawal period, the enterprise must require an express request on a durable medium and ask the consumer to acknowledge losing the withdrawal right once the contract is fully performed; without the request (or without the withdrawal information) the consumer bears no cost for services in that period, and with it pays a proportionate amount on withdrawal; not for construction of new buildings or substantial conversion, where no withdrawal right exists (Code of Economic Law arts. VI.65 § 2, second subparagraph, VI.71 §§ 3-4 and VI.73)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"en de overeenkomst voor de consument een betalingsverplichting inhoudt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-ef3e957016008f2336def534","quote":"voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-92adad804eed7cc165cff70c","quote":"de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten;"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Buiten verkoopruimten gesloten overeenkomsten"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"Vallen niet onder de toepassing van dit hoofdstuk:"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de verzekeringsovereenkomsten;"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek."},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014"}],"actor":{"text":"Enterprise concluding an off-premises service contract (or a contract for non-prepackaged water, gas, electricity or district heating) with a consumer, where the contract places a payment obligation on the consumer (Book VI, Title 3, chapter 3).","evidenceIds":["e1","e2","e15"]},"action":{"text":"Where the consumer wants performance to start during the withdrawal period, requires the consumer's express request on a durable medium and asks the consumer to acknowledge that the withdrawal right is lost once the enterprise has fully performed the contract.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The withdrawal period is 14 days and, for service contracts, runs from the day the contract is concluded (art. VI.67 §§ 1 and 2, 1°), subject to art. VI.68.","evidenceIds":["e5","e6"]},{"text":"Consequence without a request: the consumer bears no cost for services performed wholly or partly during the withdrawal period if the enterprise failed to give the withdrawal information of art. VI.64 § 1, 7° and 9°, or if the consumer did not expressly request the start in accordance with art. VI.65 § 2, second subparagraph (art. VI.71 § 4, 1°, a) and b)).","evidenceIds":["e9","e10"]},{"text":"Consequence with a request: a consumer who withdraws after making the express request pays an amount proportionate to what was supplied up to the notice of withdrawal, calculated on the total contract price or, if that price is excessive, on the market value of what was supplied (art. VI.71 § 3).","evidenceIds":["e7","e8"]},{"text":"A service contract leaves the withdrawal right once the service is fully performed only if, where the consumer has a payment obligation, performance began with the consumer's prior express consent and the consumer acknowledged losing the right (art. VI.73, 1°).","evidenceIds":["e14"]}],"exceptions":[{"text":"No withdrawal right exists for contracts concerning the construction of new buildings and the substantial conversion of existing buildings (art. VI.73, 14°); for those contracts there is no withdrawal period, so on this reading the express-request requirement and the art. VI.71 §§ 3-4 consequences do not apply. Other renovation, repair and maintenance contracts remain covered unless another item of art. VI.73 applies.","evidenceIds":["e11","e12"]},{"text":"No withdrawal right exists for contracts where the consumer specifically asked the enterprise to visit to carry out urgent repairs or maintenance, except for additional services or goods not expressly requested (art. VI.73, 8°).","evidenceIds":["e11","e13"]},{"text":"Chapter 3 of Title 3 of Book VI (off-premises contracts) does not apply to contracts drawn up by a notary or bailiff as public officer, to legal assistance by a lawyer (art. VI.63/1), or to the contracts of art. VI.66 § 1: frequent home deliveries of daily household goods, insurance contracts, charity sales of at most EUR 50 under the conditions of the Act of 25 June 1993, and credit agreements subject to Book VII.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Art. VI.65 § 2, second subparagraph in its present wording since the Act of 8 May 2022, in force 28 May 2022 (chapter in force since 31 May 2014). The request must precede the start of performance within the 14-day period.","evidenceIds":["e4","e21","e5"]}],"limitations":["Split in LR5 from lk-ff8353eb-d786-4c3f-afae-d46744de8718; passages: p-19a6cad51a92b5b1c757de61, p-92adad804eed7cc165cff70c, p-8e598df035314ef254f43f61, p-ef3e957016008f2336def534, p-65502869e973baea7c45e924, p-eb21379f0360e6394b80a747.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (copy updated to 4 August 2026). The passages have no version ID; force on 16 December 2026 and any amendment not in the archived copy were not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-sentence.","Applies to contracts between an enterprise and a consumer concluded off-premises; the definitions of consumer, enterprise and off-premises contract (arts. I.1 and I.8) were not re-read in full for this record, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer, or whether a contract is off-premises, is not established.","Transitional: art. VI.65 was inserted by the Act of 21 December 2013 (in force 31 May 2014) and its § 2, second subparagraph was replaced by the Act of 8 May 2022 (in force 28 May 2022). No transitional rule for contracts concluded before those dates was found in the archived text; none is known.","Art. VI.68 (extension of the withdrawal period when the withdrawal information was not given) was not read. Which works count as a 'substantial conversion' (ingrijpende verbouwing) under art. VI.73, 14° is not defined in the passages read and stays unknown; Flie must not classify a job as excluded. Art. VI.71 § 4, 2° (digital content) is not covered.","For Flie: a private customer's request to start work within 14 days of signing at home could be recorded on the work order with the signed document, where the job is not construction of a new building or substantial conversion; a recorded request is not proof that the legal conditions were met, and Flie's customer signature feature (REG-50f8ba6a) is a separate topic.","LR5 improvement 2026-12-16: split from the compound record lk-ff8353eb-d786-4c3f-afae-d46744de8718, which two blind Opus initial reviews (run-lr5-opus-w10-293f-a and -b, package lp-293f638e940b6c3fb7033550) found joined three duties of art. VI.65, omitted the art. VI.73, 14° exclusion of the withdrawal right for construction of new buildings and substantial conversion, and stated only one limb of art. VI.71 § 4, 1°; this record states § 2, second subparagraph, with both limbs of VI.71 § 4, 1°, the § 3 proportionate payment, and the VI.73, 8° and 14° exclusions. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-28","evidenceIds":["e4"],"note":"Latest start among the quoted parts: the second subparagraph of Art. VI.65 § 2 (request on a durable medium, acknowledgement) and item 1° of Art. VI.73 of the Code of Economic Law, both reworded by the Act of 8 May 2022. The other quoted parts of Arts. VI.63/1, VI.66, VI.67, VI.71 and VI.73 are older. The transitional rules of the Act of 8 May 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ff8353eb-d786-4c3f-afae-d46744de8718","evidenceIds":["e3"],"note":"Atomic successor: art. VI.65 § 2, second subparagraph (express request to start services during the withdrawal period), with the art. VI.71 §§ 3-4 consequences and the art. VI.73 exclusions."}]}
```

## lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c

- inputSha256: `c6c864b726e17ae386c1dbf6f520ccd6182eb12ad302f7af342f477b5b9ec093`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-dc0bc5e435467f400b2d0d41 (context), economic-law-code-2013/p-199b27c933fb9fd511c3210e (cited), economic-law-code-2013/p-4af995514d12ed5891750bbc (cited), economic-law-code-2013/p-8962765cabc87d9107fce990 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c","kind":"deadline","title":"A damages clause against a late-paying consumer applies only after a free first reminder on a durable medium and at least 14 calendar days from the third working day after sending (from the next day for electronic reminders); further reminders cost at most EUR 7.50 plus postage (Code of Economic Law art. XIX.2 §§ 1, 2, 5 and 6)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-199b27c933fb9fd511c3210e","quote":"Deze titel is van toepassing op iedere betalingsachterstand van een schuld van een consument aan een onderneming."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"kan dit beding enkel toegepast worden na het verzenden van een ingebrekestelling die de vorm aanneemt van een eerste herinnering en na het verstrijken van een termijn van ten minste veertien kalenderdagen die ingaat op de derde werkdag na verzending van de herinnering aan de consument."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"Wanneer de herinnering langs elektronische weg wordt verzonden, vangt de termijn van veertien kalenderdagen aan op de kalenderdag die volgt op de dag waarop de herinnering werd verzonden aan de consument."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"Er mogen geen kosten worden aangerekend aan de consument voor de eerste herinnering bij niet-betaling van"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"per kalenderjaar geen kosten worden aangerekend aan de consument voor de herinneringen bij niet-betaling van drie vervaldata in het geval van overeenkomsten betreffende de regelmatige levering van goederen of diensten."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"De kosten voor bijkomende herinneringen mogen niet hoger liggen dan 7,50 euro, vermeerderd met de op het ogenblik van de verzending geldende portokosten."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"De herinneringen worden verzonden op een duurzame drager."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"De bewijslast betreffende de naleving van de verplichtingen bedoeld in dit artikel ligt bij de onderneming."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"Is verboden en nietig, elk beding dat vrijstelt van de voorafgaande vormvereisten bepaald in dit artikel."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023"}],"actor":{"text":"Undertaking (creditor) to which a consumer owes an overdue debt, for example a construction firm with an unpaid invoice from a private client.","evidenceIds":["e1"]},"action":{"text":"Applies a contractual damages clause only after sending the consumer a formal notice in the form of a first reminder, on a durable medium, and after a period of at least 14 calendar days has run; the first reminder for a missed due date is free of charge.","evidenceIds":["e2","e4","e7"]},"conditions":[{"text":"The undertaking bears the burden of proving compliance; any clause waiving these prior formalities is prohibited and void.","evidenceIds":["e8","e9"]},{"text":"For contracts for the regular supply of goods or services, reminders for three missed due dates per calendar year are free.","evidenceIds":["e5"]}],"timing":[{"text":"The 14-day period starts on the third working day after the reminder is sent, or on the calendar day after sending when the reminder is sent electronically.","evidenceIds":["e2","e3"]},{"text":"Inserted by the law of 4 May 2023, in force 1 September 2023.","evidenceIds":["e10"]}],"quantities":[{"text":"Additional (non-free) reminders may cost at most EUR 7.50 plus the postage applicable when sent.","evidenceIds":["e6"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933. Art. XIX.1 (passage p-199b27c933fb9fd511c3210e, outside the package) is cited for scope. The content of the first reminder (§ 3) and the SME interest option (§ 4) are separate propositions.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XIX title 1 was inserted by the law of 4 May 2023 and applies from 1 September 2023; transitional rules for debts or contracts predating that date were not located in this batch.","Breach is a level-2 offence (art. XV.125/2/1) and frees the consumer of the damages clause (art. XIX.15); see the separate propositions. The definitions of consumer and undertaking (art. I.1) were not re-read.","For Flie: an invoicing or payment-follow-up feature for private clients would need to respect these rules; Flie's current scope (REG-019a5498) was not compared. Whether a given client is a consumer is a fact the company must establish.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e10"],"note":"Start that Justel shows for the insertion of Arts. XIX.1 and XIX.2 of the Code of Economic Law by the Act of 4 May 2023; the quoted parts carry no later marker. For contracts or debts from before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports, from the Chamber text of the bill, a later start of 1 December 2023 for contracts concluded earlier; not checked here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0cab3e77-2133-46df-bcf5-621b873f1f3a

- inputSha256: `7a6846975d9d12fd07076956bb42facbf9d4138dd311a9f812544088d903a691`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context), economic-law-code-2013/p-be812b72efb768f28ca6592f (cited), economic-law-code-2013/p-13b574d039c612fb065158b5 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cab3e77-2133-46df-bcf5-621b873f1f3a","kind":"obligation","title":"An information society service that refers to prices states them clearly and unambiguously and says in particular whether tax and delivery costs are included (Code of Economic Law art. XII.6 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"moeten de diensten van de informatiemaatschappij die naar prijzen verwijzen, deze duidelijk en ondubbelzinnig aangeven en meer in het bijzonder vermelden of belasting en leveringskosten inbegrepen zijn."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"Onverminderd de overige wettelijke en reglementaire voorschriften op het gebied van prijsaanduiding"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;"}],"actor":{"text":"Provider of an information society service (art. I.18) whose service refers to prices, for example a website showing prices or quotes.","evidenceIds":["e1","e8","e7"]},"action":{"text":"Indicates prices clearly and unambiguously and states in particular whether tax and delivery costs are included, without prejudice to other price-indication rules.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only where the information society service refers to prices.","evidenceIds":["e1"]}],"exceptions":[{"text":"Title 1 of Book XII does not apply to taxes, to questions governed by privacy and personal-data legislation, to cartel-law matters, or to notarial activities linked to public tasks, representation of a client in court and gambling (art. XII.1 § 2).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Art. XII.6 was inserted by the Act of 15 December 2013 (W 2013-12-15/51) and is in force from 31 May 2014; that Act's transitional provisions are not archived.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f; passages: p-be812b72efb768f28ca6592f, p-43d183af5b03b7124d602785, p-3f6edba020192e7c75d858ca.","Applies without prejudice to other legal and regulatory rules on price indication (for example the price-indication rules of Book VI), which are not stated here. The identification duty of § 1 is lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14.","Flie is self-hosted software, not itself a provider; the duty falls on a company that uses a Flie deployment to offer a client-facing online service, such as a quote or sign-off page. Whether an internal staff-only deployment is an information society service (art. I.18, 1°: normally for remuneration, at a distance, by electronic means and at the individual request of a recipient) was not checked.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XII.6 § 2 price-indication duty for information society services. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e3"],"note":"Start that Justel shows for the insertion of Art. XII.6 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f","evidenceIds":["e1"],"note":"Atomic successor: the art. XII.6 § 2 price-indication duty for information society services."}]}
```

## lk-14428a5f-f7db-4233-bcae-ab21da44d9ca

- inputSha256: `378069e5d0966696fe252fd43d012e655c07d1b66a06b0af123f140bba7cea78`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-942f8df7963940869fc0d5dc (context), economic-law-code-2013/p-028a82c90564cea435384db8 (cited), economic-law-code-2013/p-ebd0b2bd575fc65ff663caf8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14428a5f-f7db-4233-bcae-ab21da44d9ca","kind":"obligation","title":"Code of Economic Law art. III.25, third paragraph: vehicles mainly used by employers for civil or building construction or interior cleaning must visibly bear the enterprise number","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"evenals de vervoermiddelen, die hoofdzakelijk worden gebruikt in het kader van de uitoefening [3 van ambulante activiteiten]3, of, in het geval van werkgevers, in het kader van een activiteit van burgerlijke of utiliteitsbouw of een activiteit van reinigen van het interieur van gebouwen, dragen op zichtbare wijze het ondernemingsnummer."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de ministerraad, de in het kader van het derde lid vermelde activiteiten waarvoor de gebruikte vervoermiddelen op zichtbare wijze het ondernemingsnummer dragen, wijzigen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"(3)<W 2018-04-15/14, art. 58, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Employers subject to registration whose vehicles are mainly used in a civil-engineering or building-construction activity or in cleaning the interior of buildings (and enterprises using vehicles mainly for itinerant activities or market stalls).","evidenceIds":["e1"]},"action":{"text":"Displays the enterprise number visibly on those vehicles.","evidenceIds":["e1"]},"conditions":[{"text":"The vehicle is used mainly in the activity concerned; the King may change the list of activities.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The wording covering enterprises subject to registration dates from the Act of 15 April 2018, in force 1 November 2018 (amendment note 3).","evidenceIds":["e3"]}],"limitations":["Research package rq-a5f653578a1c87eab084e8339c6f96b3.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Version history of this paragraph was only partly checked (amendment notes 2 and 3, the latter in force 1 November 2018); whether a royal decree has changed the list of activities was not checked. No size, placement or format for the number is prescribed in the text read.","For Flie (vehicle assignment, E3): a vehicle record could hold a reminder that company vans used on construction sites must show the enterprise number; Flie would not verify it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e3"],"note":"Start of the present wording of Art. III.25, third paragraph, of the Code of Economic Law (ambulant activities; Act of 15 April 2018). The words on construction and cleaning employers carry the older note of 9 May 2014. The later change of 26 January 2023 concerns only the second paragraph, on payment accounts. Whether a royal decree changed the list of activities was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c

- inputSha256: `b904a0a9e8ce5655a6ac481ecd2c3266866d61409f06a0a21e13354ebb2ead98`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e35ad3d33ff697a9944c7565 (context), economic-law-code-2013/p-553d4ab3628f061ff4b3e3c3 (cited), economic-law-code-2013/p-d119447efe3cdd8b4085ac34 (context), economic-law-code-2013/p-a87f52802d4aa10f5e07cfe3 (cited), economic-law-code-2013/p-3d3428f59f6ccf91b30eca45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c","kind":"definition","title":"Against the author, every copyright contract is proved in writing (Code of Economic Law art. XI.167 § 1, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"Ten aanzien van de auteur worden alle contracten schriftelijk bewezen."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"Zij kunnen onder meer worden [2 overgedragen]2 of in een gewone of exclusieve licentie worden ondergebracht."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"De artikelen XI.167 tot XI.167/5 zijn van dwingend recht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>"}],"actor":{"text":"Any party relying on a contract on the author's economic rights (transfer or licence) against the author, for example a construction company that commissioned plans, photographs or texts.","evidenceIds":["e2","e1"]},"action":{"text":"As against the author, all contracts concerning the economic rights are proved in writing; this is a rule of evidence, not a requirement that the contract be in writing to exist.","evidenceIds":["e1"]},"conditions":[{"text":"Arts. XI.167 to XI.167/5 are mandatory law (art. XI.167/6).","evidenceIds":["e4","e5"]}],"timing":[{"text":"The second paragraph of § 1 dates from the insertion of art. XI.167 by W 2014-04-19/60, in force 1 January 2015, and carries no 2022 amendment marker; art. XI.167/6 applies from 1 August 2022.","evidenceIds":["e3","e5"]}],"limitations":["Split in LR5 from lk-d626c736-0065-4664-bf0a-78f6a80de9c4; passages: p-553d4ab3628f061ff4b3e3c3, p-a87f52802d4aa10f5e07cfe3.","The proof rule applies 'ten aanzien van de auteur' only; proof against other parties follows the general law of evidence, which is not stated here. It applies also to employee and commissioned works (§ 3 disapplies only § 1, fourth to sixth paragraphs, and § 2).","Art. XI.167/6 (inserted by W 2022-06-19/03, in force 1 August 2022) makes arts. XI.167 to XI.167/5 mandatory law; arts. XI.167/1 to XI.167/4 (appropriate remuneration, transparency, contract adjustment, revocation) apply to exploitation contracts and are not stated here.","Special rules for computer programs and databases elsewhere in Book XI were not examined for this record.","For Flie: this concerns the company's own contracts with authors (plans, photographs, texts, logos); Flie has no function that depends on it.","Source: archived Justel consolidated Dutch text of the Code of Economic Law (economic-law-code-2013), copy updated to 4 August 2026; no versionId. Current force after 4 August 2026 and the French text were not checked.","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d626c736-0065-4664-bf0a-78f6a80de9c4, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XI.167 § 1, second paragraph, written-proof rule against the author. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-01","evidenceIds":["e5","e3"],"note":"Latest start among the parts this record states: Art. XI.167/6 of the Code of Economic Law, which makes the rule mandatory law. The rule of evidence in Art. XI.167 § 1, second paragraph, applies from 1 January 2015. The transitional rules of the Act of 19 June 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d626c736-0065-4664-bf0a-78f6a80de9c4","evidenceIds":["e1"],"note":"Atomic successor: the art. XI.167 § 1, second paragraph, written-proof rule against the author."}]}
```

## lk-165ff16d-bc12-4516-9835-7966322a51f2

- inputSha256: `e38a160b5f0a24a431229ac76be0d244f6640c26f1b6d483c05fb413ff1ed87f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-26c83061182085f6578fbbc5 (context), economic-law-code-2013/p-e304b1a8f4d1fd376874f670 (cited), economic-law-code-2013/p-d92e4e6e36cf92413e21af0c (context), economic-law-code-2013/p-2449465d7e2f314bfafef126 (context), economic-law-code-2013/p-f66adb3af415ddbfb804cd68 (cited), economic-law-code-2013/p-104d7d408363b0a306c4f799 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-165ff16d-bc12-4516-9835-7966322a51f2","kind":"prohibition","title":"Between enterprises: an enterprise may not send goods or provide a service to another enterprise that did not first ask for it and request payment for it; the recipient need not pay or return anything and silence is not consent (Code of Economic Law art. VI.109/3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"Het is eveneens verboden voor een onderneming om aan een andere persoon, zonder dat deze hierom eerst heeft verzocht, enige dienst te verlenen met het verzoek die dienst, tegen betaling van zijn prijs, te aanvaarden."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"In geen geval is de geadresseerde verplicht de verleende dienst of het toegezonden goed te betalen noch het terug te zenden."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"Het feit dat de geadresseerde niet reageert op de prestatie van de dienst of de levering van het goed betekent niet dat hij er mee inst"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"Oud Artikel VI.108"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"(2)<W 2019-04-04/53, art. 31, 080; Inwerkingtreding : 01-09-2019>"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-e304b1a8f4d1fd376874f670","quote":"Het is verboden voor een onderneming om aan een andere persoon, zonder dat deze hierom eerst heeft verzocht, enig goed toe te zenden, met het verzoek dit tegen betaling van zijn prijs te verwerven"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f66adb3af415ddbfb804cd68","quote":"Zijn in het bijzonder oneerlijk in de zin van artikel VI.104, de marktpraktijken van ondernemingen jegens andere ondernemingen die :"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-f66adb3af415ddbfb804cd68","quote":"agressief zijn in de zin van de artikelen VI.109/1 tot VI.109/3;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-f66adb3af415ddbfb804cd68","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 27, 080; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"An enterprise in its dealings with another enterprise: art. VI.109/3 is in the chapter on unfair market practices between enterprises, and art. VI.104/1, 2° treats practices that are aggressive under arts. VI.109/1 to VI.109/3 as unfair market practices of enterprises towards other enterprises.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Does not provide a service, or send goods, to a person who did not first ask for it with a request to accept it against payment of its price. The recipient is in no case obliged to pay for or return it, and failure to respond is not consent.","evidenceIds":["e1","e6","e2","e3"]},"timing":[{"text":"Renumbered from former art. VI.108 with effect from 1 September 2019.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-31f73a05946d31a7db7c9bed178fc432. The article sits in Book VI, title 4, chapter 2 on unfair market practices between enterprises; although its wording says 'aan een andere persoon', it is read here within that chapter. Unsolicited supplies to consumers fall under art. VI.103, 6° (demanding payment for, return or keeping of products the consumer did not ask for is an aggressive commercial practice in all circumstances) and art. VI.38, third paragraph (the consumer is exempt from paying the price and silence is not consent); those articles are separate propositions and are not cited as evidence here.","For Flie: a subcontractor's or main contractor's extra works invoiced without a prior request are a dispute for the company; Flie could keep the record of who asked for additional work and when.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the title and actor are limited to dealings between enterprises (art. VI.104/1, 2°, now cited), the consumer rules of arts. VI.103, 6° and VI.38 are named, and the no-payment, no-return and no-consent consequence moved from conditions to the action."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5","e9"],"note":"Start of Art. VI.109/3 of the Code of Economic Law in its present place and wording, and of Art. VI.104/1, which makes it an unfair practice between enterprises (Act of 4 April 2019). The quoted prohibition stood in the former Art. VI.108 from 31 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88

- inputSha256: `83da8bfe2b75b892115172d4b59bda5f4acebdf56bffc94fc004247cab8268b3`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e266a52a4b3d1b2bbf3ec61b (context), economic-law-code-2013/p-1e56f34efb6f6a7d0712dd74 (cited), economic-law-code-2013/p-bc1ca7e20f616f0e229e9bbb (cited), economic-law-code-2013/p-da731f6f2779a552d2467c27 (cited), economic-law-code-2013/p-60e437bbe9db01a9118aaf24 (cited), economic-law-code-2013/p-bab0aa799dbf90193488db04 (cited), economic-law-code-2013/p-71dcf1325456ea3fb3f61659 (context), economic-law-code-2013/p-84b8fe1a2d2a46657e917a6c (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), economic-law-code-2013/p-9aa71b45078ca770e08397ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88","kind":"financial","title":"Level-2 sanction for breaches of Book VI rules including consumer distance and off-premises contracts, blacklisted clauses in consumer and B2B contracts and unwanted communications (Code of Economic Law art. XV.83)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-1e56f34efb6f6a7d0712dd74","quote":"Met een sanctie van niveau 2 worden gestraft, zij die de bepalingen overtreden :"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-1e56f34efb6f6a7d0712dd74","quote":"artikelen VI.44/2 tot VI.63 betreffende overeenkomsten op afstand"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-1e56f34efb6f6a7d0712dd74","quote":"van de artikelen VI. 64 tot VI. 74 betreffende buiten verkoopruimten gesloten overeenkomsten"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-bc1ca7e20f616f0e229e9bbb","quote":"van artikel VI.83 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten met consumenten"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-bc1ca7e20f616f0e229e9bbb","quote":"van artikel VI.91/4 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten gesloten tussen ondernemingen"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-bc1ca7e20f616f0e229e9bbb","quote":"betreffende de ongewenste communicaties"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-bc1ca7e20f616f0e229e9bbb","quote":"betreffende de oneerlijke handelspraktijken jegens de consumenten"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"de sanctie van niveau 2 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 10 000 euro of tot 4 % van de totale jaaromzet"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"bedraagt het maximumbedrag van de geldboete 2 miljoen euro"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-60e437bbe9db01a9118aaf24","quote":"De bepalingen van Boek I van het Strafwetboek"},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald"},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-da731f6f2779a552d2467c27","quote":"(13)<W 2026-07-19/05, art. 28, 147; Inwerkingtreding : 14-08-2026>"}],"actor":{"text":"Undertakings bound by the Book VI rules on market practices and consumer protection, including construction firms contracting with consumers or other undertakings.","evidenceIds":["e1"]},"action":{"text":"Are punished with a level-2 sanction for breaching, among others, the rules on distance contracts (arts. VI.44/2 to VI.63) and off-premises contracts (arts. VI.64 to VI.74), the blacklist of clauses that are always unfair in consumer contracts (art. VI.83) and in contracts between undertakings (art. VI.91/4), unfair commercial practices towards consumers (arts. VI.93 to VI.103, with listed exceptions) and unwanted communications (arts. VI.110 to VI.115).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"quantities":[{"text":"Nominal amount in the Code: level 2 is a criminal fine of EUR 26 to EUR 10,000 or, if higher, up to 4% of total annual turnover in the last closed financial year before the fine is imposed; where no turnover information is available the maximum is EUR 2 million (art. XV.70 §§ 1 and 2).","evidenceIds":["e8","e9","e10"]},{"text":"Reading under the Criminal Code from 1 September 2026 (art. XV.69 applies Book I of the Criminal Code to the Code's infringements): Criminal Code art. 78 § 1, first paragraph, 9° reads a special-law penalty whose maximum is a fine above EUR 25, where the penalty is not described as a level 1 to 8 penalty, as a level-1 penalty, and its second paragraph multiplies the minimum and maximum fine set in the special law by 8 unless the facts predate the Code's entry into force: EUR 208 to EUR 80,000 for facts from 1 September 2026 (own arithmetic). For earlier facts the amount is increased by the opdeciemen in force at the time of the facts (art. 1 of the Act of 5 March 1952). Under art. 78 § 6 the court imposes no heavier penalty than the special law sets. Whether the turnover-based maximum and the EUR 2 million cap are also multiplied is not stated and stays unknown.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-f6de294eaa8ee8abb8fbc0cecbf0356c (passage p-bc1ca7e20f616f0e229e9bbb, the second half of art. XV.83). The opening of art. XV.83 (passage p-1e56f34efb6f6a7d0712dd74, outside the package) is cited as context, and Art. XV.70 (passage p-bab0aa799dbf90193488db04, outside the package) is cited as context for the fine ranges; it was last replaced by the law of 8 May 2022, in force 28 May 2022.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Fine amounts: art. XV.70 gives the nominal amounts; Criminal Code art. 78 (Act of 29 February 2024 introducing Book I, in force 1 September 2026 under its art. 38) governs how a special-law fine is read and multiplied (see quantities). No archived text expressly says whether the Code of Economic Law's own 'sanctie van niveau' scale counts as a penalty 'omschreven als een straf van niveau 1 tot 8' in the sense of art. 78; unlike the Social Penal Code (art. 101/3), the Code of Economic Law has no archived provision equating its levels with the Criminal Code levels, and the Acts of 3 and 30 March 2026 harmonising legislation with the Criminal Code, as archived, do not amend art. XV.70. The art. 78 reading is therefore the text's reading, not a settled amount; do not display a payable amount. The opdeciemen applicable to facts before 1 September 2026 are not computed here. Whether an administrative fine or settlement (arts. XV.60/1 ff., XV.61) is used instead was not researched.","The substantive Book VI articles (VI.64 ff., VI.83, VI.91/4, VI.110 ff.) were not read in this batch; only the penalty references are proposed. Amendment dates of the individual points are not repeated here.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w9-9ae3-a and -b, package lp-9ae33530616fa4a69898429a) found the fine stated as the nominal art. XV.70 amount although Criminal Code art. 78 applies from 1 September 2026; the quantity now states the nominal amount with the last-closed-financial-year basis and the EUR 2 million cap of art. XV.70 § 2, and separately the art. 78 reading (level 1, amounts times 8 for facts from 1 September 2026, opdeciemen for earlier facts), with the application to the Code's own level scale and to the turnover ceiling left unknown.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e16","e17"],"note":"Latest start among the parts this record states: the reading of the fine under Art. 78 of the new Criminal Code, in force from 1 September 2026 (Art. 38 of the Act of 29 February 2024). In Art. XV.83 the quoted words on distance contracts date from 14 August 2026; the other quoted items are older. The fine amounts of Art. XV.70 apply since 28 May 2022, so the offence was already punishable with these nominal amounts before 1 September 2026. Art. 78 keeps the older surcharge for earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1e44cc45-ae81-443a-a63f-a6736219e0ed

- inputSha256: `84f7bdae760055805e6a129a6514fac7f66a137d754e29e74877845d93a0f692`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context), economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e44cc45-ae81-443a-a63f-a6736219e0ed","kind":"definition","title":"Where a statutory or regulatory text requires data or documents to be dated, using a qualified electronic timestamp service is deemed to meet that requirement, subject to special statutory or regulatory requirements (Code of Economic Law art. XII.25 § 8)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"een verplichting tot datering van gegevens of documenten wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een gekwalificeerde dienst van elektronische tijdstempel."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"uitdrukkelijk een verplichting tot datering van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische tijdstempel, als de gebruiker van de dienst opteert voor de elektronische weg."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten"}],"actor":{"text":"Person or undertaking on whom a statutory or regulatory text, expressly or implicitly, imposes a duty to date data or documents.","evidenceIds":["e1"]},"action":{"text":"Is deemed to meet that duty by using a qualified electronic timestamp service.","evidenceIds":["e1"]},"conditions":[{"text":"Subject to the application of special statutory or regulatory requirements.","evidenceIds":["e2"]}],"exceptions":[{"text":"Components for electronic timestamps supplied, free or for payment, by an administrative authority within the meaning of art. 14 of the coordinated Council of State Acts in performing tasks entrusted to it by or under a law are excluded from the scope of Regulation 910/2014, of title 2 and of its annexes (art. XII.24 § 3); art. 41(1) of Regulation 910/2014 still applies to them.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"§ 8, first paragraph, is in force from 28 September 2016.","evidenceIds":["e5"]},{"text":"The second paragraph of § 8 (where a text expressly requires dating, a qualified electronic timestamp service is used if the user of the service opts for the electronic route) has an undetermined commencement date in the archived text.","evidenceIds":["e3","e4"]}],"limitations":["Split in LR5 from lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9; passages: p-b49010060ccb2e281a2222a5 (art. XII.25), p-a6bb4307c7c4ecf0a7782f2d (art. XII.24).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived; its title note gives text updates to 4 August 2026 and the archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID, so force on the review date (16 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence or mid-word. Read the original article before relying on the wording.","Scope: art. XII.24 § 2 states that title 2 of Book XII lays down rules supplementing Regulation (EU) 910/2014 for electronic signature, seal, archiving, registered delivery and timestamp services provided by a trust service provider established in Belgium, or for an archiving service operated for its own account by a public body or a person established in Belgium, and that it applies without prejudice to the Archives Act of 24 June 1955. Whether this wording limits the presumption to services of providers established in Belgium, and how it applies to qualified services of providers established in other Member States, was not analysed and stays unknown.","Transitional rules: title 2 (arts. XII.24 ff.) was inserted by the Act of 21 July 2016 (not archived as such) from 28 September 2016; no other transitional article for this paragraph was found in the archived Code. A search is not proof.","Related EU rule: art. 41(2) of Regulation (EU) 910/2014 (archived consolidation of 20 May 2024, passage p-5065069b89c2f1874ee58e26) gives a qualified electronic timestamp a presumption of the accuracy of the date and time it indicates and of the integrity of the data to which they are bound; it is stated in lk-6b8103fc-d100-456c-aa60-b11e5e565805. How that presumption and the Belgian deeming rule interact was not analysed.","Meeting a dating duty is not the same as giving a private deed a certain date towards third parties: art. XII.25 § 10 bars timestamp providers from suggesting that their service gives a certain date, subject to Civil Code art. 8.22 (stated in lk-021ef13b-97e9-41c3-a37f-50087e3afef3).","For Flie: Flie's own server timestamps are not qualified electronic timestamps and do not benefit from § 8. This is an interpretation.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): split from the compound record lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9; this record states art. XII.25 § 8 (dating requirement) only, with the title 2 scope article, its exclusion and the commencement rules. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e6"],"limits":"Title 2 frames its rules around services of trust service providers established in Belgium (art. XII.24 § 2); the effect for services of providers established elsewhere was not analysed."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e5"],"note":"Start that Justel shows for the insertion of Art. XII.25 of the Code of Economic Law by the Act of 21 July 2016 (commencement by royal decree of 14 September 2016). The quoted parts carry no later marker. The further sentence of the paragraph that makes the qualified service the one to use has an undetermined start (\"onbepaald\") and is not covered by this date. That Act and its transitional rules are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9","evidenceIds":["e1","e2"],"note":"Successor of the compound record for art. XII.25 § 8, from the same archived text."}]}
```

## lk-20d86327-ecf3-4026-9d57-e1dcf3c36118

- inputSha256: `79f5d1bcec2f15bf77505ebe8cff12ce79ec74d3b15aee71c1f43c5c5818a1e1`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6d8df4f7a057398820f3eded (cited), economic-law-code-2013/p-33928fffd760cb8a5204a764 (cited), economic-law-code-2013/p-f6a9eae3ff6fcaf681a8230a (cited), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (context), economic-law-code-2013/p-681bf3454a2014e4680937cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20d86327-ecf3-4026-9d57-e1dcf3c36118","kind":"prohibition","title":"In contracts between enterprises (other than public contracts and financial services), a term that alone or with others creates a manifest imbalance between the parties' rights and obligations is unfair, assessed on all circumstances at conclusion, and is prohibited and void (Code of Economic Law arts. VI.91/3 and VI.91/6, from 1 December 2020)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op financi�le diensten."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding."}],"actor":{"text":"An enterprise contracting with another enterprise (for example a main contractor with a subcontractor or supplier), or with an association of co-owners of a building in forced co-ownership in which more than 25% of the shares in the common parts belong to lots that may have a professional use under the statutes.","evidenceIds":["e1","e12","e13"]},"action":{"text":"Does not use a term that, alone or combined with one or more other terms, creates a manifest imbalance between the parties' rights and obligations. Consequence: the unfair term is prohibited and void; the contract remains binding if it can continue without it (art. VI.91/6).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Assessment: all circumstances surrounding the conclusion of the contract, the general economy of the contract, applicable commercial customs and all other terms of the contract or of a contract on which it depends, at the time of conclusion and taking into account the nature of the products; the requirement of art. VI.91/2 that written terms be clear and comprehensible is also taken into account.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Title 3/1 does not apply to financial services (unless extended by royal decree on advice of the National Bank and the FSMA) nor to public contracts and contracts arising from them (unless extended by royal decree deliberated in the Council of Ministers).","evidenceIds":["e6","e10","e11"]},{"text":"The assessment does not cover the definition of the main subject matter of the contract nor the adequacy of price or remuneration against the products supplied, provided the terms are clear and comprehensible.","evidenceIds":["e9"]}],"timing":[{"text":"Inserted with effect from 1 December 2020 according to the amendment notes; the co-ownership extension of art. VI.91/1 § 3 since 31 March 2024.","evidenceIds":["e8","e14"]}],"limitations":["Transition: Title 3/1 was inserted by the Act of 4 April 2019 with effect from 1 December 2020 (Justel notes); the transitional rule of that Act (which contracts concluded, renewed or amended before 1 December 2020 are covered) is not in the Code text, that Act is not archived, and the point stays unknown. The co-ownership extension of art. VI.91/1 § 3 applies since 31 March 2024 (Act of 9 February 2024, art. 22); its transitional effect on existing contracts was not read and stays unknown.","Art. VI.91/3 is not listed in art. XV.83 12°/1, which penalises art. VI.91/4 (see the blacklist record); no criminal penalty specific to art. VI.91/3 was found in the passages read. The grey list of art. VI.91/5 (presumed unfair) and the blacklist of art. VI.91/4 are separate records.","For Flie: subcontracting and supplier templates are the company's own; Flie may store them but provides no unfair-terms review. Public works contracts are outside this title.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from lk-96d2302b-1924-4272-ae8c-9ff5e1b12873, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found joined the general unfairness test of art. VI.91/3 and the blacklist of art. VI.91/4, with different triggers and penalties, and filed the nullity of art. VI.91/6 as a condition; this record states the general unfairness test, with nullity as the consequence and the co-ownership extension of art. VI.91/1 § 3. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e14","e8"],"note":"Latest start among the parts this record states: the extension to associations of co-owners (Art. VI.91/1 § 3 of the Code of Economic Law), in force 31 March 2024. For contracts between enterprises Art. VI.91/3 (with Art. VI.91/6) applies from 1 December 2020. The transitional rules of the Acts of 4 April 2019 and 9 February 2024 are not archived, so the effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-96d2302b-1924-4272-ae8c-9ff5e1b12873","evidenceIds":["e1"],"note":"Atomic successor: art. VI.91/3 general unfairness test with the art. VI.91/6 consequence."}]}
```

## lk-23d140ca-9973-4251-bca8-1bb196c7a7e4

- inputSha256: `1ab88c4039e6b32a97239de880c2d3084caedb0bfe792b9f3278df747b90c03d`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-81996af724f1ce3367e717ba (context), economic-law-code-2013/p-f80707856c3d5d44ef3d2d2e (cited), economic-law-code-2013/p-52cb17aa16bbeafec4d2bc2a (cited), economic-law-code-2013/p-98704a4e28669156ae1323a6 (context), economic-law-code-2013/p-33f55df96b159d4da5a578cd (context), economic-law-code-2013/p-e2669a06c6dfe02ca721c345 (cited), economic-law-code-2013/p-e9c47bad82c413c85876dcf0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23d140ca-9973-4251-bca8-1bb196c7a7e4","kind":"prohibition","title":"A debt collector may not demand any fee, remuneration or costs from the consumer for its intervention (Code of Economic Law art. XIX.13)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f80707856c3d5d44ef3d2d2e","quote":"Het is de schuldinvorderaar verboden om van de consument enige vergoeding, bezoldiging of kosten te eisen voor zijn tussenkomst."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f80707856c3d5d44ef3d2d2e","quote":"W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-52cb17aa16bbeafec4d2bc2a","quote":"Indien de minnelijke invordering van een schuld een volledig of gedeeltelijk onverschuldigd bedrag betreft, in het bijzonder door toepassing van artikel XIX.13"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-e2669a06c6dfe02ca721c345","quote":"schuldinvorderaar: elke onderneming die een activiteit van minnelijke invordering van schulden uitoefent;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-e2669a06c6dfe02ca721c345","quote":"activiteit van minnelijke invordering van schulden: elke door een onderneming uitgeoefende activiteit die bestaat in het minnelijk invorderen van onbetaalde schulden voor andermans rekening, dan wel het minnelijk invorderen van tegen betaling overgenomen schuldvorderingen;"}],"actor":{"text":"Debt collector carrying on amicable collection of a consumer debt: an enterprise that collects unpaid debts for another's account or collects claims bought for payment (art. I.22/1, 2° and 3°); a creditor collecting its own invoices is not a debt collector.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Does not demand from the consumer any fee, remuneration or costs for its intervention. Where amounts collected are wholly or partly undue, in particular under art. XIX.13, the court may order the recipient to repay them to the consumer with late interest from the date of payment (art. XIX.14).","evidenceIds":["e1","e3"]},"timing":[{"text":"In force from 1 September 2023.","evidenceIds":["e2"]}],"limitations":["Research package rq-2c5925c76f654398ce5038193e8dac94. Art. XIX.14 (same package) is cited for the consequence.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The creditor may still claim the capped damages of art. XIX.4, which cover recovery costs; a company instructing a collector cannot pass the collector's fee to the consumer on top. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the art. XIX.14 repayment order moved from conditions to the action as a consequence, and the actor now cites the art. I.22/1 definitions of the debt collector and its activity."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e2"],"note":"Start that Justel shows for the insertion of Arts. I.22/1, XIX.13 and XIX.14 of the Code of Economic Law by the Act of 4 May 2023; the quoted parts carry no later marker. For contracts or debts from before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports, from the Chamber text of the bill, a later start of 1 December 2023 for contracts concluded earlier; not checked here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-a6bb4307c7c4ecf0a7782f2d (cited by lk-021ef13b-97e9-41c3-a37f-50087e3afef3, lk-1e44cc45-ae81-443a-a63f-a6736219e0ed)

```text
Art. XII.24. [1 Deze titel voert de verordening 910/2014 uit.
� 2. Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi� gevestigd is, of voor een elektronische archiveringsdienst die voor eigen rekening door een openbare instantie of een natuurlijke persoon of rechtspersoon die in Belgi� gevestigd is, wordt uitgebaat.
De bepalingen van deze titel gelden onverminderd de bepalingen van de archiefwet van 24 juni 1955.
� 3. Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State, geco�rdineerd op 12 januari 1973, in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen.
Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten gebruikt voor elektronische handtekeningen, elektronische aangetekende zendingen en elektronische tijdstempel, als bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 5, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 2. [1 Algemene principes]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 6, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-b49010060ccb2e281a2222a5 (cited by lk-021ef13b-97e9-41c3-a37f-50087e3afef3, lk-1e44cc45-ae81-443a-a63f-a6736219e0ed)

```text
Art. XII.25.[1 � 1. Behoudens andersluidende wettelijke bepalingen kan niemand verplicht worden rechtshandelingen te stellen via elektronische weg.
� 2. De begrippen die in deze titel voorkomen en die niet in artikel I.18. worden vermeld, worden begrepen in de zin van de definities van artikel 3 van verordening 910/2014.
� 3. Onverminderd de artikelen [3 8.19]3 en volgende van het Burgerlijk Wetboek en de wettelijke en reglementaire bepalingen betreffende de vertegenwoordiging van rechtspersonen, wordt een gekwalificeerd elektronisch zegel, aangewend in het kader van juridische akten die enkel door of tussen fysieke en/of rechtspersonen plaatsvinden die in Belgi� zijn gedomicilieerd of gevestigd, gelijkgesteld met de handgeschreven handtekening van de natuurlijke persoon die de rechtspersoon die het zegel heeft aangemaakt, vertegenwoordigt.
� 4. Het rechtsgevolg van een elektronisch archief en de toelaatbaarheid ervan in juridische procedures als bewijsmiddel mag niet worden ontkend op grond van het enkele feit dat het archief elektronisch is of niet aan de eisen voor een gekwalificeerde elektronische archiveringsdienst voldoet.
� 5. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, aan deze verplichting geacht te zijn voldaan door gebruik te maken van een gekwalificeerde elektronische archiveringsdienst.
Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen worden de elektronische gegevens die door middel van een gekwalificeerde elektronische archiveringsdienst worden bewaard, geacht zo te zijn bewaard dat ze gevrijwaard worden tegen elke wijziging, behoudens wijzigingen betreffende de drager of het elektronische formaat ervan.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot het bewaren van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde elektronische archiveringsdienst, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 6. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt een digitaal afschrift, gemaakt van een document op papieren drager, geacht een getrouw en duurzaam afschrift te zijn wanneer het gerealiseerd en bewaard wordt door middel van een gekwalificeerde elektronische archiveringsdienst. In dat geval is de vernietiging van het papieren origineel toegelaten, onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
� 7. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een aangetekende zending wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een dienst van gekwalificeerde elektronische aangetekende zending.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een aangetekende zending wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische aangetekende zending, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 8. Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk of stilzwijgend, een verplichting tot datering van gegevens of documenten wordt opgelegd, geacht aan deze verplichting te zijn voldaan door gebruik te maken van een gekwalificeerde dienst van elektronische tijdstempel.
[2 Onder voorbehoud van de toepassing van bijzondere wettelijke of reglementaire eisen wordt, wanneer in een wettelijke of reglementaire tekst, uitdrukkelijk een verplichting tot datering van gegevens of documenten wordt opgelegd, gebruik gemaakt van een gekwalificeerde dienst van elektronische tijdstempel, als de gebruiker van de dienst opteert voor de elektronische weg.]2
� 9. Een vertrouwensdienstverlener kan op geen enkel moment rechtstreeks of onrechtstreeks laten verstaan dat hij een gekwalificeerde vertrouwensdienst verleent als hij zich niet houdt aan de bepalingen van verordening 910/2014, de bepalingen van deze titel en deze van zijn bijlagen, met betrekking tot deze diensten.
� 10. Onder voorbehoud van de toepassing van artikel [3 8.22]3 van het Burgerlijk Wetboek mag een verlener van een dienst van gekwalificeerde of niet gekwalificeerde elektronische tijdstempel op geen enkel moment, rechtstreeks of onrechtstreeks, laten verstaan dat zijn dienst een vaste dagtekening verleent.
� 11. De elektronische handtekening van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 26 van verordening 910/2014.
� 12. Het elektronische zegel van de certificaathouder kan worden gematerialiseerd in een equivalent dat voldoet aan de eisen van artikel 36 van verordening 910/2014.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2016-07-21/40, art. 7, 037; Inwerkingtreding : onbepaald (KB 2016-09-14/06, art. 1)>
(3)<W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020>
```

### economic-law-code-2013 p-de7349e7f22560d539a160b3 (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3, lk-1e44cc45-ae81-443a-a63f-a6736219e0ed)

```text
Art. XII.26. [1 Onverminderd andere wettelijke of reglementaire bepalingen is de vertrouwensdienstverlener die het certificaat van elektronische handtekening heeft afgegeven ertoe gehouden, wanneer de houder van het certificaat een pseudoniem gebruikt, de gegevens betreffende de identiteit van de titularis waarover hij beschikt en die nodig zijn voor het opsporen en vaststellen van inbreuken, mee te delen aan de bevoegde administratieve of gerechtelijke overheden, wanneer zij daarom verzoeken.
Een in Belgi� gevestigde houder van het gekwalificeerde certificaat voor elektronisch zegel stelt de noodzakelijke maatregelen in werking om de naam, de hoedanigheid en de volmachten van de natuurlijke persoon die de rechtspersoon vertegenwoordigt en die praktisch gebruik maakt van het gekwalificeerde elektronische zegel, te kunnen weergeven zodanig dat telkens dat zegel gebruikt wordt, de titularis en, desgevallend, de bevoegde administratieve of gerechtelijke overheden die in het kader van het opsporen en vaststellen van inbreuken optreden, de identiteit en de vertegenwoordigingsvolmachten van de natuurlijke persoon kunnen vaststellen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 8, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 3. - [1 Eisen voor elektronische archiveringsdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 9, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-71074d30dffcaa133224ee5c (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. XV.122. [1 Met een sanctie van niveau 6 worden gestraft, zij die de bepalingen van artikel XII.21 overtreden. ]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 4, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-7b215c1df0cb87ab329aef2c (cited by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. XV.123. [1 Met een sanctie van niveau 5 wordt gestraft, wie zich de hoedanigheid aanmatigt van gekwalificeerd vertrouwensdienstverlener zonder te zijn opgenomen in de vertrouwenslijst bedoeld in artikel 22 van verordening 910/2014 of wie rechtstreeks of onrechtstreeks te verstaan heeft gegeven dat hij een gekwalificeerde vertrouwensdienst aanbiedt in overtreding van artikel XII.25, � 9, of wie rechtstreeks of onrechtstreeks te verstaan heeft gegeven dat zijn dienst een vaste dagtekening verleent in overtreding van artikel XII.25, � 10, of wie een inbreuk heeft gepleegd op de bepalingen van artikel XII.26.tweede lid.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 28, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Afdeling 10.
<Opgeheven bij W 2018-04-15/14, art. 209, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-12e51d0ed85b22b3c23fbf38 (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. XV.124.
<Opgeheven bij W 2018-04-15/14, art. 209, 059; Inwerkingtreding : 01-11-2018>
Art. XV.124/1.
<Opgeheven bij W 2018-04-15/14, art. 209, 059; Inwerkingtreding : 01-11-2018>
Art. XV.124/2.
<Opgeheven bij W 2018-04-15/14, art. 209, 059; Inwerkingtreding : 01-11-2018>
Art. XV.124/3.
<Opgeheven bij W 2018-04-15/14, art. 209, 059; Inwerkingtreding : 01-11-2018>
Afdeling 11. - [1 De straffen voor de inbreuken op boek XVI.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 4, 018; Inwerkingtreding : 13-05-2014>
```

### civil-code-book-8-evidence-2019 p-e660da28dda12ef184669002 (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. 8.21. Rechtshandeling houdende een eenzijdige verbintenis tot betalen
Ongeacht de waarde van de rechtshandeling en zonder afbreuk te doen aan de uitzonderingen bepaald in de wet, levert de eenzijdige verbintenis om een geldsom te betalen of een zekere hoeveelheid vervangbare zaken te leveren enkel een bewijs op indien zij de handtekening bevat van de persoon die zich verbindt, alsmede de vermelding, door hemzelf geschreven, van de som of van de hoeveelheid voluit in letters uitgedrukt. Iedere overeenkomst die afwijkt van deze regel is nietig.
```

### civil-code-book-8-evidence-2019 p-0561c3960c00b906561fe6a3 (cited by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. 8.22. Vaste datum van de onderhandse akte
De onderhandse akte verkrijgt, ten aanzien van derden, geen vaste dagtekening dan:
1° van de dag waarop zij is geregistreerd, ofwel
2° van de dag waarop de hoofdinhoud ervan is vastgesteld in een authentieke akte, ofwel
3° van de dag waarop minstens één van de partijen de akte of de datum ervan niet langer kan wijzigen, onder meer ten gevolge van het overlijden van een van hen.
Onderafdeling 3. Onderhandse akte die mede wordt ondertekend door de advocaten van de partijen
```

### civil-code-book-8-evidence-2019 p-fe542389e1cf1c68da9757ac (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Art. 8.23. Voorwaarden en wettelijke bewijswaarde van de onderhandse akte die mede wordt ondertekend door de advocaten van de partijen
De onderhandse akte die overeenkomstig de bepalingen van deze onderafdeling door de advocaten wordt medeondertekend levert een volledig bewijs op van het geschrift en van de handtekening van de bij de akte betrokken partijen, zowel onderling als tegenover hun erfgenamen of rechtverkrijgenden.
De akte wordt medeondertekend door de advocaten van alle partijen, waarbij elke partij met een onderscheiden belang door een andere advocaat moet worden bijgestaan. In voorkomend geval is de valsheidsprocedure in burgerlijke zaken van toepassing op die akte.
Door de akte mede te ondertekenen, verklaart de advocaat dat hij de partij of partijen die hij bijstaat, volledig heeft ingelicht over de rechtsgevolgen van die akte. Zulks wordt in de akte vermeld.
Behoudens als een bepaling uitdrukkelijk afwijkt van dit artikel, hoeft op de door de advocaten van alle partijen medeondertekende onderhandse akte geen enkele bij wet opgelegde handgeschreven vermelding te worden aangebracht.
Tenzij op de door de advocaten van alle partijen medeondertekende akte een gekwalificeerde elektronische handtekening wordt aangebracht in de zin van artikel 3, 12° van de Verordening EU nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG, wordt die akte opgemaakt in ten minste evenveel originele exemplaren als er partijen met een verschillend belang en ondertekenende advocaten zijn.
Onderafdeling 4. Andere geschriften
```

### economic-law-code-2013 p-32a9b4fde55e8fc439d0ceef (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3, lk-1e44cc45-ae81-443a-a63f-a6736219e0ed)

```text
Art. XII.23. [1 Artikel XII.22 wordt toegepast onverminderd andere wettelijke bepalingen, meer bepaald elke wettelijke bepaling tot bescherming van merken, geografische aanduidingen en benamingen van oorsprong, handelsnamen, originele werken en alle andere voorwerpen van intellectuele eigendom, namen van vennootschappen en verenigingen, geslachtsnamen, namen van geografische entiteiten, alsook elke wettelijke bepaling inzake oneerlijke mededinging, marktpraktijken en voorlichting en bescherming van de consument.
De geschillen voortvloeiend uit het recht op vrije meningsuiting vallen niet onder de toepassing van dit hoofdstuk. ]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 2. - [1 Bepaalde regels in verband met het juridisch kader voor vertrouwensdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 3, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 4, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### civil-code-book-8-evidence-2019 p-03bb769e7e8e017a42b50c74 (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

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

### civil-code-book-8-evidence-2019 p-cba0ef3347d569e175c31ff0 (cited by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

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

### civil-code-book-8-evidence-2019 p-d03cf6d4da045900a87c2d27 (context by lk-021ef13b-97e9-41c3-a37f-50087e3afef3)

```text
Inhoudstafel
Boek 8. - Bewijs
Hoofdstuk 1. Algemene bepalingen
Afdeling 1. Definities
```

### economic-law-code-2013 p-3207ce69490222401948bf65 (context by lk-02e5c0de-3190-48c0-a1ce-fd436148e27a)

```text
Art. VI.7. [1 Voor de producten of categorie�n van producten die Hij aanwijst, kan de Koning:
1� bijzondere regels stellen inzake de prijsaanduiding;
2� vrijstellen van de verplichting de prijs goed zichtbaar aan te duiden in geval van uitstalling voor verkoop;
3� voor de diensten of de categorie�n van diensten andere dan homogene diensten bepalen in welke gevallen en volgens welke regels een voorafgaand bestek aan de consument moet worden afgeleverd, voor zover deze hierom verzoekt en de onderneming bereid is de dienst te verlenen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 2/1. [1 - Betaling door de consument]1
----------
(1)<W 2022-03-17/07, art. 17, 111; Inwerkingtreding : 01-07-2022>
Art. VI.7/1. [3 � 1. Elke onderneming rondt het totaalbedrag dat de consument in speci�n betaalt, af naar het dichtstbijzijnde veelvoud van vijf cent.
� 2. Het is de onderneming ook toegelaten het totaalbedrag af te ronden, wanneer de betaling op een andere wijze dan in speci�n gebeurt.
De Koning kan, bij een besluit, vastgesteld na overleg in de Ministerraad, de afronding voor betalingen op een andere wijze dan in speci�n verplicht stellen, wanneer de vrijwillige afronding ruime toepassing vindt.
� 3. De bepalingen van de paragrafen 1 en 2 zijn enkel van toepassing voor zover:
1� de betaling plaatsvindt in de gelijktijdige, fysieke aanwezigheid van de consument en de onderneming;
2� het totaalbedrag hoger is dan vijf cent;
3� voldaan is aan de voorwaarden van artikel VI.7/2.]3
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 43, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 49, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2019-05-02/28, art. 4, 077; Inwerkingtreding : 01-12-2019>
```

### economic-law-code-2013 p-db3b87b48527e264c759ada2 (cited by lk-02e5c0de-3190-48c0-a1ce-fd436148e27a)

```text
Art. VI.7/2. [1 � 1. Wanneer het te betalen totaalbedrag eindigt op 1, 2, 6 of 7 cent, wordt het naar het dichtstbijzijnde lagere veelvoud van 5 cent afgerond.
Wanneer het te betalen totaalbedrag eindigt op 3, 4, 8 of 9 cent, wordt het naar het dichtstbijzijnde hogere veelvoud van 5 cent afgerond.
� 2. Op elk document waarop het te betalen totaalbedrag vermeld staat, vermeldt de onderneming uitdrukkelijk de toegepaste afronding.
� 3. [3 Wanneer de onderneming in toepassing van artikel VI.7/1 de afronding toepast voor andere betalingen dan in speci�n, past ze die toe voor alle andere betaalwijzen.
Bovendien licht ze de consument hiervan in met de volgende boodschap "het totaalbedrag wordt altijd afgerond". Deze boodschap wordt op een duidelijke wijze meegedeeld in de onmiddellijke omgeving van de plaats waar de consument betaalt.]3
� 4. De onderneming past de afronding ook toe op de totaalbedragen die ze [3 in speci�n]3 aan de consument terugbetaalt [2 ...]2. [3 Wanneer ze in toepassing van artikel VI.7/1, � 2, het totaalbedrag ook afrondt bij de betaling op een andere wijze dan in speci�n, past ze de afronding toe voor alle totaalbedragen die ze aan de consument terugbetaalt.]3]1
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 44, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 50, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2019-05-02/28, art. 5, 077; Inwerkingtreding : 01-12-2019>
Art. VI.7/3.[1 De betaling van het te betalen totaalbedrag dat in overeenstemming met artikel VI. 7/2 werd afgerond, bevrijdt de consument [2 en de onderneming van hun schuld]2.
In afwijking van artikel [3 5.195]3 van het Burgerlijk Wetboek kan het verschil tussen het overeenkomstig artikel VI. 7/2 afgeronde en betaalde totaalbedrag en het totaalbedrag v��r afronding niet worden teruggevorderd.]1
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 45, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 51, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2022-04-28/25, art. 15, 118; Inwerkingtreding : 01-01-2023>
Art. VI.7/4. [1 Onverminderd artikel VII.30, � 3, stelt de onderneming, wanneer de betaling in euro in gelijktijdige fysieke aanwezigheid van de consument en de onderneming plaatsvindt, aan de consument eveneens een elektronisch betaalmiddel ter beschikking.
Voor de toepassing van dit artikel is het elektronisch betaalmiddel een ander betaalmiddel dan muntstukken en bankbiljetten uitgedrukt in euro, verstrekt door een betalingsdienstaanbieder als bedoeld in artikel I.9, 2�, betreffende de definities van toepassing op boek VII van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2022-03-17/07, art. 18, 111; Inwerkingtreding : 01-07-2022>
```

### economic-law-code-2013 p-4d4c30621476a03101f36768 (context by lk-02e5c0de-3190-48c0-a1ce-fd436148e27a)

```text
Art. VI.7/5. [1 � 1. Overeenkomstig artikel 128, � 1, van het Verdrag betreffende de werking van de Europese Unie, waarbij de euro wettig betaalmiddel wordt, en de artikelen 10 en 11 van Verordening (EG) nr. 974/98 van de Raad van 3 mei 1998 over de invoering van de euro, aanvaardt de onderneming een betaling in speci�n van de consument wanneer een betaling in euro in gelijktijdige fysieke aanwezigheid van de consument en de onderneming plaatsvindt.
Dit artikel is van toepassing onverminderd de bepalingen van boek III van de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
� 2. In afwijking van paragraaf 1, mag de onderneming tijdelijk betalingen in speci�n weigeren voor naar behoren gemotiveerde redenen van veiligheid. Ze deelt dit aan de consument op duidelijke, begrijpelijke en goed zichtbare wijze mee aan de ingang van haar verkoopruimte en aan de kassa.
De onderneming mag de nominale waarde van de door haar aanvaarde biljetten beperken indien de nominale waarde van het aangeboden biljet niet in verhouding staat tot het door de consument verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 17, 129; Inwerkingtreding : 31-03-2024>
HOOFDSTUK 3. - [1 Benaming, samenstelling en etikettering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (context by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (cited by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1ec90dd67be181151bc14ea9 (context by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
(2)<W 2014-04-02/21, art. 7, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-819cbbcc8e4520ada908e9fb (context by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.62.[1 Het komt aan de onderneming toe het bewijs te leveren dat ze heeft voldaan aan de verplichtingen inzake de informatie aan de consument, [2 adequate toelichtingen,]2 de naleving van de termijnen, de toestemming van de consument met het sluiten van de overeenkomst en, desgevallend, met de uitvoering ervan gedurende de herroepingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2026-07-19/05, art. 24, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-65502869e973baea7c45e924 (cited by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.63. [1 De bedingen en voorwaarden, of de combinaties van bedingen en voorwaarden die ertoe strekken de bewijslast voor de naleving van alle of een deel van de in deze afdeling bedoelde verplichtingen die rusten op de onderneming en, in het geval van overeenkomsten op afstand met betrekking tot financi�le diensten, op de aanbieder, op de consument te leggen, zijn verboden en nietig.
Elk beding waarbij de consument verzaakt aan het voordeel van de rechten die hem door deze afdeling worden toegekend, wordt voor niet geschreven gehouden.
Elk beding dat de wet van een staat die geen lid is van de Europese Unie op de overeenkomst toepasselijk verklaart, is verboden en nietig voor wat de in deze afdeling geregelde aangelegenheden betreft, wanneer bij gebreke van dat beding de wet van een lidstaat van de Europese Unie van toepassing zou zijn en die wet de consumenten in de genoemde aangelegenheden een hogere bescherming zou bieden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 3. - [1 Buiten verkoopruimten gesloten overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.63/1.[1 � 1. Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
� 2. Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. Dit hoofdstuk is ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 22, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-1c4549321d079c17dc2a3431 (context by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.64.[1 � 1. Voordat de consument door een buiten verkoopruimten gesloten overeenkomst, daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie :
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met hem te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie hij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografisch adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijze niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het [geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt], omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld; <Erratum, B.St. 18-03-2014,p. 22131>
6� de [4 regelingen voor de]4 betaling, levering [4 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]4, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen, en desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
7� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.69, � 1, alsmede het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek;
8� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping;
9� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.71, � 3;
10� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.73, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
11� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [4 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]4;
12� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
13� desgevallend, het bestaan van relevante gedragscodes en hoe daarvan kopie verkrijgbaar is;
14� desgevallend, de duur van de overeenkomst of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
15� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
16� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
17� [3 voor zover van toepassing, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
18� [3 voor zover van toepassing, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
19� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
```

### economic-law-code-2013 p-19a6cad51a92b5b1c757de61 (cited by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.65.[1 � 1. De onderneming verstrekt de in artikel VI.64, � 1, genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal.
� 2. De onderneming verstrekt de consument een kopie van de ondertekende overeenkomst of de bevestiging van de overeenkomst op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager, desgevallend met inbegrip van de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.73, 13�.
[2 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet zijn gereed voor verkoop gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming aanvangt tijdens de in artikel VI.67, � 2 bedoelde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]2]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (cited by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-ef3e957016008f2336def534 (cited by lk-03087b5d-8db7-44fa-9814-c928b4d74179, lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.67.[1 � 1. Onverminderd artikel VI.73 beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.70, � 1, tweede lid, en artikel VI.71 zijn vastgesteld.
� 2. Onverminderd artikel VI.68 verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of :
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.
[2 ...]2.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2015-10-26/06, art. 10, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-9d10be99b53e41ff53a7152e (context by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

```text
Rubriek "14. Aanvullende gegevens"
1. In geval van verkoop op afstand bevat deze rubriek een clausule inzake het op de kredietovereenkomst van toepassing zijnde recht of de bevoegde rechter.
2. Indien de kredietgever tijdens de looptijd van de overeenkomst in een andere taal met de consument wil communiceren dan de taal van het ESIS, moet dat ook worden aangegeven en moet de communicatietaal worden vermeld. Dit laat artikel 3, lid 1, punt 3, onder g), van Richtlijn 2002/65/EG onverlet.
3. De kredietgever of kredietbemiddelaar vermeldt het recht van de consument om ten minste zodra een voor de kredietgever bindend aanbod is gedaan, een afschrift van de ontwerpkredietovereenkomst verstrekt of aangeboden te krijgen, naar gelang van het geval.
Rubriek "15. Toezichthouder"
Vermeld moet worden welke de betrokken autoriteit of autoriteiten zijn die zijn belast met het toezicht op de precontractuele fase van de kredietverlening.]1
----------
(1)<Ingevoegd bij W 2016-04-22/01, art. 37, 038; Inwerkingtreding : 01-12-2016>
BOEK VIII. - Kwaliteit van producten en diensten
Titel 1. - Normalisatie
HOOFDSTUK 1. - Algemene bepalingen
```

### economic-law-code-2013 p-f1df6a0a04fa197d28726208 (cited by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

```text
Art. VIII.1. Normen geven de regels van goed vakmanschap weer die, op het ogenblik dat ze worden aangenomen, gelden voor een bepaald product, een bepaald proced� of een bepaalde dienst.
De naleving van de normen gebeurt op vrijwillige basis, tenzij de naleving ervan is opgelegd door een wettelijke, reglementaire of contractuele bepaling.
```

### economic-law-code-2013 p-184c695eafc28881d9907384 (context by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

```text
Art. VIII.2.De Staat en alle andere publiekrechtelijke personen kunnen refereren aan de door het Bureau voor Normalisatie gepubliceerde normen door een eenvoudige verwijzing naar de referte van deze normen.
[1 De Staat en alle andere publiekrechtelijke personen kunnen de toepassing van een door het Bureau voor Normalisatie gepubliceerde norm of deel van een norm verplichten. Zij brengen het Bureau voor Normalisatie hiervan vooraf op de hoogte. De specifiek Belgische normen die verplicht worden gesteld, worden op de website van het Bureau voor Normalisatie raadpleegbaar gesteld volgens de door de Koning vastgestelde nadere regels, zonder de mogelijkheid om deze te downloaden of af te drukken. De andere normen die verplicht worden gesteld, worden kosteloos ter beschikking gesteld door de auteur van de reglementering op zodanige wijze dat de auteursrechten op die normen nageleefd worden. Als er een vertaling nodig is, kan het Bureau voor Normalisatie de kosten voor de vertaling van deze norm door een derde partij aan de regelgevende overheid factureren.]1
----------
(1)<W 2022-09-25/14, art. 20, 120; Inwerkingtreding : 26-01-2023>
HOOFDSTUK 2. - Het Bureau voor Normalisatie
```

### economic-law-code-2013 p-17f8957966b486b82b52c300 (context by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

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
Dossiernummer : 2013022819
Naar boven
Naar boven
```

### economic-law-code-2013 p-f2ccda100b61b2295dc41bb2 (cited by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

```text
Titel
2013A11134
28 FEBRUARI 2013. - Wetboek van economisch recht (NOTA : <W 2026-07-20/06, art. 2-13;15-30;32-49;51-79;80; 149; Inwerkingtreding : 20-11-2026> ) (NOTA : art XII.25, � 5, derde lid, � 7, tweede lid, � 8, tweede lid; art. XII.34; XII.35 ingevoegd met ingang op een onbepaalde datum bij W 2016-07-21/40, art. 7 ; 20 et 21, 037; Inwerkingtreding : onbepaald ) (NOTA : art. I.14 ; XI.62 ; XI.64/2 ; XI.64/3 ; XI.64/4 ; XI.64/5 ; XI.75/12 ; XI.75/13 ; XI.90/1 ; XV.114 bij W 2018-07-08/06, art. 4-38, 061; Inwerkingtreding : onbepaald ) (NOTA : W 2022-09-25/06, art. 2; 3; 6-8; 12; 13; 17; 19-20; 22; 23,2�,119; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 29-03-2013 en tekstbijwerking tot 04-08-2026)
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 29 maart 2013
Nummer: 2013A11134
bladzijde: 19975
Dossiernummer: 2013-02-28/19
Inwerkingtreding : 12 december 2013
Deze tekst wijzigt de volgende tekst:
2013A11134
148 gearchiveerde versies
479 uitvoeringbesluiten
```

### economic-law-code-2013 p-be44200b36f47bfd476261bf (context by lk-039e11d8-561d-4d4a-9bce-75c298cb312f)

```text
Inhoudstafel
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
```

### economic-law-code-2013 p-5b2717aa984a06c7d2b8b7e3 (context by lk-07f5495b-721d-4cfd-8f84-aa61708acfed)

```text
Art. XV.125.[2 (vroegere art. XV.127]2[1 � 1. Met een sanctie van niveau 2 worden bestraft zij die de [3 artikelen XVI.2 tot XVI.4, �� 1 tot 3, XVI.17, � 2, laatste lid, en XVI.27, � 2]3, overtreden.
� 2. Met een sanctie van niveau 3 worden gestraft, zij die te kwader trouw de [3 artikelen XVI.2 tot XVI.4, �� 1 tot 3, XVI.17, � 2, laatste lid, en XVI.27, � 2]3, overtreden.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 4, 018; Inwerkingtreding : 13-05-2014>
(2)<Hernummerd bij W 2015-10-26/06, art. 63, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2017-04-18/03, art. 28, 046; Inwerkingtreding : 04-05-2017>
Afdeling 11/1. [1 De straffen voor de inbreuken op boek XVII.]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 4, 012; Inwerkingtreding : 31-05-2014>
Art. XV.125/1.[1 Zij die [2 de bevelen en maatregelen, bedoeld in de artikelen XVII.4 en XVII.6, � 2, tweede lid]2 niet naleven, worden gestraft met een sanctie van niveau 3.]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 4, 012; Inwerkingtreding : 31-05-2014>
(2)<W 2024-04-21/10, art. 6, 134; Inwerkingtreding : 10-06-2024>
Afdeling 11/2. [1 - De straffen voor de inbreuken op boek XVIII]1
----------
(1)<Ingevoegd bij W 2014-03-27/37, art. 4, 015; Inwerkingtreding : 30-04-2014>
[2 Art.XV.125/2.]2 [1 Met een sanctie van niveau 3 worden gestraft zij die de bepalingen van boek XVIII en de in uitvoering ervan genomen besluiten overtreden, alsmede de gemeentelijke overheden, de ambtenaren en beambten van het Rijk, de provincies en gemeenten alsmede de er van afhangende organismen, die weigeren de besluiten of onderrichtingen uit te voeren die worden uitgevaardigd in uitvoering van de artikelen XVIII.1 en XVIII.2, hetzij door hun verzet, hetzij door hun nalatigheid, de uitvoering belemmeren.]1
----------
(1)<Ingevoegd bij W 2019-05-02/28, art. 35, 077; Inwerkingtreding : 01-06-2019>
(2)<W 2019-05-02/28, art. 36, 077; Inwerkingtreding : 01-06-2019>
```

### economic-law-code-2013 p-d9ba2664b8a7cd15329d2a95 (cited by lk-07f5495b-721d-4cfd-8f84-aa61708acfed)

```text
Afdeling 11/2/1. [1 De straffen voor de inbreuken op boek XIX]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 10, 121; Inwerkingtreding : 01-09-2023>
Art. XV.125/2/1. [1 Met een sanctie van niveau 2 worden gestraft, zij die de bepalingen overtreden:
1� van artikel XIX.2, �� 1 tot 3, met betrekking tot de verplichte verzending van een eerste herinnering en de bijbehorende verzendingsvoorwaarden, de voorwaarden van de kosteloosheid en de verplichte vermeldingen;
2� van artikel XIX.3 met betrekking tot de informatieverplichting ten laste van de onderneming;
3� van artikel XIX.4 met betrekking tot de bovengrens van de schadebedingen en tot de betalingen die van de consument kunnen worden ge�ist.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 11, 121; Inwerkingtreding : 01-09-2023>
Art. XV.125/2/2. [1 Met een sanctie van niveau 4 worden gestraft, zij die de bepalingen overtreden:
1� van artikel XV.66/6, � 3, met betrekking tot de periode van schrapping gedurende dewelke er geen activiteit van minnelijke invordering mag worden uitgevoerd;
2� van artikel XIX.5 met betrekking tot de verboden praktijken bij een minnelijke invordering van schulden van een consument;
3� van artikel XIX.6, �� 1 en 4, eerste lid, met betrekking tot de verplichting en voorwaarden van voorafgaande inschrijving bij de FOD Economie;
4� van artikel XIX.7, � 1, met betrekking tot de verplichting tot voorafgaande controle ten laste van de schuldinvorderaar;
5� van artikel XIX.7, � 2, met betrekking tot de verplichting tot ingebrekestelling voorafgaand aan enige handeling of maatregel van minnelijke invordering en de bijbehorende verplichte vermeldingen;
6� van artikel XIX.8 met betrekking tot de verplichting tot naleving van de termijn alvorens de bedoelde bedragen worden ge�ist;
7� van artikel XIX.9, �� 1 tot 5, met betrekking tot de verplichting tot naleving van de verschillende bedoelde termijnen alvorens over te gaan enige andere handeling of maatregel van minnelijke invordering en de gevolgen van die termijnen;
8� van artikel XIX.10 met betrekking tot de voorwaarden van een huisbezoek bij de consument;
9� van artikel XIX.11 met betrekking tot de bevestiging van de overeengekomen betalingsmodaliteiten en tot het verbod van telefonische oproepen naar de consument;
10� van artikel XIX.12 met betrekking tot de informatieverplichtingen ten laste van de schuldinvorderaar;
```

### economic-law-code-2013 p-442c4b84d595b22f136fa108 (context by lk-07f5495b-721d-4cfd-8f84-aa61708acfed)

```text
11� van artikel XIX.13 met betrekking tot het verbod van de schuldinvorderaar om enig bedrag van de consument te eisen voor zijn tussenkomst.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 12, 121; Inwerkingtreding : 01-09-2023>
Afdeling 11/3. [1 - De straffen voor inbreuken op verordeningen van de Europese Unie]1
----------
(1)<Ingevoegd bij W 2017-04-18/03, art. 29, 046; Inwerkingtreding : 04-05-2017>
Art. XV.125/3. [1 Met een sanctie van niveau 2 worden bestraft zij die artikel 14 van Verordening (EU) Nr. 524/2013 van het Europees Parlement en de Raad van 21 mei 2013 betreffende onlinebeslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en richtlijn 2009/22/EG overtreden.]1
----------
(1)<Ingevoegd bij W 2017-04-18/03, art. 30, 046; Inwerkingtreding : 04-05-2017>
[1 Art.XV.125/4.]1 [1 Met een sanctie van niveau 2 worden bestraft zij die de bepalingen van verordening (EU) nr. 2018/302 van het Europees Parlement en de Raad van 28 februari 2018 inzake de aanpak van ongerechtvaardigde geoblocking en andere vormen van discriminatie van klanten op grond van nationaliteit, verblijfplaats of plaats van vestiging in de interne markt, en tot wijziging van Verordeningen (EG) nr. 2006/2004 en (EU) 2017/2394 en Richtlijn 2009/22/EG overtreden.]1
----------
(1)<W 2019-05-02/28, art. 37, 077; Inwerkingtreding : 01-06-2019>
Art.XV.125/4/1. [1 Wordt in het kader van het toezicht bedoeld in artikel XV.30/4 gestraft met een sanctie van niveau 2 :
1� de houder van een cyberbeveiligingscertificaat dat verplicht is op grond van de Europese of nationale wetgeving voor zekerheidsniveau "basis" die niet voldoet aan de verplichtingen die voortvloeien uit de overeenstemmende Europese cyberbeveiligingscertificeringsregeling;
2� eenieder die niet meewerkt tijdens een inspectie door te weigeren de naar aanleiding van deze inspectie gevraagde informatie te verstrekken of die anderszins weigert mee te werken tijdens een inspectie.]1
----------
(1)<Ingevoegd bij W 2022-07-20/11, art. 51, 114; Inwerkingtreding : 05-08-2022>
Art.XV.125/4/1/1. [1 Met een sanctie van niveau 2 worden bestraft zij die de bepalingen van Verordening (EU) 2019/1150 van het Europees Parlement en de Raad van 20 juni 2019 ter bevordering van billijkheid en transparantie voor zakelijke gebruikers van onlinetussenhandelsdiensten overtreden.]1
----------
(1)<Ingevoegd bij W 2022-09-25/14, art. 36, 120; Inwerkingtreding : 26-01-2023>
```

### economic-law-code-2013 p-60e437bbe9db01a9118aaf24 (cited by lk-07f5495b-721d-4cfd-8f84-aa61708acfed, lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.69.[1 De bepalingen van Boek I van het Strafwetboek [2 ,met inbegrip van hoofdstuk VII en van artikel 85,]2 zijn van toepassing op de inbreuken bedoeld in dit Wetboek, onder voorbehoud van toepassing van de hiernavermelde bijzondere bepalingen.]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
(2)<W 2015-10-26/06, art. 60, 028; Inwerkingtreding : 09-11-2015>
Art. XV.69/1. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie afziet van het instellen van een strafvervolging en van het voorstellen van een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of van een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 of de procedure voor de administratieve sanctie wordt opgestart.]1
----------
(1)<Ingevoegd bij W 2020-09-29/05, art. 50, 092; Inwerkingtreding : 30-11-2020>
Art. XV.69/2. [1 Indien het openbaar ministerie afziet van het instellen van een strafvervolging en van het voorstellen van een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of van een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek en indien er aanvullende onderzoeksdaden hebben plaatsgevonden, bezorgt het een afschrift van de procedurestukken van deze onderzoeksdaden aan de bevoegde ambtenaren bedoeld in artikel XV.60/4.]1
----------
(1)<Ingevoegd bij W 2020-09-29/05, art. 51, 092; Inwerkingtreding : 30-11-2020>
```

### economic-law-code-2013 p-bab0aa799dbf90193488db04 (cited by lk-07f5495b-721d-4cfd-8f84-aa61708acfed, lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.70.[1 � 1. De inbreuken op de bepalingen van dit Wetboek, van zijn uitvoeringsbesluiten, van de wetten en uitvoeringsbesluiten waarvoor dit boek in sancties voorziet en van de verordeningen van de Europese Unie waarvoor dit boek in sancties voorziet, worden bestraft met een sanctie tussen niveau 1 en niveau 6, en dit als volgt:
1� de sanctie van niveau 1 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 5 000 euro of tot 4 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
2� de sanctie van niveau 2 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 10 000 euro of tot 4 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
3� de sanctie van niveau 3 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 25 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
4� de sanctie van niveau 4 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 50 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
5� de sanctie van niveau 5 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 250 euro tot een maximumbedrag van 100 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt, en een gevangenisstraf van ��n maand tot ��n jaar of uit ��n van die straffen alleen;
6� de sanctie van niveau 6 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 500 euro tot een maximumbedrag van 100 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt, en een gevangenisstraf van ��n jaar tot vijf jaar of uit ��n van die straffen alleen.
� 2. Indien geen informatie beschikbaar is over de totale jaaromzet bedoeld in paragraaf 1, bedraagt het maximumbedrag van de geldboete 2 miljoen euro.
In geval van een grensoverschrijdende inbreuk, kan de jaaromzet verwezenlijkt in de andere landen waar de inbreuk is begaan, opgenomen worden in de berekening van de jaaromzet voor de bepaling van het maximumbedrag van de geldboete bedoeld in paragraaf 1.
Wanneer er overeenkomstig artikel 21 van Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004 sancties worden opgelegd, wordt de totale jaaromzet verwezenlijkt in de betrokken lidstaten in elk geval opgenomen in de berekening van het maximumbedrag van de geldboete bedoeld in paragraaf 1.
� 3. Voor het opleggen van de sanctie wordt rekening gehouden met de volgende niet-limitatieve en indicatieve criteria:
1� de aard, de ernst, de omvang en de duur van de inbreuk;
2� de door de onderneming genomen maatregelen om de door de consumenten geleden schade te beperken of te verhelpen;
3� de eerdere inbreuken van de onderneming;
4� de door de onderneming als gevolg van de inbreuk behaalde financi�le voordelen of vermeden verliezen, als daarover relevante informatie beschikbaar is;
5� de sancties die in grensoverschrijdende zaken in andere lidstaten aan de onderneming zijn opgelegd voor dezelfde inbreuk, wanneer informatie over dergelijke sancties beschikbaar is via het bij Verordening (EU) 2017/2394 van het Europees Parlement en de Raad opgericht mechanisme;
6� de andere verzwarende of verzachtende omstandigheden die van toepassing zijn op de zaak.]1
----------
(1)<W 2022-05-08/01, art. 36, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-71dcf1325456ea3fb3f61659 (context by lk-07f5495b-721d-4cfd-8f84-aa61708acfed, lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.71. [1 Wanneer de feiten voorgelegd aan de rechtbank, het voorwerp zijn van een vordering tot staking, kan er over de strafvervolging pas uitspraak gedaan worden nadat over de vordering tot staking een in kracht van gewijsde getreden beslissing is genomen.]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
```

### economic-law-code-2013 p-0866e8bde94bee302c133a4b (cited by lk-09695876-f7b0-414a-bd77-ea33bb2be85a)

```text
Art. XVI.1. [1 Dit boek geeft omzetting aan :
1� Richtlijn 2013/11/EU van het Europees Parlement en de Raad van 21 mei 2013 betreffende alternatieve beslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en Richtlijn 2009/22/EG;
2� sommige bepalingen van Richtlijn 2006/123/EG van 12 december 2006 betreffende diensten op de interne markt.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
Titel 2. [1 De behandeling van klachten door de ondernemingen]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-e01c144b663840dae0fe59ff (cited by lk-09695876-f7b0-414a-bd77-ea33bb2be85a)

```text
Art. XVI.2.[1 Teneinde de consument toe te laten bij een onderneming rechtstreeks een klacht in te dienen of informatie te vragen in verband met een reeds afgesloten overeenkomst, verstrekt de onderneming daartoe, aanvullend op de gegevens bedoeld in artikel III.74, [2 en voor zover een klachtendienst bestaat]2, diens telefoon- en faxnummer en elektronisch adres. Deze dienst mag in zijn benaming geen verwijzing maken naar de termen "ombuds", "bemiddeling", "verzoening", "arbitrage" "gekwalificeerde entiteit" of "buitengerechtelijke geschillenregeling".]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 64, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-dac090bb612c628e4e235156 (context by lk-09695876-f7b0-414a-bd77-ea33bb2be85a)

```text
Art. XVI.3. [1 De onderneming reageert zo snel mogelijk op de in artikel XVI.2, bedoelde klachten en stelt alles in het werk om een bevredigende oplossing te vinden.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-2ad48cad04059ea7fd949dc3 (context by lk-09695876-f7b0-414a-bd77-ea33bb2be85a)

```text
Art. XV.132. [1 Voor wat de inbreuken bedoeld in de artikelen XV.99/1 en XV.101/1 betreft, kan de rechter bijkomende corrigerende maatregelen uitspreken.]1
----------
(1)<Ingevoegd bij W 2023-11-05/06, art. 35, 141; Inwerkingtreding : 28-06-2025>
Boek XVI. - [1 Buitengerechtelijke regeling van consumentengeschillen]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
Titel 1. [1 Algemene bepaling]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-33928fffd760cb8a5204a764 (cited by lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76, lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
[2 � 3. Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan meer dan vijfentwintig procent van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die een professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]2
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 14, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/2. [1 Indien alle of bepaalde bedingen van de overeenkomst schriftelijk zijn, moeten ze duidelijk en begrijpelijk zijn opgesteld.
Een overeenkomst kan onder meer worden ge�nterpreteerd aan de hand van de marktpraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 15, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/3. [1 � 1. Voor de toepassing van deze titel is elk beding van een overeenkomst gesloten tussen ondernemingen dat, alleen of in samenhang met ��n of meer andere bedingen, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig.
� 2. Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van enerzijds de prijs of vergoeding en anderzijds de als tegenprestatie te leveren producten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/4. [1 Zijn onrechtmatig, de bedingen die ertoe strekken :
1� te voorzien in een onherroepelijke verbintenis van de andere partij terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil;
2� de onderneming het eenzijdige recht te geven om een of ander beding van de overeenkomst te interpreteren;
3� in geval van betwisting, de andere partij te doen afzien van elk middel van verhaal tegen de onderneming;
4� op onweerlegbare wijze de kennisname of de aanvaarding van de andere partij vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen v��r het sluiten van de overeenkomst.]1
----------
```

### economic-law-code-2013 p-f6a9eae3ff6fcaf681a8230a (cited by lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76, lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 17, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/5.[1 Worden behoudens bewijs van het tegendeel vermoed onrechtmatig te zijn de bedingen die ertoe strekken :
1� de onderneming het recht te verlenen om zonder geldige reden de prijs, de kenmerken of de voorwaarden van de overeenkomst eenzijdig te wijzigen;
2� een overeenkomst van bepaalde duur stilzwijgend te verlengen of te vernieuwen, zonder opgave van een redelijke opzegtermijn;
3� zonder tegenprestatie het economische risico op een partij leggen indien die normaliter op de andere onderneming of op een andere partij bij de overeenkomst rust;
4� op ongepaste wijze de wettelijke rechten van een partij uit te sluiten of te beperken in geval van volledige of gedeelde wanprestatie of gebrekkige uitvoering door de andere onderneming van een van haar contractuele verplichtingen;
5� onverminderd [2 artikelen 5.90 tot 5.96]2 van het Burgerlijk Wetboek, de partijen te verbinden zonder opgave van een redelijke opzegtermijn;
6� de onderneming te ontslaan van haar aansprakelijkheid voor haar opzet, haar zware fout of voor die van haar aangestelden of, behoudens overmacht, voor het niet-uitvoeren van de essenti�le verbintenissen die het voorwerp van de overeenkomst uitmaken;
7� de bewijsmiddelen waarop de andere partij een beroep kan doen te beperken;
8� in geval van niet-uitvoering of vertraging in de uitvoering van de verbintenissen van de andere partij, schadevergoedingsbedragen vast te stellen die kennelijk niet evenredig zijn aan het nadeel dat door de onderneming kan worden geleden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 18, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2022-04-28/25, art. 17, 118; Inwerkingtreding : 01-01-2023>
Art. VI.91/6. [1 Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 19, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/7. [1 Teneinde het evenwicht van de rechten en de plichten tussen partijen te verzekeren bij de verkoop van producten of teneinde de eerlijkheid bij transacties tussen ondernemingen te verzekeren, kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad en op de gemeenschappelijke voordracht van de ministers bevoegd voor Economie en Middenstand, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die hij aanwijst, de artikelen VI.91/4 en VI.91/5 aanvullen.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadplegen de ministers de Hoge Raad voor de Zelfstandigen en de K.M.O. en de bijzondere raadgevende commissie "Onrechtmatige bedingen", bedoeld in artikel VI.86, en bepalen de redelijke termijn waarbinnen het advies moet worden gegeven. Eenmaal deze termijn is verstreken, is het advies niet meer vereist.
De Ministers die Economie en Middenstand tot hun bevoegdheid hebben stellen om de vier jaar een verslag over de toepassing van het eerste lid voor aan de Kamer van volksvertegenwoordigers.]1
----------
```

### economic-law-code-2013 p-681bf3454a2014e4680937cc (context by lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76, lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 20, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/8.[1 � 1. In voorkomend geval kan op de bijzondere raadgevende commissie "Onrechtmatige bedingen" een beroep worden gedaan door de minister of de minister bevoegd voor Middenstand, wanneer deze het bestaan van een onevenwicht tussen de rechten en plichten van de partijen in de contractvoorwaarden van sommige beroepsactiviteitsectoren vaststellen.
De interprofessionele en bedrijfsgroeperingen kunnen de bijzondere raadgevende commissie "Onrechtmatige bedingen" om advies verzoeken over modelovereenkomsten gesloten in hun beroepsactiviteitsectoren.
In de gevallen bedoeld in de vorige leden, zal de bijzondere raadgevende commissie "Onrechtmatige bedingen" kennis nemen van de bedingen en voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
[2 � 1/1. De bijzondere raadgevende commissie Onrechtmatige bedingen kan de ondernemingen die actief zijn in een sector die het voorwerp uitmaakt van een vraag om advies, eisen dat zij haar, binnen de termijn die zij vaststelt, hun bedingen en contractvoorwaarden overmaken.
De betrokken ondernemingen kunnen zich bij dit verzoek niet beroepen op het bedrijfsgeheim, noch op een geheimhoudingsclausule.
De leden van de bijzondere raadgevende commissie Onrechtmatige bedingen en al diegenen die aan haar werkzaamheden deelnemen, zijn gehouden tot geheimhouding voor de feiten, daden en inlichtingen waarvan zij uit hoofde van hun ambt kennis hebben.]2
� 2. De bijzondere raadgevende commissie "Onrechtmatige bedingen" maakt geen vertrouwelijke of bedrijfsgevoelige bedingen of voorwaarden bekend in hun beroepsactiviteitsectoren.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 21, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 23, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/9. [1 � 1. De bijzondere raadgevende commissie Onrechtmatige bedingen doet de volgende aanbevelingen :
1� de wijziging van de artikelen VI.91/4 en VI.91/5;
2� de formulering of interpretatie van bedingen of voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
� 2. In het raam van haar bevoegdheden kan de bijzondere raadgevende commissie Onrechtmatige bedingen aan de ministers wijzigingen in de reglementaire besluiten voorstellen die haar wenselijk lijken.
� 3. De bijzondere raadgevende commissie Onrechtmatige bedingen stelt jaarlijks een verslag op over haar werkzaamheden en maakt dit verslag bekend. Dat verslag omvat onder meer de volledige tekst van de aanbevelingen en voorstellen die zij in de loop van het jaar gedaan heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 22, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/10. [1 Om de vier jaar vanaf de datum van inwerkingtreding van de betrokken bepalingen evalueert de FOD Economie de toepassing van de bepalingen van artikelen VI.91/2 tot VI.91/6, en in voorkomend geval de besluiten genomen in uitvoering van de artikelen VI.91/1 en VI.91/7.]1
----------
```

### economic-law-code-2013 p-1573eae39ef6933e42bf803b (context by lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
[3 20� indien van toepassing, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[4 21� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
22� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
23� desgevallend, de repareerbaarheidsscore voor de goederen;
24� indien de bepaling onder 23� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]4
[4 � 1/1. De vorm en de inhoud van de in paragraaf 1, 11�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 21�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]4
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, onder 7�, 8� en 9�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in het model opgenomen als bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, onder 7�, 8� en 9�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de buiten verkoopruimten gesloten overeenkomst en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 8�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.
� 7. De Koning kan, wat de overeenkomsten betreft waarbij de consument uitdrukkelijk om de diensten bij de onderneming heeft verzocht met het oog op het verrichten van herstellings- of onderhoudswerken, waarvoor de onderneming en de consument hun contractuele verplichtingen onmiddellijk nakomen en het door de consument te betalen bedrag niet meer dan 200 euro bedraagt, vrijstellingen vaststellen op de in paragraaf 1 bedoelde informatieverplichting.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 23, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-22/06, art. 10, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-b5d668bce55299532df0fab5 (context by lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.68. [1 Indien de onderneming de consument niet de ingevolge artikel VI.64, � 1, 7�, verplichte informatie over het herroepingsrecht heeft verstrekt, loopt de herroepingstermijn af twaalf maanden na het einde van de oorspronkelijke in artikel VI.67, � 2, vastgestelde herroepingstermijn.
Indien de onderneming de in het eerste lid van dit artikel bedoelde informatie aan de consument heeft verstrekt binnen twaalf maanden na de in artikel VI.67, � 2, bedoelde dag, verstrijkt de herroepingstermijn veertien dagen na de dag waarop de consument die informatie heeft ontvangen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-726448d68da9af4d4b143b3c (context by lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.70.[1 � 1. De onderneming vergoedt alle van de consument ontvangen betalingen, inclusief, desgevallend, de leveringskosten, onverwijld en in elk geval veertien dagen na de dag waarop ze wordt ge�nformeerd van de beslissing van de consument om de overeenkomst overeenkomstig artikel VI.69 te herroepen.
De onderneming verricht de terugbetaling als bedoeld in het eerste lid onder gebruikmaking van hetzelfde betaalmiddel als hetgeen door de consument tijdens de oorspronkelijke transactie werd gebruikt, tenzij de consument uitdrukkelijk met een ander betaalmiddel heeft ingestemd en met dien verstande dat de consument als gevolg van zulke terugbetaling geen kosten mag hebben.
� 2. Onverminderd paragraaf 1 wordt van de onderneming niet verlangd de bijkomende kosten terug te betalen, als de consument uitdrukkelijk voor een andere wijze van levering dan de door de onderneming geboden goedkoopste standaardlevering heeft gekozen.
� 3. Behoudens wanneer de onderneming heeft aangeboden zelf de goederen af te halen, mag de onderneming, voor wat betreft verkoopovereenkomsten, wachten met de terugbetaling totdat hij alle goederen heeft teruggekregen, of totdat de consument heeft aangetoond dat hij de goederen heeft teruggezonden, naar gelang welk tijdstip eerst valt.]1
[2 � 4. Met betrekking tot de persoonsgegevens van de consument voldoet de onderneming aan de verplichtingen uit hoofde van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
� 5. De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die is verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst, behalve wanneer die inhoud:
1� geen nut heeft buiten de context van de door de onderneming geleverde digitale inhoud of digitale dienst;
2� enkel verband houdt met de activiteit van de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
� 6. Behalve in de in paragraaf 5, 1�, 2� of 3� bedoelde situaties maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die was verstrekt of gecre�erd door de consument bij het gebruik van de door de onderneming geleverde digitale inhoud of digitale dienst.
� 7. De consument heeft het recht die digitale inhoud kosteloos, binnen een redelijke termijn, en in een gangbaar en machinaal leesbaar gegevensformaat op te vragen, zonder belemmeringen van de onderneming.
� 8. In geval van herroeping van de overeenkomst kan de onderneming elk verder gebruik van de digitale inhoud of de digitale dienst door de consument beletten, met name door de digitale inhoud of digitale dienst ontoegankelijk te maken voor de consument of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd paragraaf 6.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 26, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-92adad804eed7cc165cff70c (cited by lk-0b88140c-cf0d-47de-8be1-e70cda6ad6b9)

```text
Art. VI.71.[1 � 1. Onverwijld en in elk geval binnen 14 dagen na de dag waarop hij zijn beslissing om de overeenkomst te herroepen overeenkomstig artikel VI.69 aan de onderneming heeft meegedeeld, zendt de consument de goederen terug of overhandigt die aan de onderneming of aan een persoon die door de onderneming gemachtigd is om de goederen in ontvangst te nemen, tenzij de onderneming aangeboden heeft de goederen zelf af te halen. De termijn is in acht genomen wanneer de consument de goederen terugstuurt voordat de termijn van 14 dagen is verstreken.
De consument draagt alleen de directe kosten van het terugzenden van de goederen, tenzij de onderneming ermee instemt deze kosten te dragen of de onderneming heeft nagelaten de consument mee te delen dat deze laatste de kosten moet dragen.
Wat buiten verkoopruimten gesloten overeenkomsten betreft, haalt de onderneming, indien de goederen bij de consument thuis zijn geleverd bij het sluiten van de overeenkomst, deze op eigen kosten af indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden.
� 2. De consument is alleen aansprakelijk voor de waardevermindering van de goederen die het gevolg is van het behandelen van de goederen dat verder gaat dan nodig was om de aard, de kenmerken en de werking van de goederen vast te stellen. De consument is in geen geval aansprakelijk voor waardevermindering van de goederen wanneer de onderneming heeft nagelaten om overeenkomstig artikel VI.64, � 1, 7�, informatie over het herroepingsrecht te verstrekken.
� 3. Indien een consument het herroepingsrecht uitoefent nadat hij een uitdrukkelijk verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, betaalt de consument de onderneming een bedrag dat evenredig is aan hetgeen reeds is geleverd op het moment dat de consument de onderneming ervan in kennis heeft gesteld dat hij zijn herroepingsrecht uitoefent, vergeleken met de volledige uitoefening van de overeenkomst. Het evenredige bedrag dat de consument aan de onderneming moet betalen wordt berekend op grondslag van de totale prijs zoals vastgelegd in de overeenkomst. Als de totale prijs excessief is, wordt het evenredige bedrag berekend op grondslag van de marktwaarde van het geleverde.
� 4. De consument draagt geen kosten voor :
1� de uitvoering van diensten, of de levering van water, gas of elektriciteit, wanneer deze niet in beperkte volumes of in een bepaalde hoeveelheid gereed voor verkoop zijn gemaakt, of van stadsverwarming, die geheel of ten dele tijdens de herroepingstermijn zijn verleend, indien :
a) de onderneming heeft nagelaten de informatie overeenkomstig artikel VI.64, � 1, 7� en 9� te verstrekken, of
b) de consument er niet uitdrukkelijk om heeft verzocht met de uitvoering van de dienst te beginnen tijdens de herroepingstermijn overeenkomstig artikel VI.65, � 2, tweede lid, of
2� de volledige of gedeeltelijke levering van digitale inhoud die niet op een materi�le drager is geleverd, indien :
a) de consument er van te voren niet uitdrukkelijk mee heeft ingestemd dat de uitvoering kan beginnen v��r het einde van de in artikel VI.67 bedoelde periode van 14 dagen,
b) de consument niet heeft erkend zijn recht op herroeping te verliezen bij het verlenen van zijn toestemming, of
c) de onderneming heeft niet voldaan aan de verplichtingen van artikel VI.65, � 2.
� 5. Tenzij anders bepaald in artikel VI.70, � 2, en in dit artikel, kan de consument in geen enkel opzicht aansprakelijk worden gesteld ingevolge de uitoefening van zijn herroepingsrecht.]1
[2 � 6. In het geval van herroeping van de overeenkomst onthoudt de consument zich van het gebruik van de digitale inhoud of de digitale dienst, en van de terbeschikkingstelling daarvan aan derden.]2
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 27, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-dc0bc5e435467f400b2d0d41 (context by lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c)

```text
Art. XVIII.4. [1 Bij de toepassing van de bepalingen van dit boek, kunnen de producenten en de verdelers niet weigeren naar best vermogen en onder voorwaarden conform de handelsgebruiken aan de vraag van de verdelers of verbruikers naar producten of dienstverstrekkingen te beantwoorden, als die vraag niet abnormaal voorkomt. ]1
----------
(1)<Ingevoegd bij W 2014-03-27/37, art. 2, 015; Inwerkingtreding : 30-04-2014>
Boek XIX. [1 - Schulden van de consument]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 1. [1 - Betaling van schulden door consumenten aan ondernemingen]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 1. [1 - Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-199b27c933fb9fd511c3210e (cited by lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c)

```text
Art. XIX.1. [1 Deze titel is van toepassing op iedere betalingsachterstand van een schuld van een consument aan een onderneming.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Betalingsachterstand]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-4af995514d12ed5891750bbc (cited by lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c)

```text
Art. XIX.2. [1 � 1. Wanneer de consument zijn schuld niet heeft betaald op de vervaldatum en een schadebeding van toepassing is, kan dit beding enkel toegepast worden na het verzenden van een ingebrekestelling die de vorm aanneemt van een eerste herinnering en na het verstrijken van een termijn van ten minste veertien kalenderdagen die ingaat op de derde werkdag na verzending van de herinnering aan de consument.
Wanneer de herinnering langs elektronische weg wordt verzonden, vangt de termijn van veertien kalenderdagen aan op de kalenderdag die volgt op de dag waarop de herinnering werd verzonden aan de consument.
� 2. Er mogen geen kosten worden aangerekend aan de consument voor de eerste herinnering bij niet-betaling van ��n vervaldatum.
In afwijking van het eerste lid, mogen er per kalenderjaar geen kosten worden aangerekend aan de consument voor de herinneringen bij niet-betaling van drie vervaldata in het geval van overeenkomsten betreffende de regelmatige levering van goederen of diensten. De kosten voor bijkomende herinneringen mogen niet hoger liggen dan 7,50 euro, vermeerderd met de op het ogenblik van de verzending geldende portokosten.
De herinneringen worden verzonden op een duurzame drager.
� 3. De eerste herinnering bevat minimaal de volgende gegevens:
1� het verschuldigde saldo en het bedrag van het schadebeding dat zal worden ge�ist bij niet-betaling binnen de termijn van veertien kalenderdagen bedoeld in paragraaf 1;
2� de naam of de benaming, en het ondernemingsnummer van de onderneming die schuldeiser is;
3� een beschrijving van het product dat de schuld heeft doen ontstaan, alsook de datum van opeisbaarheid van deze schuld;
4� de termijn bedoeld in paragraaf 1, waarbinnen de schuld moet terugbetaald worden vooraleer enige kost, interesten of vergoedingen bedoeld in artikel XIX.4 mogen worden gevorderd.
� 4. Als de consument zijn schuld niet heeft betaald wanneer de termijn van veertien kalenderdagen bedoeld in paragraaf 1, is afgelopen, en wanneer een schadebeding bepaalt dat er een verwijlinterest zoals bedoeld in artikel XIX.4, eerste lid, 1�, van toepassing is, kan de onderneming die een kmo is, beslissen om de verwijlinterest te laten lopen vanaf de kalenderdag die volgt op de dag waarop de herinnering aan de consument wordt verzonden.
Een kmo is elke onderneming die, op het moment van de toepassing van dit artikel, voldoet aan de criteria bedoeld in artikel 1:24, � 1, van het Wetboek van vennootschappen en verenigingen.
� 5. De bewijslast betreffende de naleving van de verplichtingen bedoeld in dit artikel ligt bij de onderneming.
� 6. Is verboden en nietig, elk beding dat vrijstelt van de voorafgaande vormvereisten bepaald in dit artikel.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-8962765cabc87d9107fce990 (context by lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c)

```text
Art. XIX.3. [1 De onderneming verstrekt onverwijld, op vraag van de consument, op een duurzame drager, alle bewijsstukken van de schuld en alle nodige informatie over hoe een betwisting van de schuld in te dienen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 - Schadebedingen]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-3c1f283ae12edd36b6b863a0 (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. XII.5. [1 � 1. Onder de in �� 2 tot 5 genoemde voorwaarden stelt de Koning, in afwijking van de bepalingen van artikel XII.3., de modaliteiten vast volgens dewelke de overheden die Hij aanduidt maatregelen kunnen nemen tot beperking van het vrije verkeer van een dienst van de informatiemaatschappij geleverd door een in een andere Lidstaat gevestigde dienstverlener.
� 2. De in �� 1 en 6 bedoelde maatregelen moeten :
1� noodzakelijk zijn voor een van de volgende doelstellingen :
- de openbare orde, in het bijzonder de preventie van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten, waaronder de bescherming van minderjarigen en de bestrijding van het aanzetten tot haat wegens ras, geslacht, godsdienst of nationaliteit en van de schendingen van de menselijke waardigheid ten aanzien van individuen,
- de bescherming van de volksgezondheid,
- de openbare veiligheid, met inbegrip van het waarborgen van de nationale veiligheid en defensie,
- de bescherming van consumenten, met inbegrip van beleggers;
2� worden genomen ten aanzien van een bepaalde dienst van de informatiemaatschappij waardoor afbreuk wordt gedaan aan de onder punt 1� genoemde doelstellingen of een ernstig gevaar daarvoor ontstaat;
3� evenredig zijn aan die doelstellingen.
� 3. Onverminderd gerechtelijke procedures, met inbegrip van de daden in het kader van een opsporingsonderzoek of een gerechtelijk onderzoek, moeten de overheden bedoeld in � 1, alvorens maatregelen te nemen, de lidstaat waarin de betrokken dienstverlener is gevestigd, verzoeken de nodige maatregelen te nemen om de in � 2, 1�, bedoelde doelstellingen te waarborgen.
� 4. Indien de betrokken lidstaat geen gevolg geeft aan dat verzoek of geen voldoende maatregelen neemt, delen de overheden bedoeld in � 1 dit aan de onderzoeksrechter van het gerechtelijk arrondissement Brussel mede.
Eerst informeren zij de betrokken lidstaat en de Europese Commissie van hun voornemen.
� 5. In dringende gevallen en onder de voorwaarden vermeld in � 2, kunnen de overheden bedoeld in � 1 de mededeling aan de onderzoeksrechter onmiddellijk doen, op voorwaarde dat zij de Europese Commissie alsook de betrokken Lidstaat onverwijld van dit feit in kennis stellen.
� 6. Wanneer de onderzoeksrechter van de overheden bedoeld in � 1, overeenkomstig de bepalingen van � 2 en van �� 4 of 5 een mededeling ontvangen heeft, kan hij middels een met redenen omklede beschikking de dienstverleners die daartoe in staat zijn, gelasten om de communicatietechniek die gebruikt wordt om de handelingen uit te voeren die het naleven van de doelstellingen bedoeld in � 2, 1�, in gevaar brengen of kunnen brengen niet meer ter beschikking te stellen van de dienstverlener die gevestigd is in een andere lidstaat en dit binnen de perken en voor de duur die hij bepaalt en die ��n maand niet kan overschrijden.
De onderzoeksrechter kan de uitwerking van zijn beschikking ��n of meerdere keren verlengen; hij moet er een einde aan stellen zodra de omstandigheden die ze rechtvaardigen, verdwenen zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/27, art. 2, 011; Inwerkingtreding : 31-05-2014>
Hoofdstuk 3. - [1 Informatie en doorzichtigheid]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-be812b72efb768f28ca6592f (cited by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. XII.6. [1 � 1. Onverminderd de overige wettelijke en reglementaire informatievoorschriften zorgt elke dienstverlener van de informatiemaatschappij ervoor dat de afnemers van de dienst en de bevoegde autoriteiten gemakkelijk, rechtstreeks en permanent toegang krijgen tenminste tot de volgende informatie :
1� zijn naam of handelsnaam;
2� het geografische adres waar de dienstverlener is gevestigd;
3� nadere gegevens die een snel contact en een rechtstreekse en effectieve communicatie met hem mogelijk maken, met inbegrip van zijn elektronisch postadres;
4� desgevallend het ondernemingsnummer;
5� wanneer een activiteit aan een vergunningsstelsel is onderworpen, de gegevens over de bevoegde toezichthoudende autoriteit;
6� wat gereglementeerde beroepen betreft :
a)de beroepsvereniging of beroepsorganisatie waarbij de dienstverlener is ingeschreven,
b) de beroepstitel en de staat waar die is toegekend,
c) een verwijzing naar de van toepassing zijnde beroepsregels en de wijze van toegang ertoe;
7� wanneer de dienstverlener een aan de belasting over de toegevoegde waarde onderworpen activiteit uitoefent, het identificatienummer zoals bedoeld in artikel 50 van het Wetboek van de belasting over de toegevoegde waarde;
8� de gedragscodes die hij desgevallend heeft onderschreven, alsook de informatie over de manier waarop die codes langs elektronische weg kunnen worden geraadpleegd.
� 2. Onverminderd de overige wettelijke en reglementaire voorschriften op het gebied van prijsaanduiding moeten de diensten van de informatiemaatschappij die naar prijzen verwijzen, deze duidelijk en ondubbelzinnig aangeven en meer in het bijzonder vermelden of belasting en leveringskosten inbegrepen zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-13b574d039c612fb065158b5 (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. XII.7. [1 � 1. Onverminderd de overige wettelijke en reglementaire informatievoorschriften verstrekt de dienstverlener, voordat de afnemer zijn order langs elektronische weg plaatst, op duidelijke, begrijpelijke en ondubbelzinnige wijze ten minste de volgende informatie :
1� de talen waarin het contract kan worden gesloten;
2� de verschillende technische stappen om tot de sluiting van het contract te komen;
3� de technische middelen waarmee invoerfouten kunnen worden opgespoord en gecorrigeerd voordat de order wordt geplaatst;
4� uitsluitsel omtrent de vraag of de dienstverlener het gesloten contract zal archiveren en of het toegankelijk zal zijn.
� 2. De contractuele bepalingen en de algemene voorwaarden van het contract moeten de afnemer op een zodanige wijze ter beschikking worden gesteld dat hij deze kan opslaan en weergeven.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0c49b71a6b22508942b38e51 (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. XI.343.[1 [2 ...]2
Dezelfde verplichting geldt voor de scheidsgerechten. ]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2016-06-29/01, art. 35, 036; Inwerkingtreding : 16-07-2016>
Boek XII. - [1 Recht van de elektronische economie]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 1. - [1 Bepaalde juridische aspecten van de diensten van de informatiemaatschappij]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 1. - [1 Voorafgaande bepalingen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-43d183af5b03b7124d602785 (cited by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. XII.1.[1 � 1. Hoofdstukken 1 tot 6 van deze titel zetten de bepalingen om van Richtlijn 2000/31/EG van het Europees Parlement en de Raad van 8 juni 2000 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, met name de elektronische handel, in de interne markt.
Hoofdstuk 4 zet bovendien gedeeltelijk de bepalingen om van Richtlijn 2009/136/EG van het Europees Parlement en de Raad van 25 november 2009 tot wijziging van Richtlijn 2002/22/EG inzake de universele dienst en gebruikersrechten met betrekking tot elektronische-communicatienetwerken en-diensten, Richtlijn 2002/58/EG betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector van elektronische communicatie [2 en Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004.]2
Hoofdstuk 7 zet de bepalingen om van Richtlijn 98/84/EG van het Europees Parlement en de Raad van 20 november 1998 betreffende de rechtsbescherming van diensten gebaseerd op of bestaande uit voorwaardelijke toegang.
� 2. Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij.
Zij is niet van toepassing op :
1� belastingen;
2� kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;
3� kwesties in verband met overeenkomsten of praktijken die onder het kartelrecht vallen;
4� de volgende diensten van de informatiemaatschappij :
a) de activiteiten van notarissen, voor zover die een direct specifiek verband met de uitoefening van de publieke taken inhouden;
b) de vertegenwoordiging van een cli�nt en de verdediging van zijn belangen voor het gerecht;
c) gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2020-09-29/05, art. 4, 092; Inwerkingtreding : 30-11-2020>
Hoofdstuk 2. - [1 Grondbeginselen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 1. - [1 Het beginsel van vrijheid van vestiging]1
----------
```

### economic-law-code-2013 p-e2df9b101c169d0446a54fd0 (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-c637d7f881f5609fff16edad (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

```text
Art. I.17. [1 Voor de toepassing van boek XI, titel 7, gelden de volgende definities :
1� rechtmatig gebruiker : de persoon die opvragingen verricht en/of de databank hergebruikt op een wijze die door de producent van de databank of bij wet is toegestaan;
2� producent van een databank : de natuurlijke persoon of de rechtspersoon die het initiatief neemt tot en het risico draagt van de investeringen waardoor de databank ontstaan is;
3� opvraging : de permanente of tijdelijke overbrenging van de inhoud van een databank of van een substantieel deel ervan op een andere drager, ongeacht op welke wijze en in welke vorm. Openbare uitlening wordt niet als opvraging beschouwd;
4� hergebruik : elke vorm van het aan het publiek ter beschikking stellen van de inhoud van een databank of van een substantieel deel ervan, door verspreiding van kopie�n, verhuur, on line transmissie of in een andere vorm. Openbare uitlening wordt niet als hergebruik beschouwd. ]1
----------
(1)<Ingevoegd bij w 2014-04-19/60, art. 2, 024; Inwerkingtreding : 01-01-2015>
Art. I.17/1. [1 Voor de toepassing van boek XI, titels 8/1, 9/1 en 10, hoofdstuk 4/1, gelden de volgende definities:
1� bedrijfsgeheim: informatie die aan de volgende cumulatieve voorwaarden voldoet:
a) ze is geheim in die zin dat zij, in haar geheel dan wel in de juiste samenstelling en ordening van haar bestanddelen, niet algemeen bekend is bij of gemakkelijk toegankelijk is voor personen binnen de kringen die zich gewoonlijk bezighouden met de desbetreffende soort informatie;
b) ze bezit handelswaarde omdat zij geheim is;
c) ze is door de persoon die rechtmatig daarover beschikt onderworpen aan redelijke maatregelen, gezien de omstandigheden, om deze geheim te houden;
2� houder van het bedrijfsgeheim: iedere natuurlijke of rechtspersoon die rechtmatig over een bedrijfsgeheim beschikt;
3� inbreukmaker: iedere natuurlijke of rechtspersoon die een bedrijfsgeheim onrechtmatig heeft verkregen, gebruikt of openbaar gemaakt;
4� inbreukmakende goederen: goederen waarvan het ontwerp, de kenmerken, de werking, het productieproces of het in de handel brengen aanzienlijk baat hebben bij bedrijfsgeheimen die onrechtmatig zijn verkregen, gebruikt of openbaar gemaakt.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 2, 064; Inwerkingtreding : 24-08-2018>
HOOFDSTUK 10. [1 Definities eigen aan Boek XII]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 2, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3f6edba020192e7c75d858ca (cited by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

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

### economic-law-code-2013 p-05679021c8c8cf0f052094e5 (context by lk-0cab3e77-2133-46df-bcf5-621b873f1f3a)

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

### economic-law-code-2013 p-942f8df7963940869fc0d5dc (context by lk-14428a5f-f7db-4233-bcae-ab21da44d9ca)

```text
Art. III.24.
<Opgeheven bij W 2018-04-15/14, art. 57, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-028a82c90564cea435384db8 (cited by lk-14428a5f-f7db-4233-bcae-ab21da44d9ca)

```text
Art. III.25.[1 Alle akten, facturen, aankondigingen, bekendmakingen, brieven, orders en andere stukken uitgaande van [3 inschrijvingsplichtige ondernemingen]3 dienen steeds het ondernemingsnummer te vermelden.
[4 Deze documenten moeten eveneens de domicili�ring en het nummer vermelden van ten minste ��n betaalrekening waarvan de inschrijvingsplichtige onderneming houdster is bij een kredietinstelling gevestigd in de Europese Economische Ruimte en waarop de Richtlijn (EU) 2015/2366 van het Europees Parlement en de Raad van 25 november 2015 betreffende betalingsdiensten in de interne markt, houdende wijziging van de Richtlijnen 2002/65/EG, 2009/110/EG en 2013/36/EU en Verordening (EU) nr. 1093/2010 en houdende intrekking van Richtlijn 2007/64/EG van toepassing is.]4
De voor de uitoefening van [3 de economische activiteit van de inschrijvingsplichtige onderneming]3 gebruikte [3 ...]3 marktkramen, evenals de vervoermiddelen, die hoofdzakelijk worden gebruikt in het kader van de uitoefening [3 van ambulante activiteiten]3, of, in het geval van werkgevers, in het kader van een activiteit van burgerlijke of utiliteitsbouw of een activiteit van reinigen van het interieur van gebouwen, dragen op zichtbare wijze het ondernemingsnummer.
De Koning kan, bij een besluit vastgesteld na overleg in de ministerraad, de in het kader van het derde lid vermelde activiteiten waarvoor de gebruikte vervoermiddelen op zichtbare wijze het ondernemingsnummer dragen, wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2016-10-25/04, art. 170, 039; Inwerkingtreding : 28-11-2016>
(3)<W 2018-04-15/14, art. 58, 059; Inwerkingtreding : 01-11-2018>
(4)<W 2022-09-25/14, art. 3, 120; Inwerkingtreding : 26-01-2023>
```

### economic-law-code-2013 p-ebd0b2bd575fc65ff663caf8 (context by lk-14428a5f-f7db-4233-bcae-ab21da44d9ca)

```text
Art. III.26.[1 � 1. Elk op verzoek van een [2 inschrijvingsplichtige onderneming]2 betekend deurwaardersexploot vermeldt steeds het ondernemingsnummer.
[2 Bij gebreke aan vermelding van het ondernemingsnummer op het deurwaardersexploot, verleent de rechtbank uitstel aan de inschrijvingsplichtige onderneming om haar inschrijving in de Kruispuntbank van Ondernemingen te bewijzen of om zich in te schrijven in de Kruispuntbank van Ondernemingen.]2
[2 Indien de inschrijvingsplichtige onderneming haar inschrijving in deze hoedanigheid in de Kruispuntbank van Ondernemingen op de datum van het inleiden van haar vordering niet bewijst of niet is ingeschreven binnen de door de rechtbank gestelde termijn in de Kruispuntbank van Ondernemingen, verklaart de rechtbank van ambtswege de vordering van de inschrijvingsplichtige onderneming onontvankelijk.]2
� 2. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 59, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2019-05-02/22, art. 2, 072; Inwerkingtreding : 27-05-2019>
```

### economic-law-code-2013 p-e35ad3d33ff697a9944c7565 (context by lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c)

```text
Art. XI.166. [1 � 1. Na het overlijden van de auteur blijft het auteursrecht gedurende zeventig jaar bestaan ten voordele van de persoon die hij daartoe heeft aangewezen of, indien dat niet is gebeurd, ten voordele van zijn erfgenamen, overeenkomstig artikel XI.171.
� 2. Onverminderd het tweede en het derde lid van deze paragraaf, wanneer een werk door twee of meer personen samen is gemaakt, genieten al hun rechtverkrijgenden het auteursrecht tot zeventig jaar na de dood van de langstlevende der auteurs.
De beschermingstermijn van een audiovisueel werk verstrijkt zeventig jaar na de dood van de langstlevende van de volgende personen : de hoofdregisseur, de scenarioschrijver, de tekstschrijver en de auteur van muziekwerken met of zonder woorden die speciaal voor het werk zijn gemaakt.
De beschermingstermijn van een muziekwerk met tekst bedraagt zeventig jaar na de dood van de langstlevende van de volgende personen, ongeacht of zij al dan niet als coauteur zijn aangewezen : de tekstschrijver en de componist van het muziekwerk, mits hun beider bijdragen specifiek zijn gecre�erd voor het respectieve muziekwerk met tekst.
� 3. Voor anonieme of pseudonieme werken bedraagt de duur van de rechten van de auteur zeventig jaar vanaf het tijdstip waarop het werk op geoorloofde wijze voor het publiek toegankelijk is gemaakt.
Indien evenwel het door de auteur aangenomen pseudoniem geen enkele twijfel over zijn identiteit laat of de auteur zijn identiteit tijdens de in het eerste lid vermelde termijn kenbaar maakt, geldt de in paragraaf 1 vastgestelde beschermingstermijn.
Voor anonieme of pseudonieme werken die niet binnen zeventig jaar na hun totstandkoming op geoorloofde wijze voor het publiek toegankelijk zijn gemaakt, vervalt de bescherming bij de uitputting van die termijn.
� 4. Voor werken die in verschillende banden, delen, nummers of afleveringen gepubliceerd zijn en waarvan de termijn van zeventig jaar ingaat op het tijdstip waarop het werk voor het publiek toegankelijk is gemaakt, loopt de beschermingstermijn voor elk onderdeel afzonderlijk.
� 5. De beschermingstermijn van foto's die oorspronkelijk zijn, in de zin dat zij een eigen intellectuele schepping van de auteur zijn, wordt vastgesteld overeenkomstig de voorgaande paragrafen.
� 6. Een ieder die na het verstrijken van de auteursrechtelijke bescherming een niet eerder gepubliceerd werk voor het eerst op geoorloofde wijze publiceert of op geoorloofde wijze aan het publiek meedeelt, geniet een bescherming die gelijkwaardig is met die van de vermogensrechten van de auteur. De beschermingstermijn van deze rechten bedraagt vijfentwintig jaar vanaf het tijdstip waarop het werk voor het eerst op geoorloofde wijze gepubliceerd of op geoorloofde wijze aan het publiek meegedeeld is.
� 7. De in dit artikel gestelde termijnen worden berekend vanaf 1 januari van het jaar dat volgt op het feit dat de rechten doet ontstaan.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-553d4ab3628f061ff4b3e3c3 (cited by lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c)

```text
Art. XI.167.[1 � 1. De vermogensrechten zijn roerende rechten die overgaan bij erfopvolging en vatbaar zijn voor gehele of gedeeltelijke overdracht, volgens de bepalingen van het Burgerlijk Wetboek. Zij kunnen onder meer worden [2 overgedragen]2 of in een gewone of exclusieve licentie worden ondergebracht.
Ten aanzien van de auteur worden alle contracten schriftelijk bewezen.
De contractuele bedingen met betrekking tot het auteursrecht en de exploitatiewijzen ervan moeten restrictief worden ge�nterpreteerd. De overdracht van het voorwerp dat een werk omvat, leidt niet tot het recht om het werk te exploiteren; met het oog op de uitoefening van zijn vermogensrechten moet de auteur op een redelijke manier toegang tot zijn werk behouden.
Voor elke exploitatiewijze moeten de vergoeding voor de auteur, de reikwijdte en de duur van de overdracht [2 of de licentie]2 uitdrukkelijk worden bepaald.
[2 De persoon aan wie de rechten werden overgedragen of de licentienemer]2 moet het werk overeenkomstig de eerlijke beroepsgebruiken exploiteren.
[2 De overdracht van de rechten of de verlening van een licentie betreffende nog onbekende exploitatievormen is nietig, niettegenstaande enige daarmee strijdige bepaling.]2
� 2. [2 De overdracht of de licentie van de vermogensrechten betreffende toekomstige werken geldt slechts voor een beperkte tijd en voor zover het genre van de werken waarop de overdracht of de licentie betrekking heeft, bepaald is.]2
� 3. [2 Wanneer een auteur werken tot stand brengt ter uitvoering van een arbeidsovereenkomst of een statuut, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan de werkgever voor zover uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt.
Wanneer een auteur werken tot stand brengt ter uitvoering van een bestelling, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan degene die de bestelling heeft geplaatst voor zover deze laatste een activiteit uitoefent in de niet-culturele sector of in de reclamewereld, voor zover het werk bestemd is voor die activiteit en uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien.
In die gevallen zijn paragraaf 1, vierde tot zesde lid, en paragraaf 2 niet van toepassing.]2]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2022-06-19/03, art. 4, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/1. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken heeft overgedragen of in licentie heeft gegeven in het kader van een exploitatieovereenkomst, behoudt hij het recht om een passende en evenredige vergoeding te ontvangen.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 5, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/2. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken overdraagt of in licentie geeft in het kader van een exploitatieovereenkomst, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer binnen een redelijke termijn na het plaatsvinden van de betrokken exploitatie, op regelmatige basis en ten minste eenmaal per jaar aan de auteur, rekening houdend met de specifieke kenmerken van elke sector, actuele, relevante en volledige informatie betreffende de exploitatie van zijn werken, met name wat betreft de exploitatiewijzen, alle voortgebrachte inkomsten en de verschuldigde vergoeding.
In behoorlijk gemotiveerde gevallen, waarbij de administratieve lasten voortvloeiende uit de transparantieplicht van de persoon aan wie de rechten werden overgedragen of de licentienemer, zoals bedoeld in het eerste lid, onevenredig zijn in het licht van de bij de exploitatie van het werk voortgebrachte inkomsten, kan de transparantieplicht bedoeld in het eerste lid beperkt worden tot het soort en niveau van informatie die in dergelijke gevallen redelijkerwijs mag worden verwacht in de desbetreffende sector.
Het eerste en het tweede lid zijn niet van toepassing wanneer de bijdrage van de auteur niet significant is, gelet op het geheel van het werk, tenzij de auteur aantoont dat hij de informatie nodig heeft om zijn rechten uit hoofde van artikel XI.167/3 uit te oefenen en hij met dat doel om de informatie verzoekt.
Teneinde zijn rechten bedoeld in artikel XI.167/3 uit te oefenen, behoudt de auteur evenwel steeds het recht om de in het eerste lid bedoelde informatie op te vragen bij een aangetekende zending met ontvangstbewijs of bij wijze geregeld bij collectieve overeenkomst.
```

### economic-law-code-2013 p-d119447efe3cdd8b4085ac34 (context by lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c)

```text
Wanneer de persoon aan wie de rechten werden overgedragen of de licentienemer de bedoelde rechten vervolgens overgedragen heeft of in licentie heeft gegeven aan derden, en hij niet alle informatie bezit die nodig is om te voldoen aan de verplichting bedoeld in het eerste lid, kan de auteur, of zijn vertegenwoordiger, bij een aangetekende zending met ontvangstbewijs aanvullende informatie betreffende de exploitatie van zijn werken vragen aan deze derde of aan de persoon aan wie de rechten werden overgedragen of de licentienemer, die het verzoek van de auteur of zijn vertegenwoordiger doorgeeft aan de derde. Wanneer de auteur of zijn vertegenwoordiger rechtstreeks zijn verzoek wil richten aan de derde, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer informatie over de identiteit van de derde aan de auteur of zijn vertegenwoordiger.
De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen bepalen of de auteur of zijn vertegenwoordiger zich rechtstreeks moet richten tot de derde of hij zich moet richten tot de persoon aan wie de rechten werden overgedragen of de licentienemer.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 6, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/3. [1 Bij gebrek aan toepasselijke collectieve overeenkomst, zoals bepaald in artikel XI.167/5, die voorziet in een mechanisme dat vergelijkbaar is met het in dit artikel bedoelde mechanisme, kan de auteur, of zijn vertegenwoordiger, van de persoon aan wie de rechten werden overgedragen of van de licentienemer, in het kader van een exploitatieovereenkomst, een aanvullende, passende en billijke vergoeding vorderen wanneer de oorspronkelijk overeengekomen vergoeding onevenredig laag blijkt te zijn in vergelijking met alle relevante daaropvolgende inkomsten die voortvloeien uit de exploitatie van het werk.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 7, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/4. [1 In het kader van een exploitatieovereenkomst moet de persoon aan wie de rechten werden overgedragen of de licentienemer deze exclusieve rechten exploiteren binnen de overeengekomen termijn. Deze termijn mag niet strijdig zijn met de eerlijke beroepsgebruiken, tenzij deze een hogere beschermingsgraad biedt aan de auteur.
Indien de overeenkomst deze termijn niet vaststelt, dan wordt die bepaald overeenkomstig de eerlijke beroepsgebruiken voor het betrokken soort werken. De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen deze beroepsgebruiken bepalen.
Indien de persoon aan wie de rechten werden overgedragen of de licentienemer zijn verplichting tot exploitatie niet nakomt binnen de in het eerste en tweede lid gestelde termijnen en daarvoor geen wettige reden van verschoning heeft, kan de auteur zijn overgedragen of in exclusieve licentie gegeven rechten geheel of gedeeltelijk terugnemen of de exclusiviteit van de licentie be�indigen, indien binnen een redelijke termijn of binnen de termijn bepaald in de collectieve overeenkomst zoals bedoeld in artikel XI.167/5 geen gevolg is gegeven aan een ingebrekestelling die bij een aangetekende zending met ontvangstbewijs is opgestuurd.
Het eerste tot het derde lid zijn niet van toepassing:
1� indien het gebrek aan exploitatie van de rechten voornamelijk te wijten is aan omstandigheden waarvan redelijkerwijs verwacht kan worden dat die door de auteur kunnen worden opgelost;
2� indien het werk of de prestatie een bijdrage omvat van meer dan ��n auteur of uitvoerende kunstenaar, waarbij de individuele bijdrage van de auteur die het herroepingsrecht wil uitoefenen van relatief belang is en de bijdragen en de rechtmatige belangen van alle auteurs en uitvoerende kunstenaars die worden getroffen door de toepassing van het herroepingsmechanisme nadeel zouden ondervinden van de uitoefening van dit recht;
3� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een arbeidsovereenkomst of een statuut en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt;
4� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een bestelling waarbij degene die de bestelling heeft geplaatst een activiteit uitoefent in de niet-culturele sector of in de reclamewereld en voor zover het werk bestemd is voor die activiteit;
5� indien een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5, het herroepingsrecht regelt.
Elke contractuele bepaling die afwijkt van wat in dit artikel wordt bepaald, is alleen afdwingbaar als zij voortvloeit uit een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 8, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/5. [1 Bij collectieve overeenkomst kunnen onder meer worden bepaald:
```

### economic-law-code-2013 p-a87f52802d4aa10f5e07cfe3 (cited by lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c)

```text
1� de strekking van de overdracht of van de licentieverlening van rechten;
2� de wijze waarop de overdracht of de licentieverlening van rechten plaatsvindt;
3� de nadere regels met betrekking tot de vergoeding voor de overdracht of licentieverlening;
4� de nadere regels met betrekking tot de transparantieplicht bedoeld in artikel XI.167/2;
5� de nadere regels met betrekking tot het mechanisme van aanpassing van contracten bedoeld in artikel XI.167/3;
6� het herroepingsrecht bedoeld in artikel XI.167/4;
7� methodes van alternatieve geschillenbeslechting.
Bij collectieve overeenkomsten wordt steeds een billijk evenwicht tussen de rechten en belangen van elk van de partijen nagestreefd.
De Koning kan, onder de voorwaarden en de procedure die Hij bepaalt, de collectieve overeenkomsten verbindend verklaren ten aanzien van rechthebbenden en gebruikers van dezelfde categorie als deze die de desbetreffende overeenkomsten hebben gesloten. In dit geval gaat Hij na of de partijen bij de overeenkomst paritair vertegenwoordigd waren en of de overeenkomst niet indruist tegen de geldende regelgeving. Indien de Koning vaststelt dat de overeenkomst niet voldoet aan deze voorwaarden, informeert Hij de partijen bij de collectieve overeenkomst over de redenen van deze beslissing.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 9, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/6. [1 De artikelen XI.167 tot XI.167/5 zijn van dwingend recht.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>
```

### economic-law-code-2013 p-3d3428f59f6ccf91b30eca45 (context by lk-164b87c7-bfbd-43ba-b96f-eeb7e0a2d81c)

```text
Art. XI.168.[1 Wanneer het auteursrecht onverdeeld is [2 , en onverminderd artikel XI.245/1, � 2,]2 wordt de uitoefening ervan bij overeenkomst geregeld. Bij gebreke van een overeenkomst mag geen van de auteurs het recht afzonderlijk uitoefenen, behoudens rechterlijke beslissing in geval van onenigheid.
Iedere auteur blijft echter vrij om, in zijn naam en zonder tussenkomst van de andere auteurs, wegens inbreuk op het auteursrecht een rechtsvordering in te stellen en voor zijn deel schadevergoeding te eisen.
De rechter kan te allen tijde de machtiging tot publicatie van het werk afhankelijk stellen van de maatregelen die hij nuttig acht; hij kan, op verzoek van de auteur die zich tegen de publicatie verzet, beslissen dat deze niet zal delen in de kosten en baten van de exploitatie of dat zijn naam niet op het werk zal voorkomen.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2015-07-20/15, art. 5, 027; Inwerkingtreding : 03-09-2015>
```

### economic-law-code-2013 p-26c83061182085f6578fbbc5 (context by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
Art. VI.109.[1 Het is verboden een piramidesysteem op te zetten, te beheren of te promoten waarbij een onderneming tegen betaling kans maakt op een vergoeding die eerder [2 voortkomt]2 uit het aanbrengen van nieuwe ondernemingen in het systeem dan uit de verkoop of het verbruik van producten.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 9, 065; Inwerkingtreding : 15-09-2018>
Afdeling 3. [1 Agressieve marktpraktijken]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 32, 080; Inwerkingtreding : 01-09-2019>
Art. VI.109/1. [1 Als agressief wordt beschouwd een marktpraktijk die, in haar feitelijke context, al haar kenmerken en omstandigheden in aanmerking genomen, door intimidatie, dwang, inclusief het gebruik van lichamelijk geweld, of ongepaste be�nvloeding, de keuzevrijheid of de vrijheid van handelen van de onderneming met betrekking tot het product aanzienlijk beperkt of kan beperken, waardoor zij ertoe wordt gebracht of kan worden gebracht over een transactie een besluit te nemen dat zij anders niet had genomen.
Voor de toepassing van deze afdeling dient onder ongepaste be�nvloeding te worden verstaan : het uitbuiten door een onderneming van een machtspositie ten aanzien van de andere onderneming om, zelfs zonder gebruik van of dreiging met fysiek geweld, druk uit te oefenen op een wijze die haar vermogen om een ge�nformeerd besluit te nemen, aanzienlijk beperkt.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 33, 080; Inwerkingtreding : 01-09-2019>
Art. VI.109/2. [1 Om te bepalen of er bij een marktpraktijk gebruik wordt gemaakt van intimidatie, dwang, inclusief lichamelijk geweld, of ongepaste be�nvloeding, wordt rekening gehouden met :
1� het tijdstip, de plaats, de aard en de persistentie van de marktpraktijk;
2� het gebruik van dreigende of grove taal of gedragingen;
3� het bewust uitbuiten door de onderneming van bepaalde tegenslagen of omstandigheden die zo ernstig zijn dat zij het beoordelingsvermogen van de onderneming kunnen beperken, met het oogmerk haar besluit met betrekking tot het product te be�nvloeden;
4� door de onderneming opgelegde, kosten meebrengende of bovenmatige niet-contractuele belemmeringen ten aanzien van rechten die de andere onderneming uit hoofde van het contract wil uitoefenen, waaronder het recht om het contract te be�indigen of een ander product of een andere onderneming te kiezen;
5� het dreigen met maatregelen die wettelijk niet kunnen worden genomen;
6� de contractuele positie van een onderneming ten aanzien van de andere onderneming.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 34, 080; Inwerkingtreding : 01-09-2019>
```

### economic-law-code-2013 p-e304b1a8f4d1fd376874f670 (cited by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
Art. VI.109/3.[2 Oud Artikel VI.108]2 [1 Het is verboden voor een onderneming om aan een andere persoon, zonder dat deze hierom eerst heeft verzocht, enig goed toe te zenden, met het verzoek dit tegen betaling van zijn prijs te verwerven, het te bewaren of het, zelfs kosteloos, aan de afzender terug te zenden.
Het is eveneens verboden voor een onderneming om aan een andere persoon, zonder dat deze hierom eerst heeft verzocht, enige dienst te verlenen met het verzoek die dienst, tegen betaling van zijn prijs, te aanvaarden.
[2 ...]2
In geen geval is de geadresseerde verplicht de verleende dienst of het toegezonden goed te betalen noch het terug te zenden. Het feit dat de geadresseerde niet reageert op de prestatie van de dienst of de levering van het goed betekent niet dat hij er mee instemt.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2019-04-04/53, art. 31, 080; Inwerkingtreding : 01-09-2019>
Afdeling 4. [1 Oneerlijke marktpraktijken tussen ondernemingen in de landbouw- en voedselvoorzieningsketen]1
----------
(1)<Ingevoegd bij W 2021-11-28/08, art. 4, 102; Inwerkingtreding : 25-12-2021>
Art. VI.109/4. [1 Onverminderd de toepassing van titel 3/1 van dit boek en van de afdelingen 1 tot 3 van dit hoofdstuk, zijn de in deze afdeling opgenomen bepalingen van toepassing op de verhoudingen in de landbouw- en voedselvoorzieningsketen, tussen enerzijds de afnemers en anderzijds de leveranciers waarvan de jaarlijkse omzet 350 000 000 euro niet overschrijdt.
De in het eerste lid bedoelde jaarlijkse omzet van leveranciers wordt begrepen overeenkomstig de desbetreffende delen van de bijlage bij aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen, en met name de artikelen 3, 4 en 6, met inbegrip van de definities van "onafhankelijke onderneming", "partner-onderneming" en "verbonden onderneming", en andere met de jaarlijkse omzet verbonden kwesties.
De in het eerste lid vastgestelde maximale jaarlijkse omzet voor leveranciers geldt niet voor producentenorganisaties die erkend zijn krachtens artikel 152 van Verordening (EU) nr. 1308/2013 van het Europees Parlement en de Raad van 17 december 2013 tot vaststelling van een gemeenschappelijke ordening van de markten voor landbouwproducten en tot intrekking van de Verordeningen (EEG) nr. 922/72, (EEG) nr. 234/79, (EG) nr. 1037/2001 en (EG) nr. 1234/2007 van de Raad, en de krachtens artikel 156 van dezelfde Verordening erkende unies van producentenorganisaties.
Deze afdeling is van toepassing op verkopen waarbij de leverancier of de afnemer, of beide, in Belgi� gevestigd zijn.]1
----------
(1)<Ingevoegd bij W 2021-11-28/08, art. 5, 102; Inwerkingtreding : 25-12-2021>
Art. VI.109/5. [1 Worden als oneerlijk beschouwd en verboden overeenkomstig artikel VI.109/8, de volgende marktpraktijken:
1� de afnemer betaalt de leverancier:
a) indien in de leveringsovereenkomst wordt bepaald dat de producten op regelmatige basis worden geleverd, later dan dertig dagen na het einde van een overeengekomen leveringstermijn waarbinnen leveringen zijn verricht, die niet langer dan ��n maand mag duren, of later dan dertig dagen na de datum waarop het te betalen bedrag voor die leveringstermijn is vastgesteld, naargelang welke datum later valt;
b) indien in de leveringsovereenkomst niet wordt bepaald dat de producten op regelmatige basis worden geleverd, later dan dertig dagen na de leveringsdatum of later dan dertig dagen na de datum waarop het te betalen bedrag is vastgesteld, naargelang welke datum later valt;
```

### economic-law-code-2013 p-d92e4e6e36cf92413e21af0c (context by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
Indien de afnemer het te betalen bedrag vaststelt:
- gaan de in de bepaling onder a) bedoelde betalingstermijnen in vanaf het einde van een overeengekomen leveringstermijn waarbinnen de leveringen zijn verricht; en
- gaan de in de bepaling onder b) bedoelde betalingstermijnen in vanaf de leveringsdatum.
Deze bepaling geldt onverminderd:
- de gevolgen van betalingsachterstanden en rechtsmiddelen voorzien door de wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties,
- de mogelijkheid voor een afnemer en een leverancier om een clausule betreffende waardeverdeling in de zin van artikel 172bis van Verordening (EU) nr. 1308/2013 van het Europees Parlement en de Raad van 17 december 2013 tot vaststelling van een gemeenschappelijke ordening van de markten voor landbouwproducten en tot intrekking van de Verordeningen (EEG) nr. 922/72, (EEG) nr. 234/79, (EG) nr. 1037/2001 en (EG) nr. 1234/2007 van de Raad overeen te komen.
Het in deze bepaling bedoelde verbod geldt niet voor betalingen:
- van een afnemer aan een leverancier, indien dergelijke betalingen worden gedaan in het kader van de schoolregeling op grond van artikel 23 van vernoemde Verordening (EU) nr. 1308/2013;
- van overheidsorganisaties die gezondheidszorg verstrekken in de zin van artikel 4, � 2, derde lid, van de wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties;
- die worden gedaan krachtens leveringsovereenkomsten tussen leveranciers van druiven of most voor wijnbereiding en hun directe afnemers, op voorwaarde:
i) dat de specifieke betalingsvoorwaarden voor de verkooptransacties worden opgenomen in standaardcontracten die op grond van artikel 164 van vernoemde Verordening (EU) nr. 1308/2013 v��r 1 januari 2019 verbindend zijn verklaard door de lidstaten, en dat die uitbreiding van de standaardcontracten vanaf die datum door de lidstaten wordt verlengd zonder significante wijzigingen van de betalingsvoorwaarden ten nadele van leverancier van landbouw- en voedingsproducten van druiven of most, en
ii) dat de leveringsovereenkomsten tussen leveranciers van druiven of most voor wijnbereiding en hun directe afnemers meerjarig zijn of meerjarig worden;
2� de afnemer annuleert een bestelling van landbouw- en voedingsproducten op zodanig korte termijn dat niet redelijkerwijs kan worden verwacht dat de leverancier een alternatief kan vinden voor het verhandelen of het gebruik van die producten. Een termijn van minder dan dertig dagen wordt altijd als een te korte termijn beschouwd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en op de gemeenschappelijke voordracht van de ministers bevoegd voor Economie, Middenstand en Landbouw, termijnen van minder dan dertig dagen vaststellen voor de sectoren die Hij bepaalt;
3� de afnemer wijzigt eenzijdig de voorwaarden van een leveringsovereenkomst voor landbouw- en voedingsproducten die verband houden met de frequentie, de methode, de plaats, de timing of het volume van de bevoorrading of de levering van de landbouw- en voedingsproducten, de kwaliteitsnormen, de betalingsvoorwaarden of de prijzen, of met de verlening van diensten, voor zover die uitdrukkelijk worden vermeld in artikel VI.109/6;
4� de afnemer verlangt van de leverancier dat hij betalingen doet die geen verband houden met de verkoop van de landbouw- en voedingsproducten van de leverancier;
5� de afnemer verlangt van de leverancier dat hij betaalt voor het bederf of verlies, of beide, van landbouw- en voedingsproducten, dat zich voordoet bij de afnemer of nadat de eigendom is overgedragen aan de afnemer, en dat niet aan nalatigheid of fout van de leverancier is toe te schrijven;
6� de afnemer weigert om de voorwaarden van een leveringsovereenkomst tussen de afnemer en de leverancier schriftelijk te bevestigen, ook al heeft de leverancier om een schriftelijke bevestiging verzocht.
Deze bepaling geldt niet wanneer de leveringsovereenkomst betrekking heeft op producten die door een lid van een producentenorganisatie, met inbegrip van een co�peratie, moeten worden geleverd aan de producentenorganisatie waarbij de leverancier is aangesloten, op voorwaarde dat in de statuten van die producentenorganisatie of in de bij deze statuten vastgestelde of daaruit voortvloeiende voorschriften en besluiten bepalingen zijn opgenomen van vergelijkbare strekking als de voorwaarden van de leveringsovereenkomst;
7� de afnemer verkrijgt onrechtmatig bedrijfsgeheimen van de leverancier, gebruikt deze onrechtmatig of maakt deze onrechtmatig openbaar, in de zin van de wet van 30 juli 2018 betreffende de bescherming van bedrijfsgeheimen;
```

### economic-law-code-2013 p-2449465d7e2f314bfafef126 (context by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 25, 080; Inwerkingtreding : 01-09-2019>
Afdeling 1. [1 Oneerlijke marktpraktijken]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 26, 080; Inwerkingtreding : 01-09-2019>
```

### economic-law-code-2013 p-f66adb3af415ddbfb804cd68 (cited by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
Art. VI.104. [1 Verboden is elke met de eerlijke marktpraktijken strijdige daad waardoor een onderneming de beroepsbelangen van een of meer andere ondernemingen schaadt of kan schaden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.104/1. [1 Zijn in het bijzonder oneerlijk in de zin van artikel VI.104, de marktpraktijken van ondernemingen jegens andere ondernemingen die :
1� misleidend zijn in de zin van artikelen VI.105 tot VI.109;
2� agressief zijn in de zin van de artikelen VI.109/1 tot VI.109/3;
3� een daad in de hand werkt die als een overtreding van dit boek of als een inbreuk met toepassing van de artikelen XV.83 tot 86 en XV.126 moet worden beschouwd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 27, 080; Inwerkingtreding : 01-09-2019>
Afdeling 2. [1 Misleidende marktpraktijken]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 28, 080; Inwerkingtreding : 01-09-2019>
```

### economic-law-code-2013 p-104d7d408363b0a306c4f799 (context by lk-165ff16d-bc12-4516-9835-7966322a51f2)

```text
Art. VI.105.[1 Als misleidend wordt beschouwd een marktpraktijk die gepaard gaat met onjuiste informatie en derhalve op onwaarheden berust of, zelfs als de informatie feitelijk correct is, een onderneming op enigerlei wijze, inclusief door de algemene presentatie, bedriegt of kan bedriegen ten aanzien van een of meer van de volgende elementen, en haar er zowel in het ene als in het andere geval toe brengt of kan brengen een besluit over een transactie te nemen dat zij anders niet had genomen :
1� het bestaan of de aard van het product;
2� de voornaamste kenmerken van het product, zoals beschikbaarheid, voordelen, risico's, uitvoering, samenstelling, accessoires, klantenservice en klachtenbehandeling, proc�d� en datum van fabricage of verrichting, levering, geschiktheid voor het gebruik, gebruiksmogelijkheden, hoeveelheid, specificatie, geografische of commerci�le oorsprong, van het gebruik te verwachten resultaten, of de resultaten en wezenlijke kenmerken van op het product verrichte tests of controles;
3� de reikwijdte van de verplichtingen van de onderneming, de motieven voor de marktpraktijk en de aard van het verkoopproces, elke verklaring of symbool dat doet geloven dat de onderneming of het product sponsoring of directe of indirecte steun krijgt;
4� de prijs of de wijze waarop de prijs wordt berekend, of het bestaan van een specifiek prijsvoordeel;
5� de noodzaak van een dienst, onderdeel, vervanging of reparatie;
6� de hoedanigheid, kenmerken en rechten van de onderneming of haar tussenpersoon, zoals haar identiteit, vermogen, kwalificaties, status, erkenning, affiliatie, connecties, industri�le, commerci�le of intellectuele eigendomsrechten of haar bekroningen en onderscheidingen;
7� de rechten van de andere onderneming, of de risico's die zij eventueel loopt;
8� marketing van een product, onder andere door vergelijkende reclame, op zodanige wijze dat verwarring wordt geschapen met andere producten, handelsmerken, handelsnamen en andere onderscheidende kenmerken van een concurrent;
9� de niet-nakoming door de onderneming van verplichtingen die opgenomen zijn in een sectorale gedragscode waaraan zij zich heeft gebonden, voor zover het niet gaat om een intentieverklaring maar om een verplichting die verifieerbaar is;
10� het mededelen van afbrekende gegevens over een andere onderneming, haar goederen, diensten of activiteit.]1
----------
(1)<W 2019-04-04/53, art. 29, 080; Inwerkingtreding : 01-09-2019>
Art. VI.105/1. [1 Als misleidende omissie wordt beschouwd een marktpraktijk die in haar feitelijke context, al haar kenmerken en omstandigheden en de beperkingen van het communicatiemedium in aanmerking genomen, essenti�le informatie welke de andere onderneming, naargelang de context, nodig heeft om een ge�nformeerd besluit over een transactie te nemen, weglaat en haar er toe brengt of kan brengen een besluit over een transactie te nemen dat zij anders niet had genomen.
Als misleidende omissie wordt voorts beschouwd een marktpraktijk waarbij een onderneming essenti�le informatie als bedoeld in het eerste lid, rekening houdend met de in die paragraaf geschetste details, verborgen houdt, op onduidelijke, onbegrijpelijke, dubbelzinnige wijze dan wel laattijdig verstrekt, of het oogmerk, indien dit niet reeds duidelijk uit de context blijkt, niet laat blijken, en de andere onderneming er zowel in het ene als in het andere geval toe brengt of kan brengen een besluit over een transactie te nemen dat zij anders niet had genomen.
Indien het voor de marktpraktijk gebruikte medium beperkingen qua ruimte of tijd meebrengt, wordt bij de beoordeling of er informatie werd weggelaten met deze beperkingen rekening gehouden, alsook met maatregelen die de onderneming genomen heeft om de informatie langs andere wegen ter beschikking te stellen.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 30, 080; Inwerkingtreding : 01-09-2019>
```

### economic-law-code-2013 p-e266a52a4b3d1b2bbf3ec61b (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.82.[1 Met een sanctie van niveau 6 worden bestraft, zij die een inbreuk begaan op artikel V.8 of zich niet houden aan of hun medewerking weigeren aan de uitvoering van hetgeen is bepaald in een beslissing genomen in toepassing van de artikelen V.4, V.5, [2 V.10,]2 V.11, V.12 en V.14, [2 ...]2 van dit Wetboek [2 of de besluiten genomen in uitvoering van de artikelen V.10, V.11, V.12 en V.14]2.
[...]]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
(2)<W 2017-04-18/03, art. 26, 046; Inwerkingtreding : 04-05-2017>
Afdeling 4. [1 De straffen voor de inbreuken op boek VI]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
Art. XV.82/1. [1 Met een sanctie van niveau 1 worden gestraft, zij die de bepalingen overtreden van artikel VI.7/5 betreffende de verplichting tot betaling in speci�n.
De sanctie kan pas opgelegd worden voor zover de feiten die een inbreuk kunnen uitmaken minstens twee maal zijn vastgesteld door de ambtenaren bedoeld in artikel XV.2 en geen gepast gevolg is gegeven aan een waarschuwing bedoeld in artikel XV.31 die wordt opgesteld bij de eerste vaststelling van de inbreuk.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 52, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-1e56f34efb6f6a7d0712dd74 (cited by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.83.[1 Met een sanctie van niveau 2 worden gestraft, zij die de bepalingen overtreden :
1� van de artikelen VI. 3 tot VI. 6 betreffende de prijsaanduiding en van de besluiten ter uitvoering van artikel VI. 7;
[2 1�/1. van de artikelen VI. 7/1 en VI. 7/2 en [10 van de besluiten tot uitvoering van artikel VI.7/1]10;]2
[8 1� /2. van artikel VI.7/4 betreffende de verplichting tot beschikbaarstelling van een elektronisch betaalmiddel;]8
[7 1� /3 van de artikelen VI.2 en VI.2/1 betreffende de algemene verplichting tot informatie van de consument [9 en van de besluiten tot uitvoering van artikel VI.2]9;]7
2� van artikel VI. 8 betreffende de benaming, de samenstelling en de etikettering van producten en [10 ...]10 van de besluiten ter uitvoering van de artikelen VI. 9 en VI. 10;
3� van de artikelen VI. 11 tot VI. 15 betreffende de aanduiding van de hoeveelheid en van de besluiten ter uitvoering van artikel VI. 16;
4� [7 van de artikelen VI.18 en VI.19 betreffende de verwijzing naar de vorige prijs;]7
5� van de artikelen VI. 22 en VI. 23 betreffende de uitverkopen;
6� [van de artikelen VI. 25 tot VI. 29] betreffende de opruimingen of solden en de sperperiode [10 en van de besluiten ter uitvoering van artikel VI.29]10; <Erratum, B.St. 18-03-2014,p. 22132>
[10 6� /1 van artikel VI.34 en van de besluiten ter uitvoering van artikel VI.35;]10
7� van artikel VI. 39 betreffende het aan een consument ter ondertekening voorleggen van een wisselbrief;
[7 7� /1 van artikel VI.40 betreffende de communicatie per telefoon;]7
[7 7� /2 van artikel VI.41 betreffende extra betalingen;]7
[7 7� /3 van artikel VI.42 betreffende vergoedingen voor het gebruik van betaalmiddelen;]7
[7 7� /4 van artikel VI.43 betreffende de levering;]7
[7 7� /5 van artikel VI.44 betreffende de risico-overgang;]7
[7 7� /6 van artikel VI.44/1 betreffende de toepassing van de artikelen VI.40 tot VI.44 in geval van levering van digitale inhoud op een niet-materi�le drager of een digitale dienst waarvoor de consument persoonsgegevens verstrekt of zich ertoe verbindt deze te verstrekken aan de onderneming;]7
8� van de [13 artikelen VI.44/2 tot VI.63 betreffende overeenkomsten op afstand]13 [10 [13 en van de besluiten ter uitvoering ervan]13]10;
9� van de artikelen VI. 64 tot VI. 74 betreffende buiten verkoopruimten gesloten overeenkomsten [10 en van de besluiten ter uitvoering van artikel VI.66]10;
```

### economic-law-code-2013 p-bc1ca7e20f616f0e229e9bbb (cited by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
10� van artikel VI. 79 dat aan de ministeri�le ambtenaren, belast met de openbare verkopingen, de verplichting oplegt in bepaalde omstandigheden hun medewerking te weigeren [10 en van de besluiten ter uitvoering van de artikelen VI.75 en VI.77]10;
[7 10� /1 [10 van de besluiten ter uitvoering van artikel VI.81]10;]7
[10 10� /2 van artikel VI.83 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten met consumenten, en van de besluiten ter uitvoering van artikel VI.85;]10
[12 10� /2 van artikel VI.86, � 4, betreffende het overmaken van bedingen en voorwaarden die in tekoopaanbiedingen en in verkopen van producten voorkomen, aan de bijzondere raadgevende commissie Onrechtmatige bedingen;]12
11� van de artikelen VI. 88 en VI. 89 betreffende de bestelbon en de bewijsstukken en van de besluiten ter uitvoering van de artikelen VI. 88 en VI. 89;
[12 11� /1 van artikel VI.91/8, � 1/1, betreffende het overmaken van bedingen en contractvoorwaarden aan de bijzondere raadgevende commissie Onrechtmatige bedingen;]12
12� van de besluiten genomen in uitvoering van artikel VI. 118 betreffende de collectieve consumentenovereenkomsten;
[10 12� /1 van artikel VI.91/4 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten gesloten tussen ondernemingen, en van de besluiten ter aanvulling van dat artikel, overeenkomstig artikel VI.91/7;]10
13� van de artikelen [7 VI.93 tot VI.103]7 betreffende de oneerlijke handelspraktijken jegens de consumenten met uitzondering van de artikelen [4 VI.97, 4�,]4 VI. 100, 12�, 14�, 16� en 17�, en VI. 103, 1�, 2� en 8� ;
[5 13� /1 van artikel VI.104/1, 1� en 2�, betreffende oneerlijke marktpraktijken tussen ondernemingen;]5
14� van artikel VI. 107 betreffende het verbod van oneerlijke marktpraktijken om adverteerders te werven;
15� [5 van artikel VI.109/3 betreffende afgedwongen aankopen;]5
[6 15� /1 van de artikelen VI.109/5 en VI.109/6 betreffende oneerlijke marktpraktijken tussen ondernemingen in de landbouw- en voedselvoorzieningsketen [10 en van de besluiten ter uitvoering van de artikelen VI.109/5 en VI.109/7]10;]6
16� van artikelen VI. 110 tot VI. 115 betreffende de ongewenste communicaties [11 en van de besluiten ter uitvoering van artikel VI.114]11;
17� van de besluiten ter uitvoering van artikel VI. 1, � 2;
18� van de verordeningen van de Europese Unie die bepalingen van boek VI of van zijn uitvoeringsbesluiten vervangen.
Indien [10 ...]10 een inbreuk op de besluiten genomen in uitvoering van artikel VI. 9 eveneens een inbreuk inhoudt op de wet van 24 januari 1977 betreffende de bescherming van de gezondheid van de verbruikers op het stuk van de voedingsmiddelen en andere producten, zijn alleen [10 de straffen bepaald in dit Wetboek]10 van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-05-15/02, art. 51, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
```

### economic-law-code-2013 p-da731f6f2779a552d2467c27 (cited by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
(3)<W 2015-10-26/06, art. 61, 028; Inwerkingtreding : 09-11-2015>
(4)<W 2018-07-30/47, art. 39, 065; Inwerkingtreding : 15-09-2018>
(5)<W 2019-04-04/53, art. 35, 080; Inwerkingtreding : 01-09-2019>
(6)<W 2021-11-28/08, art. 16, 102; Inwerkingtreding : 25-12-2021>
(7)<W 2022-05-08/01, art. 37, 107; Inwerkingtreding : 28-05-2022>
(8)<W 2022-03-17/07, art. 19, 111; Inwerkingtreding : 01-07-2022>
(9)<W 2022-09-25/14, art. 33, 120; Inwerkingtreding : 26-01-2023>
(10)<W 2023-11-05/07, art. 58, 123; Inwerkingtreding : 21-12-2023>
(11)<W 2024-02-08/05, art. 8, 128; Inwerkingtreding : 29-02-2024>
(12)<W 2024-02-09/19, art. 53, 129; Inwerkingtreding : 31-03-2024>
(13)<W 2026-07-19/05, art. 28, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-84b8fe1a2d2a46657e917a6c (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 34, 137; Inwerkingtreding : 01-10-2024>
(2)<W 2026-04-20/10, art. 25, 145; Inwerkingtreding : 17-05-2026>
Afdeling 2. [1 - Schrapping uit het openbaar nationaal register van organisaties voor data-altru�sme]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 35, 137; Inwerkingtreding : 01-10-2024>
Art. XV.68/2.[1 Indien niet of niet meer wordt voldaan aan de voorwaarden opgesomd in [2 de artikelen 18 tot 21 en 31 van Verordening 2022/868]2, kan de registratie worden geschrapt door de in artikel XV.66/8, � 2, bedoelde bevoegde ambtenaren. Die laatsten brengen het inschrijvingsorgaan daarvan op de hoogte, zodat de informatie kan worden doorgegeven aan de Europese Commissie.
De schrapping uit het openbaar nationaal register treedt in werking vanaf de derde dag die volgt op de kennisgeving aan de betrokkene via aangetekende zending met ontvangstbevestiging.]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 36, 137; Inwerkingtreding : 01-10-2024>
(2)<W 2026-04-20/10, art. 26, 145; Inwerkingtreding : 17-05-2026>
TITEL 3. - [1 De strafrechtelijke handhaving van dit Wetboek en zijn uitvoeringsbesluiten]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
HOOFDSTUK 1. - [1 Algemene bepalingen]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### economic-law-code-2013 p-9aa71b45078ca770e08397ad (context by lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88)

```text
Art. XV.84.[1 Met een sanctie van niveau 3 worden gestraft, zij die te kwader trouw de bepalingen van boek VI van dit Wetboek [2 en zijn uitvoeringsbesluiten]2 overtreden, met uitzondering van die welke bedoeld zijn in [2 de artikelen XV.85, XV.85/1]2, XV.86 en XV.126 en met uitzondering van de inbreuken bedoeld in artikel VI. 104.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2023-11-05/07, art. 59, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (cited by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
Art. VI.91.[1 � 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 � 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
� 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
� 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie�n van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
� 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorie�n van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 � 1. Deze titel is niet van toepassing op financi�le diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van Belgi� en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financi�le diensten die Hij bepaalt.
� 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (context by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
Art. VI.90. [1 De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Verlenging van overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.90/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-81996af724f1ce3367e717ba (context by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
Art. XIX.12. [1 Wanneer de invordering betrekking heeft op een schuld waarvoor een afbetalingsplan werd opgemaakt, stuurt de schuldinvorderaar ten minste eenmaal per jaar een overzicht van de reeds betaalde bedragen en het nog verschuldigde saldo op een duurzame drager aan de consument.
Wanneer de schuld is uitgedoofd, brengt hij daar de consument onmiddellijk van op de hoogte.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-f80707856c3d5d44ef3d2d2e (cited by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
Art. XIX.13. [1 Het is de schuldinvorderaar verboden om van de consument enige vergoeding, bezoldiging of kosten te eisen voor zijn tussenkomst.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 Burgerlijke sancties]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-52cb17aa16bbeafec4d2bc2a (cited by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
Art. XIX.14. [1 De rechter kan, onverminderd de gemeenrechtelijke sancties, bevelen dat elke betaling verkregen in strijd met de bepalingen van de artikelen XIX.2, XIX.4 tot XIX.8 en XIX.10 wordt beschouwd als een geldige betaling door de consument aan de schuldeiser, en moet worden terugbetaald aan de consument door degene die de betaling heeft ontvangen.
Indien de minnelijke invordering van een schuld een volledig of gedeeltelijk onverschuldigd bedrag betreft, in het bijzonder door toepassing van artikel XIX.13, kan de rechter, onverminderd de gemeenrechtelijke sancties, bevelen dat diegene die de betaling heeft ontvangen verplicht is om ze terug te betalen aan de consument, vermeerderd met de verwijlinteresten vanaf de datum van betaling.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-98704a4e28669156ae1323a6 (context by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
Art. XIX.15. [1 In geval van niet-naleving door de onderneming van de verplichtingen die voortvloeien uit de artikelen XIX.2, XIX.4 en XIX.5 en onverminderd de gemeenrechtelijke sancties, is de consument van rechtswege vrijgesteld van de betaling van het schadebeding.
Het eerste lid is niet van toepassing op artikel XIX.2, � 3, 1� tot 4�.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 3. [1 - De minnelijke schuldbemiddeling]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
HOOFDSTUK 1. [1 - Algemene beginselen]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
Afdeling 1. [1 - Definitie en doelstellingen van de procedure]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
```

### economic-law-code-2013 p-33f55df96b159d4da5a578cd (context by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4; excerpt; retrieve the complete passage with source.passages)

```text
Art. I.22.[1 Voor de toepassing van Boek XVII, Titel 3, gelden de volgende definities:
1� "inbreuk op het mededingingsrecht": een inbreuk op artikel 101 of 102 van het Verdrag betreffende de werking van de Europese Unie (hierna "VWEU") [3 en/of op artikel IV.1, op artikel IV.2 of op artikel IV.2/1]3;
2� "inbreukpleger": de onderneming of de ondernemingsvereniging die een inbreuk op het mededingingsrecht heeft begaan;
3� "rechtsvordering tot schadevergoeding": een uit hoofde van artikel XVII.72 ingestelde vordering waarbij een schadevordering voor een rechterlijke instantie wordt gebracht door een partij die zich benadeeld acht of door iemand die optreedt namens een of meer partijen die zich benadeeld achten, of door een natuurlijk persoon of een rechtspersoon op wie de rechten zijn overgegaan van de partij die zich benadeeld acht, daaronder begrepen de persoon die de schadevordering heeft verworven;
4� "schadevordering": een vordering tot vergoeding van de door een inbreuk op het mededingingsrecht ontstane schade;
5� "benadeelde partij": een persoon die schade heeft geleden die is ontstaan door een inbreuk op het mededingingsrecht;
6� "nationale mededingingsautoriteit": de Belgische Mededingingsautoriteit of een andere autoriteit die bevoegd is om de artikelen 101 en 102 VWEU toe te passen, aangewezen door een lidstaat op grond van artikel 35 van de verordening (EG) nr. 1/2003 van de Raad van 16 december 2002 betreffende de uitvoering van de mededingingsregels bedoeld in de artikelen 101 en 102 VWEU;
7� "mededingingsautoriteit": de Europese Commissie of een nationale mededingingsautoriteit, of beiden, indien de omstandigheden dit vereisen;
8� "nationale rechterlijke instantie": een rechterlijke instantie van een lidstaat in de zin van artikel 267 VWEU;
9� [2 beroepsinstantie: het Gerecht van de Europese Unie dat uitspraak doet over een beroep tegen een beslissing van de Europese Commissie betreffende een procedure op grond van artikel 101 en/of 102 van het VWEU, of, in voorkomend geval, het Hof van Justitie van de Europese Unie dat uitspraak doet over een beroep tegen het arrest van het Gerecht conform artikel 256 van het VWEU of een nationale rechterlijke instantie die bevoegd is kennis te nemen van met de gangbare middelen ingestelde beroepen tegen besluiten van een nationale mededingingsautoriteit of tegen uitspraken in beroep tegen deze beslissing ongeacht de vraag of deze rechterlijke instantie al dan niet bevoegd is om een inbreuk op het mededingingsrecht vast te stellen;]2
10� "inbreukbeslissing": een beslissing op grond waarvan het bestaan van een inbreuk op het mededingingsrecht wordt vastgesteld, uitgesproken door een mededingingsautoriteit of door een beroepsinstantie;
11� "definitieve inbreukbeslissing": een beslissing op grond waarvan het bestaan van een inbreuk op het mededingingsrecht wordt vastgesteld waartegen op grond van gangbare rechtsmiddelen geen of niet langer meer beroep open staat;
12� "kartel": een overeenkomst of onderling afgestemde feitelijke gedraging tussen twee of meer concurrerende ondernemingen en/of ondernemingsverenigingen - met desgevallend ��n of meer andere niet-concurrerende ondernemingen en/of ondernemingsverenigingen - met als doel hun concurrentiegedrag op de markt te co�rdineren of de relevante parameters van mededinging te be�nvloeden via praktijken zoals onder meer, doch niet uitsluitend, het bepalen of co�rdineren van aan- of verkoopprijzen of andere contractuele voorwaarden, onder meer met betrekking tot intellectuele-eigendomsrechten, de toewijzing van productie- of verkoopquota, de verdeling van markten en klanten, met inbegrip van offertevervalsing, het beperken van import of export of mededingingsverstorende maatregelen tegen andere concurrenten;
13� [4 clementieregeling: een regeling met betrekking tot de toepassing van artikel IV.1 en/of van artikel 101 VWEU, op basis waarvan een deelnemer aan een geheim kartel, onafhankelijk van de andere bij het kartel betrokken ondernemingen en/of ondernemingsverenigingen, meewerkt aan een onderzoek van de mededingingsautoriteit door vrijwillig informatie te verschaffen over de kennis die deze deelnemer heeft van het kartel en de rol die hij daarin speelt, in ruil waarvoor de deelnemer, op grond van een beslissing, geniet van volledige of gedeeltelijke vrijstelling van geldboeten voor zijn deelname aan het kartel. Deze regeling heeft ook betrekking op de immuniteit die aan de in artikel IV.1, � 4, bedoelde natuurlijke persoon kan worden verleend;]4
14� [4 clementieverklaring: een vrijwillig door of namens een onderneming, een ondernemingsvereniging of een natuurlijke persoon ten overstaan van een mededingingsautoriteit afgelegde mondelinge of schriftelijke verklaring of een opname daarvan, waarin de onderneming, de ondernemingsvereniging of de natuurlijke persoon mededeelt wat zij of hij weet over een geheim kartel en wat haar of zijn rol daarin was, en die speciaal ten behoeve van die autoriteit is opgesteld met het oog op het krijgen van volledige of gedeeltelijke vrijstelling van geldboeten of immuniteit in het kader van een clementieregeling. Reeds bestaande informatie wordt hiervan uitgesloten, met name het bewijsmateriaal dat los van de procedure van een mededingingsautoriteit bestaat ongeacht of dit zich al dan niet in het dossier van een mededingingsautoriteit bevindt;]4
15� "begunstigde van een volledige vrijstelling van geldboeten": een onderneming of een ondernemingsvereniging waaraan door een mededingingsautoriteit in het kader van een clementieregeling volledige vrijstelling van geldboeten is verleend;
16� [4 schikkingsverklaring: een vrijwillige verklaring door een onderneming of een ondernemingsvereniging of namens deze onderneming of ondernemingsvereniging, ten overstaan van een mededingingsautoriteit waarin de onderneming of ondernemingsvereniging haar betrokkenheid aan een inbreuk op het mededingingsrecht en haar aansprakelijkheid voor die inbreuk op het mededingingsrecht erkent o
[... 793 more characters]
```

### economic-law-code-2013 p-e2669a06c6dfe02ca721c345 (cited by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
20� "directe afnemer": een natuurlijk persoon of een rechtspersoon die rechtstreeks van een inbreukpleger producten heeft verworven die het voorwerp waren van een inbreuk op het mededingingsrecht;
21� "indirecte afnemer": een natuurlijk persoon of een rechtspersoon die niet van de inbreukpleger maar van een directe afnemer of van een volgende afnemer producten heeft verworven die het voorwerp waren van een inbreuk op het mededingingsrecht, of producten waarin deze zijn verwerkt of die daarvan zijn afgeleid.]1
----------
(1)<Ingevoegd bij W 2017-06-06/02, art. 3, 047; Inwerkingtreding : 22-06-2017>
(2)<W 2018-07-30/47, art. 3, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2019-04-04/53, art. 3, 080; Inwerkingtreding : 01-06-2020>
(4)<W 2022-02-28/02, art. 4, 104; Inwerkingtreding : 17-03-2022>
HOOFDSTUK 13/1. [1 - Definities eigen aan boek XIX.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 2, 121; Inwerkingtreding : 01-09-2023>
Art. I.22/1. [1 Voor de toepassing van boek XIX gelden de volgende definities:
1� minnelijke invordering van schulden: iedere handeling of praktijk van een onderneming die tot doel heeft de consument ertoe aan te zetten een onbetaalde schuld te betalen, met uitzondering van iedere invordering op grond van een uitvoerbare titel;
2� activiteit van minnelijke invordering van schulden: elke door een onderneming uitgeoefende activiteit die bestaat in het minnelijk invorderen van onbetaalde schulden voor andermans rekening, dan wel het minnelijk invorderen van tegen betaling overgenomen schuldvorderingen;
3� schuldinvorderaar: elke onderneming die een activiteit van minnelijke invordering van schulden uitoefent;
4� onderneming: iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 3, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 14. [1 - Definities eigen aan boek XX.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 2, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-e9c47bad82c413c85876dcf0 (context by lk-23d140ca-9973-4251-bca8-1bb196c7a7e4)

```text
Art. I.23.[1 Voor de toepassing van boek XX gelden de volgende definities:
1� insolventieprocedure: een procedure van minnelijk akkoord buiten gerechtelijke reorganisatie, een procedure van openbare of besloten gerechtelijke reorganisatie, een procedure van overdracht onder gerechtelijk gezag, een procedure van besloten voorbereiding van het faillissement of een faillissementsprocedure;
2� hoofdinsolventieprocedure: hoofdprocedure zoals bepaald in artikel 3 van de Verordening (EU) 2015/848 van het Europees Parlement en de Raad van 20 mei 2015 betreffende insolventieprocedures;
3� beslissing tot opening van een insolventieprocedure: de beslissing van een rechterlijke instantie tot opening van een insolventieprocedure of tot bevestiging van de opening van een dergelijke procedure;
4� insolventierechtbank: de ondernemingsrechtbank bevoegd om een insolventieprocedure te openen, of die ze geopend heeft;
5� tijdstip waarop de procedure is geopend: het tijdstip waarop de beslissing tot opening van een insolventieprocedure rechtsgevolgen heeft, onafhankelijk van de vraag of de beslissing nog voor rechtsmiddelen vatbaar is;
6� register: het Centraal Register Solvabiliteit is de ge�nformatiseerde gegevensbank waar de dossiers betreffende de minnelijke akkoorden, de procedures van gerechtelijke reorganisatie, de procedures van overdracht onder gerechtelijk gezag of faillissement worden opgeslagen en bewaard;
7� vereffeningsdeskundige: een gerechtsmandataris waarvan de taak, mede op tussentijdse basis, erin bestaat, een of meer van de volgende taken te vervullen:
i) de in het kader van een insolventieprocedure ingediende vorderingen verifi�ren en aanvaarden;
ii) het collectieve belang van de schuldeisers behartigen;
iii) het geheel of een deel van de goederen waarover de schuldenaar het beheer en de beschikking werd ontzegd, beheren;
iv) de onder iii) bedoelde goederen vereffenen en in voorkomend geval de opbrengst verdelen onder de schuldeisers; of
v) toezien op het beheer van de onderneming van de schuldenaar;
7� /01 herstructureringsdeskundige: een gerechtsmandataris die door de insolventierechtbank is aangesteld om, met name, een of meer van de volgende taken uit te voeren:
i) de schuldenaar of de schuldeisers assisteren bij het opstellen van of het onderhandelen over een reorganisatieplan;
ii) toezicht houden op de activiteiten van de schuldenaar tijdens de onderhandelingen over een reorganisatieplan, en verslag uitbrengen aan een rechterlijke instantie;
iii) zonder buitenbezitstelling de gedeeltelijke controle uitoefenen over de activa of zaken van de schuldenaar voor of tijdens de onderhandelingen over een gerechtelijke reorganisatie;
7� /02 gerechtsmandatarissen: een vereffeningsdeskundige, een herstructureringsdeskundige of een voorlopige bewindvoerder aangesteld door een rechterlijke instantie;
7� /1 onderneming: een onderneming in de zin van artikel I.1, eerste lid, 1�, van dit boek;
8� schuldenaar: een onderneming met uitzondering van iedere publiekrechtelijke rechtspersoon;
```

