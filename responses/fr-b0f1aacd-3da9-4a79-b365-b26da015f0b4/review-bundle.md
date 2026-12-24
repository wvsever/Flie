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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-df0a6604-138b-4fbf-a41b-a28bf468b24a

- inputSha256: `b17c1d4edd9b1bde89d8bb118d666fb878d2bf2c02a6f4d0f8f57a87db338b2b`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-efe935064f27b5645e6c4abc (context), economic-law-code-2013/p-d18bd77c288a51ce7263d90d (cited), economic-law-code-2013/p-ebaa3251de1096e1036275b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df0a6604-138b-4fbf-a41b-a28bf468b24a","kind":"exception","title":"Courts may decline electronic functional equivalence, where they find practical obstacles, for contracts on real-estate rights (except leases), contracts needing a court or public authority, private-person guarantees and family or succession contracts (Code of Economic Law art. XII.16)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"Op voorwaarde dat ze het bestaan van praktische belemmeringen vaststellen voor het vervullen van een wettelijke of reglementaire vormvereiste"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"kunnen de bevoegde hoven en rechtbanken het artikel XII.15 niet toepassen"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"contracten die rechten doen ontstaan of overdragen ten aanzien van onroerende zaken, met uitzondering van huurrechten;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"contracten waarvoor de wet de tussenkomst voorschrijft van de rechtbank, de autoriteit of de beroepsgroep die een publieke taak uitoefent;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"contracten voor persoonlijke en zakelijke zekerheden welke gesteld worden door personen die handelen voor doeleinden buiten hun handels- of beroepsactiviteit;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"contracten die onder het familierecht of het erfrecht vallen."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-d18bd77c288a51ce7263d90d","quote":"W 2018-09-20/14, art. 9, 067; Inwerkingtreding : 20-10-2018"}],"actor":{"text":"Competent courts and tribunals assessing a contract concluded by electronic means.","evidenceIds":["e2"]},"action":{"text":"May decline to apply the functional-equivalence rule of art. XII.15 to the listed contract categories.","evidenceIds":["e2"]},"conditions":[{"text":"Only where the court finds practical obstacles to meeting a statutory or regulatory formal requirement for the electronic conclusion of the contract.","evidenceIds":["e1"]},{"text":"Listed categories: contracts creating or transferring rights in immovable property other than leases; contracts for which the law requires the involvement of a court, public authority or profession exercising public authority; personal and real security given by persons acting outside their trade or profession; contracts under family or succession law.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"The current wording of the opening sentence dates from the law of 20 September 2018, in force from 20 October 2018.","evidenceIds":["e7"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","No case law on 'practical obstacles' was researched. Ordinary construction works contracts are not in the list on its wording, but a guarantee signed by a private individual (for example a family member securing a client's payment) is; this reading is unreviewed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-20","evidenceIds":["e7"],"note":"The current wording of art. XII.16 of the Code of Economic Law follows art. 9 of the Act of 20 September 2018, in force 20 October 2018. An earlier wording applied from 31 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6892a74-cf9c-4af4-9c51-c437de297369

- inputSha256: `3fb43583279b20c7e2b2445b2f81e0fdff7be8af7b83972fae9c8e324f6ad256`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-378b5a1e4e41743313023759 (context), economic-law-code-2013/p-a6b668e6e5f1c4a9e0eb9c6c (cited), economic-law-code-2013/p-1daea3baccd194a1cfea31db (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (context), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (cited), economic-law-code-2013/p-25498c98262ae67e9dca778e (context), economic-law-code-2013/p-ce55c19e1b79ba830f83358c (context), economic-law-code-2013/p-6757d883432a27db05c105c9 (cited), economic-law-code-2013/p-5fd498f2f11fc0176287af98 (context), economic-law-code-2013/p-84afd587e996cc9f270054aa (context), economic-law-code-2013/p-6bbe870f3da63c332a2f77da (cited), economic-law-code-2013/p-46c1f143dc86f72abeef7e50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6892a74-cf9c-4af4-9c51-c437de297369","kind":"obligation","title":"Consumer credit for specific works or services: the lender may pay the contractor only after notice of performance on a durable medium dated and signed by the consumer, such as a delivery receipt (Code of Economic Law arts. VII.91 and VII.147/5)","actor":{"text":"The lender under a consumer credit in the form of deferred payment for specific goods or services or a linked credit agreement (art. VII.91), or under a mortgage credit with a movable purpose that names the financed service or is paid directly to the provider (art. VII.147/5); indirectly the seller or service provider, such as a contractor, who is paid from that credit.","evidenceIds":["e1","e9","e10"]},"action":{"text":"Transfers the credit amount to the seller or service provider only after the lender has been notified of the delivery or performance, on a durable medium such as a delivery receipt dated and signed by the consumer; the consumer's obligations take effect only from delivery or performance.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"A credit is linked when it serves exclusively to finance a specific supply or service contract and both form a commercial unit, for example where the provider itself finances the credit or the specific service is expressly named in the credit agreement.","evidenceIds":["e11","e12"]},{"text":"For a sale or service with successive performances, the consumer's obligations run from the start of performance and stop when performance is interrupted.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not applicable where the consumer receives the credit amount himself and the lender did not know the identity of the seller or service provider when concluding the credit agreement.","evidenceIds":["e3"]},{"text":"From 14 August 2026, § 1 of art. VII.91 does not apply to the part of the credit used to finance an advance (voorschot) requested by the seller or service provider.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Interest under the credit runs only from the day of the notification.","evidenceIds":["e6"]},{"text":"Art. VII.91: the first paragraph of § 1 and the whole of § 2 carry the amendment mark of the Act of 20 July 2026 (art. 31), in force 14 August 2026.","evidenceIds":["e8"]},{"text":"The linked-credit definition (art. I.9, 64°) is quoted in the wording that carries the amendment mark of the Act of 20 July 2026 (art. 2), in force 20 November 2026; the earlier wording is not shown in the copy.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research packages rq-337b8eb481a321505d3578e6f6be92fb (art. VII.91, p-a6b668e6e5f1c4a9e0eb9c6c) and rq-38ca6b1a8c7d27fb121db7b0ff5964a2 (arts. VII.147/4-VII.147/5, p-11ed90fade99ee01dc70fd89, indexed as \"Art. VII.147\"). The linked-credit definition is art. I.9, 64° (p-6757d883432a27db05c105c9, outside this batch).","Scope exclusions of Book VII Title 4 in art. VII.3 (for example certain interest-free or short deferred-payment arrangements) were not analysed; staged payments under a construction contract are not by themselves credit, and whether a given arrangement is credit is for the company and its adviser.","The wording before 14 August 2026 (§ 1 without the advance exception) is not archived here; check the archived Justel versions for agreements concluded before that date.","For Flie: a customer's dated signature on a completed work order could be the kind of delivery proof a consumer gives the lender, but whether Flie's finger-drawn confirmation is an adequate durable medium or proof of performance is unvalidated (see REG-50f8ba6a). Flie must not tell a lender or customer that the notice requirement is met.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"In het geval van een krediet in de vorm van uitstel van betaling voor specifieke goederen of diensten of van een gelieerde kredietovereenkomst krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"de verplichtingen uitwerking krijgen vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en ophouden te werken wanneer deze onderbroken worden"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"tenzij de consument zelf het kredietbedrag ontvangt en de kredietgever de identiteit van de verkoper of de dienstverlener niet kent op het moment van het sluiten van de kredietovereenkomst."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"Paragraaf 1 is niet van toepassing op het gedeelte van het kredietbedrag dat aangewend wordt om het door de verkoper of dienstverlener gevraagde voorschot te financieren."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a6b668e6e5f1c4a9e0eb9c6c","quote":"W 2026-07-20/06, art. 31, 149; Inwerkingtreding : 14-08-2026"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-11ed90fade99ee01dc70fd89","quote":"Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-11ed90fade99ee01dc70fd89","quote":"De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-6757d883432a27db05c105c9","quote":"indien de leverancier van goederen of de dienstverlener zelf het krediet van de consument financiert"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6757d883432a27db05c105c9","quote":"dan wel indien bepaalde goederen of de levering van een bepaalde dienst uitdrukkelijk worden vermeld in de kredietovereenkomst"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-6bbe870f3da63c332a2f77da","quote":"(20)<W 2026-07-20/06, art. 2, 149; Inwerkingtreding : 20-11-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-20","evidenceIds":["e13","e8"],"note":"Latest start among the parts used: the current definition of a linked credit agreement in Book I of the Code of Economic Law, amended by art. 2 of the Act of 20 July 2026, applies from 20 November 2026. Art. VII.91 in its current wording applies from 14 August 2026; the other parts are older. An earlier wording applied before. The transitional rules of the 2026 Act are not archived, so older credit agreements were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6a09da7-a76e-4528-8dad-bca538588773

- inputSha256: `8bc2397c7e673c12cc42b1995889b8a012fe8589281bb757bb00c7af1e07f985`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-4c90abde9bdb105c5479d843 (context), economic-law-code-2013/p-d7d9d5b98ed5854b2e0029a9 (cited), economic-law-code-2013/p-59e1e5186b8a744d314ae16d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6a09da7-a76e-4528-8dad-bca538588773","kind":"obligation","title":"In bankruptcy the bankrupt or the directors of a bankrupt legal person must, if the curators ask, keep the accounts and archives and make them available on first request; archives are kept methodically for seven years from the opening of the procedure, three years for documents that are not evidence against third parties (Code of Economic Law art. XX.138)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"zijn gehouden indien hen dit door de curatoren wordt gevraagd, de boekhouding en archieven te bewaren."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"Zij dienen deze op eerste verzoek van de curator ter beschikking te stellen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"De archieven worden methodisch opgeborgen en bewaard gedurende zeven jaar, vanaf de opening van de procedure in origineel of in afschrift."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"De gefailleerde, dan wel de bestuurders of zaakvoerders van de gefailleerde rechtspersoon"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-d7d9d5b98ed5854b2e0029a9","quote":"(2)<W 2023-06-07/07, art. 221, 122; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"The bankrupt, or the directors or managers of a bankrupt legal person.","evidenceIds":["e5"]},"action":{"text":"Keeps the accounts and archives when the curators ask, makes them available on the curator's first request, and keeps the archives methodically, in original or copy, for seven years from the opening of the procedure.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The keeping duty arises when the curators request it.","evidenceIds":["e1"]}],"timing":[{"text":"Seven years from the opening of the bankruptcy procedure; three years for documents that do not serve as evidence against third parties.","evidenceIds":["e3","e4"]},{"text":"Art. XX.138 was inserted by the law of 11 August 2017, in force on 1 May 2018. The archived consolidation records one later amendment, by the law of 7 June 2023 (art. 221), in force on 1 September 2023; its marker is on the word \"Oud\" in the third paragraph, on the curators' own files.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"7 years and 3 years.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-74f9733fb67f6b01d85abe1a611877bf (art. XX.138).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","How this period relates to the ordinary retention periods for accounting vouchers (art. III.86), social documents and personal data minimisation was not analysed. The curators' own retention under art. XX.138, third paragraph, and old Civil Code art. 2276bis was not researched.","For a self-hosted Flie installation, this means records and their exports should stay readable after a bankruptcy for the period the curator requires; whether the hosting can be kept running then is a company matter.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-05-01","evidenceIds":["e6"],"note":"Art. XX.138 of the Code of Economic Law was inserted by art. 3 of the Act of 11 August 2017, in force 1 May 2018. The change of 1 September 2023 only affects a word in the third paragraph, which the record does not use."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2fc2792-cd1c-4de6-9a52-138532668e7b

- inputSha256: `4fdc42d40e8ef275112afef97d72ccff085c8351740e3f8f6dcb863fb76cb9f6`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-f7c4804c10787c0c09983f33 (cited), economic-law-code-2013/p-048ca0d4969ab32f1fcc952e (cited), economic-law-code-2013/p-3299c313776b34f9ddcdf3b9 (context), economic-law-code-2013/p-0b5f32578c84bcbf56762c5b (cited), economic-law-code-2013/p-d7075bb4c2744bd5b5d01845 (cited), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (context), economic-law-code-2013/p-c0466a7265e2ca8d1f77e705 (context), economic-law-code-2013/p-9794f1b7686cf48995297390 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f2fc2792-cd1c-4de6-9a52-138532668e7b","kind":"obligation","title":"For a distance contract the enterprise gives the consumer confirmation of the concluded contract on a durable medium within a reasonable time, at the latest at delivery of the goods or before performance of the service begins, with the art. VI.45 information unless already given on a durable medium (Code of Economic Law art. VI.46 § 7)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"De onderneming verstrekt de consument op een duurzame gegevensdrager de bevestiging van de gesloten overeenkomst binnen een redelijke periode na sluiting van de overeenkomst en uiterlijk bij de levering van de goederen of voordat de uitvoering van de dienst begint."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"alle in artikel VI.45, "},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"tenzij de onderneming die informatie al v"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"desgevallend, de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.53, 13"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-0b5f32578c84bcbf56762c5b","quote":"is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-0b5f32578c84bcbf56762c5b","quote":"is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-048ca0d4969ab32f1fcc952e","quote":"(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>"}],"actor":{"text":"An enterprise that concluded a distance contract with a consumer.","evidenceIds":["e1"]},"action":{"text":"Gives the consumer, on a durable medium, confirmation of the concluded contract within a reasonable period after conclusion and at the latest at delivery of the goods or before performance of the service begins. The confirmation includes (a) all information referred to in art. VI.45 § 1, and (b) where applicable, confirmation of the consumer's prior express consent and acknowledgement under art. VI.53, 13° (digital content not supplied on a tangible medium).","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The art. VI.45 § 1 information need not be included if the enterprise already gave it to the consumer on a durable medium before the distance contract was concluded.","evidenceIds":["e3"]},{"text":"Chapter 2 (distance contracts) does not apply to contracts drawn up by a notary or bailiff as public officer or to legal assistance by a lawyer (art. VI.44/2 §§ 1 and 2); Section 2, which holds art. VI.46, covers distance contracts that do not concern financial services (art. VI.44/4, inserted by W 2026-07-19/05 with effect from 14 August 2026).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"§ 7 carries no amendment marker and is in force since 31 May 2014 (W 2013-12-21/23); the section structure (art. VI.44/4) dates from 14 August 2026. Transitional provisions of the amending Acts are not archived.","evidenceIds":["e5","e9"]}],"limitations":["Split in LR5 from lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc; passages: p-f7c4804c10787c0c09983f33, p-0b5f32578c84bcbf56762c5b, p-d7075bb4c2744bd5b5d01845.","The express-request duty for early start of services (§ 8) is lk-99cfb7f5-e416-4cc3-99ed-5933ade71222.","For Flie: a work order for a private customer whose contract was concluded at a distance could record the date the confirmation was sent; Flie must not treat that record as proof that the legal conditions were met.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.46 § 7 confirmation duty on a durable medium. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.46 § 7 confirmation duty on a durable medium."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-27","evidenceIds":["e10","e11"],"note":"Latest start among the parts used. The confirmation under art. VI.46 § 7 of the Code of Economic Law must contain the information of art. VI.45 § 1, and that list was amended by art. 8 of the Act of 22 July 2026, in force 27 September 2026. § 7 itself has applied since 31 May 2014, so the duty applied earlier with a shorter list. The transitional rules of the 2026 Act are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3a2e667-6616-4dfa-9879-69300bb46639

- inputSha256: `e9db3cd4e9495ebca09c3a1eedbac590537a6201a48ed419859c89048d4bc092`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6d8df4f7a057398820f3eded (cited), economic-law-code-2013/p-33928fffd760cb8a5204a764 (cited), economic-law-code-2013/p-f6a9eae3ff6fcaf681a8230a (context), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3a2e667-6616-4dfa-9879-69300bb46639","kind":"definition","title":"Title 3/1 of Book VI (contracts between enterprises) also applies to contracts between an enterprise and an association of co-owners whose common-part shares are more than 25% allotted to lots that can have a professional use (Code of Economic Law art. VI.91/1 § 3, from 31 March 2024)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"waarvan meer dan vijfentwintig procent van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die een professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op financi"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 14, 080; Inwerkingtreding : 01-12-2020>"}],"actor":{"text":"Scope rule, not a duty: it concerns an enterprise contracting with an association of co-owners (vereniging van mede-eigenaars, Civil Code art. 3.86) of a building or group of buildings in forced co-ownership.","evidenceIds":["e1","e2"]},"action":{"text":"Title 3/1 (contracts between enterprises, arts. VI.91/1 ff.: clarity of terms and unfair terms between enterprises) also applies to contracts between an enterprise and such an association where more than 25% of its shares in the common parts are allotted to lots that, under the statutes of the co-ownership, can have a professional use.","evidenceIds":["e1","e4","e3"]},"exceptions":[{"text":"Title 3/1 does not apply to financial services (§ 1, save where the King declares provisions applicable) or to public procurement contracts and the contracts flowing from them (§ 2, save where the King declares provisions applicable).","evidenceIds":["e5","e6"]}],"timing":[{"text":"§ 3 was inserted by the Act of 9 February 2024 (W 2024-02-09/19, art. 22), in force 31 March 2024 according to the note; Title 3/1 itself applies from 1 December 2020 (W 2019-04-04/53). The transitional provisions of both Acts are not archived, so application to contracts concluded before those dates is unknown.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 25% of the shares in the common parts allotted to lots that can have a professional use.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717; passages: p-33928fffd760cb8a5204a764, p-6d8df4f7a057398820f3eded.","Associations with 75% or more non-professional lots fall under the consumer chapters 6 and 9 instead (arts. VI.81/1 and VI.90/1; lk-47096dfb-4378-4964-9d74-22a0592bdea5 and lk-a022330b-2e4e-42cc-8ede-127c68b6860f). On their wording the thresholds appear complementary; that reading is not confirmed by other sources. No royal decree under § 1 or § 2 was checked.","Whether a lot 'cannot have a professional use' follows from the statutes of the co-ownership (overeenkomstig de statuten); Flie must not derive the classification automatically. A customer record for an association of co-owners could hold the company's own classification to choose the applicable contract template.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from the compound record lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.91/1 § 3 extension of the business-to-business contract title to associations of co-owners. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.91/1 § 3 extension of the business-to-business contract title to associations of co-owners."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e7"],"note":"The current wording of art. VI.91/1 of the Code of Economic Law follows art. 22 of the Act of 9 February 2024, in force 31 March 2024. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f84bd07f-425d-4b4d-b865-02c48614bf3c

- inputSha256: `986851cba4910a65ed5b0c1feb35dc8cc8fc37580957a6f8fd63960372127605`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-dac090bb612c628e4e235156 (cited), economic-law-code-2013/p-f83418f0ad020a68b910c4bf (cited), economic-law-code-2013/p-51a9e6359ff32a10e3ddfc7d (context), economic-law-code-2013/p-e01c144b663840dae0fe59ff (context), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-6665efdb0307821166abeb74 (cited), economic-law-code-2013/p-f3e06a942ee6a664367fe072 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f84bd07f-425d-4b4d-b865-02c48614bf3c","kind":"obligation","title":"When a consumer dispute is not resolved within a reasonable time through the undertaking's own complaint handling (art. XVI.3), any undertaking, whether or not bound to out-of-court resolution, must on its own initiative tell the consumer in writing or on another durable medium whether it is bound to or willing to use out-of-court resolution, naming the competent entity and whether it is qualified, and if it is not qualified give the Consumer Ombudsman Service's contact details, together with the §§ 1-2 information (Code of Economic Law art. XVI.4 § 3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"Wanneer een consumentengeschil binnen een redelijke termijn geen oplossing krijgt in toepassing van artikel XVI.3, verstrekt de onderneming op eigen initiatief aan de consument de inlichtingen bedoeld in de paragrafen 1 en 2"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"vermeldt hierbij of zij gebonden is tot dan wel bereid is beroep te doen op een buitenrechtelijke regeling van het consumentengeschil"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"Er wordt tevens meegedeeld of deze entiteit een gekwalificeerde entiteit is."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"Consumentenombudsdienst, bedoeld in artikel XVI.5, meegedeeld."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"Deze inlichtingen worden schriftelijk of op een andere duurzame gegevensdrager verstrekt."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-dac090bb612c628e4e235156","quote":"De onderneming reageert zo snel mogelijk op de in artikel XVI.2, bedoelde klachten en stelt alles in het werk om een bevredigende oplossing te vinden."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"W 2015-10-26/06, art. 65, 028; Inwerkingtreding : 09-11-2015"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"consumentengeschil : elk geschil tussen een consument en een onderneming met betrekking tot de uitvoering van een verkoop- of dienstenovereenkomst of tot het gebruik van een product;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"gekwalificeerde entiteit : elke private of door een publieke overheid opgerichte entiteit die aan buitengerechtelijke regeling van consumentengeschillen doet en die voorkomt op de lijst die de Federale Overheidsdienst Economie"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"De onderneming heeft de plicht aan te tonen dat er aan de eisen voorzien in de artikelen"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"is voldaan en dat de verstrekte informatie juist is."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"(4)<W 2018-04-15/14, art. 45, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Any undertaking (art. I.19) with a consumer dispute, that is a dispute with a consumer about the performance of a sales or service contract or the use of a product; the paragraph does not limit the duty to undertakings bound to out-of-court resolution.","evidenceIds":["e1","e8","e10"]},"action":{"text":"On its own initiative gives the consumer the information of §§ 1-2 and states whether it is bound to or willing to use out-of-court resolution of the dispute, with the contact details of the competent entity and whether that entity is a qualified entity; if the entity is not qualified, it gives the contact details of the Consumer Ombudsman Service (art. XVI.5).","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Trigger: the consumer dispute has not been resolved within a reasonable time under art. XVI.3, which requires the undertaking to respond to complaints as quickly as possible and make every effort to find a satisfactory solution. The reasonable time is not quantified.","evidenceIds":["e1","e6"]},{"text":"The information is given in writing or on another durable medium.","evidenceIds":["e5"]},{"text":"The undertaking must be able to prove compliance and that the information given is accurate (art. XVI.4 § 4).","evidenceIds":["e11","e12"]}],"timing":[{"text":"Art. XVI.4 inserted by the Act of 4 April 2014, in force 13 May 2014; the Consumer Ombudsman sentence of § 3 added by the Act of 26 October 2015, in force 9 November 2015.","evidenceIds":["e13","e7"]}],"limitations":["Split in LR5 from lk-d96207e3-47d8-42da-b8e7-db575758c725; passages: p-f83418f0ad020a68b910c4bf, p-dac090bb612c628e4e235156, p-6665efdb0307821166abeb74, p-751f1b223270e64b59ee7bdb.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (copy updated to 4 August 2026). The passages have no version ID; force on 16 December 2026 and any amendment not in the archived copy were not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-sentence.","Scope: Book XVI has no separate scope article; art. XVI.1 states that the Book transposes Directive 2013/11/EU on consumer ADR and parts of Directive 2006/123/EC, and art. I.19 defines consumer dispute, out-of-court resolution, qualified entity and undertaking for Book XVI. No exclusion of a sector (including construction) was found in arts. XVI.1 to XVI.4 as archived.","Proof (art. XVI.4 § 4): the undertaking must show that arts. XVI.2 to XVI.4 §§ 1 to 3 are complied with and that the information is accurate; § 4 also still cites art. 14 of Regulation (EU) 524/2013, which Regulation (EU) 2024/3228 art. 1 repealed with effect from 20 July 2025. On this reading no ODR-platform link is owed from that date although the archived Code still cites it; this is an interpretation, not a statement of the archived Code.","Sanction: art. XV.125 punishes breaches of arts. XVI.2 to XVI.4 §§ 1 to 3 at level 2 and bad-faith breaches at level 3 (separate record lk-07f5495b-721d-4cfd-8f84-aa61708acfed); not restated here.","Transitional: art. XVI.4 was inserted by the Act of 4 April 2014 (in force 13 May 2014); § 3, the Consumer Ombudsman sentence, was added by the Act of 26 October 2015 (in force 9 November 2015) and § 4 was amended by the Act of 18 April 2017 (in force 4 May 2017). The archived text shows no transitional rule for existing contracts or schemes; none is known.","Reading: where the undertaking is neither bound nor willing, the text still requires it to say so; how the 'competent entity' is named in that case is not stated and stays unknown.","For Flie: if a company adds client-facing complaint or after-sales features, the unresolved-complaint letter is a candidate template for every company, not only those bound to ADR; Flie should not decide whether the company is bound or which entity is competent.","LR5 improvement 2026-12-16: split from the compound record lk-d96207e3-47d8-42da-b8e7-db575758c725, which two blind Opus initial reviews (run-lr5-opus-w10-293f-a and -b, package lp-293f638e940b6c3fb7033550) found restricted the § 3 duty to undertakings bound to ADR; this record states § 3 alone and for any undertaking, with the art. XVI.3 trigger read in the archived text. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d96207e3-47d8-42da-b8e7-db575758c725","evidenceIds":["e1"],"note":"Atomic successor: art. XVI.4 § 3 (written notice to the consumer when a dispute stays unresolved, owed by any undertaking)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e14"],"note":"Latest start among the parts used: the definition of undertaking in the Code of Economic Law, amended by art. 45 of the Act of 15 April 2018, applies from 1 November 2018. The duties themselves are older (parts from 9 November 2015 and 4 May 2017), so an earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe67b449-e9ee-426a-8b0c-4581ce95657b

- inputSha256: `7fd6a03678e1dc74d0b556c363896a00053e372db0e7bb0b16c8a37dc52d1e3b`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ccea8b01b203f0ed203fa1e1 (context), economic-law-code-2013/p-590e22e59a606ad65bc2e0cd (cited), economic-law-code-2013/p-216ad7a63a589f8342d6f417 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe67b449-e9ee-426a-8b0c-4581ce95657b","kind":"reference","title":"An injunction against unfair contract clauses (arts. VI.84 and VI.91/6) may be brought separately or jointly against several undertakings of the same sector, or their associations, that use or recommend the same or similar general terms (Code of Economic Law art. XVII.12)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-590e22e59a606ad65bc2e0cd","quote":"kan, afzonderlijk of gezamenlijk, worden ingesteld tegen verscheidene ondernemingen van dezelfde economische sector of hun verenigingen die gebruik maken dan wel het gebruik aanbevelen van dezelfde of van soortgelijke algemene contractuele bedingen."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-590e22e59a606ad65bc2e0cd","quote":"VI.84 en VI.91/6"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-590e22e59a606ad65bc2e0cd","quote":"W 2019-04-04/53, art. 37, 080; Inwerkingtreding : 01-12-2020"}],"actor":{"text":"Undertakings of the same economic sector, or their associations, that use or recommend the same or similar general contract terms (for example sector model terms for construction works).","evidenceIds":["e1"]},"action":{"text":"Can be made defendants, separately or jointly, in an action for an injunction against acts prohibited by arts. VI.84 (unfair terms in consumer contracts) and VI.91/6 (unfair terms between undertakings).","evidenceIds":["e1","e2"]},"timing":[{"text":"The words naming arts. VI.84 and VI.91/6 carry the amendment mark of the law of 4 April 2019, in force 1 December 2020; the archived text does not show the earlier wording, so it does not prove on its own that the reference to art. VI.91/6 (B2B unfair terms) was new.","evidenceIds":["e3"]}],"limitations":["Research package rq-ba4c85f068f0c446efc200c20da504ea.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Who may bring the action (art. XVII.7, partly in this package) and the substantive rules of arts. VI.84 and VI.91/6 were not proposed here. Flie does not draft contract terms; the relevance is limited to companies reusing sector model terms in quotes generated from Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-01","evidenceIds":["e3"],"note":"The current wording of art. XVII.12 of the Code of Economic Law follows art. 37 of the Act of 4 April 2019 and applies from 1 December 2020 according to the consolidation. Transitional rules for older contracts were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14

- inputSha256: `cea01981e7466bb007df14d1571c61ba1daf064217e477ddc029311cd3805d09`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context), economic-law-code-2013/p-be812b72efb768f28ca6592f (cited), economic-law-code-2013/p-13b574d039c612fb065158b5 (context), economic-law-code-2013/p-6b0526b08e0ccc73c433c1e2 (context), economic-law-code-2013/p-1440707e4810ba6952d54a3a (cited), economic-law-code-2013/p-3e8bd2af7a4476542a7e9c99 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14","kind":"obligation","title":"An information society service provider gives recipients and the competent authorities easy, direct and permanent access to at least its name, geographic address, contact details including e-mail, company number, supervisory authority, regulated-profession details, VAT number and codes of conduct (Code of Economic Law art. XII.6 § 1)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"zorgt elke dienstverlener van de informatiemaatschappij ervoor dat de afnemers van de dienst en de bevoegde autoriteiten gemakkelijk, rechtstreeks en permanent toegang krijgen tenminste tot de volgende informatie"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"zijn naam of handelsnaam;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"het geografische adres waar de dienstverlener is gevestigd;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"nadere gegevens die een snel contact en een rechtstreekse en effectieve communicatie met hem mogelijk maken, met inbegrip van zijn elektronisch postadres;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"desgevallend het ondernemingsnummer;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"wanneer een activiteit aan een vergunningsstelsel is onderworpen, de gegevens over de bevoegde toezichthoudende autoriteit;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"wat gereglementeerde beroepen betreft :"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"het identificatienummer zoals bedoeld in artikel 50 van het Wetboek van de belasting over de toegevoegde waarde;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"de gedragscodes die hij desgevallend heeft onderschreven, alsook de informatie over de manier waarop die codes langs elektronische weg kunnen worden geraadpleegd."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-1440707e4810ba6952d54a3a","quote":"Partijen die niet als consument handelen, kunnen bij middel van overeenkomst afwijken van de bepalingen van artikel XII.6"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-1440707e4810ba6952d54a3a","quote":"zijn niet van toepassing op contracten die uitsluitend via uitwisseling van elektronische post gesloten zijn."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-be812b72efb768f28ca6592f","quote":"(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen."},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;"}],"actor":{"text":"Provider of an information society service (art. I.18, 3°), for example a company that offers its services or quotes to clients through a website or online portal.","evidenceIds":["e1","e17","e16"]},"action":{"text":"Gives the recipients of the service and the competent authorities easy, direct and permanent access to at least: its name or trade name (1°); the geographic address of establishment (2°); details allowing rapid, direct and effective contact, including its e-mail address (3°); where applicable its company number (4°); for an activity subject to authorisation, the competent supervisory authority (5°); for regulated professions, the professional body, title and applicable professional rules (6°); for a VAT-liable activity, its VAT identification number (7°); and any codes of conduct it subscribes to with how to consult them electronically (8°).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Title 1 of Book XII does not apply to taxes, to questions governed by privacy and personal-data legislation, to cartel-law matters, or to notarial activities linked to public tasks, representation of a client in court and gambling (art. XII.1 § 2).","evidenceIds":["e13","e14","e15"]},{"text":"Parties not acting as consumers may contract out of § 1, 8° (codes of conduct), and § 1, 8° does not apply to contracts concluded exclusively by exchange of e-mail (art. XII.10).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Art. XII.6 was inserted by the Act of 15 December 2013 (W 2013-12-15/51) and is in force from 31 May 2014; that Act's transitional provisions are not archived.","evidenceIds":["e12"]}],"limitations":["Split in LR5 from lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f; passages: p-be812b72efb768f28ca6592f, p-1440707e4810ba6952d54a3a, p-43d183af5b03b7124d602785, p-3f6edba020192e7c75d858ca.","The duty applies without prejudice to other legal information requirements. The price-indication rule of § 2 is lk-0cab3e77-2133-46df-bcf5-621b873f1f3a.","Flie is self-hosted software, not itself a provider; the duty falls on a company that uses a Flie deployment to offer a client-facing online service, such as a quote or sign-off page. Whether an internal staff-only deployment is an information society service (art. I.18, 1°: normally for remuneration, at a distance, by electronic means and at the individual request of a recipient) was not checked.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XII.6 § 1 identification information duty. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f","evidenceIds":["e1"],"note":"Atomic successor: the art. XII.6 § 1 identification information duty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e12"],"note":"Art. XII.6 was inserted in Book XII of the Code of Economic Law by art. 3 of the Act of 15 December 2013, in force 31 May 2014. The scope rule and the definitions used started the same day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70f18cd8-da87-47a4-8275-6c86bba0512d

- inputSha256: `217d1f37477d81d78c4563aaddddc1556dcbb6b457b1fcab260a613e51795177`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context), economic-law-code-2013/p-efe935064f27b5645e6c4abc (cited), economic-law-code-2013/p-d18bd77c288a51ce7263d90d (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-a1ade3c3f134a14dc089273c (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-78c3b44df7da5ddc0de2e9da (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-6c6143bb73c1ee9d95953493 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70f18cd8-da87-47a4-8275-6c86bba0512d","kind":"definition","title":"Formal requirements for contracts concluded electronically are met when their functional qualities are preserved: writing, signature (eIDAS art. 3(10) or 3(12)) and handwritten mentions (Code of Economic Law art. XII.15)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"Aan elke wettelijke of reglementaire vormvereiste voor de totstandkoming van contracten langs elektronische weg is voldaan wanneer de functionele kwaliteiten van deze vereiste zijn gevrijwaard."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"aan de vereiste van een geschrift is voldaan door een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"aan de uitdrukkelijke of stilzwijgende vereiste van een handtekening is voldaan wanneer deze laatste beantwoordt aan de voorwaarden van"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"ofwel artikel 3.10. van verordening 910/2014"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"ofwel van artikel 3.12. van verordening 910/2014"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"dat waarborgt dat de vermelding effectief uitgaat van deze laatste."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"W 2018-09-20/14, art. 10, 067; Inwerkingtreding : 20-10-2018"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78c3b44df7da5ddc0de2e9da","quote":"gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen"},{"id":"e9","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-78c3b44df7da5ddc0de2e9da","quote":"een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-efe935064f27b5645e6c4abc","quote":"W 2015-10-26/06, art. 46, 028; Inwerkingtreding : 09-11-2015"}],"actor":{"text":"Parties concluding a contract by electronic means to which a statutory or regulatory formal requirement applies, for example a works contract or a client's sign-off.","evidenceIds":["e1"]},"action":{"text":"May meet the formal requirement electronically: it is met when the functional qualities of the requirement are preserved.","evidenceIds":["e1"]},"conditions":[{"text":"A requirement of writing is met by intelligible characters on a medium that keeps them accessible for a period suited to the purpose of the information and protects their integrity, whatever the medium.","evidenceIds":["e2"]},{"text":"An express or implied signature requirement is met by a signature that satisfies art. 3(10) (electronic signature: data in electronic form attached to or logically associated with other electronic data and used by the signatory to sign) or art. 3(12) (qualified electronic signature: an advanced electronic signature created by a qualified signature creation device and based on a qualified certificate) of Regulation (EU) 910/2014.","evidenceIds":["e3","e4","e5","e8","e9"]},{"text":"A requirement of a handwritten mention by the person who commits can be met by any process that guarantees the mention really comes from that person.","evidenceIds":["e6"]}],"timing":[{"text":"The writing indent and the reference to art. 3.10 of Regulation (EU) 910/2014 carry the amendment mark of the law of 20 September 2018, in force from 20 October 2018; the reference to art. 3.12 carries that of the law of 26 October 2015, in force from 9 November 2015.","evidenceIds":["e7","e10"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58. Art. XII.16 (separate proposition) lets courts refuse this equivalence for listed contract categories when practical obstacles exist.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","8 December 2026 follow-up: the eIDAS consolidation of 20 May 2024, which includes Regulation (EU) 2024/1183, is now archived (eidas-regulation-910-2014-consolidated-2024-05-20, EUR-Lex consolidation, not authentic). Points 10 and 12 of art. 3 are unchanged original text there and still define the electronic and the qualified electronic signature, so the Code’s cross-references still point to the same definitions. The legal effects of signatures (eIDAS art. 25) are a separate proposition. The text does not say what evidential weight a simple electronic signature has in court.","For Flie customer sign-off on completed work, a signature captured on a phone may count as an electronic signature only if it meets art. 3(10); its integrity and attribution remain a matter of evidence. This is an interpretation, not a validation of Flie's implementation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-20","evidenceIds":["e7","e10"],"note":"Start of the first indent (writing) and of the reference to Art. 3(10) of Regulation (EU) No 910/2014 in Art. XII.15 § 2 of the Code of Economic Law (Act of 20 September 2018). The reference to Art. 3(12) applies from 9 November 2015 and the rest from 31 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607

- inputSha256: `902938d0420dcdd89525587c3d12b38e99cc608d7b7dc631c9a94d2ecccdd4b5`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d30daf3e73697471a327459f (context), economic-law-code-2013/p-9e32052aad257e1c941c1a8e (cited), economic-law-code-2013/p-0d39f5014fc3ce00917f7769 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-9bd0344149a80c42a35d1aa2 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-bdf6fbf114d9c4903923cb55 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-5633d846bcb22c45b34c3585 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-cfc3678f261a0d3c477c3346 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-849b1de3e12a552d480fe22d (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-216053870db563604cd1a20b (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-43034cccaf205fe78d0cf4a8 (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-7b8dea2ed5d5c928210effe4 (context), eidas-regulation-910-2014-consolidated-2024-05-20/p-6669363459f4dba858ecf99e (cited), eidas-regulation-910-2014-consolidated-2024-05-20/p-ee85d8ef94877a53fe881aef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607","kind":"obligation","title":"A company operating a qualified electronic archiving service for its own account must meet eIDAS qualified-provider rules (with listed exemptions) and, before starting, notify the supervisory body with a conformity assessment report at its own cost (Code of Economic Law art. XII.28)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"een openbare instantie of een natuurlijke persoon of een rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, voldoen aan de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde verleners van vertrouwensdiensten"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"vrijgesteld van de eisen bedoeld in de artikelen 20, paragraaf 1, 21 en 24, paragraaf 2, a), d) en i) van verordening 910/2014"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"Wel moet aan het toezichthoudend orgaan, alvorens met de uitbating van de dienst begonnen wordt, volgende informatie worden verstrekt"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"een evaluatieverslag opgemaakt op eigen kosten door een conformiteitsbeoordelingsinstantie"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"Het toezichthoudend orgaan levert een ontvangstbewijs af binnen de vijf werkdagen nadat de informatie ontvangen werd."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-9e32052aad257e1c941c1a8e","quote":"Ingevoegd bij W 2016-07-21/40, art. 11, 037; Inwerkingtreding : 28-09-2016"},{"id":"e7","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-bdf6fbf114d9c4903923cb55","quote":"een elektronische archiveringsdienst die wordt verstrekt door een verlener van gekwalificeerde vertrouwensdiensten en die voldoet aan de eisen die zijn vastgelegd in artikel 45 undecies;"},{"id":"e8","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-849b1de3e12a552d480fe22d","quote":"informeert het toezichthoudend orgaan ten minste één maand voor de doorvoering van een wijziging in de verlening van zijn gekwalificeerde vertrouwensdiensten"},{"id":"e9","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-216053870db563604cd1a20b","quote":"verstrekt individueel aan personen die gebruik wensen te maken van een gekwalificeerde vertrouwensdienst duidelijke, volledige en gemakkelijk toegankelijke informatie"},{"id":"e10","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-43034cccaf205fe78d0cf4a8","quote":"heeft een geactualiseerd beëindigingsplan om de continuïteit van de dienst te verzekeren"},{"id":"e11","sourceId":"eidas-regulation-910-2014-consolidated-2024-05-20","passageId":"p-6669363459f4dba858ecf99e","quote":"02014R0910 — NL — 20.05.2024 — 001.001"}],"actor":{"text":"Natural or legal person (for example a company) that operates a qualified electronic archiving service for its own account.","evidenceIds":["e1"]},"action":{"text":"Complies with the Regulation (EU) 910/2014 rules for qualified trust service providers and the requirements of title 2 of Book XII and its annex I; before starting operation, gives the supervisory body its name, address, contact details including e-mail, company number and an evaluation report, at its own cost, by a conformity assessment body confirming compliance.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"In the eIDAS text as amended by Regulation (EU) 2024/1183, the art. 24(2) points from which art. XII.28 exempts self-operated services now read: (a) inform the supervisory body at least one month before a change in the qualified service, (d) inform prospective users clearly before contracting, (i) keep an up-to-date termination plan; eIDAS itself now defines a qualified electronic archiving service as one provided by a qualified trust service provider meeting art. 45 undecies, without a self-operated variant.","evidenceIds":["e8","e9","e10","e7"]}],"exceptions":[{"text":"Self-operated services are exempt from eIDAS arts. 20(1), 21 and 24(2)(a), (d) and (i) and from points e), i), j) and k) of annex I.","evidenceIds":["e2"]}],"timing":[{"text":"The supervisory body issues an acknowledgement within five working days of receiving the information and may then audit on the basis of the report.","evidenceIds":["e5"]},{"text":"In force from 28 September 2016.","evidenceIds":["e6"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b. Art. XII.27 (not assigned) states that a non-qualified archiving provider meets the eIDAS rules for non-qualified trust service providers; whether a company archiving its own records in ordinary software is such a 'provider' was not analysed.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","For Flie: presenting a Flie deployment as a qualified archive would require this conformity assessment and notification, which costs money and is outside the project's scope; Flie should not claim qualified status. This is an interpretation.","8 December 2026 follow-up: the eIDAS consolidation of 20 May 2024 with Regulation (EU) 2024/1183 is now archived. Points (a) and (d) of art. 24(2) were replaced by that Regulation and point (j) was deleted, while art. XII.28 still cites the 2016 numbering; whether Belgium adapted art. XII.28, and whether a self-operated service under Belgian law can still be “qualified” now that the EU defines qualified electronic archiving (arts. 3(49), 45 decies and 45 undecies, separate proposition), was not verified.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-20","evidenceIds":["e11","e6"],"note":"Latest start among the parts used. Art. XII.28 of the Code of Economic Law has applied since 28 September 2016, but the record also states Regulation (EU) No 910/2014 (eIDAS) as amended in 2024. 20 May 2024 is the date of the archived consolidated version of that Regulation. The amending Regulation (EU) 2024/1183 and its own entry-into-force article are not archived, so this date rests on the consolidation header. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98f548ef-e087-42a9-be2a-eb7784e582bd

- inputSha256: `18638799c66186d9847b7e5a3aa1d5eb399601dc35bf08f8b2320b707913f418`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-d630480dd0da528a6e4ae49d (context), economic-law-code-2013/p-71961c3fd561e5e2a55f1a68 (cited), economic-law-code-2013/p-1cd3f7e6f685614647c23874 (context), economic-law-code-2013/p-f07e36a688759bc5362bcd32 (cited), economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context), email-advertising-royal-decree-2003-04-04/p-b6a8293c03a3e6aae6091354 (context), email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (cited), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98f548ef-e087-42a9-be2a-eb7784e582bd","kind":"obligation","title":"With every advertising message sent by electronic mail, the service provider gives clear and comprehensible information on the right to object to receiving advertising in future and indicates and makes available an appropriate means to exercise that right efficiently by electronic means (Code of Economic Law art. XII.13, par. 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"hij verschaft duidelijke en begrijpelijke informatie over het recht zich te verzetten tegen het ontvangen, in de toekomst, van reclame;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"hij duidt een geschikt middel aan om dit recht langs elektronische weg"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"uit te oefenen en stelt dit middel ter beschikking."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"bepaalt de Koning de modaliteiten volgens dewelke de dienstverleners de wil van de bestemmeling respecteren om niet langer reclame via elektronische post te ontvangen."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII gelden de volgende definities :"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"mededelingen die onafhankelijk en in het bijzonder zonder financi"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-f07e36a688759bc5362bcd32","quote":"op de toelating van ongevraagde reclame via elektronische post."},{"id":"e19","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014"}],"actor":{"text":"The service provider sending advertising by electronic mail.","evidenceIds":["e1","e8"]},"action":{"text":"When sending advertising by electronic mail, (1°) gives clear and comprehensible information on the right to object to receiving advertising in future, and (2°) indicates an appropriate means to exercise this right efficiently by electronic means and makes that means available.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies to every sending of advertising by electronic mail, including advertising sent without consent under the royal decree of 4 April 2003, art. 1, which exempts only from asking prior consent.","evidenceIds":["e1","e19"]},{"text":"The King sets the rules by which service providers respect a recipient's wish to stop receiving advertising by electronic mail (par. 2, second paragraph); the royal decree of 4 April 2003, art. 2 (separate proposition lk-fb432fc6-c99b-4f85-aaeb-7d0461593354) sets them (acknowledgement, compliance, list updates).","evidenceIds":["e5"]},{"text":"Definitions for Book XII (art. I.18): electronic mail is any text, voice, sound or image message sent over a public communications network that can be stored in the network or in the recipient's terminal equipment until collected (which on its wording covers SMS); advertising is any form of communication intended to promote, directly or indirectly, the goods, services or image of an undertaking, organisation or person pursuing a commercial, industrial or craft activity or a regulated profession; information giving direct access to the activity (such as a domain name or e-mail address) and communications compiled independently, in particular without financial consideration, are not in themselves advertising. A service provider is any natural or legal person providing an information-society service, i.e. a service normally provided for remuneration, at a distance, by electronic means and at the individual request of a recipient.","evidenceIds":["e6","e7","e9","e10","e11","e12","e8","e13"]},{"text":"Scope: art. XII.13 sits in Book XII, Title 1, Chapter 4 (advertising). Title 1 regulates certain legal aspects of information-society services and does not apply to taxes, to questions concerning those services that are governed by the legislation protecting privacy and the processing of personal data, to cartel law, nor to the notarial, court-representation and gambling services listed in art. XII.1, par. 2.","evidenceIds":["e14","e15","e16"]},{"text":"A service provider established in Belgium must meet the requirements applicable in Belgium (art. XII.3, first paragraph). The internal-market clause of art. XII.3 does not apply to the permissibility of unsolicited advertising by electronic mail (art. XII.4, third paragraph, 5°; the archive extraction labels that passage XII.3).","evidenceIds":["e17","e18"]}],"timing":[{"text":"Art. XII.13 was inserted by the Act of 15 December 2013 (art. 3) and is in force from 31 May 2014.","evidenceIds":["e20"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58 (art. XII.13); scope, definition and internal-market passages added in the LR5 improvement.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date and any later amendment were not verified against the Belgian Official Gazette. The Justel markers show art. XII.13 unchanged since its insertion by the Act of 15 December 2013.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: art. XII.13 was inserted by art. 3 of the Act of 15 December 2013 and applies from 31 May 2014; it took over the rules of art. 14 of the Act of 11 March 2003 on certain legal aspects of information-society services. Neither that Act nor the Act of 15 December 2013 (with any transitional provision on existing consents, address lists and implementing decrees) is archived, so how consents or lists gathered before 31 May 2014 are treated is unknown.","No exception to par. 2 was found in the archived texts; this does not prove there is none.","The text addresses the dienstverlener (art. I.18, 3°: a natural or legal person providing an information-society service, defined in I.18, 1°). Art. XII.12 speaks of advertising that forms part of or itself constitutes an information-society service, and art. XV.120 punishes 'those who send advertising by electronic mail' in breach of art. XII.13; treating any undertaking, such as a construction company, that e-mails its own advertising as covered is an interpretation, not stated in so many words.","Sanctions (context, not part of this rule): art. XV.120 (p-68957417207ae746d1e8a67b) punishes with a level 3 sanction those who send advertising by electronic mail in breach of art. XII.13, and art. XV.121 (p-e01e7e8d83b1b67a5008a34a) with a level 4 sanction those who breach art. XII.13 in bad faith; the levels are defined in art. XV.70. Enforcement practice was not researched.","Art. XII.1, par. 1 says Chapter 4 (which holds art. XII.13) partly transposes Directive 2009/136/EC, which amended Directive 2002/58/EC; art. XII.1, par. 2, 2° excludes from Title 1 questions governed by the privacy and data-protection legislation. How this exclusion bears on art. XII.13, and the overlap with the GDPR and the Data Protection Authority's guidance, were not researched.","For Flie: every advertising message a company sends through a future mailing feature would need the objection information and a working electronic opt-out; this is an interpretation of the wording.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found bundled independently amendable rules; this record states one of them (the per-message objection information and electronic means of par. 2). The definitions of art. I.18 for Book XII, the Title 1 scope and exclusions of art. XII.1, par. 2 and the transitional position are now stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e20"],"note":"Start that Justel shows for the insertion of Art. XII.13 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before. The royal decree of 4 April 2003 is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e

- inputSha256: `c242860f2403e4fd48742950eeecadef3a5bef72947bd2672adaaef695b662b0`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-d630480dd0da528a6e4ae49d (context), economic-law-code-2013/p-71961c3fd561e5e2a55f1a68 (cited), economic-law-code-2013/p-1cd3f7e6f685614647c23874 (context), economic-law-code-2013/p-f07e36a688759bc5362bcd32 (cited), economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context), email-advertising-royal-decree-2003-04-04/p-b6a8293c03a3e6aae6091354 (context), email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (cited), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e","kind":"prohibition","title":"When sending advertising by electronic mail it is prohibited to use a third party's electronic address or identity, to falsify or hide information that makes it possible to identify the origin or transmission route of the message, or to encourage recipients to visit websites that breach art. XII.12 (Code of Economic Law art. XII.13, par. 3)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Bij het versturen van reclame per elektronische post is het verboden :"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"het elektronisch adres of de identiteit van een derde te gebruiken;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"informatie te vervalsen of te verbergen die het mogelijk maakt de oorsprong van de boodschap van de elektronische post of de weg waarlangs hij overgebracht werd te herkennen;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"de bestemmeling van de boodschappen aan te moedigen om websites te bezoeken die artikel XII.12 overtreden."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII gelden de volgende definities :"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"mededelingen die onafhankelijk en in het bijzonder zonder financi"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-f07e36a688759bc5362bcd32","quote":"op de toelating van ongevraagde reclame via elektronische post."},{"id":"e18","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014"}],"actor":{"text":"Anyone sending advertising by electronic mail; the prohibitions are worded impersonally.","evidenceIds":["e1"]},"action":{"text":"When sending advertising by electronic mail, does not (1°) use the electronic address or identity of a third party, (2°) falsify or hide information that makes it possible to identify the origin of the message or the route by which it was transmitted, or (3°) encourage the recipients to visit websites that breach art. XII.12.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies to every sending of advertising by electronic mail, whether sent with consent or under an exemption of the royal decree of 4 April 2003, art. 1, which exempts only from asking prior consent.","evidenceIds":["e1","e18"]},{"text":"Definitions for Book XII (art. I.18): electronic mail is any text, voice, sound or image message sent over a public communications network that can be stored in the network or in the recipient's terminal equipment until collected (which on its wording covers SMS); advertising is any form of communication intended to promote, directly or indirectly, the goods, services or image of an undertaking, organisation or person pursuing a commercial, industrial or craft activity or a regulated profession; information giving direct access to the activity (such as a domain name or e-mail address) and communications compiled independently, in particular without financial consideration, are not in themselves advertising. A service provider is any natural or legal person providing an information-society service, i.e. a service normally provided for remuneration, at a distance, by electronic means and at the individual request of a recipient.","evidenceIds":["e5","e6","e8","e9","e10","e11","e7","e12"]},{"text":"Scope: art. XII.13 sits in Book XII, Title 1, Chapter 4 (advertising). Title 1 regulates certain legal aspects of information-society services and does not apply to taxes, to questions concerning those services that are governed by the legislation protecting privacy and the processing of personal data, to cartel law, nor to the notarial, court-representation and gambling services listed in art. XII.1, par. 2.","evidenceIds":["e13","e14","e15"]},{"text":"A service provider established in Belgium must meet the requirements applicable in Belgium (art. XII.3, first paragraph). The internal-market clause of art. XII.3 does not apply to the permissibility of unsolicited advertising by electronic mail (art. XII.4, third paragraph, 5°; the archive extraction labels that passage XII.3).","evidenceIds":["e16","e17"]}],"timing":[{"text":"Art. XII.13 was inserted by the Act of 15 December 2013 (art. 3) and is in force from 31 May 2014.","evidenceIds":["e19"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58 (art. XII.13); scope, definition and internal-market passages added in the LR5 improvement.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date and any later amendment were not verified against the Belgian Official Gazette. The Justel markers show art. XII.13 unchanged since its insertion by the Act of 15 December 2013.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: art. XII.13 was inserted by art. 3 of the Act of 15 December 2013 and applies from 31 May 2014; it took over the rules of art. 14 of the Act of 11 March 2003 on certain legal aspects of information-society services. Neither that Act nor the Act of 15 December 2013 (with any transitional provision on existing consents, address lists and implementing decrees) is archived, so how consents or lists gathered before 31 May 2014 are treated is unknown.","The three prohibitions share one trigger (sending advertising by e-mail) and one consequence (prohibition) in one paragraph, so they are kept together. Art. XII.12 (p-de8b9c97e706f460659482d3) sets the conditions advertising in an information-society service must meet (recognisable as advertising, identifiable advertiser, clear promotional offers and games). No exception to par. 3 was found in the archived texts; this does not prove there is none.","The text addresses the dienstverlener (art. I.18, 3°: a natural or legal person providing an information-society service, defined in I.18, 1°). Art. XII.12 speaks of advertising that forms part of or itself constitutes an information-society service, and art. XV.120 punishes 'those who send advertising by electronic mail' in breach of art. XII.13; treating any undertaking, such as a construction company, that e-mails its own advertising as covered is an interpretation, not stated in so many words.","Sanctions (context, not part of this rule): art. XV.120 (p-68957417207ae746d1e8a67b) punishes with a level 3 sanction those who send advertising by electronic mail in breach of art. XII.13, and art. XV.121 (p-e01e7e8d83b1b67a5008a34a) with a level 4 sanction those who breach art. XII.13 in bad faith; the levels are defined in art. XV.70. Enforcement practice was not researched.","Art. XII.1, par. 1 says Chapter 4 (which holds art. XII.13) partly transposes Directive 2009/136/EC, which amended Directive 2002/58/EC; art. XII.1, par. 2, 2° excludes from Title 1 questions governed by the privacy and data-protection legislation. How this exclusion bears on art. XII.13, and the overlap with the GDPR and the Data Protection Authority's guidance, were not researched.","For Flie: a future mailing feature would have to send in the company's own name from an address that shows the true origin.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found bundled independently amendable rules; this record states one of them (the sending prohibitions of par. 3). The definitions of art. I.18 for Book XII, the Title 1 scope and exclusions of art. XII.1, par. 2 and the transitional position are now stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e19"],"note":"Start that Justel shows for the insertion of Art. XII.13 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before. The royal decree of 4 April 2003 is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-a49141bb-7d26-480d-bab4-30cbac559f8d

- inputSha256: `38c590f6fcbb9e13d37edbaabfe719b1bce6945128a4b107692b4f354c73282e`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ba41c3c910ff289c3758f1b3 (context), economic-law-code-2013/p-273b96e2a9c5fcbd6aae8bac (cited), economic-law-code-2013/p-1973e6b5f9dedc08f040f1ed (cited), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), eu-distance-financial-services-directive-2023-2673/p-f79eebc0184308edc87aa24d (context), eu-distance-financial-services-directive-2023-2673/p-bc620d604177fb0cbbc3ac21 (cited), eu-distance-financial-services-directive-2023-2673/p-b5ae2a4476ef02f8758f8be4 (context), eu-distance-financial-services-directive-2023-2673/p-737eb1c98a862348d8d7303d (context), eu-distance-financial-services-directive-2023-2673/p-a7a06a481d5da5bdb0b57898 (cited), eu-distance-financial-services-directive-2023-2673/p-243c33cb1bc7caa824ecae3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a49141bb-7d26-480d-bab4-30cbac559f8d","kind":"obligation","title":"For distance contracts concluded through an online interface, the enterprise provides a withdrawal function labelled 'hier de overeenkomst herroepen', a confirmation function and a receipt on a durable medium, from 14 August 2026 (Code of Economic Law art. VI.61/2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-273b96e2a9c5fcbd6aae8bac","quote":"Bij via een online interface gesloten overeenkomsten op afstand zorgt de onderneming ervoor dat de consument de overeenkomst ook kan herroepen door gebruik te maken van een herroepingsfunctie."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-273b96e2a9c5fcbd6aae8bac","quote":"hier de overeenkomst herroepen"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-273b96e2a9c5fcbd6aae8bac","quote":"De herroepingsfunctie is gedurende de herroepingstermijn te allen tijde beschikbaar."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-1973e6b5f9dedc08f040f1ed","quote":"herroeping bevestigen"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-1973e6b5f9dedc08f040f1ed","quote":"stuurt de onderneming de consument op een duurzame gegevensdrager onverwijld een ontvangstbevestiging van de herroeping"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-1973e6b5f9dedc08f040f1ed","quote":"(1)<Ingevoegd bij W 2026-07-19/05, art. 23, 147; Inwerkingtreding : 14-08-2026>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-273b96e2a9c5fcbd6aae8bac","quote":"de gegevens ter identificatie van de overeenkomst die de consument wenst te herroepen"},{"id":"e8","sourceId":"eu-distance-financial-services-directive-2023-2673","passageId":"p-bc620d604177fb0cbbc3ac21","quote":"Bij via een online-interface gesloten overeenkomsten op afstand zorgt de handelaar ervoor dat de consument de overeenkomst ook kan herroepen door gebruik te maken van een herroepingsfunctie."},{"id":"e9","sourceId":"eu-distance-financial-services-directive-2023-2673","passageId":"p-bc620d604177fb0cbbc3ac21","quote":"De herroepingsfunctie moet gedurende de herroepingstermijn te allen tijde beschikbaar zijn."},{"id":"e10","sourceId":"eu-distance-financial-services-directive-2023-2673","passageId":"p-a7a06a481d5da5bdb0b57898","quote":"De lidstaten dienen uiterlijk op 19 december 2025 de nodige wettelijke en bestuursrechtelijke bepalingen vast te stellen en bekend te maken om aan deze richtlijn te voldoen."},{"id":"e11","sourceId":"eu-distance-financial-services-directive-2023-2673","passageId":"p-a7a06a481d5da5bdb0b57898","quote":"Zij passen die bepalingen toe met ingang van 19 juni 2026."}],"actor":{"text":"An enterprise that concludes distance contracts with consumers through an online interface.","evidenceIds":["e1"]},"action":{"text":"Provides a withdrawal function labelled 'hier de overeenkomst herroepen' (or equivalent), available throughout the withdrawal period, letting the consumer send an online withdrawal statement (name, contract identification, electronic address for the confirmation), then a confirmation function labelled 'herroeping bevestigen', and sends an acknowledgement of receipt with content, date and time on a durable medium without delay.","evidenceIds":["e1","e2","e3","e7","e4","e5"]},"timing":[{"text":"In force from 14 August 2026 according to the amendment note of the archived text.","evidenceIds":["e6"]},{"text":"Directive (EU) 2023/2673, which inserts the same withdrawal function into Directive 2011/83/EU (new art. 11 bis, for all distance contracts concluded through an online interface), required Member States to adopt their measures by 19 December 2025 and to apply them from 19 June 2026; the Belgian article commenced later, on 14 August 2026.","evidenceIds":["e8","e9","e10","e11","e6"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. Arts. VI.61/1 and VI.61/2 §§ 1-3 are in p-273b96e2a9c5fcbd6aae8bac; § 3 (second sentence) to § 5 continue in p-1973e6b5f9dedc08f040f1ed (context, outside the package).","8 December 2026 follow-up: Directive (EU) 2023/2673 is now archived (eu-distance-financial-services-directive-2023-2673, Dutch text as published in the Official Journal, not a consolidation). Its new art. 11 bis § 1 of Directive 2011/83/EU matches the Belgian duty (function labelled “hier de overeenkomst herroepen”, available at all times during the withdrawal period) and is not limited to financial services. The directive’s application date (19 June 2026) is earlier than the Belgian commencement in the Justel note (14 August 2026). A directive is addressed to the Member States and does not itself bind a company, so the Belgian date is the one the archived text gives for the company’s duty; whether anything follows for 19 June to 14 August 2026 was not assessed and is for the company’s advisor. The remaining paragraphs of art. 11 bis (content of the online statement, confirmation and acknowledgement) were read only in part and were not compared word by word with art. VI.61/2.","For Flie: only relevant if a company lets private customers conclude contracts through a Flie-hosted online interface; Flie has no such function (not verified against the code).","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-14","evidenceIds":["e6"],"note":"Start that Justel shows for the insertion of Art. VI.61/2 of the Code of Economic Law by the Act of 19 July 2026. The directive asked Member States to apply the rule from 19 June 2026, but the Belgian article starts later. The transitional rules of the Act of 19 July 2026 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6afc984-3f46-48ac-b91a-aa98793280b5

- inputSha256: `9df4b83722f567f4da1ebfec84e75fc62a1c32ac5adc050ed656cf2ea3e2bf48`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-60c2d08ca5a4a477c4ca9aed (cited), economic-law-code-2013/p-e3ea0e57fdfac00bb020675f (cited), economic-law-code-2013/p-5305aa8f53881db5c8d6ad19 (context), economic-law-code-2013/p-a0da0b0bf1d9e0b20c4f4482 (context), economic-law-code-2013/p-4db380129ce1933f81b17404 (context), economic-law-code-2013/p-3207ce69490222401948bf65 (cited), economic-law-code-2013/p-db3b87b48527e264c759ada2 (context), price-indication-order-form-royal-decree-1996-06-30/p-74858ac3a3d881bceb79a3be (context), price-indication-order-form-royal-decree-1996-06-30/p-5cc4279ed734633a916d50d7 (cited), price-indication-order-form-royal-decree-1996-06-30/p-28b496a9275d8c35bb4ad432 (cited), price-indication-order-form-royal-decree-1996-06-30/p-fccb047e2925b48aeefc69e7 (context), price-indication-order-form-royal-decree-1996-06-30/p-a5513c941c52518306cb487e (context), price-indication-order-form-royal-decree-1996-06-30/p-39aea9874c71f32e0cb8a483 (cited), price-indication-order-form-royal-decree-1996-06-30/p-95cc916064d9793bd0e1a90b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6afc984-3f46-48ac-b91a-aa98793280b5","kind":"obligation","title":"A price indicated to consumers is the total price payable, including VAT, all other taxes and compulsory additional services (Code of Economic Law art. VI.4)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-e3ea0e57fdfac00bb020675f","quote":"is de aangeduide prijs]2 de door de consument totaal te betalen prijs, waaronder is begrepen: de belasting over de toegevoegde waarde, alle overige taksen en de kosten van alle diensten die door de consument verplicht moeten worden bijbetaald"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-e3ea0e57fdfac00bb020675f","quote":"Onverminderd artikel VI. 7/1"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-60c2d08ca5a4a477c4ca9aed","quote":"Elke onderneming die aan de consument homogene diensten aanbiedt, duidt de prijs hiervan schriftelijk, leesbaar, goed zichtbaar en ondubbelzinnig aan."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"voor de diensten of de categorie"},{"id":"e5","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-5cc4279ed734633a916d50d7","quote":"In geval van een tekoopaanbieding van niet-homogene diensten van hoofdzakelijk niet-intellectuele aard moet een bestek worden afgeleverd aan de consument, voor zover deze hierom verzoekt en de verkoper bereid is de dienst te verlenen."},{"id":"e6","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de forfaitair berekende prijs of de prijs bepaalbaar door verwijzing naar criteria die een direct verband houden met de aard van de dienst;"},{"id":"e7","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-39aea9874c71f32e0cb8a483","quote":"moet forfaitair aangeduid worden of door verwijzing naar parameters die een direct verband houden met de aard van de dienst. De aangenomen parameters moeten uitdrukkelijk aangegeven worden."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-60c2d08ca5a4a477c4ca9aed","quote":"duidt elke onderneming die aan de consument goederen te koop aanbiedt, de prijs hiervan schriftelijk en ondubbelzinnig aan."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"kan de Koning:"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"bepalen in welke gevallen en volgens welke regels een voorafgaand bestek aan de consument moet worden afgeleverd, voor zover deze hierom verzoekt en de onderneming bereid is de dienst te verlenen"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"(3)<W 2019-05-02/28, art. 4, 077; Inwerkingtreding : 01-12-2019>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-e3ea0e57fdfac00bb020675f","quote":"(2)<W 2014-05-15/02, art. 41, 025; Inwerkingtreding : 01-10-2014"}],"actor":{"text":"An enterprise that indicates a price to a consumer.","evidenceIds":["e1"]},"action":{"text":"States as the indicated price the total price the consumer must pay, including VAT, all other taxes and the cost of every service the consumer must pay for in addition.","evidenceIds":["e1"]},"conditions":[{"text":"The duty to indicate a price in writing applies to goods offered for sale and to homogeneous services (art. VI.3); art. VI.4 defines what an indicated price must include.","evidenceIds":["e3","e8"]},{"text":"For services other than homogeneous services the King may decide when and how a prior quotation must be given to a consumer who asks for one (art. VI.7 3°). The royal decree of 30 June 1996 requires a quotation on the consumer’s request, where the seller is willing to provide the service, for non-homogeneous services of a mainly non-intellectual nature, stating a lump-sum price or a price determinable by criteria directly linked to the nature of the service; prices of homogeneous services are indicated as a lump sum or by expressly stated parameters.","evidenceIds":["e4","e5","e6","e7","e9","e10"]}],"exceptions":[{"text":"Without prejudice to the rounding of cash totals under art. VI.7/1.","evidenceIds":["e2"]}],"limitations":["Research package rq-4e76a035358951e1333980724d68253d. Art. VI.3 (p-60c2d08ca5a4a477c4ca9aed) was read as context; the definition of homogeneous services (art. I.8 1°) was not read in full. Construction and renovation work is usually priced per project and may not be a homogeneous service. 8 December 2026 follow-up: the royal decree of 30 June 1996 on price indication and the order form is now archived (price-indication-order-form-royal-decree-1996-06-30, Justel text updated only to 1 October 2004) and its arts. 13 and 16-17 are cited above; the quotation rules are in separate propositions. The decree was adopted under the Act of 14 July 1991, which the Code replaced; whether it still has effect as an implementing decree of art. VI.7 was not verified, and the decree says nothing on VAT.","For Flie: a price shown to a private customer (for example in a quotation or a customer-facing summary) would be shown including VAT; Flie's VAT treatment proposals stay a separate topic.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e11","e12"],"note":"Latest start among the parts used: the rounding rule of art. VI.7/1 of the Code of Economic Law, stated as an exception, applies in its current wording from 1 December 2019. The main rule of art. VI.4 has applied in its current wording since 1 October 2014, so it applied earlier without this rounding wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d00c73c-8c45-4903-be37-16048a905d2f

- inputSha256: `e51b0ec6c6e214fb6ab6d33e10c90d51564ae31035be6de86f9a425f1229b953`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-1821d77703706ca86a182768 (context), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (context), employment-contracts-act-1978/p-ec8dff3b18adb7a8e4c803ab (context), employment-contracts-act-1978/p-2844a3f9a986b4692d4b41ee (cited), employment-contracts-act-1978/p-3bd98fad43191818a3e25264 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d00c73c-8c45-4903-be37-16048a905d2f","kind":"financial","title":"Supplement on top of unemployment benefit for each day a white-collar employee does not work under art. 77/4: amount set by the collective agreement or company plan, at least equal to the comparator supplement, and at least EUR 5 a day where no collective agreement fixes it, unless the Commission granted a derogation","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-2844a3f9a986b4692d4b41ee","quote":"(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Employer applying the white-collar economic suspension scheme of art. 77/4.","evidenceIds":["e1"]},"action":{"text":"Pays the employee a supplement on top of the unemployment benefit for every day not worked under art. 77/4 (§ 7, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"The amount is set by the collective agreement concluded under the Act of 5 December 1968 or by the company plan of section 1 (art. 77/1) (§ 7, third paragraph).","evidenceIds":["e8","e9"]},{"text":"The supplement is at least equivalent to the supplement granted to the same employer's manual workers who receive unemployment benefits for suspension under art. 51 (economic unemployment of manual workers); failing such manual workers, to the supplement of the collective agreement of the joint body the employer would fall under if it employed manual workers; failing such an agreement, to the minimum amount set by or under art. 51 (§ 7, fourth paragraph).","evidenceIds":["e2","e10","e11"]}],"exceptions":[{"text":"A collective agreement made generally binding by the King may charge the payment of the supplement to the subsistence-security fund instead of the employer (§ 7, second paragraph).","evidenceIds":["e4"]},{"text":"The EUR 5 minimum does not apply where the 'Company plans' Commission of art. 77/1, § 3 granted a derogation under art. 77/1, § 6 (conditions and the EUR 2 floor in lk-1120c6a4-ad18-41d1-8c4e-78cfacd00fef).","evidenceIds":["e13"]}],"timing":[{"text":"§ 7 in its current wording in force since 1 January 2012 (art. 77/4 inserted by art. 21 of the Act of 12 April 2011).","evidenceIds":["e14"]},{"text":"Not in force on the archived text: the sixth paragraph of § 7 (at least double the minimum for each unemployment day on which the employee had no right to training under the art. 77/8 training plan) and art. 77/8 itself were inserted by the Act of 27 December 2012 with entry into force 'onbepaald' (undetermined). They are not part of the operative rule of this record; their commencement instrument was not found.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"Minimum EUR 5 per day not worked under this chapter wherever no collective agreement as referred to in the third paragraph fixes the amount, so also where the amount rests only on a company plan, unless the Commission granted an art. 77/1, § 6 derogation (§ 7, fifth paragraph).","evidenceIds":["e3","e12"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 77/4, § 7 (and art. 77/8 for the not-in-force sixth paragraph). Applicable sector or company supplements (e.g. PC 200 or the agreements of the joint body for manual workers) were not read. This supplement is separate from the supplement of art. 29 of the Act (lk-ac81ed72-edfd-432d-9177-a8d669016410), which art. 29 grants 'onverminderd' (without prejudice to) the art. 77/4, § 7 supplement; the two are not conflated here.","No later amendment of § 7 than the Act of 27 December 2012 appears in the archived consolidated text (updated to 15 June 2026). No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: an earlier GPT-6.2 review (gpt62-pr328-review-20261215) and the blind Opus reviews of package lp-f865967f4651dfbbe0842294 found that the EUR 5 trigger was stated as absence of 'an agreement or plan' instead of absence of a collective agreement, that the comparator was 'manual workers on temporary unemployment' instead of art. 51 economic unemployment, that the not-in-force doubling rule stood among the operative quantities, and that the art. 29 supplement was not distinguished. Conditions now quote § 7, third and fourth paragraphs; the EUR 5 quantity states its trigger and the art. 77/1, § 6 derogation; the doubling rule moved to timing as not in force; the art. 29 supplement is cross-referenced as separate."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-01","evidenceIds":["e14"],"note":"Art. 77/4, § 7, of the Act of 3 July 1978 was inserted by art. 21 of the Act of 12 April 2011, in force 1 January 2012, and the parts stated show no later amendment in the archived text. The sixth paragraph (double supplement) has an undetermined start and is stated in the record as not in force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2

- inputSha256: `cc500f3caba0a471feb293d0141d1688297c927cfba0a02b8a6f958a81d81b9a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), rva-infoblad-e21-construction-economic/p-f5d704cd7d3c28466829bd67 (context), rva-infoblad-e21-construction-economic/p-a72719a96ed494a959daa741 (cited), rva-infoblad-e21-construction-economic/p-849ce54bc54a0f3f69f90fb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2","kind":"financial","title":"Act of 3 July 1978 art. 29: additional allowance of EUR 5 (amount linked to the pivot index of 1 January 2024) per day covered by a temporary-unemployment benefit, except for force majeure, from the first day where the monthly wage does not exceed the threshold (EUR 4,000 in the Act, adjusted yearly under art. 131) and otherwise from the 27th day in the same year with the same employer (construction; RVA E21 amounts marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht,"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt,"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51,"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht."},{"id":"e17","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"bijkomende toeslag van 5,20 euro per dag (geïndexeerde bedrag, geldig vanaf 1 februari 2025) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering:"},{"id":"e18","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"indien het bruto maandloon van uw arbeiders niet hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;"},{"id":"e19","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"indien het bruto maandloon van uw arbeiders hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht."},{"id":"e20","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"U moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e21","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"(*) Uitzondering: u moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor uw arbeiders een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag."}],"actor":{"text":"Every worker (manual or white-collar, in any sector, including construction) whose employment contract is suspended and who is entitled to temporary-unemployment benefits, except where the suspension is for force majeure; and the worker's employer.","evidenceIds":["e1"]},"action":{"text":"The worker is entitled to an additional allowance of EUR 5 for each day covered by a temporary-unemployment benefit, on top of the statutory or agreed supplements of art. 51 § 8 and art. 77/4 § 7; the employer pays it unless a generally binding collective agreement charges it to the subsistence security fund (art. 29, first and third paragraphs). E21 states the same for construction workers.","evidenceIds":["e1","e2","e6","e11","e17","e20"]},"conditions":[{"text":"From the first day if the monthly wage does not exceed the threshold; if it exceeds the threshold, once the worker has more than 26 days of temporary unemployment in the same year with the same employer, for each covered day from the 27th day, days of temporary unemployment for force majeure not counted (art. 29, first paragraph). E21 states the same, with 'calendar year'.","evidenceIds":["e2","e3","e4","e18","e19"]}],"exceptions":[{"text":"Not due by the employer where the worker benefits from a collective agreement guaranteeing, in temporary unemployment, a percentage of the wage that gives at least the amount due under the first paragraph (art. 29, fourth paragraph). E21 states the same exception.","evidenceIds":["e7","e21"]},{"text":"Not due by the employer where a generally binding collective agreement charges it to the subsistence security fund (art. 29, third paragraph). For PC 124 no archived generally binding agreement was found that does so: the PC 124 agreement of 5 February 2026 (generally binding by royal decree of 22 October 2026) organises the art. 51 § 8 supplement and does not mention art. 29.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 29 was inserted by the Act of 5 November 2023 (art. 21) and amended by the Act of 22 December 2023 (arts. 100 and 101), all in force 1 January 2024; its inclusion in the yearly wage adjustment of art. 131 is in force from the same date.","evidenceIds":["e8","e9","e10","e15"]}],"quantities":[{"text":"Allowance: EUR 5 a day, linked to the pivot index in force on 1 January 2024 and raised or lowered under the Act of 2 August 1971 (art. 29, second paragraph). Guidance only (E21): EUR 5.20 a day as the indexed amount from 1 February 2025; the indexed amount at a later date is in no archived text and stays unknown.","evidenceIds":["e2","e5","e17"]},{"text":"Wage threshold: EUR 4,000 a month in the Act; art. 131 adjusts the wage amounts of art. 29 every year to the index of conventional wages for employees of the third quarter, the new amounts being published in the Gazette and taking effect on 1 January of the following year. The published amounts are not archived. Guidance only: E21 uses EUR 4,155 (the leaflet of 18 March 2025, so the 2025 amount) and the FPS Employment notice gives EUR 4,284 from 1 January 2026. How art. 131's 1985 base-index formula is applied to an amount introduced in 2024 is not stated in the Act.","evidenceIds":["e2","e3","e12","e13","e14","e18","e16"]}],"limitations":["Binding texts read: arts. 29 and 131 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026); the PC 124 agreement of 5 February 2026 as annexed to the royal decree of 22 October 2026 was searched for art. 29 and the allowance without result; an empty search does not prove that no other generally binding agreement charges it to a fund.","Guidance sources: RVA/ONEM employer leaflet E21 (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025) and the FPS Employment notice of 24 November 2025 on the wage amounts from 1 January 2026 (fod-waso-employment-contracts-amounts-2026-01-01, INSTRUCTION). Neither is law; the threshold and amount a company applies for a given date must come from the published indexed amounts, which stay unknown here.","Related record: lk-82b067c1-a315-410e-8251-29fd9f09288d (RVA T66 guidance with the same Act provisions); the art. 51 § 8 supplement in PC 124 is in lk-829a947b-1d97-4472-94db-ac9edd53818f.","For Flie: supplements are payroll items; Flie can at most count temporary-unemployment days per category as unvalidated company data.","LR5 improvement 2026-12-16: created by splitting lk-86a57bd3-b162-4802-890d-6788f9fc1cbd after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states art. 29 on the binding text, with the threshold's yearly adjustment under art. 131 and the leaflet's indexed figures as guidance only.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-86a57bd3-b162-4802-890d-6788f9fc1cbd","evidenceIds":["e17","e18","e19","e20","e21"],"note":"Atomic successor: the art. 29 additional allowance (the original's evidence e3 to e7), rebuilt on arts. 29 and 131."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e16","e8","e9","e10","e15"],"note":"The record states the wage threshold of EUR 4,284, which the FPS Employment notice (guidance) gives from 1 January 2026; that is the latest start among the parts stated. Art. 29 of the Act of 3 July 1978 itself applies from 1 January 2024, with lower thresholds in 2024 and 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. Art. 131 of the Act adjusts the threshold each 1 January, so the 2026 figure of EUR 4,284 holds until 31 December 2026; the 2027 figure is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-23bf0453-8653-4058-b393-280b2ea1fd70

- inputSha256: `ed354d6489531b84ad19a6de7ca8a8105cd9bc2b8b6ffc9254f38cef6137b6b3`
- dependencyDigests: `{"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7": "5961d8f3faea93c6b3593bf43f93c955724df7e4771247a6a014ed94b371ba95", "lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42": "952833730e1ef442e58c5f84c0ac86f8250b6854c31d97600e2b68d93d46fe81", "lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe": "75e9d9e0fb5c7941ea6fa9b9ed3c6b4f40ae1c07d17ee7ef2646deeab86e1f06", "lk-e0ee7ef8-7827-41a5-baa3-666cf6022180": "6cfcd38dedb71d27fdc336c2c668b175d4e88b67c6f3ddc116fa287f796a7266"}`
- passages: employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (cited), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (cited), employment-contracts-act-1978/p-f63bd577f538984da202973d (context), employment-contracts-act-1978/p-b626b711710a1c2f2d0d2670 (cited), employment-contracts-act-1978/p-ebcc86185fdf1645bbd7ddd7 (context), employment-contracts-act-1978/p-54af684b8b726a4b28a82c59 (cited), employment-contracts-act-1978/p-d2283e975524e2307e200a4a (context), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context), employment-contracts-act-1978/p-3a219d4181e6e7494907924a (cited), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (context), employment-contracts-act-1978/p-8858110aa775d2c61cb167d5 (context), employment-contracts-act-1978/p-ec8dff3b18adb7a8e4c803ab (cited), employment-contracts-act-1978/p-2844a3f9a986b4692d4b41ee (context), employment-contracts-act-1978/p-686e0d4654cc8d01c4c7e3dc (cited), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"authorityType":"LEGISLATION","id":"lk-23bf0453-8653-4058-b393-280b2ea1fd70","kind":"obligation","title":"White-collar economic suspension or partial work (undertakings in difficulty; Act of 3 July 1978, art. 77/4, §§ 1 and 4): seven days' posted or individual notice and same-day electronic communication of the notice to the RVA, repeated whenever the suspension days are increased or partial work becomes full suspension","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-b626b711710a1c2f2d0d2670","quote":"De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5effa6e734fa5c29ae711643","quote":"Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-ec8dff3b18adb7a8e4c803ab","quote":"Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-686e0d4654cc8d01c4c7e3dc","quote":"De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s."},{"id":"e19","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"77/4, � 1, vijfde lid, en � 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomit� van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-1ea0384af18cd8360f326108","quote":"(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-54af684b8b726a4b28a82c59","quote":"voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst."},{"id":"e26","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"Employer within the scope of the Act of 5 December 1968 whose undertaking is in difficulty (art. 77/1, § 4) and is bound by a collective agreement or approved company plan under art. 77/1, § 2, and that applies economic suspension or partial work to white-collar employees under art. 77/4.","evidenceIds":["e18","e10","e9","e1"]},"action":{"text":"Gives notice by posting in the premises, or by individual written notice to each employee concerned, and sends the notice to the RVA electronically on the same day; repeats the § 1 formalities whenever the number of suspension days is increased or partial work becomes full suspension.","evidenceIds":["e2","e4","e5","e6"]},"conditions":[{"text":"Lack of work for economic causes; full suspension or partial work with at least two working days a week.","evidenceIds":["e1"]},{"text":"Scope: the chapter of arts. 77/1 to 77/8 applies to white-collar employees and employers within the scope of the Act of 5 December 1968, and only to undertakings in difficulty (art. 77/1, § 4) bound by (1°) a sector collective agreement concluded in the joint committee and filed, or, failing one: (2°) where there is a union delegation, a company-level collective agreement, or, if two weeks of negotiation started by formal invitation of the union delegation bring no result, a company plan approved under art. 77/1, § 3; (3°) where there is no union delegation, a company plan approved under § 3; or (4°) where there is no union delegation, a collective agreement (art. 77/1, § 2; art. 77/2). An employer that does not meet these conditions cannot suspend white-collar contracts under art. 77/4 by giving this notice.","evidenceIds":["e18","e10","e23","e24","e25","e9"]},{"text":"Prior filing: at least fourteen days before art. 77/4 can be applied, the employer sends by registered letter to the RVA unemployment office the form proving the art. 77/1 conditions (art. 77/3). This is a separate prior filing, not the seven-day notice.","evidenceIds":["e11"]},{"text":"Posted notice states the employees concerned (name, first names, municipality of residence), number and dates of suspension days per employee, start and end dates, and the employer's commitment to comply with art. 30quinquies, second paragraph (the lack of work must be independent of the employer's will, which it is not where the employer outsources to third parties the work the suspended employees would normally do); an individual notice states items 2°, 3° and 4°, not the identification of item 1°.","evidenceIds":["e7","e3","e8","e12","e13","e14"]},{"text":"Each notice covers one or more whole calendar weeks (art. 77/7, second paragraph).","evidenceIds":["e16"]},{"text":"Channel of the RVA communication: the electronic address and RVA form under art. 2 of the royal decree of 14 November 2011, which names art. 77/4, § 1, fifth paragraph; a registered letter (or fax) may replace it in the cases of art. 3 of that decree.","evidenceIds":["e5","e19","e20"]},{"text":"Suspension under art. 77/4 is possible only once the employee has been granted all full catch-up rest days due (art. 77/5, § 1).","evidenceIds":["e17"]}],"timing":[{"text":"At least seven days in advance, the day of posting or notice not included.","evidenceIds":["e2","e4"]},{"text":"Electronic communication to the RVA on the day of posting or individual notice.","evidenceIds":["e5"]},{"text":"Art. 77/4 in force since 1 January 2012 (Act of 12 April 2011); the art. 30quinquies commitment (item 4°) since 15 February 2018 (Act of 15 January 2018).","evidenceIds":["e21","e22","e12"]}],"quantities":[{"text":"Full suspension and partial work only within the periods of the collective agreement or company plan, and at most sixteen and twenty-six calendar weeks per calendar year respectively (art. 77/7).","evidenceIds":["e15"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 77/4 §§ 1 and 4, read with arts. 77/1 to 77/3, 77/5 and 77/7 and art. 30quinquies in the archived consolidated Act. The posted notice contains personal data of employees; Flie should not publish it beyond what the law requires. The combination rule of art. 77/7 (two weeks of partial work equal one week of full suspension), art. 77/5, § 2 (postponement while average working time is exceeded) and the sanctions of art. 77/4, § 6 (record lk-e723b887) are in their own records.","The RVA form, its instructions and the content of the applicable collective agreement or company plan are not archived here (unknown). No executable rule; empty collections do not imply absence.","Consequence: an employer that does not comply with the § 1 notice formalities owes the white-collar employee normal wages for seven days from the first day of actual suspension (art. 77/4, § 6, first paragraph; held with the other wage sanctions in lk-e723b887-29ed-403b-a23e-b5db1349fd5f). The same-day communication of the economic causes to the works council or union delegation (§ 2) is held in lk-68e8d040-21b7-464c-b9c0-e6c40f7a9f58; the monthly report of the first actual day of suspension (§ 1/1) in lk-d3ce7f2e-784b-4c65-9126-5a303469df53. Amendments to the Act of 3 July 1978 after the archived Justel consolidation were not checked.","History: the LR5 improvements of 16 December 2026 recorded in lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802 (scope and prerequisites added after blind Opus reviews run-lr5-opus-w14-2980-a and -b and GPT-6.2 review gpt62-pr328-review-20261215; DEPENDS_ON retargeted to lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe and the art. 77/1, § 2 cascade restated) are carried over unchanged.","LR5 improvement 2026-12-16: split from lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined the art. 77/4, § 1 notice and RVA communication with the separate § 2 communication of the economic causes to the works council or union delegation (different paragraph, addressee and content; the normal-wage sanction of § 6, first paragraph attaches only to the § 1 notice formalities and § 4 repeats only § 1); review -fb passed the record. This record holds only the § 1 notice and RVA communication and the § 4 repeat duty. Quotations re-checked against the archived Justel text of art. 77/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802","evidenceIds":["e2","e5"],"note":"Atomic successor: art. 77/4, § 1 notice and same-day RVA communication, with the § 4 repeat duty."},{"type":"DEPENDS_ON","target":"lk-d6e95897-1f31-42c3-99bd-bbf5ae561dfe","evidenceIds":["e9","e10"],"note":"Arts. 77/1, §§ 1-2 and 77/2: the regime is available only to undertakings in difficulty bound by one of the instruments of the art. 77/1, § 2 cascade (target record)."},{"type":"DEPENDS_ON","target":"lk-e0ee7ef8-7827-41a5-baa3-666cf6022180","evidenceIds":["e11"],"note":"Art. 77/3: registered notice to the RVA at least fourteen days before art. 77/4 can be applied (target record)."},{"type":"DEPENDS_ON","target":"lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42","evidenceIds":["e15","e16"],"note":"Art. 77/7: periods, caps and whole-calendar-week notices (target record)."},{"type":"DEPENDS_ON","target":"lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7","evidenceIds":["e17"],"note":"Art. 77/5: suspension only after full catch-up rest days are granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e22","e21","e26"],"note":"Art. 77/4, § 1, of the Act of 3 July 1978: the commitment in item 4 comes from art. 10 of the Act of 15 January 2018, in force 15 February 2018. That is the latest start among the parts stated. The rest of art. 77/4 applies from 1 January 2012 and the RVA channel names it from 1 August 2016. The criteria of art. 77/1, § 4, to which the record only refers, changed later (last on 3 December 2023)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3a59ab79-4eb5-4a28-91fa-f130da600156

- inputSha256: `f0401f751b9dce1fa6146d6f89c0660c15c216c15701ca217eb121ccaf7b4909`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (context), employment-contracts-act-1978/p-5effa6e734fa5c29ae711643 (context), employment-contracts-act-1978/p-1821d77703706ca86a182768 (cited), employment-contracts-act-1978/p-1ea0384af18cd8360f326108 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (cited), rva-communications-royal-decree-2011/p-0eddaaf67c2a9466f937f0ee (context), rva-communications-royal-decree-2011/p-fee328b92d7c5a5035965fb8 (context), rva-communications-royal-decree-2011/p-b1bfffb7a7b5e088efa6abf5 (cited), rva-communications-royal-decree-2011/p-3a3dbcd594f92ad947f4fee2 (context), socialsecurity-temporary-unemployment-application-about/p-416eebb3c2f5bf7d4e103543 (context), socialsecurity-temporary-unemployment-application-about/p-176c5ce6ad8e789febd0358c (cited), socialsecurity-temporary-unemployment-application-about/p-3b1e199092d29a1b4b1fdea4 (context), rva-temporary-unemployment-electronic-communication/p-eafef34c59b4076e9712c491 (cited), rva-temporary-unemployment-electronic-communication/p-7a4cc34a52d574f644e79f51 (cited), rva-temporary-unemployment-electronic-communication/p-96d91d7f23590f907fd8068e (context), rva-temporary-unemployment-electronic-communication/p-5a1e5dc2b3996a89d0b84e31 (context), rva-temporary-unemployment-electronic-communication/p-9b28b09a7b7649dae4b80ae2 (cited), rva-temporary-unemployment-electronic-communication/p-6dd9e315468013acf0b11661 (context), rva-temporary-unemployment-electronic-communication/p-4fc6a66836e3d7c504111b6f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a59ab79-4eb5-4a28-91fa-f130da600156","kind":"obligation","title":"Act of 3 July 1978, arts. 49, 50, 51 and 77/4: temporary-unemployment communications to the RVA are made electronically; registered letter or fax only in the three cases of art. 3 of the royal decree of 14 November 2011; portal and RVA pages (guidance) on the online service and batch channel","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-1821d77703706ca86a182768","quote":"De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening"},{"id":"e10","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer"},{"id":"e11","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :"},{"id":"e12","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is."},{"id":"e14","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht."},{"id":"e15","sourceId":"rva-communications-royal-decree-2011","passageId":"p-4898a6b9595ce88a1bdb7642","quote":"wordt een faxbericht gelijkgesteld met een ter post aangetekende brief."},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-b1bfffb7a7b5e088efa6abf5","quote":"wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit."},{"id":"e17","sourceId":"socialsecurity-temporary-unemployment-application-about","passageId":"p-176c5ce6ad8e789febd0358c","quote":"Les communications chômage temporaire doivent obligatoirement être envoyées électroniquement, via le service en ligne sur ce site portail ou via le canal batch."},{"id":"e18","sourceId":"socialsecurity-temporary-unemployment-application-about","passageId":"p-176c5ce6ad8e789febd0358c","quote":"sont immédiatement enregistrées et restent disponibles pour consultation, modification et annulation."},{"id":"e19","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-7a4cc34a52d574f644e79f51","quote":"Mededelingen tijdelijke werkloosheid aan de RVA moeten elektronisch gebeuren1, behalve als u zich in een van de situaties bevindt waarvoor een uitzondering geldt op het principe van de verplichte elektronische mededeling"},{"id":"e20","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-9b28b09a7b7649dae4b80ae2","quote":"In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:"},{"id":"e21","sourceId":"rva-temporary-unemployment-electronic-communication","passageId":"p-eafef34c59b4076e9712c491","quote":"Laatste update : 20.09.2024"},{"id":"e22","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>"}],"actor":{"text":"The employer that must make a communication to the National Employment Office (RVA) about a suspension under art. 49 (technical disruption), art. 50 (bad weather), art. 51 (economic reasons, manual workers) or art. 77/4 (economic reasons, white-collar workers) of the Act of 3 July 1978.","evidenceIds":["e1","e4","e5","e9"]},"action":{"text":"Makes the communication electronically: the technical-disruption communications of art. 49, § 1, and the monthly first-day communication of art. 49, § 2; the monthly bad-weather communication of art. 50; the communication of the posting or individual notice under art. 51, §§ 1 and 2, and the monthly first-day communication of art. 51, § 3quater; and the corresponding communications under art. 77/4, § 1 and § 1/1. The royal decree of 14 November 2011 sets the electronic address, form and receipt.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Guidance (social security portal, INSTRUCTION, not law): the communications are sent through the portal's online service 'Chômage temporaire' or the batch channel, and the data are recorded centrally and remain available for consultation, modification and cancellation.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"Under art. 3 of the royal decree of 14 November 2011, the electronic communication may be replaced by a registered letter to the RVA unemployment office of the place where the undertaking is established (a fax counts as one) in three cases: the first communication following a suspension (communications sent outside the preceding 24 months, and those made under case 2, are not counted); a period of exemption granted by the office director for 24 months to an employer without the necessary computer means; technical problems proved in the letter (record lk-c7485b53-e114-4f85-a32a-6d1af727f898).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"Transitional rule: for case 1, communications sent before the decree entered into force (30 November 2011) are not taken into account (art. 6, second paragraph).","evidenceIds":["e16"]},{"text":"Guidance (RVA employer page E53, last update 20 September 2024; not law): the RVA states the same three registered-letter cases; the portal page states that electronic communication is mandatory without mentioning them, and E53 does not mention fax.","evidenceIds":["e19","e20","e21"]}],"limitations":["Act of 3 July 1978 read in the archived Justel consolidation (employment-contracts-act-1978, text updated to 15 June 2026); section signs are damaged in the extraction, so quotes stop before them.","Royal decree of 14 November 2011 read in the archived Justel consolidation (rva-communications-royal-decree-2011, text updated to 20 July 2016); later amendments not verified.","Social security portal page 'À propos du chômage temporaire' (socialsecurity-temporary-unemployment-application-about, French, archived; INSTRUCTION, not law); its publication date and currency were not verified.","Strike and lock-out communications are governed by art. 137, § 6, of the royal decree of 25 November 1991 (record lk-31b53224-4e16-44ab-814a-8850dc38f90f); cancellation and modification periods are in records lk-d6a44ed3-1936-40d0-b681-4ada2c11469c and lk-a3e51b24-cacf-4659-b7e9-165b6764bf76.","Not in force: the sentences of arts. 49, § 2, 50 and 51, § 3quater, requiring an indication of a training plan under art. 51ter have an undetermined entry into force ('onbepaald').","For Flie: Flie does not send these communications; it could prepare day lists for the payroll provider or the employer.","LR5 improvement 2026-12-16: split from the compound record lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2, which two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b, package lp-209801bc84507e1f2521203b) found bundled separate rules (channel, cancellation and modification periods per communication type, start-date bar, strike and agency-worker communications) led by portal guidance although the binding texts are archived; this record holds one of them. Quotations re-checked against the archived texts; the original keeps its text and history. This record: the electronic channel (the Act leads; art. 3 of the decree as exception; portal and E53 as guidance).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-63945f78-47ed-4a7e-9ada-9d76aeb107b2","evidenceIds":["e4"],"note":"Atomic successor: the electronic channel for temporary-unemployment communications, with the registered-letter cases."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-08-01","evidenceIds":["e22"],"note":"Art. 2 of the Royal Decree of 14 November 2011 names art. 77/4 and art. 51, § 3quater, only since art. 5 of the Royal Decree of 12 July 2016, in force 1 August 2016. That is the latest start among the binding parts stated. The electronic duties in the Act of 3 July 1978 are older (1 October 2011 and 1 October 2012). The RVA page cited as guidance is the version of 20 September 2024; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-efe935064f27b5645e6c4abc (cited by lk-df0a6604-138b-4fbf-a41b-a28bf468b24a, lk-70f18cd8-da87-47a4-8275-6c86bba0512d)

```text
Art. XII.15.[1 � 1. Aan elke wettelijke of reglementaire vormvereiste voor de totstandkoming van contracten langs elektronische weg is voldaan wanneer de functionele kwaliteiten van deze vereiste zijn gevrijwaard.
� 2. Voor de toepassing van � 1, moet in overweging worden genomen dat :
- [3 aan de vereiste van een geschrift is voldaan door een geheel van alfabetische tekens of van enige andere verstaanbare tekens aangebracht op een drager die de mogelijkheid biedt toegang ertoe te hebben gedurende een periode die is afgestemd op het doel waarvoor de informatie kan dienen en waarbij de integriteit ervan wordt beschermd, welke ook de drager en de transmissiemogelijkheden zijn;]3
- aan de uitdrukkelijke of stilzwijgende vereiste van een handtekening is voldaan wanneer deze laatste beantwoordt aan de voorwaarden van [3 ofwel artikel 3.10. van verordening 910/2014]3, [2 ofwel van artikel 3.12. van verordening 910/2014]2;
- aan de vereiste van een geschreven vermelding van degene die zich verbindt, kan worden voldaan door om het even welk proc�d� dat waarborgt dat de vermelding effectief uitgaat van deze laatste.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2015-10-26/06, art. 46, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2018-09-20/14, art. 10, 067; Inwerkingtreding : 20-10-2018>
```

### economic-law-code-2013 p-d18bd77c288a51ce7263d90d (cited by lk-df0a6604-138b-4fbf-a41b-a28bf468b24a, lk-70f18cd8-da87-47a4-8275-6c86bba0512d)

```text
Art. XII.16.[1 [2 Op voorwaarde dat ze het bestaan van praktische belemmeringen vaststellen voor het vervullen van een wettelijke of reglementaire vormvereiste in het kader van de totstandkoming van een contract langs elektronische weg, kunnen de bevoegde hoven en rechtbanken het artikel XII.15 niet toepassen]2 op de contracten die tot ��n van de volgende categorie�n behoren :
1� contracten die rechten doen ontstaan of overdragen ten aanzien van onroerende zaken, met uitzondering van huurrechten;
2� contracten waarvoor de wet de tussenkomst voorschrijft van de rechtbank, de autoriteit of de beroepsgroep die een publieke taak uitoefent;
3� contracten voor persoonlijke en zakelijke zekerheden welke gesteld worden door personen die handelen voor doeleinden buiten hun handels- of beroepsactiviteit;
4� contracten die onder het familierecht of het erfrecht vallen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2018-09-20/14, art. 9, 067; Inwerkingtreding : 20-10-2018>
Hoofdstuk 6. - [1 Aansprakelijkheid van dienstverleners die als tussenpersoon optreden]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 1.
<Opgeheven bij W 2024-04-21/06, art. 3, 132; Inwerkingtreding : 25-05-2024>
```

### economic-law-code-2013 p-ebaa3251de1096e1036275b4 (context by lk-df0a6604-138b-4fbf-a41b-a28bf468b24a)

```text
Art. XII.17.
<Opgeheven bij W 2024-04-21/06, art. 3, 132; Inwerkingtreding : 25-05-2024>
Afdeling 2.
<Opgeheven bij W 2024-04-21/06, art. 3, 132; Inwerkingtreding : 25-05-2024>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-a6b668e6e5f1c4a9e0eb9c6c (cited by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
Art. VII.91.[1 [3 � 1.]3 [3 In het geval van een krediet in de vorm van uitstel van betaling voor specifieke goederen of diensten of van een gelieerde kredietovereenkomst krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, waarbij, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, de verplichtingen uitwerking krijgen vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en ophouden te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de kredietgever de identiteit van de verkoper of de dienstverlener niet kent op het moment van het sluiten van de kredietovereenkomst.]3
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
[3 � 2. Paragraaf 1 is niet van toepassing op het gedeelte van het kredietbedrag dat aangewend wordt om het door de verkoper of dienstverlener gevraagde voorschot te financieren.]3
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2026-07-20/06, art. 31, 149; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-1daea3baccd194a1cfea31db (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
Art. VII.92.[1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
Elk verweermiddel kan ten opzichte van de kredietgever slechts worden ingeroepen op voorwaarde dat :
1� [2 de consument bij een aangetekende zending, de verkoper van het goed of de dienstverlener met het oog op de uitvoering van de overeenkomst in gebreke heeft gesteld, zonder dat hij genoegdoening heeft verkregen binnen een termijn van een maand vanaf de datum van verzending;]2
2� de consument de kredietgever op de hoogte heeft gesteld dat wanneer hij van de verkoper van het goed of van de dienstverlener geen genoegdoening heeft bekomen overeenkomstig het punt 1�, hij de nog verschuldigde betalingen op een geblokkeerde rekening zal storten. De Koning kan de regels voor de opening en de werking van de rekening vastleggen.
De intrest opgebracht door het in deposito gegeven bedrag wordt gekapitaliseerd.
Door het enkele feit van het deposito verkrijgt de kredietgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen door de consument een voorrecht op het tegoed van de rekening.
Over het in deposito gegeven bedrag kan niet worden beschikt dan ten bate van de ene of de andere partij, mits ofwel een schriftelijke overeenkomst, gesloten nadat het bedrag op de voorvermelde rekening werd geblokkeerd, ofwel een voor eensluidend verklaard afschrift van de uitgifte van een rechterlijke beslissing wordt voorgelegd. Die beslissing is uitvoerbaar bij voorraad niettengestaande verzet of hoger beroep en zonder borgtocht, noch kantonnement.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
(2)<W 2016-04-22/01, art. 13, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (cited by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-25498c98262ae67e9dca778e (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
Elk verweermiddel kan ten opzichte van de kredietgever slechts worden ingeroepen op voorwaarde dat :
1� de consument bij een aangetekende zending, de verkoper van het goed of de dienstverlener met het oog op de uitvoering van de overeenkomst in gebreke heeft gesteld, zonder dat hij genoegdoening heeft verkregen binnen een termijn van een maand vanaf de datum van verzending;
2� de consument de kredietgever op de hoogte heeft gesteld dat wanneer hij van de verkoper van het goed of van de dienstverlener geen genoegdoening heeft bekomen overeenkomstig de bepaling onder 1�, hij de nog verschuldigde betalingen op een geblokkeerde rekening zal storten. De Koning kan de regels voor de opening en de werking van de rekening vastleggen.
De intrest opgebracht door het in deposito gegeven bedrag wordt gekapitaliseerd.
Door het enkele feit van het deposito verkrijgt de kredietgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen door de consument een voorrecht op het tegoed van de rekening.
Over het in deposito gegeven bedrag kan niet worden beschikt dan ten bate van de ene of de andere partij, mits ofwel een schriftelijke overeenkomst, gesloten nadat het bedrag op de voorvermelde rekening werd geblokkeerd, ofwel een voor eensluidend verklaard afschrift van de uitgifte van een rechterlijke beslissing wordt voorgelegd. Die beslissing is uitvoerbaar bij voorraad niettegenstaande verzet of hoger beroep en zonder borgtocht, noch kantonnement.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/7.[1 Wanneer de kredietovereenkomst op afstand het gefinancierde goed, verkocht op afstand, vermeldt of wanneer het kredietbedrag of het opgenomen bedrag rechtstreeks door de kredietgever aan de verkoper op afstand wordt gestort, kan de levering van het goed, in afwijking van de artikelen VII.139, eerste lid, en VII.147/3, plaats vinden voor het sluiten van de kredietovereenkomst in zoverre [2 de consument]2 te gelegener tijd voor de levering, beschikt over de contractvoorwaarden en de informatie bedoeld in artikel VI. 57, � 1.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 16, 065; Inwerkingtreding : 15-09-2018>
Onderafdeling 3. - [1 Maximale kosten en terugbetalingstermijnen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/8. [1 De bepalingen van deze onderafdeling hebben enkel betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/9. [1 � 1. De Koning bepaalt de methode tot vaststelling en, in voorkomend geval, tot aanpassing van de maximale jaarlijkse kostenpercentages. Hij bepaalt het maximale jaarlijkse kostenpercentage in functie van de soort, het bedrag en eventueel, de duur van het krediet.
� 2. Wanneer de berekening van het jaarlijkse kostenpercentage het gebruik van veronderstellingen noodzaakt, kan de Koning eveneens, overeenkomstig de bepalingen bedoeld in � 1, de maximale kredietkosten bepalen zoals onder meer de maximale debetrentevoet en, in voorkomend geval, de maximale terugkerende kosten en de maximale niet-terugkerende kosten bij een kredietopening.
```

### economic-law-code-2013 p-ce55c19e1b79ba830f83358c (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
53� [6 hypothecaire zekerheid : een zekerheid die de volgende vormen kan aannemen :
a) een hypotheek of een voorrecht op onroerend goed of de inpandgeving van een op dezelfde wijze gewaarborgde schuldvordering, of
b) de indeplaatsstelling van ��n of meer derde personen in de rechten van een schuldeiser die bevoorrecht is op een onroerend goed, of
c) het krediet bedongen met het recht een hypothecaire waarborg te eisen, zelfs indien dit recht in een afzonderlijke akte bedongen is, of
d) het garantiekrediet waarbij aan de borg of garant een hypothecaire waarborg wordt toegekend;]6
[6 53/1� hypothecair krediet met een onroerende bestemming : de kredietovereenkomst gewaarborgd door een recht op voor bewoning bestemde onroerende goederen of een hypothecaire zekerheid die bestemd is voor de financiering van het verwerven of behouden van onroerende zakelijke rechten en de ermee verband houdende kosten en belastingen, of de herfinanciering van een dergelijke kredietovereenkomst.
Wordt eveneens beschouwd als een hypothecair krediet met een onroerende bestemming :
a) de kredietovereenkomst niet gewaarborgd door een hypothecaire zekerheid bestemd voor de financiering van het verwerven of behouden van onroerende zakelijke rechten, met uitzondering van de renovatie van een onroerend goed;
b) de kredietovereenkomst bestemd voor het verwerven of behouden van een [17 schip dat als woonboot is ingericht of zal worden ingericht. Een woonboot is een schip of een drijvend vast tuig dat voor bewoning is ingericht en dat permanent is aangemeerd met een vergunning of concessie voor het gebruik van een aanmeerplaats]17;]6
[6 53/2� hypothecair krediet met een roerende bestemming : de kredietovereenkomst gewaarborgd door een recht op voor bewoning bestemde onroerende goederen of een hypothecaire zekerheid die niet bestemd is voor de financiering van het verwerven of behouden van onroerende zakelijke rechten en de ermee verband houdende kosten en belastingen, of de herfinanciering van een dergelijke kredietovereenkomst;]6
[6 53/3� hypothecair krediet : krediet dat zowel een hypothecair krediet met een roerende als een onroerende bestemming kan uitmaken;]6
54� consumentenkrediet : het krediet dat, ongeacht de benaming of de vorm, wordt verstrekt aan een consument en dat geen hypothecair krediet uitmaakt;
55� schuldbemiddeling : de dienstverlening, met uitsluiting van het sluiten van een kredietovereenkomst, met het oog op het totstandbrengen van een regeling omtrent de wijze van betaling van de schuldenlast die geheel of ten dele uit een of meer kredietovereenkomsten voortvloeit;
56� verwerking van gegevens : de verwerking van persoonsgegevens omschreven in artikel 1, � 2, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
57� bestand : het bestand, omschreven in artikel 1, � 3, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
58� verantwoordelijke voor de verwerking : de verantwoordelijke voor de verwerking omschreven in artikel 1, � 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
59� vestiging van de kredietgever of van de kredietbemiddelaar : de plaatsen waar hij gewoonlijk zijn bedrijf uitoefent of de vestiging van een andere kredietgever of kredietbemiddelaar;
60� kapitaal : de schuld in hoofdsom die het voorwerp uitmaakt van de kredietovereenkomst.
Voor de geoorloofde debetstanden op een rekening en de overschrijdingen zonder regeling voor gespreide terugbetaling van de hoofdsom : het door de consument opgenomen bedrag, vermeerderd met de vervallen debetintresten en, in het geval van eenvoudige betalingsachterstand zoals bedoeld in artikel VII.106, � 2, vervallen nalatigheidsinteresten op het bedrag van de overschrijding;
61� aflossing van het kapitaal : de wijze van terugbetaling van het kapitaal waarbij de consument zich verbindt tijdens de looptijd van het krediet stortingen te doen die het kapitaal onmiddellijk met de overeenkomstige som verminderen;
```

### economic-law-code-2013 p-6757d883432a27db05c105c9 (cited by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
62� wedersamenstelling van kapitaal : de wijze van terugbetaling van het kapitaal waarbij de consument de verbintenis aangaat om, tijdens de looptijd van de kredietovereenkomst, stortingen te doen die, alhoewel contractueel aangewend voor de terugbetaling van het kapitaal, niet onmiddellijk een overeenkomstige bevrijding tegenover de kredietgever meebrengen. Zij komen slechts in mindering van het kapitaal op de tijdstippen en volgens de voorwaarden die in de overeenkomst of door dit boek bepaald worden;
63� verschuldigd blijvende saldo : het bedrag dat moet gestort worden om het opgenomen kapitaal af te lossen, weder samen te stellen of terug te betalen;
64� [20 gelieerde kredietovereenkomst: een kredietovereenkomst waarbij geldt dat:
a) het betreffende krediet of de betreffende diensten uitsluitend dient/dienen ter financiering van een overeenkomst voor het leveren van bepaalde goederen of het verlenen van een bepaalde dienst, en
b) die twee overeenkomsten objectief gezien een commerci�le eenheid vormen. Een commerci�le eenheid wordt geacht te bestaan indien de leverancier van goederen of de dienstverlener zelf het krediet van de consument financiert of, in het geval van financiering door een derde, indien de kredietgever bij het marketen, voorbereiden of sluiten van de kredietovereenkomst gebruikmaakt van de diensten van de leverancier van goederen of de dienstverlener, dan wel indien bepaalde goederen of de levering van een bepaalde dienst uitdrukkelijk worden vermeld in de kredietovereenkomst;]20
65� kredietbedrag : het plafond of de som van alle bedragen die op grond van een kredietovereenkomst beschikbaar worden gesteld;
66� totale door de consument te betalen bedrag : de som van het kredietbedrag en de totale kosten van het krediet voor de consument, met inbegrip van de te betalen residuele waarde van het goed bij het lichten van de koopoptie in geval van financieringshuur;
67� FSMA : de Autoriteit voor Financi�le Diensten en Markten zoals bedoeld in artikel 44 van de wet van 2 augustus 2002;
68� Bank : de Nationale Bank van Belgi�;
69� Centrale : de Centrale voor Kredieten aan Particulieren belast met de opdrachten als bedoeld in [2 artikel VII.148]2;
70� nevendienst : een dienst aangeboden aan de consument in samenhang met de kredietovereenkomst of de betalingsdienst;
71� kredietinstelling : de kredietinstelling als bedoeld in [20 artikel 1, � 3, eerste lid, 1�, van de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen]20;
72� verzekeringsonderneming : de onderneming [4 bedoeld in artikel 5, eerste lid, 1�, van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen;]4;
73� gereglementeerde onderneming : een onderneming zoals bedoeld in artikel 1, 7�, van het koninklijk besluit van 21 november 2005 over het aanvullend groepstoezicht op kredietinstellingen, verzekeringsondernemingen, herverzekerings-ondernemingen, beleggingsondernemingen en beheervennootschappen van instellingen voor collectieve belegging in een financi�le dienstengroep, en tot wijziging van het koninklijk besluit van 22 februari 1991 houdende het algemeen reglement betreffende de controle op de verzekeringsondernemingen en het koninklijk besluit van 12 augustus 1994 over het toezicht op geconsolideerde basis op kredietinstellingen;
74� subagent : de natuurlijke of rechtspersoon die als kredietbemiddelaar handelt voor rekening van en onder de volledige en onvoorwaardelijke verantwoordelijkheid van slechts ��n kredietbemiddelaar [2 die geen subagent is]2;
75� [6 ...]6;
76� lidstaat van herkomst :
a) indien de kredietgever of kredietbemiddelaar een natuurlijk persoon is, de lidstaat waar hij zijn hoofdkantoor heeft;
b) indien de kredietgever of kredietbemiddelaar een rechtspersoon is, de lidstaat waar zijn statutaire zetel is gevestigd of, indien deze rechtspersoon volgens zijn nationale recht geen statutaire zetel heeft, de lidstaat waar zijn hoofdkantoor is gevestigd.;
77� lidstaat van ontvangst : de lidstaat, die niet de lidstaat van herkomst is, waar de kredietgever of kredietbemiddelaar een bijkantoor heeft of diensten verricht;
```

### economic-law-code-2013 p-5fd498f2f11fc0176287af98 (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
78� [19 verantwoordelijke voor de distributie:
a) elke natuurlijke persoon behorend tot de leiding van een kredietbemiddelaar of elke werknemer in dienst van een dergelijke tussenpersoon, die de facto de verantwoordelijkheid draagt voor de personen die rechtstreeks deelnemen aan de kredietbemiddelingswerkzaamheden van deze tussenpersoon en toezicht uitoefent op die personen;
b) elke natuurlijke persoon die, bij een kredietgever de facto de verantwoordelijkheid draagt voor de personen die belast zijn met kredietbemiddelingswerkzaamheden of toezicht uitoefent op dergelijke personen;]19
79� [16 persoon die in contact staat met het publiek: elke natuurlijke persoon, andere dan de verantwoordelijke voor de distributie, die, bij een kredietgever of een kredietbemiddelaar, op welke wijze dan ook, in contact staat met het publiek met het oog op het voorstellen van kredietovereenkomsten of hierover informatie verstrekt; Iedere persoon die rechtstreeks bij de bemiddelingswerkzaamheden betrokken is, zelfs zonder in contact te staan met het publiek, wordt gelijkgesteld met een persoon die in contact staat met het publiek;]16
[20 79� /1 personeel: elke natuurlijke persoon die, bij een kredietgever, rechtstreeks betrokken is bij de uitoefening van de volgende activiteiten:
a) de ontwikkeling van kredietovereenkomsten;
b) de reclame voor kredietovereenkomsten;
c) de kredietverlening, de kredietbemiddeling of de facilitering van kredietverlening;
d) de verlening van adviesdiensten;
e) de verlening van nevendiensten aan consumenten;
f) de uitvoering van een kredietovereenkomst;
en de natuurlijke persoon die rechtstreeks leiding geeft aan of toezicht houdt op dergelijke natuurlijke personen;]20
80� wet van 2 augustus 2002 : wet van 2 augustus 2002 betreffende het toezicht op de financi�le sector en de financi�le diensten;
81� agenten in een nevenfunctie : de verkopers van goederen en diensten van niet-financi�le aard die, bij wijze van nevenactiviteit en voor rekening van een of meer kredietgevers, als bemiddelaar inzake consumentenkrediet optreden;]1
[2 82� wet van 25 april 2014 : [7 wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen en beursvennoot-schappen]7;
83� [8 wet van 25 oktober 2016 : wet van 25 oktober 2016 betreffende de toegang tot het beleggingsdienstenbedrijf en betreffende het statuut van en het toezicht op de vennootschappen voor vermogensbeheer en beleggingsadvies;]8]2
[6 84� kredietwaardigheidsbeoordeling : de evaluatie van de vooruitzichten dat de uit de kredietovereenkomst voortvloeiende verplichtingen tot schuldaflossing worden nagekomen;
85� adviesdiensten : het geven van persoonlijke aanbevelingen aan een consument met betrekking tot een of meer transacties in samenhang met kredietovereenkomsten [20 , die een afzonderlijke activiteit vormt ten opzichte van de verlening van krediet en ten opzichte van de kredietbemiddelingsactiviteiten bedoeld in de bepaling onder 94�]20;
86� voorwaardelijke verplichting of garantie : een kredietovereenkomst die als garantie voor een andere afzonderlijke maar aanvullende transactie fungeert en uit hoofde waarvan het door een onroerend goed gewaarborgde kapitaal slechts wordt opgenomen wanneer zich een of meer in de overeenkomst vermelde gebeurtenissen voordoen;
87� gedeelde vermogenskredietovereen-komst : een kredietovereenkomst waarbij het af te lossen kapitaal is gebaseerd op een contractueel vastgesteld percentage van de waarde van het onroerend goed op het tijdstip van de kapitaalaflossing of -aflossingen;
```

### economic-law-code-2013 p-84afd587e996cc9f270054aa (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
88� koppelverkoop : het aanbieden of verkopen van een kredietovereenkomst als onderdeel van een pakket met andere onderscheiden financi�le producten of diensten waarbij de kredietovereenkomst niet afzonderlijk wordt aangeboden aan de consument;
89� gebundelde verkoop : het aanbieden of verkopen van een kredietovereenkomst als onderdeel van een pakket met andere onderscheiden financi�le producten of diensten waarbij de kredietovereenkomst ook afzonderlijk aan de consument beschikbaar wordt gesteld, maar waarbij niet noodzakelijkerwijs dezelfde voorwaarden gelden als wanneer deze in combinatie met de nevendiensten wordt aangeboden;
90� kredietovereenkomst in vreemde valuta : een kredietovereenkomst waarbij het krediet :
a) uitgedrukt wordt in een andere valuta dan die waarin de consument het inkomen ontvangt of de activa aanhoudt waaruit het krediet moet worden terugbetaald; of
b) uitgedrukt wordt in een andere valuta dan die van de lidstaat waar de consument verblijft;
91� betalingstermijn : de termijn die besloten ligt tussen :
a) het tijdstip waarop de kredietgever aan de consument ofwel een geldsom of koopkracht ter beschikking stelt, ofwel met het verschaffen van het genot of het leveren van een goed of het verlenen van een dienst een aanvang maakt, en het tijdstip waarop de consument de eerste betaling moet hebben gedaan;
b) twee opeenvolgende tijdstippen waarop de consument een betaling moet hebben gedaan;
92� termijnbedrag : het bedrag van een betaling die de consument aan het einde van iedere betalingstermijn moet hebben gedaan.]6
[5 93� Verordening (EU) nr. 2015/751 : Verordening (EU) 2015/751 van het Europees Parlement en de Raad van 29 april 2015 betreffende afwikkelingsvergoedingen voor op kaarten gebaseerde betalingstransacties;]5
[11 94� [20 kredietbemiddeling: de activiteit waarbij:
a) aan consumenten kredietovereenkomsten worden voorgesteld of aangeboden;
b) consumenten worden bijgestaan bij de voorbereiding of ander precontractueel beheer van andere dan de in de bepaling onder a) bedoelde kredietovereenkomsten; of
c) namens de kredietgever kredietovereenkomsten worden gesloten met consumenten.
Een kredietgever die de in het eerste lid bedoelde activiteit voor eigen rekening verricht, zonder een beroep te doen op een bemiddelaar, wordt ook geacht een activiteit van kredietbemiddeling uit te oefenen;]20]11
[20 95� precontractuele informatie: de informatie die wordt verstrekt voordat de consument door een kredietovereenkomst is gebonden of, waar van toepassing, door het indienen van een bindend kredietaanbod, en die de consument nodig heeft om verschillende kredietaanbiedingen te kunnen vergelijken en een ge�nformeerd besluit te kunnen nemen over het al dan niet sluiten van de kredietovereenkomst;
96� profilering: profilering in de zin van artikel 4, 4), van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG;
97� vervroegde terugbetaling: de volledige of gedeeltelijke kwijting van de verplichtingen van de consument op grond van een kredietovereenkomst, v��r de datum die is overeengekomen in de kredietovereenkomst;
98� schuldadviesdiensten: individuele bijstand van technische, juridische of psychologische aard die wordt verleend door onafhankelijke professionals die met name geen kredietgevers, kredietbemiddelaars of kredietkopers of kredietservicers in de zin van artikel 5, 6� en 8�, van de wet van 20 december 2024 tot omzetting van Richtlijn (EU) 2021/2167 van het Europees Parlement en de Raad van 24 november 2021 inzake kredietservicers en kredietkopers en tot wijziging van de Richtlijnen 2008/48/EG en 2014/17/EU zijn, ten behoeve van consumenten die moeilijkheden ondervinden of kunnen ondervinden bij het nakomen van hun financi�le verplichtingen.]20
----------
```

### economic-law-code-2013 p-6bbe870f3da63c332a2f77da (cited by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
(1)<Ingevoegd bij W 2014-04-19/39, art. 2, 021; Inwerkingtreding : 29-05-2014 (zie KB 2014-04-19/40, art. 1)>
(2)<W 2015-10-26/06, art. 2, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2015-12-18/31, art. 37, 030; Inwerkingtreding : 09-01-2016>
(4)<W 2016-03-13/07, art. 749, 033; Inwerkingtreding : 23-03-2016; zie ook art. 756>
(5)<W 2016-06-29/01, art. 4, 036; Inwerkingtreding : 16-07-2016>
(6)<W 2016-04-22/01, art. 2, 038; Inwerkingtreding : 01-12-2016>
(7)<W 2016-10-25/04, art. 168, 039; Inwerkingtreding : 28-11-2016>
(8)<W 2016-10-25/04, art. 169, 039; Inwerkingtreding : 28-11-2016>
(9)<W 2017-12-22/14, art. 2, 057; Inwerkingtreding : 01-02-2018>
(10)<W 2018-07-19/09, art. 2, 063; Inwerkingtreding : 09-08-2018>
(11)<W 2018-07-30/47, art. 2, 065; Inwerkingtreding : 15-09-2018>
(12)<W 2018-09-20/14, art. 4, 067; Inwerkingtreding : 20-10-2018>
(13)<W 2018-04-15/14, art. 44, 059; Inwerkingtreding : 01-11-2018>
(14)<W 2019-05-02/28, art. 2,b-2,c, 077; Inwerkingtreding : 01-06-2019>
(15)<W 2019-05-08/14, art. 98, 089; Inwerkingtreding : 01-09-2020>
(16)<W 2021-06-27/09, art. 367, 099; Inwerkingtreding : 01-08-2022>
(17)<W 2022-09-25/14, art. 2, 120; Inwerkingtreding : 26-01-2023>
(18)<W 2023-11-05/07, art. 2, 123; Inwerkingtreding : 21-12-2023>
(19)<W 2024-05-03/21, art. 2, 135; Inwerkingtreding : 10-06-2024>
(20)<W 2026-07-20/06, art. 2, 149; Inwerkingtreding : 20-11-2026>
```

### economic-law-code-2013 p-46c1f143dc86f72abeef7e50 (context by lk-e6892a74-cf9c-4af4-9c51-c437de297369)

```text
HOOFDSTUK 6. - Definities eigen aan boek VIII
```

### economic-law-code-2013 p-4c90abde9bdb105c5479d843 (context by lk-e6a09da7-a76e-4528-8dad-bca538588773)

```text
Art. XX.137. [1 Wanneer de faillietverklaring heeft plaatsgehad na overlijden en vooraleer de inventaris is opgemaakt, of wanneer de gefailleerde overlijdt vooraleer met de inventaris is begonnen, wordt deze dadelijk opgemaakt met inachtneming van de in artikel XX.134 voorgeschreven vormen, in tegenwoordigheid of althans na behoorlijke oproeping van de erfgenamen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-d7d9d5b98ed5854b2e0029a9 (cited by lk-e6a09da7-a76e-4528-8dad-bca538588773)

```text
Art. XX.138.[1 Na het opmaken van de inventaris worden de koopwaren, het geld, de bescheiden, de titels van schuldvorderingen, de roerende goederen en voorwerpen van de schuldenaar toevertrouwd aan de zorg van de curatoren.
De gefailleerde, dan wel de bestuurders of zaakvoerders van de gefailleerde rechtspersoon zijn gehouden indien hen dit door de curatoren wordt gevraagd, de boekhouding en archieven te bewaren. Zij dienen deze op eerste verzoek van de curator ter beschikking te stellen. De archieven worden methodisch opgeborgen en bewaard gedurende zeven jaar, vanaf de opening van de procedure in origineel of in afschrift. Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard.
Onverminderd artikel XX.16, moeten de curatoren de dossiers welke zij na het faillissement hebben aangelegd bewaren rekening houdend met de wettelijke verjaringstermijn voorzien in artikel 2276bis van het [2 Oud]2 Burgerlijk wetboek.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 221, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-59e1e5186b8a744d314ae16d (context by lk-e6a09da7-a76e-4528-8dad-bca538588773)

```text
Art. XX.139. [1 � 1. Na hun ambtsaanvaarding beslissen de curatoren onverwijld of zij de overeenkomsten die gesloten zijn voor de datum van het vonnis van faillietverklaring en waaraan door dat vonnis geen einde wordt gemaakt, al dan niet verder uitvoeren, dan wel of zij de overeenkomsten eenzijdig be�indigen wanneer het beheer van de boedel dit noodzakelijkerwijs vereist. Deze beslissing kan geen afbreuk doen aan zakelijke rechten van derden tegenwerpelijk aan de boedel.
De medecontractant die de overeenkomst met de gefailleerde heeft gesloten, kan de curatoren aanmanen om die beslissing binnen vijftien dagen te nemen. Indien geen verlenging van termijn is overeengekomen of indien de curatoren geen uitdrukkelijke beslissing genomen hebben voor de termijn verstreken is, wordt de overeenkomst als be�indigd beschouwd. De schuldvordering van de schade die eventueel verschuldigd zou zijn aan de medecontractant wegens deze be�indiging, wordt opgenomen in de boedel.
Indien de curatoren beslissen de overeenkomst uit te voeren, heeft de medecontractant recht, ten laste van de boedel, op de uitvoering van de verbintenis in zoverre zij betrekking heeft op prestaties geleverd na de datum van het vonnis tot faillietverklaring.
� 2. Indien bij de stopzetting van de activiteiten, met name naar aanleiding van het vonnis van faillietverklaring, de curatoren uitdrukkelijk of stilzwijgend hun wil te kennen geven de bestaande arbeidsovereenkomsten te be�indigen, zijn zij niet verplicht de bijzondere formaliteiten en procedures te vervullen die van toepassing zijn op de ontbinding van die overeenkomsten.
Indien de curatoren, met het oog op de gehele of gedeeltelijke voortzetting of de hervatting van de activiteiten, nieuwe arbeidsovereenkomsten sluiten met de in het eerste lid bedoelde contractanten, genieten die laatsten de formaliteiten en procedures die van toepassing zijn op de overeenkomsten die werden be�indigd gedurende de tijd waarin de activiteiten werden voortgezet.
Na de faillietverklaring en v��r de sluiting van de vereffening van het faillissement, hebben de curatoren de mogelijkheid de ontslagen werknemers, met toestemming van de rechter-commissaris, een voorschot toe te kennen dat gelijk is aan de verschuldigde bezoldigingen en vergoedingen, en dat niet hoger mag liggen dan 80 procent van het in artikel 19, 3� ter, van de hypotheekwet van 16 december 1851 bedoelde bedrag.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-f7c4804c10787c0c09983f33 (cited by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.46.[1 � 1. De onderneming verstrekt de in artikel VI.45, � 1, genoemde informatie aan de consument of stelt deze beschikbaar, op een wijze die passend is voor de gebruikte techniek voor communicatie op afstand, in een duidelijke en begrijpelijke taal. Voor zover deze informatie op een duurzame gegevensdrager wordt verstrekt, is zij in leesbare vorm.
� 2. Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt, wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst, op de in artikel VI.45, � 1, 1�, 5�, 15� [5 , 16� en 22�]5, genoemde informatie.
De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt. Indien het plaatsen van een bestelling inhoudt dat een knop of een soortgelijke functie moet worden aangeklikt, wordt de knop of soortgelijke functie op een goed leesbare wijze aangemerkt met alleen de woorden "bestelling met betalingsverplichting" of een overeenkomstige ondubbelzinnige formulering waaruit blijkt dat het plaatsen van de bestelling een verplichting inhoudt om de onderneming te betalen. Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden.
� 3. Op de websites waarop handel wordt gedreven wordt uiterlijk aan het begin van het bestelproces duidelijk en leesbaar aangegeven of er beperkingen gelden voor de levering en welke betaalmiddelen worden aanvaard.
� 4. [3 Indien de overeenkomst wordt gesloten met behulp van een middel voor communicatie op afstand dat beperkte ruimte of tijd biedt voor het tonen van de informatie, verstrekt de onderneming, bij of via dat specifieke middel voordat de overeenkomst wordt gesloten, ten minste de precontractuele informatie betreffende de voornaamste kenmerken van de goederen of diensten, de identiteit van de onderneming, de totale prijs, het herroepingsrecht, de duur van de overeenkomst en, in geval van overeenkomsten voor onbepaalde tijd, de voorwaarden om de overeenkomst te be�indigen, zoals bedoeld in respectievelijk artikel VI.45, � 1, 1�, 2�, 5�, 8� en 15�, met uitzondering van het onder 8� bedoelde en in bijlage 2 bij dit boek opgenomen modelformulier voor herroeping. De overige in artikel VI.45, � 1, bedoelde informatie, met inbegrip van het modelformulier voor herroeping, wordt door de onderneming op passende wijze aan de consument verstrekt overeenkomstig paragraaf 1.]3
� 5. Onverminderd paragraaf 4 maakt de onderneming, indien zij de consument opbelt met het oogmerk een overeenkomst op afstand te sluiten, aan het begin van het gesprek met de consument, haar identiteit, en desgevallend, de identiteit van de persoon namens wie zij opbelt, alsmede het commerci�le doel van de oproep kenbaar.
� 6. De Koning kan, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die Hij aanwijst, bepalen dat wanneer een overeenkomst per telefoon wordt gesloten, de onderneming het aanbod moet bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn [2 instemming met behulp van een duurzame gegevensdrager]2 heeft gestuurd. [2 ...]2
[4 � 6/1. Wanneer een overeenkomst per telefoon wordt gesloten, moet de onderneming het aanbod bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn instemming met behulp van een duurzame gegevensdrager heeft gestuurd voor:
1� overeenkomsten voor de levering van gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, behalve indien de oorspronkelijke duurtijd gelijk blijft en de essenti�le voorwaarden niet wijzigen in het nadeel van de consument;
2� dienstenovereenkomsten of verkoopovereenkomsten betreffende regelmatige levering van goederen, tijdens een commercieel proces ge�nitieerd door de onderneming voor zover de consument nog geen bestaande contractuele relatie heeft met de onderneming.
Het eerste lid is niet van toepassing op contracten gesloten in toepassing van artikel 108, �� 2 en 3, van de wet van 13 juni 2005 betreffende de elektronische communicatie.]4
� 7. De onderneming verstrekt de consument op een duurzame gegevensdrager de bevestiging van de gesloten overeenkomst binnen een redelijke periode na sluiting van de overeenkomst en uiterlijk bij de levering van de goederen of voordat de uitvoering van de dienst begint.
Deze bevestiging omvat:
a) alle in artikel VI.45, � 1, bedoelde informatie, tenzij de onderneming die informatie al v��r de sluiting van de overeenkomst op afstand op een duurzame gegevensdrager aan de consument heeft verstrekt, en
b) desgevallend, de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.53, 13�.
� 8. [3 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming, aanvangt tijdens de in artikel VI.47, � 2 bepaalde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt en verzoekt de onderneming de consument te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]3]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-09-20/14, art. 5, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2022-05-08/01, art. 18, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-048ca0d4969ab32f1fcc952e (cited by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
(4)<W 2024-05-03/21, art. 5, 135; Inwerkingtreding : 10-06-2024>
(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-3299c313776b34f9ddcdf3b9 (context by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.42.[1 [2 Onverminderd de artikelen VII.3, � 1, 11�, en VII.30, � 3, is het]2 de onderneming verboden om consumenten voor het gebruik van een bepaald betaalmiddel vergoedingen aan te rekenen die de kosten voor de onderneming als gevolg van het gebruik van dit middel overschrijden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2019-05-02/28, art. 6, 077; Inwerkingtreding : 01-06-2019>
Art.VI.43 . � 1. Tenzij de partijen een ander tijdstip voor de levering zijn overeengekomen, levert de onderneming de goederen door het fysieke bezit van of de controle over de goederen onverwijld, doch in ieder geval niet later dan 30 dagen na de sluiting van de overeenkomst over te dragen aan de consument.
� 2. Indien de onderneming niet voldaan heeft aan zijn verplichting om de goederen op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bedoelde termijnen te leveren, verzoekt de consument hem de levering te verrichten binnen een aanvullende termijn die gezien de omstandigheden passend is. Indien de onderneming de goederen niet binnen de aanvullende termijn levert, heeft de consument het recht de overeenkomst te be�indigen.
Het eerste lid van deze paragraaf is niet van toepassing op verkoopovereenkomsten waarbij de onderneming heeft geweigerd de goederen te leveren, of waarbij de levering binnen de overeengekomen levertermijn essentieel is, alle omstandigheden rond de sluiting van de overeenkomst in aanmerking genomen, dan wel waarbij de consument de onderneming v��r de sluiting van de overeenkomst ervan in kennis stelt dat levering uiterlijk op of op een bepaalde datum essentieel is. In deze gevallen, als de onderneming de goederen niet op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bepaalde termijn levert, heeft de consument het recht de overeenkomst onverwijld te be�indigen.
� 3. Bij be�indiging van de overeenkomst vergoedt de onderneming onverwijld alle uit hoofde van de overeenkomst betaalde bedragen.
� 4. Dit artikel is van toepassing onverminderd de gemeenrechtelijke sancties.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0b5f32578c84bcbf56762c5b (cited by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.44. [1 Voor overeenkomsten waarbij de onderneming de goederen opstuurt naar de consument, gaat het risico van verlies of beschadiging van de goederen over op de consument zodra hij of een door hem aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit heeft gekregen. Het risico gaat echter over op de consument bij levering aan de vervoerder, als deze van de consument de opdracht heeft gekregen de goederen te vervoeren en deze keuze niet door de onderneming was geboden, onverminderd de rechten van de consument ten aanzien van de vervoerder.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.44/1. [1 De artikelen VI.40 tot VI.44 zijn ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 14, 107; Inwerkingtreding : 28-05-2022>
HOOFDSTUK 2. - [1 Overeenkomsten op afstand]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Afdeling 1. [1 Algemene bepalingen]1
----------
(1)<W 2026-07-19/05, art. 4, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/2.[2 VI.44/2]2 [1 � 1. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
[3 � 1/1. Deze afdeling is van toepassing op alle overeenkomsten op afstand.]3
� 2. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. [3 Dit hoofdstuk]3 is van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 94, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 15, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-19/05, art. 5, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-d7075bb4c2744bd5b5d01845 (cited by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.44/3.[1 � 1. Onverminderd het verbod op oneerlijke handelspraktijken in de zin van de artikelen VI.93 en volgende, en voordat een consument door een overeenkomst op afstand, of een overeenstemmend aanbod, op een onlinemarktplaats is gebonden, verstrekt de aanbieder van de onlinemarktplaats op een duidelijke en begrijpelijke manier die passend is voor communicatie op afstand, aan de consument de volgende informatie:
1� algemene informatie die beschikbaar wordt gesteld in een specifieke afdeling van de online interface die rechtstreeks en gemakkelijk toegankelijk is vanaf de pagina waarop de aanbiedingen worden gepresenteerd, over de belangrijkste parameters ter bepaling van de rangschikking van de aanbiedingen die aan de consument worden gepresenteerd als gevolg van de zoekopdracht, en het relatieve belang van die parameters ten opzichte van andere parameters;
2� of de derde die de goederen, diensten of digitale inhoud aanbiedt, al dan niet een onderneming is, op basis van de verklaring van deze derde aan de aanbieder van de onlinemarktplaats;
3� wanneer de derde die de goederen, diensten of digitale inhoud aanbiedt, geen onderneming is, dat de uit het Unierecht voortvloeiende consumentenrechtenbescherming niet van toepassing is op de overeenkomst;
4� indien van toepassing, de manier waarop de met de overeenkomst verband houdende verplichtingen worden verdeeld tussen de derde die de goederen, diensten of digitale inhoud aanbiedt en de aanbieder van de onlinemarktplaats, waarbij dergelijke informatie geen afbreuk doet aan de verantwoordelijkheid die de aanbieder van de onlinemarktplaats of de derde-onderneming krachtens het Unierecht of Belgisch recht heeft met betrekking tot de overeenkomst.
� 2. Onverminderd paragraaf 1, kan de Koning aanvullende informatievereisten opleggen aan de aanbieders van onlinemarktplaatsen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 6, 147; Inwerkingtreding : 14-08-2026>
Afdeling 2. [1 Overeenkomsten op afstand die geen betrekking hebben op financi�le diensten]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 7, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/4.[1 Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (context by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-c0466a7265e2ca8d1f77e705 (context by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
Art. VI.47. [1 � 1. Onverminderd artikel VI.53 beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.50, � 2, en artikel VI.51 zijn vermeld.
� 2. Onverminderd artikel VI.48, verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of:
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9794f1b7686cf48995297390 (cited by lk-f2fc2792-cd1c-4de6-9a52-138532668e7b)

```text
20� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
[3 21� desgevallend, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[5 22� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
23� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
24� desgevallend, de repareerbaarheidsscore voor de goederen;
25� indien de bepaling onder 24� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van, en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]5
[5 � 1/1. De vorm en de inhoud van de in paragraaf 1, 12�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 22�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]5
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, 8�, 9� en 10�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, 8�, 9� en 10�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 9�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 16, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>
(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>
Art. VI.45/1.
<Opgeheven bij W 2026-07-19/05, art. 10, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (cited by lk-f3a2e667-6616-4dfa-9879-69300bb46639)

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

### economic-law-code-2013 p-33928fffd760cb8a5204a764 (cited by lk-f3a2e667-6616-4dfa-9879-69300bb46639)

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

### economic-law-code-2013 p-f6a9eae3ff6fcaf681a8230a (context by lk-f3a2e667-6616-4dfa-9879-69300bb46639)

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

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (context by lk-f3a2e667-6616-4dfa-9879-69300bb46639)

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

### economic-law-code-2013 p-dac090bb612c628e4e235156 (cited by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

```text
Art. XVI.3. [1 De onderneming reageert zo snel mogelijk op de in artikel XVI.2, bedoelde klachten en stelt alles in het werk om een bevredigende oplossing te vinden.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-f83418f0ad020a68b910c4bf (cited by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

```text
Art. XVI.4.[1 � 1. Wanneer een onderneming door een wettelijke of reglementaire bepaling, door een gedragscode die ze heeft onderschreven, als gevolg van het lidmaatschap van een handelsvereniging, een beroepsorganisatie of een beroepsorde of op grond van een bepaling uit haar eigen algemene of bijzondere verkoopsvoorwaarden gehouden is tot buitengerechtelijke regeling van consumentengeschillen, brengt zij de consument hiervan op de hoogte op een heldere, begrijpelijke en makkelijk toegankelijke manier.
� 2. De inlichtingen bedoeld in de vorige paragraaf geven aan hoe gedetailleerde informatie kan worden verkregen over de kenmerken en de toepassingsvoorwaarden van deze buitengerechtelijke regeling van consumentengeschillen en vermelden de contactgegevens en het adres van de website van de betrokken gekwalificeerde entiteit.
Desgevallend worden deze inlichtingen hernomen op de website en in de algemene verkoopsvoorwaarden van de onderneming.
� 3. Wanneer een consumentengeschil binnen een redelijke termijn geen oplossing krijgt in toepassing van artikel XVI.3, verstrekt de onderneming op eigen initiatief aan de consument de inlichtingen bedoeld in de paragrafen 1 en 2 en vermeldt hierbij of zij gebonden is tot dan wel bereid is beroep te doen op een buitenrechtelijke regeling van het consumentengeschil met vermelding van de co�rdinaten van de bevoegde entiteit. Er wordt tevens meegedeeld of deze entiteit een gekwalificeerde entiteit is. [2 Wanneer de entiteit niet gekwalificeerd is, worden de co�rdinaten van de Consumentenombudsdienst, bedoeld in artikel XVI.5, meegedeeld.]2
Deze inlichtingen worden schriftelijk of op een andere duurzame gegevensdrager verstrekt.
� 4. De onderneming heeft de plicht aan te tonen dat er aan de eisen voorzien in de artikelen [3 XVI.2 tot XVI.4, �� 1 tot 3, en in artikel 14 van de Verordening (EU) nr. 524/2013 van het Europees Parlement en de Raad van 21 mei 2013 betreffende onlinebeslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en Richtlijn 2009/22/EG]3 is voldaan en dat de verstrekte informatie juist is.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 65, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2017-04-18/03, art. 32, 046; Inwerkingtreding : 04-05-2017>
Titel 3. [1 : De Consumentenombudsdienst]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
Hoofdstuk 1. [1 Oprichting en opdrachten]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-51a9e6359ff32a10e3ddfc7d (context by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

```text
Art. XVI.5. [1 Er wordt een autonome openbare dienst met rechtspersoonlijkheid opgericht, de "Consumentenombudsdienst" genaamd, bestaande uit een contactpunt en een dienst voor de buitengerechtelijke regeling van consumentengeschillen.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-e01c144b663840dae0fe59ff (context by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

```text
Art. XVI.2.[1 Teneinde de consument toe te laten bij een onderneming rechtstreeks een klacht in te dienen of informatie te vragen in verband met een reeds afgesloten overeenkomst, verstrekt de onderneming daartoe, aanvullend op de gegevens bedoeld in artikel III.74, [2 en voor zover een klachtendienst bestaat]2, diens telefoon- en faxnummer en elektronisch adres. Deze dienst mag in zijn benaming geen verwijzing maken naar de termen "ombuds", "bemiddeling", "verzoening", "arbitrage" "gekwalificeerde entiteit" of "buitengerechtelijke geschillenregeling".]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 64, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-05679021c8c8cf0f052094e5 (context by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c, lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-6665efdb0307821166abeb74 (cited by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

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

### economic-law-code-2013 p-f3e06a942ee6a664367fe072 (context by lk-f84bd07f-425d-4b4d-b865-02c48614bf3c)

```text
Art. I.20.[1 Voor de toepassing van boek XV gelden de volgende definities :
1� persoonsgegevens : informatie over een ge�dentificeerde of identificeerbare natuurlijke persoon in overeenstemming met de definitie van artikel 1, � 1, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
2� verantwoordelijke voor de verwerking : de natuurlijke persoon of de rechtspersoon, de feitelijke vereniging of het openbaar bestuur die alleen of samen met anderen het doel en de middelen voor de verwerking van persoonsgegevens bepaalt;
3� verwerking : elke bewerking of elk geheel van bewerkingen met betrekking tot persoonsgegevens, al dan niet uitgevoerd met behulp van geautomatiseerde proced�s, zoals het verzamelen, vastleggen, ordenen, bewaren, bijwerken, wijzigen, opvragen, raadplegen, gebruiken, verstrekken door middel van doorzending, verspreiden of op enigerlei andere wijze ter beschikking stellen, samenbrengen, met elkaar in verband brengen, alsmede het afschermen, uitwissen of vernietigen van persoonsgegevens;
4� federale co�rdinator : de natuurlijke persoon benoemd binnen de Federale Overheidsdienst Economie, om in het kader van de administratieve samenwerking, bepaald in de artikelen XV.35 tot XV.48, het aanspreekpunt te zijn tussen de Europese Commissie en de bevoegde Belgische autoriteiten;
5� waarschuwingsco�rdinator : de natuurlijke persoon of personen die op federaal niveau is of zijn aangewezen om de andere lidstaten en de Europese Commissie in kennis te stellen van ernstige specifieke handelingen of omstandigheden met betrekking tot een dienstenactiviteit, die ernstige schade aan de gezondheid of veiligheid van personen of aan het milieu kunnen veroorzaken;]1
[2 6� Bank : de Nationale Bank van Belgi�;]2
[3 7� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen;
8� inschrijvingsplichtige onderneming : elke entiteit die zich dient in te schrijven krachtens artikel III.49;]3
[4 9� klager in de landbouw- en voedselvoorzieningsketen: elke leverancier van landbouw- en voedingsproducten, elke producentenorganisatie, elke organisatie van leveranciers, elke organisatie waar een producent of leverancier lid van is, elke vereniging van organisaties waar een leverancier lid van is en elke andere organisatie die een rechtmatig belang heeft bij de vertegenwoordiging van leveranciers voor zover het een onafhankelijke rechtspersoon zonder winstoogmerk betreft, die geconfronteerd wordt met een afnemer van landbouw- en voedingsproducten van wie wordt vermoed dat hij zich schuldig maakt aan een inbreuk op de in artikel XV.83, 15� /1, bedoelde bepalingen;]4
[5 10� schade aan de collectieve belangen van consumenten: daadwerkelijke of mogelijke schade aan de belangen van een aantal consumenten die nadeel ondervinden van inbreuken;]5
[6 11� grensoverschrijdende inbreuk: de gevallen waarin:
a) de inbreuk haar oorsprong vindt of plaatsvindt in een ander land dan Belgi�;
b) degene die schade ondervindt ingevolge de inbreuk, zich in een ander land dan Belgi� bevindt;
c) de onderneming die de inbreuk pleegt, gevestigd is in een ander land dan Belgi�;
d) bewijsmateriaal of vermogensbestanddelen van de onderneming met betrekking tot de inbreuk gevonden kunnen worden in een ander land dan Belgi�;]6
[7 12 �Cyberbeveiligingsverordening: Verordening (EU) 2019/881 van het Europees Parlement en de Raad van 17 april 2019 inzake ENISA (het Agentschap van de Europese Unie voor cyberbeveiliging), en inzake de certificering van de cyberbeveiliging van informatie- en communicatietechnologie en tot intrekking van Verordening (EU) nr. 526/2013;]7
[8 13� online interface: alle software, waaronder een website, een deel van een website of een applicatie, die door of voor rekening van een onderneming wordt beheerd en als middel dient om consumenten toegang te geven tot de goederen of diensten die de onderneming aanbiedt;]8
[10 13� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener.]10
[9 14� Verordening 2022/868: Verordening 2022/868 van 30 mei 2022 betreffende Europese datagovernance en tot wijziging van Verordening (EU) 2018/1724;
```

### economic-law-code-2013 p-ccea8b01b203f0ed203fa1e1 (context by lk-fe67b449-e9ee-426a-8b0c-4581ce95657b)

```text
Art. XVII.11. [1 De vordering tot staking kan worden ingesteld tegen een onderneming voor handelspraktijken van haar agent gehanteerd buiten de verkoopruimten van die agent, wanneer de agent zijn identiteit niet duidelijk kenbaar heeft gemaakt en zijn identiteit redelijkerwijze ook niet kon gekend zijn door degene die de vordering tot staking instelt.]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 3, 012; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-590e22e59a606ad65bc2e0cd (cited by lk-fe67b449-e9ee-426a-8b0c-4581ce95657b)

```text
Art. XVII.12.[1 De vordering tot staking van de door [2 de artikelen VI.84 en VI.91/6]2 verboden handelingen kan, afzonderlijk of gezamenlijk, worden ingesteld tegen verscheidene ondernemingen van dezelfde economische sector of hun verenigingen die gebruik maken dan wel het gebruik aanbevelen van dezelfde of van soortgelijke algemene contractuele bedingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 3, 012; Inwerkingtreding : 31-05-2014>
(2)<W 2019-04-04/53, art. 37, 080; Inwerkingtreding : 01-12-2020>
```

### economic-law-code-2013 p-216ad7a63a589f8342d6f417 (context by lk-fe67b449-e9ee-426a-8b0c-4581ce95657b)

```text
Art. XVII.13.[1 De onderneming is er toe gehouden, binnen een termijn van maximum een maand, de bewijzen te leveren betreffende de materi�le juistheid van de feitelijke gegevens die zij meedeelt in het kader van een handelspraktijk, als er een vordering tot staking wordt ingesteld door :
1� de minister en, in voorkomend geval, de bevoegde minister bedoeld in artikel XVII.8;
2� de andere personen bedoeld in artikelen XVII.7, voor zover, rekening houdend met de gerechtvaardigde belangen van de onderneming en van elke andere partij bij de procedure, de voorzitter van de [2 ondernemingsrechtbank]2 van oordeel is dat dergelijke eis aangepast is aan de omstandigheden van het concrete geval.
Wanneer de bewijzen vereist krachtens het eerste lid niet worden geleverd of onvoldoende worden geacht, kan de voorzitter van de [2 ondernemingsrechtbank]2 de feitelijke gegevens als onjuist beschouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 3, 012; Inwerkingtreding : 31-05-2014>
(2)<W 2018-04-15/14, art. 252, 059; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 4. - [1 Bijzondere bepalingen eigen aan boek XI]1
----------
(1)<Ingevoegd bij W 2013-12-26/37, art. 3, 012; Inwerkingtreding : 31-05-2014 en ingevoegd bij W 2014-04-19/60, art. 24, 024; Inwerkingtreding : 01-01-2015>
Afdeling 1. [1 Vordering tot staking in geval van inbreuk op een intellectueel eigendomsrecht ]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 24, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-3c1f283ae12edd36b6b863a0 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-be812b72efb768f28ca6592f (cited by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14)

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

### economic-law-code-2013 p-13b574d039c612fb065158b5 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14)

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

### economic-law-code-2013 p-6b0526b08e0ccc73c433c1e2 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14)

```text
Art. XII.9. [1 Wanneer de afnemer van een dienst langs elektronische weg een order plaatst, worden de volgende beginselen in acht genomen :
1� de dienstverlener bevestigt zo spoedig mogelijk langs elektronische weg de ontvangst van de order van de afnemer;
2� het ontvangstbewijs vermeldt onder meer een samenvatting van de order;
3� de order en het ontvangstbewijs worden geacht te zijn ontvangen wanneer deze toegankelijk zijn voor de partijen tot wie zij zijn gericht.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1440707e4810ba6952d54a3a (cited by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14)

```text
Art. XII.10. [1 Partijen die niet als consument handelen, kunnen bij middel van overeenkomst afwijken van de bepalingen van artikel XII.6, � 1, 8�, en van de artikelen XII.7, � 1, XII.8 en XII.9.
De bepalingen van artikel XII.6, � 1, 8�, van artikel XII.7, � 1, van artikel XII.8 en van artikel XII.9, 1� en 2�, zijn niet van toepassing op contracten die uitsluitend via uitwisseling van elektronische post gesloten zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3e8bd2af7a4476542a7e9c99 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14)

```text
Art. XII.11. [1 Ten aanzien van de consumenten heeft de dienstverlener de plicht te bewijzen dat aan de eisen voorzien in de artikelen XII.6 tot XII.9 is voldaan.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 4. - [1 Reclame]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0c49b71a6b22508942b38e51 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-43d183af5b03b7124d602785 (cited by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-e2df9b101c169d0446a54fd0 (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-c637d7f881f5609fff16edad (context by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-3f6edba020192e7c75d858ca (cited by lk-ffc5337b-3612-4f00-8eb2-2aa566cb0c14, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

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

### economic-law-code-2013 p-bad31b9a2d3d16c2d9c6bc5b (context by lk-70f18cd8-da87-47a4-8275-6c86bba0512d, lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.14. [1 Reclame die deel uitmaakt van een door een lid van een gereglementeerd beroep verleende dienst van de informatiemaatschappij, of die op zichzelf een dergelijke dienst uitmaakt, is toegestaan, mits de beroepsregels, met name ten aanzien van de onafhankelijkheid, de waardigheid, de beroepseer en het beroepsgeheim, alsmede de eerlijkheid ten opzichte van cli�nten en confraters in acht worden genomen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 5. - [1 Langs elektronische weg gesloten contracten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-a1ade3c3f134a14dc089273c (context by lk-70f18cd8-da87-47a4-8275-6c86bba0512d)

```text
Artikel 3
Definities
Voor de doelstellingen van deze verordening, zijn de volgende definities van toepassing:
▼M1
1.
„elektronische identificatie” : het proces van het gebruiken van persoonsidentificatiegegevens in elektronische vorm die op unieke wijze een natuurlijke of rechtspersoon, of een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, aanduiden;
2.
„elektronisch identificatiemiddel” : een materiële en/of immateriële eenheid die persoonsidentificatiegegevens bevat en voor authenticatie bij een onlinedienst of, in voorkomend geval, een offlinedienst wordt gebruikt;
3.
„persoonsidentificatiegegevens” : een reeks gegevens die overeenkomstig het Unie- of nationaal recht is uitgegeven en aan de hand waarvan de identiteit van een natuurlijke of rechtspersoon, of van een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, kan worden vastgesteld;
4.
„stelsel voor elektronische identificatie” : een stelsel voor elektronische identificatie waarbinnen elektronische identificatiemiddelen worden uitgegeven aan natuurlijke personen, rechtspersonen of natuurlijke personen die andere natuurlijke of rechtspersonen vertegenwoordigen;
5.
„authenticatie” : een elektronisch proces dat de bevestiging van de elektronische identificatie van een natuurlijke of rechtspersoon, of de bevestiging van de oorsprong en integriteit van gegevens in elektronische vorm mogelijk maakt;
▼M1
5a.
„gebruiker” : een natuurlijke of rechtspersoon, of een natuurlijke persoon die een andere natuurlijke persoon of een rechtspersoon vertegenwoordigt, die gebruikmaakt van overeenkomstig deze verordening verleende vertrouwensdiensten of verstrekte elektronische identificatiemiddelen;
▼M1
6.
„vertrouwende partij” : een natuurlijke of rechtspersoon die vertrouwt op elektronische identificatie, Europese portemonnees voor digitale identiteit of andere elektronische identificatiemiddelen, of op een vertrouwensdienst;
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-78c3b44df7da5ddc0de2e9da (cited by lk-70f18cd8-da87-47a4-8275-6c86bba0512d)

```text
▼B
7.
„openbare instantie” : een staat, regionale of lokale overheden, publiekrechtelijke instellingen en samenwerkingsverbanden bestaand uit één of meer van deze overheidsinstanties of een of meer van deze publiekrechtelijke instellingen, of een private entiteit die door ten minste een van deze autoriteiten, publiekrechtelijke instellingen of verenigingen is gemachtigd tot het verlenen van openbare diensten, wanneer zij in die hoedanigheid optreden;
8.
„publiekrechtelijke instelling” : een instelling volgens de definitie in punt 4 van artikel 2, lid 1, van Richtlijn 2014/24/EU van het Europees Parlement en de Raad ( 2 );
9.
„ondertekenaar” : een natuurlijke persoon die een elektronische handtekening aanmaakt;
10.
„elektronische handtekening” : gegevens in elektronische vorm die gehecht zijn aan of logisch verbonden zijn met andere gegevens in elektronische vorm en die door de ondertekenaar worden gebruikt om te ondertekenen;
11.
„geavanceerde elektronische handtekening” : een elektronische handtekening die voldoet aan de eisen in artikel 26;
12.
„gekwalificeerde elektronische handtekening” : een geavanceerde elektronische handtekening die is aangemaakt met een gekwalificeerd middel voor het aanmaken van elektronische handtekeningen en die gebaseerd is op een gekwalificeerd certificaat voor elektronische handtekeningen;
13.
„gegevens voor het aanmaken van elektronische handtekeningen” : unieke gegevens die door de ondertekenaar worden gebruikt om een elektronische handtekening aan te maken;
14.
„certificaat voor elektronische handtekeningen” : een elektronische attestering die valideringsgegevens voor elektronische handtekeningen aan een natuurlijke persoon koppelt en ten minste de naam of het pseudoniem van die persoon bevestigt;
15.
„gekwalificeerd certificaat voor elektronische handtekeningen” : een certificaat voor elektronische handtekeningen, dat is afgegeven door een gekwalificeerde verlener van vertrouwensdiensten en voldoet aan de eisen van bijlage I;
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6c6143bb73c1ee9d95953493 (context by lk-70f18cd8-da87-47a4-8275-6c86bba0512d)

```text
16.
„vertrouwensdienst” :
een elektronische dienst die gewoonlijk tegen betaling wordt verricht en uit een van de volgende elementen bestaat:
a)
het uitgeven van certificaten voor elektronische handtekeningen, certificaten voor elektronische zegels, certificaten voor websiteauthenticatie of certificaten voor het verlenen van andere vertrouwensdiensten;
b)
het valideren van certificaten voor elektronische handtekeningen, certificaten voor elektronische zegels, certificaten voor websiteauthenticatie of certificaten voor het verlenen van andere vertrouwensdiensten;
c)
het aanmaken van elektronische handtekeningen of elektronische zegels;
d)
het valideren van elektronische handtekeningen of elektronische zegels;
e)
het bewaren van elektronische handtekeningen, elektronische zegels, certificaten voor elektronische handtekeningen of certificaten voor elektronische zegels;
f)
het beheer van middelen voor het op afstand aanmaken van elektronische handtekeningen of middelen voor het op afstand aanmaken van elektronische zegels;
g)
het uitgeven van elektronische attesteringen van attributen;
h)
het valideren van elektronische attesteringen van attributen;
i)
```

### economic-law-code-2013 p-d30daf3e73697471a327459f (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
Art. XII.27. [1 Een verlener van elektronische archiveringsdiensten voldoet aan de bepalingen van verordening 910/2014 die van toepassing zijn op de niet-gekwalificeerde verleners van vertrouwensdiensten.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 10, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-9e32052aad257e1c941c1a8e (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
Art. XII.28. [1 � 1. Een gekwalificeerde verlener van elektronische archiveringsdiensten en een openbare instantie of een natuurlijke persoon of een rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, voldoen aan de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde verleners van vertrouwensdiensten en aan de eisen bedoeld in deze titel en in zijn bijlage I.
� 2. In afwijking van paragraaf 1, wordt een openbare instantie of een natuurlijke persoon of rechtspersoon die voor eigen rekening een gekwalificeerde elektronische archiveringsdienst uitbaat, vrijgesteld van de eisen bedoeld in de artikelen 20, paragraaf 1, 21 en 24, paragraaf 2, a), d) en i) van verordening 910/2014, evenals van de eisen bedoeld in de bepalingen onder e), i), j) en k) van bijlage I van deze titel. Wel moet aan het toezichthoudend orgaan, alvorens met de uitbating van de dienst begonnen wordt, volgende informatie worden verstrekt :
1� naam of firmanaam;
2� geografisch adres waar de dienst gevestigd of gedomicilieerd is;
3� contactgegevens waarmee hij snel kan worden gecontacteerd, met inbegrip van het elektronische postadres;
4� ondernemingsnummer;
5� een evaluatieverslag opgemaakt op eigen kosten door een conformiteitsbeoordelingsinstantie, waarin wordt bevestigd dat aan de eisen van verordening 910/2014, van deze titel en van bijlage I is voldaan.
Het toezichthoudend orgaan levert een ontvangstbewijs af binnen de vijf werkdagen nadat de informatie ontvangen werd. Als hij zulks nuttig acht, kan het toezichthoudend orgaan op basis van het evaluatieverslag overgaan tot een controle.
� 3. Onverminderd artikel 34, paragraaf 2, van verordening 910/2014, kan de Koning de referentienummers vaststellen voor normen inzake de gekwalificeerde elektronische archiveringsdienst. Indien de gekwalificeerde elektronische archiveringsdienst aan die normen voldoen, wordt aangenomen dat er overeenstemming is met alle of een deel van de in deze titel en in zijn bijlage I vastgestelde eisen. Desgevallend specifieert de Koning de eisen waarvan wordt aangenomen dat ze voldoen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 11, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-0d39f5014fc3ce00917f7769 (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
Art. XII.29. [1 Artikel 13 van verordening 910/2014 is van toepassing op de verlener van gekwalificeerde en van niet gekwalificeerde elektronische archiveringsdiensten omwille van een tekortkoming aan de verplichtingen bepaald in verordening 910/2014, in deze titel en in zijn bijlage I.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 12, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 4. - [1 Eisen betreffende de diensten van gekwalificeerde elektronische aangetekende zending]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 13, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-9bd0344149a80c42a35d1aa2 (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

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

### eidas-regulation-910-2014-consolidated-2024-05-20 p-bdf6fbf114d9c4903923cb55 (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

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

### eidas-regulation-910-2014-consolidated-2024-05-20 p-5633d846bcb22c45b34c3585 (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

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

### eidas-regulation-910-2014-consolidated-2024-05-20 p-cfc3678f261a0d3c477c3346 (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
Artikel 24
Eisen aan gekwalificeerde verleners van vertrouwensdiensten
▼M1
1.
Wanneer een gekwalificeerde verlener van vertrouwensdiensten een gekwalificeerd certificaat of een gekwalificeerde elektronische attestering van attributen afgeeft, moet hij of zij de identiteit en in voorkomend geval de specifieke attributen verifiëren van de natuurlijke persoon of de rechtspersoon aan wie het gekwalificeerde certificaat of de gekwalificeerde elektronische attestering van attributen moet worden afgegeven.
1 bis.
De in lid 1 bedoelde identiteitsverificatie wordt door de gekwalificeerde verlener van vertrouwensdiensten met daartoe geschikte middelen verricht, hetzij rechtstreeks, hetzij door een beroep te doen op een derde, op basis van een van de volgende methoden of indien nodig een combinatie daarvan, en conform de in lid 1 quater bedoelde uitvoeringshandelingen:
a)
door middel van de Europese portemonnee voor digitale identiteit of een aangemeld elektronisch identificatiemiddel dat voldoet aan de vereisten van artikel 8 wat betreft het betrouwbaarheidsniveau „hoog”;
b)
door middel van een certificaat van een gekwalificeerde elektronische handtekening of van een gekwalificeerd elektronisch zegel, afgegeven overeenkomstig punt a), c) of d);
c)
door middel van andere identificatiemethoden ter waarborging van de identificatie van de persoon met een hoog niveau van vertrouwen, waarvan de overeenstemming wordt bevestigd door een conformiteitsbeoordelingsinstantie;
d)
door de fysieke aanwezigheid van de natuurlijke persoon of van een gemachtigde vertegenwoordiger van de rechtspersoon, volgens passende bewijzen en procedures, overeenkomstig nationaal recht.
1 ter.
De in lid 1 bedoelde verificatie van de attributen wordt door de gekwalificeerde verlener van vertrouwensdiensten met daartoe geschikte middelen verricht, hetzij rechtstreeks, hetzij door een beroep te doen op een derde, op basis van een van de volgende methoden of indien nodig op basis van een combinatie daarvan, overeenkomstig de in lid 1 quater bedoelde uitvoeringshandelingen:
a)
door middel van de Europese portemonnee voor digitale identiteit of een aangemeld elektronisch identificatiemiddel dat voldoet aan de vereisten van artikel 8 wat betreft het betrouwbaarheidsniveau „hoog”;
b)
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-849b1de3e12a552d480fe22d (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
door middel van een certificaat van een gekwalificeerde elektronische handtekening of van een gekwalificeerd elektronisch zegel, afgegeven overeenkomstig lid 1 bis, punt a), c) of d);
c)
door middel van een gekwalificeerde elektronische attestering van attributen;
d)
door middel van andere methoden ter waarborging van de verificatie van de attributen met een hoog niveau van vertrouwen, waarvan de overeenstemming wordt bevestigd door een conformiteitsbeoordelingsinstantie;
e)
door de fysieke aanwezigheid van de natuurlijke persoon of van een gemachtigde vertegenwoordiger van de rechtspersoon, volgens passende bewijzen en procedures, overeenkomstig nationaal recht.
„1 quater.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de identiteits- en attributenverificatie overeenkomstig de leden 1, 1 bis en 1 ter van dit artikel. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.”;
▼B
2.
Een gekwalificeerde verlener van vertrouwensdiensten die gekwalificeerde vertrouwensdiensten verleent:
▼M1
a)
informeert het toezichthoudend orgaan ten minste één maand voor de doorvoering van een wijziging in de verlening van zijn gekwalificeerde vertrouwensdiensten of ten minste drie maanden in geval van een voornemen om die activiteiten te staken;
▼B
b)
neemt personeelsleden, en, waar van toepassing, onderaannemers in dienst die over de noodzakelijke deskundigheid, betrouwbaarheid, ervaring, en kwalificaties beschikken, en die een passende opleiding hebben genoten met betrekking tot regels inzake beveiliging en bescherming van persoonsgegevens, en past administratieve en managementprocedures toe die voldoen aan Europese of internationale normen;
c)
zorgt ervoor dat hij, in verband met het risico op de in artikel 13 bedoelde aansprakelijkheid voor schade, voldoende financiële middelen ter beschikking heeft en/of sluit, overeenkomstig het nationale recht, een toereikende aansprakelijkheidsverzekering af;
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-216053870db563604cd1a20b (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
▼M1
d)
verstrekt individueel aan personen die gebruik wensen te maken van een gekwalificeerde vertrouwensdienst duidelijke, volledige en gemakkelijk toegankelijke informatie in een voor het publiek toegankelijke plaats over de precieze voorwaarden betreffende het gebruik van die dienst, met inbegrip van eventuele beperkingen op het gebruik ervan, alvorens een contractuele verbintenis aan te gaan;
e)
maakt gebruik van betrouwbare systemen en producten die beschermd zijn tegen wijziging en die de technische veiligheid en betrouwbaarheid waarborgen van de processen die zij ondersteunen, onder meer door gebruik te maken van passende cryptografische technieken;
▼B
f)
maakt gebruik van betrouwbare systemen voor de opslag van aan hem verstrekte gegevens in verifieerbare vorm, zodat:
i)
de gegevens uitsluitend publiek beschikbaar zijn indien de persoon op wie de gegevens betrekking hebben, hiervoor toestemming heeft gegeven,
ii)
alleen bevoegde personen de opgeslagen gegevens kunnen invoeren en wijzigen,
iii)
de authenticiteit van de gegevens kan worden gecontroleerd;
▼M1
f bis)
voert, niettegenstaande artikel 21 van Richtlijn (EU) 2022/2555, passend beleid en treft overeenkomstige maatregelen om juridische, zakelijke, operationele en andere directe of indirecte risico’s met betrekking tot de verlening van de gekwalificeerde vertrouwensdienst te beheersen, waaronder ten minste maatregelen in verband met:
i)
de registratie en instapprocedures voor een dienst;
ii)
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-43034cccaf205fe78d0cf4a8 (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
de procedurele of administratieve controles;
iii)
het beheer en de uitvoering van diensten;
f ter)
stelt het toezichthoudend orgaan, de identificeerbare getroffen personen, andere relevante bevoegde organen indien van toepassing en, op verzoek van het toezichthoudend orgaan, het publiek indien dit van algemeen belang is, onverwijld en in elk geval binnen 24 uur na het incident in kennis van beveiligingsinbreuken of verstoringen in de verlening van de dienst of de uitvoering van de maatregelen bedoeld in punt f bis, i), ii) of iii), die een aanzienlijk effect hebben op de verleende vertrouwensdienst of op de daarin bijgehouden persoonsgegevens;
▼M1
g)
neemt passende maatregelen tegen vervalsing, diefstal of verduistering van gegevens, of het onrechtmatig wissen, wijzigen of ontoegankelijk maken van gegevens;
h)
legt zo lang als nodig, nadat de gekwalificeerde verlener van vertrouwensdiensten zijn activiteiten heeft gestaakt, alle relevante informatie vast met betrekking tot de gegevens die de gekwalificeerde verlener van vertrouwensdiensten heeft afgegeven en ontvangen, en houdt die informatie toegankelijk, om ten behoeve van gerechtelijke procedures bewijzen te kunnen leveren en om de continuïteit van de dienst te waarborgen. Dit vastleggen mag elektronisch plaatsvinden;
i)
heeft een geactualiseerd beëindigingsplan om de continuïteit van de dienst te verzekeren in overeenstemming met de door het toezichthoudend orgaan op grond van artikel 46 ter, lid 4, punt i), geverifieerde bepalingen;
▼M1 —————
▼B
k)
legt, indien het gaat om gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, een certificatendatabank aan en houdt deze actueel.
▼M1
Het toezichthoudend orgaan kan om informatie, anders dan de overeenkomstig punt a) van de eerste alinea verstrekte informatie, of het resultaat van een conformiteitsbeoordeling verzoeken en kan voorwaarden verbinden aan de toestemming voor het doorvoeren van de voorgenomen wijzigingen in de gekwalificeerde vertrouwensdiensten. Indien de verificatie niet binnen drie maanden na de kennisgeving is afgerond, brengt het toezichthoudend orgaan de verlener van vertrouwensdiensten op de hoogte van de redenen voor de vertraging en van de termijn waarbinnen de verificatie afgerond zal zijn.
▼B
3.
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-7b8dea2ed5d5c928210effe4 (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
Indien een gekwalificeerde verlener van vertrouwensdiensten die gekwalificeerde certificaten afgeeft, beslist een certificaat in te trekken, dan registreert hij deze intrekking in zijn certificatendatabank en maakt hij de ingetrokken status van het certificaat tijdig, en in elk geval binnen 24 uur na ontvangst van het verzoek, bekend. De intrekking wordt onmiddellijk na de bekendmaking ervan van kracht.
4.
Wat lid 3 betreft, verstrekken gekwalificeerde verleners van vertrouwensdiensten die gekwalificeerde certificaten afgeven, aan elke vertrouwende partij informatie over de geldigheid of ingetrokken status van door hen afgegeven gekwalificeerde certificaten. Deze informatie is op elk moment, en ook na de geldigheidsduur van het certificaat, in ieder geval per certificaat beschikbaar in een geautomatiseerde vorm die betrouwbaar, kosteloos en efficiënt is.
▼M1
4 bis.
De leden 3 en 4 zijn van overeenkomstige toepassing op de intrekking van gekwalificeerde elektronische attesteringen van attributen.
4 ter.
De Commissie is bevoegd overeenkomstig artikel 47 gedelegeerde handelingen vast te stellen met daarin de in lid 2, punt f bis), van dit artikel bedoelde extra maatregelen.
5.
Uiterlijk op 21 mei 2025 stelt de Commissie door middel van uitvoeringshandelingen een lijst met referentienormen en, waar nodig, specificaties en procedures vast voor de in lid 2 van dit artikel bedoelde vereisten. Indien die normen, specificaties en procedures worden nageleefd, wordt aangenomen dat er overeenstemming is met de in dit lid bepaalde vereisten. De uitvoeringshandelingen worden volgens de in artikel 48, lid 2, bedoelde onderzoeksprocedure vastgesteld.
▼M1
```

### eidas-regulation-910-2014-consolidated-2024-05-20 p-6669363459f4dba858ecf99e (cited by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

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

### eidas-regulation-910-2014-consolidated-2024-05-20 p-ee85d8ef94877a53fe881aef (context by lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607)

```text
betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG
HOOFDSTUK I
ALGEMENE BEPALINGEN
▼M1
```

### economic-law-code-2013 p-de8b9c97e706f460659482d3 (context by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.12. [1 Onverminderd de overige wettelijke en reglementaire informatievoorschriften voldoet de reclame die deel uitmaakt van een dienst van de informatiemaatschappij, of een dergelijke dienst vormt, aan de volgende voorwaarden :
1� onmiddellijk na de ontvangst ervan is de reclame, vanwege de globale indruk, met inbegrip van de presentatie, duidelijk als zodanig herkenbaar. Indien dit niet het geval is draagt zij leesbaar, goed zichtbaar en ondubbelzinnig de vermelding "reclame";
2� de natuurlijke of rechtspersoon voor wiens rekening de reclame geschiedt, is duidelijk te identificeren;
3� verkoopbevorderende aanbiedingen, zoals aankondigingen van prijsverminderingen en eraan verbonden aanbiedingen, zijn duidelijk als zodanig herkenbaar en de voorwaarden om van deze aanbiedingen gebruik te kunnen maken, zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid;
4� verkoopbevorderende wedstrijden of spelen zijn duidelijk als zodanig herkenbaar en de deelnemingsvoorwaarden zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0328e412d586d75d3085e1a5 (cited by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.13. [1 � 1. Het gebruik van elektronische post voor reclame is verboden zonder de voorafgaande, vrije, specifieke en ge�nformeerde toestemming van de geadresseerde van de boodschappen.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid.
� 2. Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :
1� hij verschaft duidelijke en begrijpelijke informatie over het recht zich te verzetten tegen het ontvangen, in de toekomst, van reclame;
2� hij duidt een geschikt middel aan om dit recht langs elektronische weg effici�nt uit te oefenen en stelt dit middel ter beschikking.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, bepaalt de Koning de modaliteiten volgens dewelke de dienstverleners de wil van de bestemmeling respecteren om niet langer reclame via elektronische post te ontvangen.
� 3. Bij het versturen van reclame per elektronische post is het verboden :
1� het elektronisch adres of de identiteit van een derde te gebruiken;
2� informatie te vervalsen of te verbergen die het mogelijk maakt de oorsprong van de boodschap van de elektronische post of de weg waarlangs hij overgebracht werd te herkennen;
3� de bestemmeling van de boodschappen aan te moedigen om websites te bezoeken die artikel XII.12 overtreden.
� 4. De dienstverlener moet het bewijs leveren dat reclame via elektronische post werd gevraagd.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-d630480dd0da528a6e4ae49d (context by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.2. [1 Het starten en het uitoefenen van een activiteit van dienstverlener op het gebied van de informatiemaatschappij worden niet afhankelijk gesteld van een voorafgaande vergunning of enige andere vereiste met gelijke werking.
Het eerste lid laat vergunningsstelsels onverlet die niet specifiek en uitsluitend betrekking hebben op de diensten van de informatiemaatschappij, of die vallen onder de stelsels van vergunningen bepaald in Titel III van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 2. - [1 Het beginsel van vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-71961c3fd561e5e2a55f1a68 (cited by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.3. [1 Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi� van toepassing zijnde vereisten voldoen.
Het vrije verkeer van diensten van de informatiemaatschappij op Belgisch grondgebied, verricht door een in een andere lidstaat gevestigde dienstverlener, is niet beperkt door de vereisten toepasselijk in Belgi� of in andere staten.
Het eerste en het tweede lid zijn gericht op de specifieke of algemene vereisten inzake de diensten van de informatiemaatschappij en de verleners van deze diensten. Zij hebben geen betrekking op de vereisten inzake goederen als zodanig, de fysieke levering ervan of diensten die niet langs elektronische weg worden verleend.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 3. - [1 Afwijkingen van het beginsel van het vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1cd3f7e6f685614647c23874 (context by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. XII.4.[1 In afwijking van artikel XII.3, [2 blijven Boek II, Titel II, Hoofdstuk V, Afdelingen 2 tot 4, en Boek III, Titel I van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen van toepassing.]2
In afwijking van artikel XII.3 is de reclame voor de verhandeling van aandelen van maatschappijen die collectief beleggen in effecten, zoals bedoeld in artikel 105 van de wet van 4 december 1990 op de financi�le transacties en de financi�le markten, onderworpen aan de wetgeving van de staat van verhandeling.
```

### economic-law-code-2013 p-f07e36a688759bc5362bcd32 (cited by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Artikel XII.3 is niet van toepassing :
1� op de vrijheid van de partijen om het op hun contract toepasselijke recht te kiezen;
2� op contractuele verplichtingen betreffende consumentenovereenkomsten;
3� op het auteursrecht en naburige rechten, rechten met betrekking tot de ligging van halfgeleidende producten, rechten sui generis inzake gegevensbanken, industri�le eigendomsrechten;
4� wat betreft de formele geldigheid van contracten waarbij rechten op onroerende zaken ontstaan of worden overgedragen, indien op die contracten ingevolge het recht van de lidstaat waar de onroerende zaak is gelegen, verplichte vormvereisten van toepassing zijn;
5� op de toelating van ongevraagde reclame via elektronische post.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2016-03-13/07, art. 754, 033; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### email-advertising-royal-decree-2003-04-04 p-b6a8293c03a3e6aae6091354 (context by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Tekst
```

### email-advertising-royal-decree-2003-04-04 p-945a93915a0e24d5fe9c346b (cited by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Artikel 1. In afwijking van artikel 14, § 1, eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, en onverminderd hetgeen bepaald is in artikel 2 van dit besluit, is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :
1° bij zijn klanten, natuurlijke of rechtspersonen, indien elk van de volgende voorwaarden vervuld is :
a) hij heeft rechtstreeks hun elektronische contactgegevens verkregen in het kader van de verkoop van een product of een dienst, mits de wettelijke en reglementaire voorwaarden betreffende de bescherming van de private levenssfeer nageleefd zijn;
b) hij gebruikt de beschouwde elektronische contactgegevens uitsluitend voor gelijkaardige producten of diensten die hijzelf levert;
c) hij geeft aan de klanten, op het ogenblik waarop hun elektronische contactgegevens worden verzameld, de mogelijkheid om zich kosteloos en op gemakkelijke wijze tegen de uitbating te verzetten.
2° bij rechtspersonen als de elektronische contactgegevens die hij met dat doel gebruikt onpersoonlijk zijn.
```

### email-advertising-royal-decree-2003-04-04 p-861aea5805f23d9f547c7603 (context by lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e)

```text
Art. 2. Ieder persoon kan rechtstreeks aan een bepaalde dienstverlener zonder kosten en zonder een reden op te geven, zijn wil kenbaar maken om van hem geen reclame per elektronische post meer te ontvangen.
De dienstverlener is ertoe verplicht :
1° binnen een redelijke termijn per elektronische post een ontvangstbewijs te geven dat aan de betrokken persoon de registratie van zijn aanvraag bevestigt;
2° binnen een redelijke termijn de nodige maatregelen te nemen om de wil van deze persoon na te leven;
3° lijsten bij te werken met personen die hun wil kenbaar gemaakt hebben om van hem geen reclame per elektronische post te ontvangen.
```

### economic-law-code-2013 p-ba41c3c910ff289c3758f1b3 (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Art. VI.60.[1 � 1. De onderneming verstrekt de consument adequate toelichtingen over de voorgestelde overeenkomsten inzake financi�le diensten aan de hand waarvan de consument kan beoordelen of de voorgestelde overeenkomst en nevendiensten zijn afgestemd op zijn behoeften en financi�le situatie. Dergelijke toelichting wordt v��r de sluiting van de overeenkomst kosteloos aan de consument verstrekt.
De toelichtingen bevatten de volgende elementen:
a) de vereiste precontractuele informatie;
b) de essenti�le kenmerken van de voorgestelde overeenkomst, met inbegrip van mogelijke nevendiensten;
c) de specifieke gevolgen die de voorgestelde overeenkomst kan hebben voor de consument, onder meer, in voorkomend geval, bij wanbetaling of betalingsachterstand door de consument.
� 2. Indien een andere handeling van de Unie betreffende specifieke financi�le diensten bepalingen bevat inzake de aan de consumenten te geven adequate toelichtingen, zijn alleen de bepalingen inzake de adequate toelichtingen van die handeling van de Unie van toepassing op die specifieke financi�le diensten, tenzij in die handeling van de Unie anders is bepaald.
� 3. Indien de onderneming gebruikmaakt van online-instrumenten, heeft de consument in de precontractuele fase en, in gerechtvaardigde gevallen nadat de overeenkomst op afstand is gesloten, het recht om een menselijke tussenkomst te verzoeken en te verkrijgen in dezelfde taal als de taal waarin de precontractuele informatie overeenkomstig artikel VI.55, � 1, is verstrekt.]1
----------
(1)<W 2026-07-19/05, art. 19, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-273b96e2a9c5fcbd6aae8bac (cited by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Art. VI.61.[1 Onverminderd de voorschriften inzake oneerlijke handelspraktijken jegens consumenten bedoeld in titel 4, hoofdstuk 1, en de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, ontwerpen, organiseren, of exploiteren ondernemingen hun online interfaces niet op dusdanige wijze dat consumenten die afnemers van hun dienst zijn worden misleid of gemanipuleerd, of dat hun vermogen om vrije en ge�nformeerde beslissingen te nemen op een andere wijze wezenlijk wordt verstoord of beperkt.
Dit geldt in het bijzonder voor de volgende praktijken:
a) bepaalde keuzes meer op de voorgrond plaatsen wanneer de consumenten die hun dienst afnemen gevraagd wordt een beslissing te nemen;
b) consumenten die afnemer van de dienst zijn herhaaldelijk vragen een keuze te maken die zij reeds hebben gemaakt, met name door middel van pop-ups die de gebruikerservaring hinderen, of
c) de procedure voor het be�indigen van een dienst moeilijker maken dan de procedure om zich ervoor in te schrijven.]1
----------
(1)<W 2026-07-19/05, art. 22, 147; Inwerkingtreding : 14-08-2026>
Afdeling 4. - [1 Aan dit hoofdstuk gemene bepalingen]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.61/1. [1 Deze afdeling is van toepassing op alle overeenkomsten op afstand.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 22, 147; Inwerkingtreding : 14-08-2026>
Art. VI.61/2. [1 � 1. Bij via een online interface gesloten overeenkomsten op afstand zorgt de onderneming ervoor dat de consument de overeenkomst ook kan herroepen door gebruik te maken van een herroepingsfunctie.
De herroepingsfunctie wordt op een gemakkelijk leesbare manier aangeduid met de woorden "hier de overeenkomst herroepen" of een ondubbelzinnige overeenkomstige formulering. De herroepingsfunctie is gedurende de herroepingstermijn te allen tijde beschikbaar. De herroepingsfunctie wordt duidelijk zichtbaar op de online interface weergegeven en is gemakkelijk toegankelijk voor de consument.
� 2. De herroepingsfunctie stelt de consument in staat een online-herroepingsverklaring te verzenden, waarmee de onderneming in kennis wordt gesteld van het besluit van de consument om de overeenkomst te herroepen. Die online-herroepingsverklaring stelt de consument in staat gemakkelijk de volgende informatie te verstrekken of te bevestigen:
a) de naam van de consument;
b) de gegevens ter identificatie van de overeenkomst die de consument wenst te herroepen;
c) de gedetailleerde gegevens over het elektronisch middel waarmee de bevestiging van de herroeping naar de consument zal worden verstuurd.
� 3. Zodra de consument de online-herroepingsverklaring overeenkomstig paragraaf 2 heeft ingevuld, stelt de onderneming de consument middels een bevestigingsfunctie in staat deze bij hem in te dienen.
```

### economic-law-code-2013 p-1973e6b5f9dedc08f040f1ed (cited by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Die bevestigingsfunctie wordt op een goed leesbare manier aangeduid, en alleen met de woorden "herroeping bevestigen" of met een andere ondubbelzinnige overeenkomstige formulering.
� 4. Zodra de consument de bevestigingsfunctie activeert, stuurt de onderneming de consument op een duurzame gegevensdrager onverwijld een ontvangstbevestiging van de herroeping; die bevestiging bevat informatie over de inhoud daarvan en de datum en het tijdstip van indiening.
� 5. De consument wordt geacht het herroepingsrecht binnen de geldende herroepingstermijn te hebben uitgeoefend indien hij v��r het verstrijken van die termijn de in dit artikel bedoelde online-herroepingsverklaring heeft ingediend.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 23, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-819cbbcc8e4520ada908e9fb (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Art. VI.62.[1 Het komt aan de onderneming toe het bewijs te leveren dat ze heeft voldaan aan de verplichtingen inzake de informatie aan de consument, [2 adequate toelichtingen,]2 de naleving van de termijnen, de toestemming van de consument met het sluiten van de overeenkomst en, desgevallend, met de uitvoering ervan gedurende de herroepingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2026-07-19/05, art. 24, 147; Inwerkingtreding : 14-08-2026>
```

### eu-distance-financial-services-directive-2023-2673 p-f79eebc0184308edc87aa24d (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Artikel 3 wordt als volgt gewijzigd:
a)
het volgende lid wordt ingevoegd:
“1 ter. In het geval van overeenkomsten op afstand tussen een handelaar en een consument voor het verrichten van financiële diensten zijn alleen de artikelen 1 en 2, artikel 3, leden 2, 5, en 6, artikel 4, artikel 6 bis, artikel 8, lid 6, artikel 11 bis, de artikelen 16 bis tot en met 16 sexies, artikel 19, de artikelen 21 tot en met 23, artikel 24, leden 1 en 6, de artikelen 25 tot en met 27 en artikel 29 van toepassing.
Met uitzondering van artikel 21 geldt dat, indien overeenkomsten als bedoeld in de eerste alinea een initiële overeenkomst over diensten omvatten, gevolgd door een reeks opeenvolgende verrichtingen of een reeks in de tijd gespreide, afzonderlijke verrichtingen, van dezelfde aard, de in de eerste alinea bedoelde bepalingen alleen van toepassing zijn op de initiële overeenkomst.
Ingeval er geen initiële overeenkomst over diensten is gesloten, maar wel sprake is van opeenvolgende verrichtingen of een reeks afzonderlijke verrichtingen, van dezelfde aard en in de tijd gespreid met betrekking tot dezelfde contractspartijen, zijn de artikelen 16 bis en 16 quinquies uitsluitend van toepassing op de eerste verrichting.
Indien er evenwel gedurende meer dan één jaar geen verrichting van dezelfde aard wordt uitgevoerd, wordt de volgende verrichting geacht de eerste van een nieuwe reeks verrichtingen te zijn en zijn de artikelen 16 bis en 16 quinquies van toepassing.”
;
b)
in lid 3 wordt punt d) vervangen door:
“d)
voor financiële diensten die niet onder artikel 3, lid 1 ter, vallen;”.
2)
In artikel 6, lid 1, wordt punt h) vervangen door:
“h)
wanneer er een herroepingsrecht bestaat, de voorwaarden, de termijn en de procedures voor de uitoefening van dat recht overeenkomstig artikel 11, lid 1, alsmede het modelformulier voor herroeping in bijlage I, deel B, en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie als bedoeld in artikel 11 bis;”.
3)
Het volgende artikel wordt ingevoegd:
“Artikel 11 bis
Uitoefening van het herroepingsrecht bij via een online-interface gesloten overeenkomsten op afstand
```

### eu-distance-financial-services-directive-2023-2673 p-bc620d604177fb0cbbc3ac21 (cited by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
1. Bij via een online-interface gesloten overeenkomsten op afstand zorgt de handelaar ervoor dat de consument de overeenkomst ook kan herroepen door gebruik te maken van een herroepingsfunctie.
De herroepingsfunctie wordt op een gemakkelijk leesbare manier aangeduid met de woorden “hier de overeenkomst herroepen” of een ondubbelzinnige overeenkomstige formulering. De herroepingsfunctie moet gedurende de herroepingstermijn te allen tijde beschikbaar zijn. De herroepingsfunctie moet duidelijk zichtbaar op de online-interface worden weergegeven en gemakkelijk toegankelijk zijn voor de consument.
2. De herroepingsfunctie moet de consument in staat stellen een online-herroepingsverklaring te verzenden, waarmee de handelaar in kennis wordt gesteld van het besluit van de consument om de overeenkomst te herroepen. Die online-herroepingsverklaring stelt de consument in staat gemakkelijk de volgende informatie te verstrekken of te bevestigen:
a)
naam van de consument;
b)
de gegevens ter identificatie van de overeenkomst die de consument wenst te herroepen;
c)
nadere gegevens over de elektronische middelen waarmee de bevestiging van de herroeping naar de consument zal worden verstuurd.
3. Zodra de consument de online-herroepingsverklaring overeenkomstig lid 2 heeft ingevuld, stelt de handelaar de consument middels een bevestigingsfunctie in staat deze bij hem in te dienen.
Die bevestigingsfunctie wordt op een goed leesbare manier aangeduid, en alleen met de woorden “herroeping bevestigen” of met een andere ondubbelzinnige overeenkomstige formulering.
4. Zodra de consument de bevestigingsfunctie activeert, stuurt de handelaar de consument op een duurzame gegevensdrager onverwijld een ontvangstbevestiging van die herroeping; die bevestiging bevat informatie over de inhoud daarvan en de datum en het tijdstip van indiening.
5. De consument wordt geacht het herroepingsrecht binnen de geldende herroepingstermijn te hebben uitgeoefend indien hij vóór het verstrijken van die termijn de in dit artikel bedoelde online-herroepingsverklaring heeft ingediend.”.
4)
Het volgende hoofdstuk wordt ingevoegd:
“ Hoofdstuk III bis
Regels betreffende op afstand gesloten overeenkomsten inzake financiële diensten
```

### eu-distance-financial-services-directive-2023-2673 p-b5ae2a4476ef02f8758f8be4 (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Artikel 16 bis
Informatievoorschriften voor op afstand gesloten overeenkomsten inzake financiële diensten
1. Geruime tijd voordat de consument door een overeenkomst op afstand dan wel een daarmee overeenstemmend aanbod is gebonden, verstrekt de handelaar de consument, op een duidelijke en voor hem begrijpelijke wijze, de volgende informatie:
a)
de identiteit en het hoofdbedrijf van de handelaar en, in voorkomend geval, de identiteit en het hoofdbedrijf van de handelaar namens wie deze optreedt;
b)
het geografisch adres waar de handelaar is gevestigd alsook het telefoonnummer en het e-mailadres van de handelaar, of de gegevens van andere communicatiewijzen die door de handelaar worden aangeboden en, in voorkomend geval, die van de handelaar namens wie hij optreedt; al die door de handelaar aangeboden communicatiewijzen zorgen ervoor dat de consument snel contact met de handelaar kan opnemen en efficiënt met de handelaar kan communiceren en stellen de consument in staat de schriftelijke correspondentie met de handelaar op een duurzame gegevensdrager te bewaren;
c)
de relevante contactgegevens die de consument in staat stellen eventuele klachten te richten aan de handelaar en, in voorkomend geval, aan de handelaar namens wie deze optreedt;
d)
indien de handelaar ingeschreven staat in een handels- of soortgelijk openbaar register, het register waar de handelaar staat ingeschreven en het inschrijvingsnummer of een soortgelijke wijze van identificatie in dat register;
e)
indien de activiteiten van de handelaar onderworpen zijn aan een vergunningsplicht, de naam, het adres, de website en alle andere contactgegevens van de bevoegde toezichthoudende autoriteit;
f)
een beschrijving van de belangrijkste kenmerken van de financiële dienst;
g)
de totale prijs die de consument aan de handelaar moet betalen voor de financiële dienst, met inbegrip van alle daarmee samenhangende vergoedingen, kosten en uitgaven, alsmede alle via de handelaar te betalen belastingen, of, indien de exacte prijs niet kan worden aangegeven, de grondslag voor de berekening van de prijs, zodat de consument de prijs kan verifiëren;
h)
indien van toepassing, informatie over de gevolgen van betalingsachterstand of wanbetaling;
i)
```

### eu-distance-financial-services-directive-2023-2673 p-737eb1c98a862348d8d7303d (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
In artikel 29 wordt lid 1 vervangen door:
“1. Indien een lidstaat gebruikmaakt van een van de regelgevingsopties als bedoeld in artikel 3, lid 4, artikel 6, leden 7 en 8, artikel 7, lid 4, artikel 8, lid 6, artikel 9, leden 1 bis en 3, artikel 16, tweede en derde alinea, artikel 16 bis, leden 2 en 9, artikel 16 ter, lid 7, en artikel 16 sexies, stelt hij de Commissie daar uiterlijk op 19 december 2025 van in kennis, alsook van eventuele latere wijzigingen.”
.
7)
Bijlage I wordt gewijzigd overeenkomstig bijlage I bij deze richtlijn.
```

### eu-distance-financial-services-directive-2023-2673 p-a7a06a481d5da5bdb0b57898 (cited by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Artikel 2
Omzetting en evaluatie
1. De lidstaten dienen uiterlijk op 19 december 2025 de nodige wettelijke en bestuursrechtelijke bepalingen vast te stellen en bekend te maken om aan deze richtlijn te voldoen. Zij delen de Commissie de tekst van die bepalingen onverwijld mee.
Zij passen die bepalingen toe met ingang van 19 juni 2026.
Wanneer de lidstaten die bepalingen aannemen, wordt in die bepalingen zelf of bij de officiële bekendmaking ervan naar deze richtlijn verwezen. In de bepalingen wordt tevens vermeld dat verwijzingen in bestaande wettelijke en bestuursrechtelijke bepalingen naar de bij deze richtlijn ingetrokken richtlijn, gelden als verwijzingen naar de onderhavige richtlijn. De regels voor die verwijzing en de formulering van die vermelding worden vastgesteld door de lidstaten.
2. De lidstaten delen de Commissie de tekst van de belangrijkste nationaalrechtelijke bepalingen mee die zij op het onder deze richtlijn vallende gebied vaststellen.
3. De Commissie dient uiterlijk op 31 juli 2030 bij het Europees Parlement en de Raad een verslag in over de toepassing van de richtlijn, onder meer wat de herroepingsfunctie betreft. In dit verslag worden ook de werking van de eengemaakte markt voor op afstand overeengekomen financiële dienstverlening in de Unie en de impact van deze richtlijn op ander relevant Unierecht beoordeeld.
```

### eu-distance-financial-services-directive-2023-2673 p-243c33cb1bc7caa824ecae3d (context by lk-a49141bb-7d26-480d-bab4-30cbac559f8d)

```text
Artikel 3
Intrekking
Richtlijn 2002/65/EG wordt met ingang van 19 juni 2026 ingetrokken.
Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar Richtlijn 2011/83/EU, zoals gewijzigd bij deze richtlijn, en worden gelezen volgens de concordantietabel in de bijlage bij deze richtlijn.
```

### economic-law-code-2013 p-60c2d08ca5a4a477c4ca9aed (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. VI.3. [1 � 1. Behalve bij openbare verkoop, duidt elke onderneming die aan de consument goederen te koop aanbiedt, de prijs hiervan schriftelijk en ondubbelzinnig aan.
Indien de goederen te koop uitgestald zijn, is de prijs bovendien leesbaar en goed zichtbaar aangeduid.
� 2. Elke onderneming die aan de consument homogene diensten aanbiedt, duidt de prijs hiervan schriftelijk, leesbaar, goed zichtbaar en ondubbelzinnig aan.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-e3ea0e57fdfac00bb020675f (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. VI.4.[1 [2 Onverminderd artikel VI. 7/1, is de aangeduide prijs]2 de door de consument totaal te betalen prijs, waaronder is begrepen: de belasting over de toegevoegde waarde, alle overige taksen en de kosten van alle diensten die door de consument verplicht moeten worden bijbetaald.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-05-15/02, art. 41, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
```

### economic-law-code-2013 p-5305aa8f53881db5c8d6ad19 (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. VI.5. [1 De prijzen voor consumenten zijn minstens in euro vermeld.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-a0da0b0bf1d9e0b20c4f4482 (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
(3)<W 2015-12-18/17, art. 48, 029; Inwerkingtreding : 08-01-2016>
(4)<W 2019-05-02/28, art. 7, 077; Inwerkingtreding : 01-12-2019>
(5)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(6)<W 2022-05-08/01, art. 8, 107; Inwerkingtreding : 28-05-2022>
(7)<W 2022-09-25/14, art. 10, 120; Inwerkingtreding : 26-01-2023>
(8)<W 2026-07-22/06, art. 5, 148; Inwerkingtreding : 27-09-2026>
Art. VI.2/1. [1 Artikel VI.2 is ook van toepassing wanneer de onderneming digitale inhoud die niet op een materi�le drager wordt geleverd of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens verstrekt aan de onderneming of zich ertoe verbindt deze te verstrekken, behalve wanneer de persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op materi�le drager wordt geleverd of de digitale inhoud of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 9, 107; Inwerkingtreding : 28-05-2022>
Art. VI.2/2. [1 De vorm en de inhoud van de in artikel VI.2, eerste lid, 5�, bedoelde geharmoniseerde kennisgeving en van het in artikel VI.2, eerste lid, 13�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]1
----------
(1)<Ingevoegd bij W 2026-07-22/06, art. 6, 148; Inwerkingtreding : 27-09-2026>
HOOFDSTUK 2. - [1 Prijsaanduiding]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-4db380129ce1933f81b17404 (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. VI.6. [1 Elke reclame voor consumenten die gewag maakt van een prijs, vermeldt die overeenkomstig de voorschriften van de artikelen VI.4 en VI.5, alsmede van de met toepassing van artikel VI.7, 1� vastgestelde bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3207ce69490222401948bf65 (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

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

### economic-law-code-2013 p-db3b87b48527e264c759ada2 (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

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

### price-indication-order-form-royal-decree-1996-06-30 p-74858ac3a3d881bceb79a3be (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 15. Als de consument om de uitvoering van een homogene dienst verzoekt door middel van een communicatietechniek op afstand, buiten een tekoopaanbieding op afstand, zoals bedoeld in artikel 77 van voornoemde wet van 14 juli 1991 moet de verkoper, indien hij bereid is de dienst uit te voeren en indien de consument dit vraagt, hiervan het tarief ter kennis brengen door middel van om het even welk bewijsmiddel en voorafgaand aan het sluiten van de overeenkomst.
Afdeling 2. - Prijsaanduiding van niet-homogene diensten.
```

### price-indication-order-form-royal-decree-1996-06-30 p-5cc4279ed734633a916d50d7 (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 16. In geval van een tekoopaanbieding van niet-homogene diensten van hoofdzakelijk niet-intellectuele aard moet een bestek worden afgeleverd aan de consument, voor zover deze hierom verzoekt en de verkoper bereid is de dienst te verlenen.
```

### price-indication-order-form-royal-decree-1996-06-30 p-28b496a9275d8c35bb4ad432 (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 17. Het bestek vermeldt :
1° de naam en/of de maatschappelijke benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;
2° de beschrijving en de aard van de te verlenen diensten en eventuele leveringen;
3° de forfaitair berekende prijs of de prijs bepaalbaar door verwijzing naar criteria die een direct verband houden met de aard van de dienst;
4° de datum en de geldigheidsduur van het bestek;
5° de schatting van de duur van de uitvoering.
```

### price-indication-order-form-royal-decree-1996-06-30 p-fccb047e2925b48aeefc69e7 (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 18. Alvorens een bestek opgesteld wordt, moet de consument ingelicht worden over de prijs van het bestek, tenzij dat kosteloos is.
HOOFDSTUK IV. - De bestelbon.
```

### price-indication-order-form-royal-decree-1996-06-30 p-a5513c941c52518306cb487e (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 12bis. <Ingevoegd bij KB 2004-09-21/35, art. 1; Inwerkingtreding : 11-10-2004> In afwijking van de bepalingen van de artikelen 6 tot 9, is de aanduiding van de prijs per meeteenheid niet verplicht voor voorverpakte producten in vooraf bepaalde hoeveelheden die te koop worden aangeboden door verkopers die over een netto verkoopsoppervlakte gelijk aan, of minder dan 150 m2 beschikken.
HOOFDSTUK III. - De prijsaanduiding van diensten.
Afdeling 1. - Prijsaanduiding van homogene diensten.
```

### price-indication-order-form-royal-decree-1996-06-30 p-39aea9874c71f32e0cb8a483 (cited by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 13. De prijs van homogene diensten, zowel van hoofdzakelijk materiële aard als van hoofdzakelijk intellectuele aard, moet forfaitair aangeduid worden of door verwijzing naar parameters die een direct verband houden met de aard van de dienst. De aangenomen parameters moeten uitdrukkelijk aangegeven worden.
```

### price-indication-order-form-royal-decree-1996-06-30 p-95cc916064d9793bd0e1a90b (context by lk-e6afc984-3f46-48ac-b91a-aa98793280b5)

```text
Art. 14. § 1. De prijs van homogene diensten moet aangeduid worden door middel van een tarief aangebracht op een goed zichtbare manier en op een van buiten van de inrichting, het lokaal, het kraam of het voertuig waar de diensten te koop worden aangeboden, goed zichtbare plaats.
§ 2. Nochtans voor de winkelbedrijven met menigvuldige afdelingen, moet het tarief minstens, op een goed zichtbare wijze, worden aangebracht bij de toegang tot het departement of de betrokken afdeling.
§ 3. Bij tekoopaanbieding ten huize van de consument, ten huize van een andere natuurlijke persoon dan de koper of op de arbeidsplaats van de consument, moet het tarief van de aangeboden diensten ter beschikking worden gesteld van de consument.
```

### employment-contracts-act-1978 p-1821d77703706ca86a182768 (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 77/4.[1 � 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 � 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
� 2. Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
� 3. [4 ...]4
� 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven.
� 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
� 6. De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij � 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, � 7, derde lid.
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-686e0d4654cc8d01c4c7e3dc (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/5. [1 � 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
� 2. De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-ec8dff3b18adb7a8e4c803ab (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-2844a3f9a986b4692d4b41ee (cited by lk-5d00c73c-8c45-4903-be37-16048a905d2f, lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, � 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-3bd98fad43191818a3e25264 (context by lk-5d00c73c-8c45-4903-be37-16048a905d2f)

```text
Art. 78.
<Opgeheven bij W 2013-12-26/08, art. 46, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### rva-infoblad-e21-construction-economic p-f5d704cd7d3c28466829bd67 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infoblad-e21-construction-economic p-a72719a96ed494a959daa741 (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Hebben uw arbeiders recht op een supplement bovenop hun uitkering?
De wet voorziet twee supplementen:
Een supplement voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Bij tijdelijke werkloosheid wegens werkgebrek op grond van economische oorzaken hebben uw arbeiders in de bouwsector recht op een supplement bovenop hun werkloosheidsuitkering voor elke dag waarop ze tijdelijk werkloos worden gesteld. Het minimumbedrag van het supplement bedraagt 2 euro per werkloosheidsdag.
U moet dit supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een Fonds voor Bestaanszekerheid.
Daarnaast voorziet de wet van 5 november 2023 houdende diverse bepalingen (BS 23.11.2023) dat uw arbeiders vanaf 1 januari 2024 mogelijks (*) ook nog recht hebben op een bijkomende toeslag van 5,20 euro per dag (geïndexeerde bedrag, geldig vanaf 1 februari 2025) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering:
indien het bruto maandloon van uw arbeiders niet hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;
indien het bruto maandloon van uw arbeiders hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Deze toeslag compenseert het feit dat het bedrag van de tijdelijke werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) vanaf 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
U moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
(*) Uitzondering: u moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor uw arbeiders een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag.
```

### rva-infoblad-e21-construction-economic p-849ce54bc54a0f3f69f90fb4 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Formulieren en attesten
C3.2-Werknemer
```

### employment-contracts-act-1978 p-5effa6e734fa5c29ae711643 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, � 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-b626b711710a1c2f2d0d2670 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-ebcc86185fdf1645bbd7ddd7 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden v��r de in artikel 28, 2�, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-0106a7dc2c31f62a0b3d9246 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 30sexies. [1 � 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, � 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
� 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
� 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
� 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978 p-8858110aa775d2c61cb167d5 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (cited by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-communications-royal-decree-2011 p-0eddaaf67c2a9466f937f0ee (context by lk-23bf0453-8653-4058-b393-280b2ea1fd70, lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 3bis. [1 De annulering bedoeld in artikel 1ter, derde lid, wordt verricht volgens de nadere regelen bepaald in de artikelen 2 en 3.]1
----------
(1)<Ingevoegd bij KB 2014-02-03/20, art. 4, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbei
[... 787 characters]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving
[... 1191 characters after]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### rva-communications-royal-decree-2011 p-fee328b92d7c5a5035965fb8 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 5. Opgeheven worden :
1° het koninklijk besluit van 20 november 2002 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de elektronische wijze van mededeling betreft;
2° het koninklijk besluit van 3 mei 1999 tot uitvoering van artikel 50, derde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 20 november 2002.
```

### rva-communications-royal-decree-2011 p-b1bfffb7a7b5e088efa6abf5 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
Voor de toepassing van artikel 3, § 1, eerste lid, 1° wordt geen rekening gehouden met de mededelingen verzonden voor de inwerkingtreding van dit besluit.
```

### rva-communications-royal-decree-2011 p-3a3dbcd594f92ad947f4fee2 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### socialsecurity-temporary-unemployment-application-about p-416eebb3c2f5bf7d4e103543 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
À propos du chômage temporaire
```

### socialsecurity-temporary-unemployment-application-about p-176c5ce6ad8e789febd0358c (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Communications chômage temporaire et service en ligne
Le service en ligne «Chômage temporaire» permet une transmission électronique de données par laquelle les données de la communication chômage temporaire destinée à l’ONEM sont immédiatement enregistrées et restent disponibles pour consultation, modification et annulation.
Le service en ligne «Chômage temporaire» permet, à côté des voies traditionnelles (lettre recommandée ou fax), une communication électronique de données qui sont immédiatement enregistrées en site central et restent disponibles pour consultation, modification et annulation.
Les communications chômage temporaire doivent obligatoirement être envoyées électroniquement, via le service en ligne sur ce site portail ou via le canal batch. Vous pouvez retrouver plus d’informations concernant le canal batch dans la rubrique TechLib.
```

### socialsecurity-temporary-unemployment-application-about p-3b1e199092d29a1b4b1fdea4 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Intempéries – Manque de travail – Accident technique
Les articles de la loi sur les contrats de travail règlent les situations dans lesquelles le contrat de travail d'ouvriers est suspendu:
49 (accident technique),
50 (intempéries) et,
51 (manque de travail résultant de causes économiques)
77/4 à 77/7 (suspension employés)
À cet effet, les conditions réglementaires propres à chacune de ces formes de chômage temporaire doivent être remplies. L'obligation de communication à l'ONEM est une de ces conditions.
Si le contrat de travail n'a pas été suspendu dans les règles, le travailleur a droit à une rémunération à la charge de l'employeur et il ne peut pas percevoir d'allocations de chômage.
```

### rva-temporary-unemployment-electronic-communication p-eafef34c59b4076e9712c491 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Inhoud van deze pagina
E53
Laatste update : 20.09.2024
Snelle toegang
```

### rva-temporary-unemployment-electronic-communication p-7a4cc34a52d574f644e79f51 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Tijdelijke werkloosheid – Elektronische mededeling aan de RVA
Mededelingen tijdelijke werkloosheid aan de RVA moeten elektronisch gebeuren1, behalve als u zich in een van de situaties bevindt waarvoor een uitzondering geldt op het principe van de verplichte elektronische mededeling (zie 'Vervanging van de elektronische mededeling door een aangetekende brief').
Wanneer u tijdelijke werkloosheid invoert, moet u een aantal formaliteiten vervullen.
Zo moet u in de volgende gevallen een mededeling sturen aan de RVA:
Voorafgaand, bij de invoering van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken;
De aard van de technische stoornis, bij de invoering van tijdelijke werkloosheid wegens een technische stoornis;
De aard van de overmacht, bij de invoering van tijdelijke werkloosheid wegens overmacht (behalve medische overmacht)
in geval van tijdelijke werkloosheid wegens slecht weer, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een gebrek aan werk om economische oorzaken, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid wegens een technische stoornis, op de eerste effectieve werkloosheidsdag van de maand;
In geval van tijdelijke werkloosheid als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out.
1 Wet van 03.07.1978 betreffende de arbeidsovereenkomsten, gewijzigd door de programmawet van 04.07.2011, BS van 19.07.2011 en het KB van 14.11.2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, BS 30.11.2011.
```

### rva-temporary-unemployment-electronic-communication p-96d91d7f23590f907fd8068e (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Hoe doet u de elektronische mededeling aan de RVA?
De elektronische mededeling gebeurt via de portaalsite van de sociale zekerheid.
Om een elektronische mededeling te kunnen doen, moet de onderneming toegang hebben tot de beveiligde onlinediensten van de sociale zekerheid.
Als u al een toegang hebt voor de onderneming, kunt u zich aanmelden met uw elektronische identiteitskaart of uw gebruikersnaam en wachtwoord.
Als u nog niet beschikt over een toegang voor uw onderneming, moet een verantwoordelijke van uw onderneming een aanvraag voor elektronische toegang indienen.
Hebt u problemen met de toegang? Neem dan contact op met het contactcenter Eranova (tel. 02/511.51.51 of contactcenter@eranova.fgov.be).
De werkgevers en de sociaal secretariaten kunnen hun mededelingen aan de RVA niet alleen via de portaalsite van de sociale zekerheid doen, maar ook via batch (gestructureerde elektronische berichten).
De nodige info om gestructureerde berichten te versturen vindt u op de site www.socialsecurity.be.
Indien de mededeling betrekking heeft op uitzendkrachten, wordt deze altijd verstuurd door het uitzendkantoor
```

### rva-temporary-unemployment-electronic-communication p-5a1e5dc2b3996a89d0b84e31 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Voordelen
De elektronische mededeling biedt onder meer de volgende voordelen:
Snelle behandeling van de elektronische mededeling door de RVA.
Als de mededeling niet in orde is (bv. onvolledig), contacteert de RVA u onmiddellijk en kunt u de situatie regulariseren door een nieuwe mededeling te sturen of door de ontbrekende gegevens over te maken.
Meer rechtszekerheid. U ontvangt voor elke elektronische mededeling een elektronische bevestiging en een uniek ticketnummer waarmee u uw elektronische mededeling kunt raadplegen (via de portaalsite van de sociale zekerheid of via batch, afhankelijk van de manier waarop u de mededeling heeft gedaan).
Indien nodig, kunt u een elektronische mededeling annuleren of wijzigen.
U kunt ook een document downloaden met een samenvatting van uw mededeling.
```

### rva-temporary-unemployment-electronic-communication p-9b28b09a7b7649dae4b80ae2 (cited by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Vervanging van de elektronische mededeling door een aangetekende brief
In de volgende drie gevallen mag u de elektronische mededeling vervangen door een aangetekende brief gericht aan het werkloosheidsbureau van de RVA van de plaats waar de onderneming is gevestigd:
```

### rva-temporary-unemployment-electronic-communication p-6dd9e315468013acf0b11661 (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Eerste mededeling
U verricht voor het eerst een mededeling tijdelijke werkloosheid ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven zal het werkloosheidsbureau van de RVA u een brief sturen met informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dat principe, zodat u daaraan kunt voldoen bij een volgende mededeling.
```

### rva-temporary-unemployment-electronic-communication p-4fc6a66836e3d7c504111b6f (context by lk-3a59ab79-4eb5-4a28-91fa-f130da600156)

```text
Tijdelijke werkloosheid - elektronische mededeling van de tijdelijke werkloosheid aan de RVA
```

