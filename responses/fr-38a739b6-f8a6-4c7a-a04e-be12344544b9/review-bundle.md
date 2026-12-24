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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-c4db21de-c974-4662-9163-303c64c1bd3b

- inputSha256: `b9331d6373aafd4acc251f115813a5e4430b362282cf684952efd0db088d142a`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-24cfebfbd101468fbfd27562 (context), vat-royal-decrees-fisconet-collection-2026-02/p-56fac0efda639e5cc344e921 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-c965c874ccd40bb41c06dcb6 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-83f4d94814f4700d6b956fb2 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-380a0c6f4d2bba3ab0964a3f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0a6f2a5c5cb5a534b9367233 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-fbb7e0af0e8084dfad5670fc (context), vat-royal-decree-2025-12-17/p-b8bfd5b63d5d1d8617306c55 (context), vat-royal-decree-2025-12-17/p-f8accbbebd3b15bba74c3560 (cited), vat-royal-decree-2025-12-17/p-e2e461d262c23b930a855970 (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4db21de-c974-4662-9163-303c64c1bd3b","kind":"deadline","title":"Royal decree no. 1 art. 17 (text from 10 January 2026): the monthly VAT return is due by the 20th day after the month; a taxable person with annual turnover up to EUR 2,500,000 excluding VAT may file quarterly by the 25th day after the quarter unless it files monthly intra-EU listings; switching to monthly takes effect after the first quarter the condition fails, reported by the 10th day; a material error is corrected by a replacement return within the deadline or in the next return","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-56fac0efda639e5cc344e921","quote":"Texte à partir du 10.01.2026"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-c965c874ccd40bb41c06dcb6","quote":"déclaration au service indiqué par le ministre des Finances, au plus tard le vingtième jour qui suit le mois"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83f4d94814f4700d6b956fb2","quote":"§ 2. Par dérogation au paragraphe 1er, l'assujetti peut remettre une déclaration trimestrielle au plus tard le"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83f4d94814f4700d6b956fb2","quote":"la valeur ajoutée, n'excède pas 2.500.000 euros pour l'ensemble de son activité économique."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83f4d94814f4700d6b956fb2","quote":"T.V.A. des opérations intracommunautaires, est exclu du régime visé à l'alinéa 1er."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-380a0c6f4d2bba3ab0964a3f","quote":"l'expiration du premier trimestre civil au cours duquel les conditions prévues au paragraphe 2 ne sont plus"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-380a0c6f4d2bba3ab0964a3f","quote":"changement au plus tard le dixième jour du mois qui suit ce"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0a6f2a5c5cb5a534b9367233","quote":"déclaration une erreur matérielle, il dépose, avant le terme du délai de dépôt de cette déclaration, une nouvelle"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0a6f2a5c5cb5a534b9367233","quote":"l'assujetti rectifie cette erreur dans la première déclaration suivante qui doit être déposée."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-83f4d94814f4700d6b956fb2","quote":"vingt-cinquième jour du mois qui suit chaque trimestre civil, lorsque le chiffre d'affaires annuel, hors taxe sur"},{"id":"e11","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-f8accbbebd3b15bba74c3560","quote":"wordt het eerste lid vervangen als volgt:\n\" § 2. In afwijking van paragraaf 1, mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer de jaaromzet, exclusief belasting over de toegevoegde waarde, voor de volledige economische activiteit niet meer bedraagt dan 2.500.000 euro.\"."},{"id":"e12","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Inwerkingtreding : 10 januari 2026"}],"actor":{"text":"Taxable person required to file periodic VAT returns.","evidenceIds":["e2"]},"action":{"text":"Files the VAT return on time and corrects material errors.","evidenceIds":["e2","e8","e9"]},"conditions":[{"text":"Quarterly filing allowed when annual turnover excluding VAT does not exceed EUR 2,500,000 for the whole economic activity; excluded when monthly intra-EU listings are due.","evidenceIds":["e3","e4","e5","e11"]}],"timing":[{"text":"Monthly return at the latest on the 20th day after the month; quarterly return at the latest on the 25th day of the month after the quarter.","evidenceIds":["e2","e10"]},{"text":"Switch to monthly after the first quarter in which the conditions are no longer met, reported at the latest on the 10th day of the following month.","evidenceIds":["e6","e7"]},{"text":"Text from 10 January 2026 according to the publisher.","evidenceIds":["e1"]},{"text":"The single EUR 2,500,000 condition for quarterly returns results from art. 6 of the royal decree of 17 December 2025, which replaced art. 17, § 2, first subparagraph of royal decree no. 1; that decree came into force on 10 January 2026 according to the Justel header (its chapter 4 and art. 11 have other dates).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"EUR 2,500,000 annual turnover excluding VAT.","evidenceIds":["e4"]}],"limitations":["Research package rq-ea89e402a67b40f64b5d1ec7da6cc531.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","The archived Justel consolidation of royal decree no. 1 (vat-royal-decree-1-1992, art. 17, passage p-32b72a0c98fd312b8c980ca0) is stale on this point: it still shows the former § 2 with a second condition of at most EUR 250,000 turnover from energy products, mobile phones and computers, and motor land vehicles, which the royal decree of 17 December 2025 (art. 6, LEGISLATION source vat-royal-decree-2025-12-17) removed.","For Flie: Flie does not file VAT returns; mentioned only so that Flie's export timing is not presented as a filing service.","LR5 improvement 2026-12-11: added the binding amending royal decree of 17 December 2025, art. 6, as evidence for the EUR 2,500,000 quarterly-return condition and its entry into force, and a warning that the archived Justel consolidation of royal decree no. 1 still shows the pre-2026 sector sub-threshold. The formal review no longer binds this wording and was cleared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e1","e12"],"note":"Art. 17 of royal decree no. 1 is printed in its text from 10 January 2026; the single turnover condition of § 2 comes from art. 6 of the royal decree of 17 December 2025, in force on that date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d585f6e6-3fb0-4973-a90c-8367aad92561

- inputSha256: `167eabdda2cbf84aad8eb3261cc5d7276dc19ed19b39b7c38fdb163110cf0015`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-2b0ec020956ed4f50f028fcb (context), vat-royal-decrees-fisconet-collection-2026-02/p-73704d7f73b7f7afd0ea514c (cited), vat-royal-decrees-fisconet-collection-2026-02/p-e65001b5711bb0a023caab04 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-e45624a085af6bf3ab5373d6 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-fe1cc45076a04fa2bc87bf09 (context), vat-royal-decrees-fisconet-collection-2026-02/p-a5c6c6ff056dab4af6bbadce (context), vat-royal-decrees-fisconet-collection-2026-02/p-9a5fd6a0c16435c2da6ab860 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-157e2210fd59adb9c5ce4ef6 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-b71b7511ea9d3c0ab6b4fe71 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4d3d642375b976531dd7cdd3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-62ffd03d83b072d1c93620d8 (context), vat-royal-decrees-fisconet-collection-2026-02/p-6dfe5585260e64d05f49bc3b (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f05a1c514e5ff2238210f940 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d585f6e6-3fb0-4973-a90c-8367aad92561","kind":"obligation","title":"Royal decree no. 18 on export exemptions, arts. 1-3 and 5-7 (unofficial FisconetPlus coordination): a seller claiming the VAT exemption for goods exported outside the EU refers to its sales invoice (or a delivery note with all invoice details) in the customs export declaration and keeps purchase orders, transport, payment and export documents at all times; where a buyer not established in Belgium takes the goods in Belgium, the buyer gives a dated receipt and the seller is only released from liability if it proves the export; the exemption does not cover goods the buyer carries to equip or provision private pleasure craft, aircraft or other private means of transport; the same applies to work on movable goods that are then exported","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-73704d7f73b7f7afd0ea514c","quote":"L'exemption prévue par l'article 39, § 1er, du Code est subordonnée au respect des conditions, à\nl'accomplissement des formalités et à la production des justifications prescrites par le présent chapitre."},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e65001b5711bb0a023caab04","quote":"indique dans la déclaration\nd'exportation qui est déposée conformément à la réglementation douanière en matière d'exportation une\nréférence à la facture de vente ou, à défaut de facture de vente, à une note d'envoi relative aux biens exportés\nqui comprend toutes les mentions d'une facture de vente."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e65001b5711bb0a023caab04","quote":"Texte à partir du 10.01.2026"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e45624a085af6bf3ab5373d6","quote":"Le vendeur doit être à tout moment en possession de tous les documents justifiant la réalité de l'exportation\net produire ceux-ci à toute demande des agents chargés du contrôle."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e45624a085af6bf3ab5373d6","quote":"Ces documents comprennent\nnotamment les bons de commande, les documents de transport, les documents de paiement, ainsi que la\ndéclaration d'exportation visée à l'article 2."},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-9a5fd6a0c16435c2da6ab860","quote":"doit délivrer,\nlors de la prise de possession, un accusé de réception à son vendeur établi en Belgique. L'accusé de réception\nà délivrer au vendeur doit mentionner la date de la remise des biens, la description de ceux-ci et le pays de\ndestination."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b71b7511ea9d3c0ab6b4fe71","quote":"Le vendeur n'est déchargé de sa responsabilité que s'il peut prouver que les biens ont été exportés dans les\nconditions prévues."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4d3d642375b976531dd7cdd3","quote":"qui consistent en des travaux portant sur des biens\nmeubles acquis ou importés en vue de faire l'objet de ces travaux et qui sont exportés par le prestataire de\nservices ou par le preneur de services qui n'est pas établi en Belgique"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-157e2210fd59adb9c5ce4ef6","quote":"§ 3. L'exemption n'est pas applicable aux livraisons de biens transportés par l'acheteur lui-même et\ndestinés à l'équipement ou à l'avitaillement de bateaux de plaisance, d'avions de tourisme ou de tout autre\nmoyen de transport à usage privé et qui, comme tels, se trouvent à bord de ces moyens de transport lors de\nleur exportation."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b71b7511ea9d3c0ab6b4fe71","quote":"Les dispositions des articles 2 et 4 sont rendues applicables à la présente section."},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4d3d642375b976531dd7cdd3","quote":"Texte à partir du 10.01.2026"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-73704d7f73b7f7afd0ea514c","quote":"(Le texte de l’AR n° 18, article 1, est applicable à partir du 01.01.1993"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-e45624a085af6bf3ab5373d6","quote":"(Le texte de l’AR n° 18, article 3, est applicable à partir du 01.01.1993"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6dfe5585260e64d05f49bc3b","quote":"(Le texte de l’AR n° 18, article 5, est applicable à partir du 01.01.1993"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b71b7511ea9d3c0ab6b4fe71","quote":"(Le texte de l’AR n° 18, article 6, est applicable à partir du 01.01.1993"}],"actor":{"text":"Seller (or, for works on movable goods, the service provider or the person liable for VAT) that claims the VAT exemption for goods exported outside the EU under VAT Code art. 39, § 1.","evidenceIds":["e1","e8"]},"action":{"text":"Refers in the customs export declaration to the sales invoice, or to a delivery note containing all invoice particulars, keeps all documents proving the export (purchase orders, transport, payment documents, export declaration) and produces them on request.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The exemption depends on meeting the conditions, formalities and evidence of the decree.","evidenceIds":["e1"]},{"text":"A buyer not established in Belgium who takes the goods in Belgium (or a third party acting for it) gives the seller a receipt stating the handover date, a description of the goods and the destination country.","evidenceIds":["e6"]},{"text":"For goods taken in Belgium by a buyer not established in Belgium (section 2, art. 6), arts. 2 and 4 also apply, the seller proves the export under art. 3 regardless of the receipt, and the seller is released from liability only if it can prove that the goods were exported under the prescribed conditions.","evidenceIds":["e10","e7"]},{"text":"The same rules apply to works on movable goods acquired or imported for those works and then exported.","evidenceIds":["e8"]}],"exceptions":[{"text":"The exemption does not apply to deliveries of goods transported by the buyer itself and intended to equip or provision pleasure boats, touring aircraft or any other means of transport for private use, which are on board those means of transport when exported (art. 5, § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Art. 2 is marked 'text from 10 January 2026'.","evidenceIds":["e3"]}],"limitations":["Research package rq-24c3683a29880b391135e54a751ac56f (batch P1-069). Assigned passages p-73704d7f73b7f7afd0ea514c, p-e65001b5711bb0a023caab04, p-e45624a085af6bf3ab5373d6, p-9a5fd6a0c16435c2da6ab860, p-b71b7511ea9d3c0ab6b4fe71, p-4d3d642375b976531dd7cdd3.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 18 of 29 December 1992 on exemptions for exports, last amended from 10 January 2026 by the royal decree of 17 December 2025. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","VAT Code art. 39 was not read. Immovable works outside the EU are not exports of goods and are not covered here. The travellers' exemption (arts. 8-9), vehicles (art. 4) and customs warehouses (arts. 10-12) were read without propositions.","For Flie: rarely relevant to construction work in Belgium; no product change.","LR5 improvement 2026-12-11: title now says 'buyer not established in Belgium' (art. 5, § 2) instead of 'non-EU buyer'; the art. 6 release-from-liability rule is placed under section 2 (goods taken by the buyer) instead of being stated generally; added the art. 5, § 3 exclusion for equipping or provisioning private pleasure craft and aircraft. The formal review no longer binds this wording and was cleared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e3","e11","e12","e13","e14","e15"],"note":"Arts. 2 and 7 of royal decree no. 18 are printed in their text from 10 January 2026, the latest start among the quoted articles; arts. 1, 3, 5 and 6 apply from 1 January 1993. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef

- inputSha256: `39a88955e9ce69df049d92335556d6c6f9455e22cdd10e9db5a4c334f3c01722`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-a898c4b72e645f463a8586e6 (context), vat-royal-decrees-fisconet-collection-2026-02/p-66cf00e097f7eae2814e1cb4 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-b548f7d4759b29aae94b4c9f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-759a7898e17573f34a617759 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4448df694a2f43afcaa1004d (context), vat-royal-decree-1-1992/p-d6795ae1143340511547914e (context), vat-royal-decree-1-1992/p-3c7ceed4fc9758f002d7f62f (cited), vat-royal-decree-1-1992/p-9b7e31a2318b41c376be7cd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef","kind":"deadline","title":"Royal decree no. 1 arts. 3-4 § 1: invoices and the self-supply document of art. 3 must be issued at the latest on the 15th day of the month after the month in which the chargeable event occurred, or after the month in which tax becomes chargeable on (part of) the price on advance payment","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-66cf00e097f7eae2814e1cb4","quote":"est tenu d'établir un document constatant"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-759a7898e17573f34a617759","quote":"§ 1er. La facture et le document visé à l'article 3, sont respectivement émis ou établis au plus tard le"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-759a7898e17573f34a617759","quote":"quinzième jour du mois qui suit celui au cours duquel est intervenu le fait générateur de la taxe conformément"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-759a7898e17573f34a617759","quote":"au plus tard le quinzième jour du mois qui suit celui au cours duquel la taxe devient exigible sur tout ou partie"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b548f7d4759b29aae94b4c9f","quote":"est remplacé à partir du 01.01.2016"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-66cf00e097f7eae2814e1cb4","quote":"L'assujetti qui effectue une opération assimilée à une livraison par l'article 12 du Code, ou une opération"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-3c7ceed4fc9758f002d7f62f","quote":"<KB 2015-12-18/13, art. 6, 042; Inwerkingtreding : 07-01-2016>"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-66cf00e097f7eae2814e1cb4","quote":"(Le texte de l’AR n° 1, article 3, alinéa 2, est abrogé à partir du 07.01.2016"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-b548f7d4759b29aae94b4c9f","quote":"(Le texte de l’AR n° 1, article 4, § 1er, est remplacé à partir du 01.01.2016"}],"actor":{"text":"Taxable person that must issue an invoice, or that performs an operation assimilated to a supply or service (self-supply).","evidenceIds":["e2","e6"]},"action":{"text":"Issues the invoice or draws up the art. 3 document (self-supply) within the deadline.","evidenceIds":["e1","e2"]},"timing":[{"text":"At the latest on the 15th day of the month after the month of the chargeable event (VAT Code arts. 16 and 22).","evidenceIds":["e3"]},{"text":"When tax becomes chargeable earlier on all or part of the price (advance payments), at the latest on the 15th day of the month after that month.","evidenceIds":["e4"]},{"text":"Art. 4, § 1 as replaced from 1 January 2016 according to the publisher.","evidenceIds":["e5"]}],"limitations":["Research package rq-3f20b871da3d171396f9af57567016fd.","Source: unofficial FisconetPlus coordination of the VAT royal decrees in French (updated to the royal decree of 14 February 2026), copy hosted by a chamber of commerce; registered as a SECONDARY source extracted with gaps, not the authentic text. Version notes are the publisher's; force on 9 December 2026 was not verified against the Belgian Official Gazette.","VAT Code arts. 16, 17, 22 and 22bis (chargeable event and chargeability) were not read in this batch.","For Flie: a reminder or export that flags work orders not yet invoiced near the 15th of the next month could help the office; Flie should not block anything on it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-07","evidenceIds":["e7","e8","e9"],"note":"Art. 3 of royal decree no. 1 was last amended from 7 January 2016 (repeal of its second paragraph; date confirmed by Justel) and art. 4, § 1, was replaced from 1 January 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e9297f93-8386-4e3d-85b8-6c656bc67468

- inputSha256: `4a2608567e7c697f1fc15f81a1e206af2f2229a927dfc73002e41965553e90e6`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-6e98813bd167c4d8b7d2fe68 (context), vat-royal-decrees-fisconet-collection-2026-02/p-22147075ed2c329a684fff45 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-00dac75f1624c9be75cba1d6 (context), vat-royal-decrees-fisconet-collection-2026-02/p-12c2b92b55f4c509713c7f87 (context), vat-royal-decrees-fisconet-collection-2026-02/p-0ec2033c55d7e4d080bcb9ed (cited), vat-royal-decrees-fisconet-collection-2026-02/p-a108d29ece0f283ac43a266a (context), vat-royal-decree-2025-12-17/p-ae205c02d328b3d8a088b5f0 (context), vat-royal-decree-2025-12-17/p-cf14228dc669c540e518421a (cited), vat-royal-decree-2025-12-17/p-564281cf9565cc72d64ef499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9297f93-8386-4e3d-85b8-6c656bc67468","kind":"deadline","title":"Small-enterprise VAT exemption scheme, entering from the normal or flat-rate regime (royal decree no. 19 of 15 December 2024, art. 3 § 2): when the current year's turnover does not exceed the art. 56ter § 1 amount, the taxable person may request the scheme before 15 December (effect 1 January of the next year) or before 15 March, 15 June or 15 September (effect 1 April, 1 July or 1 October), stating turnover of the elapsed quarters and an estimate for the remaining quarters","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"taxe ou au régime forfaitaire visé par l'article 56 du Code ne dépasse pas le montant visé à l'article 56ter, §"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"L'assujetti qui souhaite faire usage de ce régime en fait dans ce cas la demande avant le 15 décembre de"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"l'année civile en cours ou avant le 15 mars, le 15 juin ou le 15 septembre de l'année civile qui suit, au moyen"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"La déclaration visée à l'alinéa 2 mentionne également, selon l'hypothèse, le montant du chiffre d'affaires"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"réalisé au cours du ou des trimestres de l'année en cours écoulés, ainsi qu'une estimation du chiffre d'affaires"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"pour une durée indéterminée à partir du 1er janvier de l'année civile qui suit lorsque la déclaration est"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"produit ses effets pour une durée indéterminée à partir du 1er avril, du 1er juillet ou du 1er octobre de l'année"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-22147075ed2c329a684fff45","quote":"Pour autant que l'assujetti n'ait pas dépassé, au cours de l'année civile qui précède et de l'année civile en cours,"},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0ec2033c55d7e4d080bcb9ed","quote":"Le présent arrêté entre en vigueur le 1er janvier 2025."},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-cf14228dc669c540e518421a","quote":"Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024"}],"actor":{"text":"A taxable person under the normal VAT regime or the flat-rate regime of VAT Code art. 56 whose turnover for the current calendar year does not exceed the amount of art. 56ter § 1, first paragraph.","evidenceIds":["e1"]},"action":{"text":"Requests the small-enterprise exemption scheme with the declaration of art. 2 or 7bis of royal decree no. 10, stating the turnover of the elapsed quarters of the year and an estimate of the turnover of the remaining quarters.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"For a mid-year start (1 April, 1 July or 1 October) the amount must not have been exceeded in the preceding and the current calendar year.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Request before 15 December: the scheme applies for an indefinite period from 1 January of the following calendar year.","evidenceIds":["e2","e6"]},{"text":"Request before 15 March, 15 June or 15 September: the scheme applies for an indefinite period from 1 April, 1 July or 1 October respectively.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-296a8549d7eb514f77f9e69117590c8f (vat-royal-decrees-fisconet-collection-2026-02). Assigned passages p-22147075ed2c329a684fff45.","Source: FPS Finance FisconetPlus collection of VAT royal decrees (French, unofficial coordination, secondary source; cover states texts updated to the royal decree of 14 February 2026 and a collection as of 31 March 2026). It is not the Official Gazette text; force on 8 December 2026 and later amendments were not verified.","The paragraphs count from different years. The first and second paragraphs count from the year whose turnover is tested: the scheme can start on 1 January, 1 April, 1 July or 1 October of the following year, on a request before 15 December of the tested year or before 15 March, 15 June or 15 September of the following year. The fifth paragraph counts from the year of the request ('current year'), the tested year then being 'the preceding year', and adds that the amount must not be exceeded in either year. Read together they give the same dates; this proposition follows that reading.","Entering the scheme triggers a revision of deductions (art. 4 § 1); see the separate revision proposition of this batch.","For Flie: a change of VAT regime changes which invoices carry VAT; Flie should record the regime and its effective date as entered by the administrator and show past invoices with the regime that applied on their date.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9","e10"],"note":"Art. 15 of royal decree no. 19 of 15 December 2024: in force on 1 January 2025. The collection shows no amendment of art. 3, § 2; the royal decree of 17 December 2025 changed only art. 2. The provisions of the VAT Code to which the decree refers are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f

- inputSha256: `7b302922d77060b0414f4ac9a0f36e3deace494212dddd7d07be202299651e93`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-1adb40d70a35f0db65aab5b1 (context), vat-royal-decrees-fisconet-collection-2026-02/p-6e01855f91ee971b24c3a694 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-68dea8ee0f9efb58f995dc5b (context), vat-royal-decrees-fisconet-collection-2026-02/p-509e548354252a29c5a33837 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-1e07e7db986409feabb09324 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4ae63fa3c98a9543e65cad96 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4ee65a37485e929d1ae2637f (context), vat-royal-decrees-fisconet-collection-2026-02/p-dd1dd0ddc0f50a00950dc06c (context), vat-royal-decrees-fisconet-collection-2026-02/p-90cc1d0dab3d9bc6fcc2bdec (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f96e874b8eadae16714a28cf (context), vat-royal-decrees-fisconet-collection-2026-02/p-8080415a72b90f6e983bdb6d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f","kind":"obligation","title":"Royal decree no. 4 on VAT restitutions, arts. 1, 4 and 7 (unofficial FisconetPlus coordination): to recover VAT already paid (for example after a price reduction or cancelled invoice) a business draws up a rectifying document stating the amount, records it in a register, sends its customer a copy with the mention 'T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement déduite' where VAT Code art. 79 applies, and deducts the amount in its periodic return; a register not produced on request means repaying the restituted VAT","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e01855f91ee971b24c3a694","quote":"est\naccordée, selon le cas, à la personne qui a payé la taxe à l'Etat"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e01855f91ee971b24c3a694","quote":"est considérée comme\nayant payé la taxe à l'Etat lorsqu'elle l'a comprise dans le montant des taxes dues inscrit dans la déclaration\net qu'elle a acquitté l'impôt dont cette déclaration constate l'exigibilité."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"établir un document rectificatif indiquant le montant à restituer"},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"inscrire ce document dans un registre tenu à cet effet"},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"adresser à son cocontractant, dans les situations visées à l'article 79 du Code, un double de ce\ndocument revêtu de la mention"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement\ndéduite"},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"pour lesquelles la taxe est due par le cocontractant,\nreverser la taxe à l'Etat dans la mesure ou elle a été initialement déduite."},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4ae63fa3c98a9543e65cad96","quote":"doit être produit à l'office de contrôle dont l'assujetti ou la personne\nmorale non assujettie relève, à toute réquisition du chef de cet office."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-4ae63fa3c98a9543e65cad96","quote":"A défaut de production du registre,\nl'assujetti ou la personne morale non assujettie est tenu de reverser les taxes dont il a obtenu la restitution"},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90cc1d0dab3d9bc6fcc2bdec","quote":"les taxes à\nrestituer par voie d'imputation en vertu de l'article 5 s'ajoutent aux taxes pour lesquelles le droit à déduction\nest exercé"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8080415a72b90f6e983bdb6d","quote":"L'action en restitution prend naissance à la date où survient la cause de la restitution."},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1e07e7db986409feabb09324","quote":"Le Ministre des Finances ou son délégué règlent la manière dont le document rectificatif doit être établi et le\nregistre tenu."},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-8080415a72b90f6e983bdb6d","quote":"(Le texte de l’AR n° 4, article 3, est modifié à partir du 09.08.2009"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-6e01855f91ee971b24c3a694","quote":"(Le texte de l’AR n° 4, article 1, est modifié à partir du 01.01.1993"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-509e548354252a29c5a33837","quote":"(Le texte de l’AR n° 4, article 4, § 1, est modifié à partir du 01.01.2004"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-90cc1d0dab3d9bc6fcc2bdec","quote":"(Le texte de l’AR n° 4, article 7, est modifié à partir du 01.01.2004"}],"actor":{"text":"VAT taxable person (or non-taxable legal person) that files periodic VAT returns and paid the VAT it wants restituted; a person counts as having paid when the VAT was included in a return and the tax due on it was paid.","evidenceIds":["e1","e2"]},"action":{"text":"To exercise the restitution claim: draws up a rectifying document stating the amount to be restituted, enters it in a register kept for that purpose, and, in the situations of VAT Code art. 79, sends a copy to its contracting party bearing the mention 'T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement déduite'.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Where VAT was due by the customer itself (reverse charge or intra-Community acquisition), the person obtaining restitution repays the VAT to the State to the extent it was initially deducted, in the return of the period in which restitution is obtained.","evidenceIds":["e7"]},{"text":"The register must be produced to the control office on request; if it is not, the restituted VAT must be repaid.","evidenceIds":["e8","e9"]},{"text":"The form of the rectifying document and of the register is set by the minister or a delegate.","evidenceIds":["e12"]}],"timing":[{"text":"The claim arises on the date the cause of restitution occurs (art. 3, context passage).","evidenceIds":["e11"]},{"text":"For return filers, VAT restituted by imputation is added to the deductible VAT of the return.","evidenceIds":["e10"]}],"limitations":["Research package rq-48a4b151be14d875475ee55ab84ff636 (batch P1-069). Assigned passages p-6e01855f91ee971b24c3a694 and p-1e07e7db986409feabb09324; p-4ae63fa3c98a9543e65cad96 and p-90cc1d0dab3d9bc6fcc2bdec are in package rq-9658cf26fdc8b1b4a1331e2cea11747f. Art. 3 (p-8080415a72b90f6e983bdb6d) was read as context and is not in this batch.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 4 of 29 December 1969 on VAT restitutions; the extraction prints art. 8/1 and 8/3 as 'Art. 81' and 'Art. 83' (mechanical labels are wrong). Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","The restitution cases themselves (VAT Code arts. 77 and 79: cancellation, price reduction, unpaid claims after insolvency and others) are not archived in this collection and were not read. The ministerial rules on the rectifying document (often called a credit note) were not archived. How the mention and the rectifying document map onto structured e-invoice credit notes from 1 January 2026 was not checked here; see lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf on documents amending structured e-invoices.","For Flie: if Flie ever produces invoices or credit notes, a correction to an issued invoice should be a separate rectifying document that references the original and can carry this mention, never an edit of the issued invoice. The VAT treatment remains the company's and its accountant's decision.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-08-09","evidenceIds":["e13","e14","e15","e16"],"note":"Art. 3 of royal decree no. 4, quoted for the moment the claim arises, was last amended from 9 August 2009, the latest start among the quoted articles; arts. 4 and 7 were last amended from 1 January 2004 and art. 1 from 1 January 1993. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1

- inputSha256: `e9d80d6a69529588882b32b43ee6f925e7cd4fb984ce56b6cb0ea72dae363598`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-0270f2f019ed889b412d3b61 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-13bdf0f603cae0d0e4e77d63 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-accfc0d00c00243a76a3e286 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-7ef4770d559bd3226cdf2925 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-507c80a4e37284e5b8d568b3 (context), vat-royal-decrees-fisconet-collection-2026-02/p-413d1a0e22d470ab10de0eef (cited), vat-royal-decrees-fisconet-collection-2026-02/p-51d9f1e3b28e3b0cb8126f9b (context), vat-royal-decrees-fisconet-collection-2026-02/p-f5a1680ec9f45b18ab3af1dc (context), vat-royal-decrees-fisconet-collection-2026-02/p-1ddbf815dd976c1c9e706fd3 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-f4c00791ca0190187ba97f45 (context), vat-royal-decrees-fisconet-collection-2026-02/p-b8ad223fbad5e7172fd91195 (context), vat-royal-decrees-fisconet-collection-2026-02/p-025f28cbc3956de3ec53443f (cited), vat-royal-decrees-fisconet-collection-2026-02/p-0b19bc9e1a46a8e061e9e88a (cited), vat-royal-decrees-fisconet-collection-2026-02/p-4f0afa0903e42dd7193f21b2 (context), vat-royal-decrees-fisconet-collection-2026-02/p-e10445d7f8a94ad9a7516c7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1","kind":"deadline","title":"Royal decree no. 15, arts. 2, 3, 8, 12 and 13 (unofficial FisconetPlus coordination): an expertise on the normal value of a building sold with VAT is notified within two years of the agreement (or of the cadastral income notification), is valued at the date of the agreement with separate values for building and other land, documents sent to the experts are copied to the other party by registered mail, either side may challenge the report in court within one month of service, and the buyer bears the costs if the shortfall reaches one eighth of the taxed amount","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-13bdf0f603cae0d0e4e77d63","quote":"à l’acquéreur desdits biens, ci-après qualifié de « partie adverse »"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7ef4770d559bd3226cdf2925","quote":"La notification de la demande d’expertise doit être faite dans les deux ans à compter du jour de la\nconvention, lorsque les biens à expertiser ont été cédés en suite d’un contrat postérieur à la notification du\nrevenu cadastral."},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-7ef4770d559bd3226cdf2925","quote":"Dans tous les autres cas, la demande d'expertise doit être notifiée dans les deux ans à compter du jour de la\nnotification du revenu cadastral."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-413d1a0e22d470ab10de0eef","quote":"Cette époque est déterminée par la date de la convention."},{"id":"e5","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-413d1a0e22d470ab10de0eef","quote":"la demande\nd’expertise indique, en outre, les valeurs attribuées respectivement aux bâtiment, fraction de bâtiment et sol\ny attenant et au fonds autre que le sol y attenant"},{"id":"e6","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1ddbf815dd976c1c9e706fd3","quote":"Tout document communiqué aux experts par l'une des parties doit en même temps être envoyé, en copie, par\nelle à l'autre partie, sous pli recommandé."},{"id":"e7","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1ddbf815dd976c1c9e706fd3","quote":"une lettre par laquelle ils les préviennent du jour et de l'heure auxquels ils procéderont aux visites des lieux\njugées utiles"},{"id":"e8","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-025f28cbc3956de3ec53443f","quote":"Cette\naction doit être intentée, à peine de déchéance, dans le délai d’un mois à compter de la signification du rapport."},{"id":"e9","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0b19bc9e1a46a8e061e9e88a","quote":"La partie adverse est tenue aux frais de la procédure si l'insuffisance constatée atteint ou dépasse le huitième\nde la base sur laquelle la taxe a été acquittée."},{"id":"e10","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0b19bc9e1a46a8e061e9e88a","quote":"ces frais restent à charge du Trésor si, avant la\nnotification de la demande d'expertise la partie adverse a offert de payer la taxe complémentaire, augmentée\nd'une somme égale à titre d'amende"},{"id":"e11","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0b19bc9e1a46a8e061e9e88a","quote":"(Le texte de l’AR n° 15, article 13, alinéa 2, est modifié à partir du 01.04.2019"},{"id":"e12","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-0270f2f019ed889b412d3b61","quote":"(Le texte de l’AR n° 15, article 1, est remplacé à partir du 01.01.2011"},{"id":"e13","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-accfc0d00c00243a76a3e286","quote":"(Le texte de l’AR n° 15, article 2, § 1er, alinéa 1er, est remplacé à partir du 01.01.2011"},{"id":"e14","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-413d1a0e22d470ab10de0eef","quote":"(Le texte de l’AR n° 15, article 3, est remplacé à partir du 01.01.2011"},{"id":"e15","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-1ddbf815dd976c1c9e706fd3","quote":"(Le texte de l’AR n° 15, article 8, est applicable à partir du 01.01.1971"},{"id":"e16","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-025f28cbc3956de3ec53443f","quote":"(Le texte de l’AR n° 15, article 12, est applicable à partir du 21.01.2008"}],"actor":{"text":"VAT administration (registration receiver) and the buyer of a building sold with VAT, called the 'opposing party' (art. 1, context passage).","evidenceIds":["e1"]},"action":{"text":"The administration notifies the expertise request within two years; the experts announce site visits to both parties; each party copies to the other, by registered mail, every document it gives the experts.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"The valuation date is the date of the agreement; for a single price covering a building with its land and other land, the request gives separate values (VAT Code arts. 30 and 36, § 1, a)).","evidenceIds":["e4","e5"]},{"text":"The opposing party pays the procedure costs if the shortfall found reaches or exceeds one eighth of the amount on which VAT was paid, unless it offered before the request to pay the additional VAT plus an equal amount as a fine on a base at least equal to the shortfall.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Two years from the agreement when the sale follows a contract made after the cadastral income was notified, otherwise two years from that notification.","evidenceIds":["e2","e3"]},{"text":"A court challenge of the expert report by either side must be brought within one month of service of the report, on pain of forfeiture.","evidenceIds":["e8"]}],"quantities":[{"text":"Cost threshold: shortfall of at least one eighth of the taxed amount; fine offered to avoid costs: an amount equal to the additional VAT.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-3ae7e33a891ef2cdaaba8c67e2613871 (batch P1-069). Assigned passages p-7ef4770d559bd3226cdf2925, p-413d1a0e22d470ab10de0eef, p-1ddbf815dd976c1c9e706fd3, p-025f28cbc3956de3ec53443f, p-0b19bc9e1a46a8e061e9e88a; art. 1 (p-13bdf0f603cae0d0e4e77d63) was read as context.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 15 of 3 June 1970; art. 2 § 1 and art. 3 are marked as replaced from 1 January 2011, art. 12 from 21 January 2008, art. 13 from 1 April 2019. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","These rules also apply to the expertise on immovable works through art. 17 (see the companion proposition). VAT Code art. 59, § 2 and arts. 4-7 and 9-11 of the decree (appointment of experts, report) were not read.","For Flie: background only; no product change.","LR5 improvement 2026-12-11: title says 'agreement' (convention) instead of 'deed', as arts. 2 and 3 do; the agreement date can differ from the notarial deed date. The formal review no longer binds this wording and was cleared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e11","e12","e13","e14","e15","e16"],"note":"Art. 13 of royal decree no. 15 was last amended from 1 April 2019 (second paragraph), the latest start among the quoted articles; arts. 1 to 3 date from 1 January 2011, art. 12 from 21 January 2008 and art. 8 from 1 January 1971. The date is the publisher's own note in the FisconetPlus collection (unofficial, updated to the royal decree of 14 February 2026). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-463f2473-456a-4bcd-aec2-3424e28af1d4

- inputSha256: `5a74e471b9d08bbd0686f236eac8109817fe3b51867c740a2680861778c57cba`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (cited), wellbeing-at-work-code-2017/p-91f31a1292ea3033c10b6e28 (context), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-b7d786a556ba24df2d15170f (cited), wellbeing-at-work-code-2017/p-756884bb1b2731780ff6c892 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 1° and 2°: containment level in laboratories and rooms for laboratory animals that work with agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7d786a556ba24df2d15170f","quote":"(2)<KB 2024-10-06/03, art. 3, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer who runs the laboratory or the animal rooms.","evidenceIds":["e1"]},"action":{"text":"Sets measures in line with annex VII.1-2 on the basis of the risk analysis, after the containment level required for the agents has been determined from their classification.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The work is done in a laboratory, including a diagnostic laboratory, or in rooms for laboratory animals that were deliberately infected with agents of group 2, 3 or 4 or that are or may be carriers of them.","evidenceIds":["e1"]},{"text":"Laboratories that work with these agents for research, development, teaching or diagnosis set containment measures in line with annex VII.1-2 to keep the risk of infection to a minimum.","evidenceIds":["e4"]}],"exceptions":[{"text":"Where a strain is attenuated or has lost known virulence genes, the containment measures that follow from the classification of the parent strain may not be necessary, depending on a further risk assessment at the workplace. The article gives as a case the use of such a strain as a product, or part of a product, for prophylactic or therapeutic purposes (art. VII.1-24).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Group 2: work zones with at least containment level 2. Group 3: at least level 3. Group 4: at least level 4.","evidenceIds":["e5","e6","e7"]},{"text":"Work with several agents: at least the level that matches the agent of the highest group.","evidenceIds":["e8"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","The levels are minimum levels, subject to art. VII.1-24 on attenuated strains and strains that lost known virulence genes. The risk analysis remains the basis for the measures.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories and animal rooms (art. VII.1-21, 1° and 2°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: laboratories and animal rooms (art. VII.1-21, 1° and 2°)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e11","e12"],"note":"Start of the present annex VII.1-2, which sets the measures for each containment level and to which this rule refers (royal decree of 6 October 2024, art. 3, Justel marker). Arts. VII.1-1, VII.1-21 and VII.1-24 carry no amendment marker and apply from 12 June 2017 with earlier versions of the annex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-591b6924-8028-4eed-aa58-811b1e3a5d2c

- inputSha256: `13b6410c45d2c783f0a8d6d2394cd6ce7d09555be0bb80a300595cb657196d01`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (context), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (cited), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-591b6924-8028-4eed-aa58-811b1e3a5d2c","kind":"obligation","title":"Codex on well-being at work, art. VII.1-59: before a vaccination or test, the vaccinating doctor asks about recent vaccinations and checks for contra-indications","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"zich ervan vergewissen of er geen contra-indicaties zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Asks the workers whether they have recently been vaccinated, and makes sure that there are no contra-indications.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e4"]},{"text":"If a worker was recently vaccinated, the doctor asks for a medical statement that gives the type and date of that vaccination.","evidenceIds":["e2"]}],"timing":[{"text":"Before the vaccinations or tests are carried out.","evidenceIds":["e1"]}],"limitations":["When a vaccination or test is mandatory is governed by other articles and is not covered.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b; this record states only the checks before a vaccination or test (art. VII.1-59).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","evidenceIds":["e2"],"note":"Atomic successor: the checks before a vaccination or test (art. VII.1-59)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start of the Codex on well-being at work that the Justel title block shows. Arts. VII.1-59 and VII.1-1 carry no amendment marker in the archived copy (updated to 3 June 2026)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67d634e5-f02a-42ef-8f7d-f57c5966b581

- inputSha256: `23abb4c45cda3e547a403da45d520467f50dc5c3c4c98f27670a076d06425bd9`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-2ffee8220e9d3baeaec9a101 (context), wellbeing-at-work-code-2017/p-be909e52383b16784785c640 (cited), wellbeing-at-work-code-2017/p-c16c1db26355247edb2865b6 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67d634e5-f02a-42ef-8f7d-f57c5966b581","kind":"threshold","title":"Employer assesses indoor air quality in work rooms in its buildings and on its grounds (not on temporary or mobile construction sites, art. III.1-1) and keeps CO2 usually below 900 ppm or ventilation at least 40 m³/h per person (1200 ppm or 25 m³/h if pollution sources are removed and advice was sought); rooms in buildings built, converted or renovated with a building application after 1 January 2020 must comply, others need an action plan (Code arts. III.1-1, III.1-34)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"De werkgever zorgt ervoor dat de werknemers in de werklokalen over een goede binnenluchtkwaliteit beschikken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"De werkgever neemt de nodige technische en/of organisatorische maatregelen om ervoor te zorgen dat de CO2-concentratie in de werklokalen gewoonlijk lager is dan 900 ppm of dat een minimum ventilatiedebiet van 40 m3/u per aanwezige persoon wordt gerespecteerd."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"gewoonlijk lager is dan 1200 ppm of dat er een minimum ventilatiedebiet van 25 m3/u per aanwezige persoon wordt gerespecteerd"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"wanneer de CO2-concentratie onder deze waarde blijft gedurende 95 % van de gebruikstijd, berekend over maximaal 8 uur, en uitgaande van een buitenconcentratie van 400 ppm."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"met een bouwaanvraag na 1 januari 2020"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"stelt de werkgever een actieplan op, in overleg met de bevoegde preventieadviseur en met het comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"Daartoe voert de werkgever overeenkomstig artikel I.2-6 een risicoanalyse uit van de binnenluchtkwaliteit in de werklokalen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"de werkgever kan op basis van de resultaten van de risicoanalyse aantonen dat de werknemers een gelijkwaardig of beter beschermingsniveau genieten wat de binnenluchtkwaliteit betreft, doordat de verontreinigingsbronnen bedoeld in"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"werden uitgeschakeld of aanzienlijk werden verminderd, bijvoorbeeld door het gebruik van emissiearme materialen;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"de werkgever heeft hierover voorafgaand het advies gevraagd van de bevoegde preventieadviseur en van het comit"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"waarin de nodige technische en/of organisatorische maatregelen op korte, middellange en lange termijn worden vastgelegd, evenals een tijdspad voor de implementatie van deze maatregelen"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"en het actieplan worden opgenomen in het globaal preventieplan."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"Als metingen aantonen dat de buitenconcentratie 400 ppm overstijgt, kan rekening worden gehouden met het verschil tussen 400 ppm en de werkelijke buitenconcentratie."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-be909e52383b16784785c640","quote":"(1)<KB 2019-05-02/26, art. 2, 006; Inwerkingtreding : 31-05-2019>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for work rooms in places intended for workstations in the buildings of its undertaking or establishment, including any other place on its grounds to which workers have access for their work (book III title 1 scope, art. III.1-1). Temporary or mobile construction sites are outside this title.","evidenceIds":["e1","e13","e15"]},"action":{"text":"Ensures good indoor air quality, assesses it in a risk analysis, and takes measures so that CO2 is usually below 900 ppm or ventilation is at least 40 m³/h per person present.","evidenceIds":["e1","e2","e7"]},"exceptions":[{"text":"1200 ppm or 25 m³/h per person suffice if the risk analysis shows equivalent protection because pollution sources were removed or strongly reduced and the prevention adviser and Committee were consulted beforehand.","evidenceIds":["e3","e8","e9","e10"]},{"text":"Book III title 1, and so art. III.1-34, does not apply to temporary or mobile construction sites, to means of transport used outside the undertaking or workplaces inside them, to extractive industries, to fishing vessels, or to fields, woods and other land of an agricultural or forestry undertaking outside its built-up area (art. III.1-1, second paragraph, 1° to 5°; only the construction-site exclusion is quoted).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Rooms in buildings built, converted or renovated under a building application after 1 January 2020 must meet the values; for other rooms that cannot, the employer draws up an action plan, in consultation with the competent prevention adviser and the Committee, with short-, medium- and long-term measures and a timetable; the risk-analysis results and the action plan are included in the global prevention plan.","evidenceIds":["e5","e6","e11","e12"]}],"quantities":[{"text":"'Usually below' means below the value 95% of the time of use, calculated over at most 8 hours, assuming an outdoor concentration of 400 ppm; where measurements show an outdoor concentration above 400 ppm, the difference between 400 ppm and the actual outdoor concentration may be taken into account.","evidenceIds":["e4","e16"]}],"limitations":["Research package rq-76658e51e7f9207c7ee2d927ad21d1ce (wellbeing-at-work-code-2017). Passages: p-be909e52383b16784785c640 (Art. III.1-34); scope p-aa0e03bae59da47b0a11d80b (Art. III.1-1) added in LR5 improvement.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Replaced by the royal decree of 2 May 2019 (in force 31 May 2019). Art. III.1-36 (ventilation installations, humidity 40-60%) was read with this article and is not separately proposed. Relevance to Flie: none for temporary or mobile construction sites, which art. III.1-1 excludes; relevant only to the company's own offices, depots and workshops.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12 (run-lr5-opus-w4-13f4-imp): two LR5 reviews found the title-1 scope article missing. Art. III.1-1 added as evidence: title 1 covers workplaces in the buildings and on the grounds of the undertaking or establishment and excludes temporary or mobile construction sites; title, actor and exceptions now state this. Also added the art. III.1-34 § 3 outdoor-concentration correction and the consultation of the prevention adviser and the Committee on the action plan (§ 4). The 'Fable' review no longer binds this digest and was cleared."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-05-31","evidenceIds":["e17","e18"],"note":"Start of the present art. III.1-34 (royal decree of 2 May 2019, art. 2, Justel marker). Under its § 4 the duty to meet the values at once concerns rooms built, converted or renovated under a building application after 1 January 2020; the action plan for other rooms has no separate start. The scope in art. III.1-1 applies from 12 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7be93a02-8e91-4210-ad0e-da3f3882fef1

- inputSha256: `4998728c3d39287d96b57faf0ee8d8e42afe5312a075caa4d2f7df471bbca391`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (context), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (cited), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7be93a02-8e91-4210-ad0e-da3f3882fef1","kind":"obligation","title":"Codex on well-being at work, art. VII.1-60: after a recent vaccination, or for compulsory vaccinations against different diseases, the doctor follows the timetable of each vaccine","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cf5ef35f1200c6b1839999de","quote":"Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Carries out the vaccinations or revaccinations according to the timetable suited to each vaccine, so that the immunisation acquired is valid.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"Either the worker has recently been vaccinated, or the worker must undergo compulsory vaccinations or revaccinations against different diseases.","evidenceIds":["e1"]}],"limitations":["The timetable of each vaccine is a medical matter and is not stated in the article.","When a vaccination is mandatory is governed by other articles and is not covered.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b; this record states only the timetable (art. VII.1-60).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","evidenceIds":["e1"],"note":"Atomic successor: the timetable (art. VII.1-60)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start of the Codex on well-being at work that the Justel title block shows. Arts. VII.1-60 and VII.1-1 carry no amendment marker in the archived copy (updated to 3 June 2026)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5

- inputSha256: `efa70d0634e2727c3a935a8f9cdef1fbaa7d2cdae03d8402b1d128cbb8b21aec`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-b7d786a556ba24df2d15170f (cited), wellbeing-at-work-code-2017/p-756884bb1b2731780ff6c892 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 3°: at least containment level 2 in laboratories that handle material which may contain pathogens but do not aim to work with them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7d786a556ba24df2d15170f","quote":"(2)<KB 2024-10-06/03, art. 3, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer who runs the laboratory.","evidenceIds":["e1"]},"action":{"text":"Applies at least containment level 2, and level 3 or 4 where this is known or suspected to be necessary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"It is uncertain whether the material contains biological agents that can cause disease in humans.","evidenceIds":["e1"]},{"text":"The laboratory does not aim to work with those agents as such, that is to culture or concentrate them.","evidenceIds":["e1"]}],"exceptions":[{"text":"A lower level than 3 or 4 may be used in the cases and under the conditions that the Minister determines on the advice of the directorate-general.","evidenceIds":["e4"]}],"quantities":[{"text":"At least level 2; level 3 or 4 where known or suspected to be necessary.","evidenceIds":["e1","e2"]}],"limitations":["Whether the Minister has used this power is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories with uncertain material (art. VII.1-21, 3°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: laboratories with uncertain material (art. VII.1-21, 3°)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e5","e6"],"note":"Start of the present annex VII.1-2, which gives the containment levels of art. VII.1-21 their content (royal decree of 6 October 2024, art. 3, Justel marker). The quoted wording of arts. VII.1-1 and VII.1-21, 3°, carries no amendment marker and applies from 12 June 2017 with earlier versions of the annex, so the date is later than the start of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750

- inputSha256: `4f3115bafea9fe7b7413f980433ece350bb14e2e21596a88034d256046380936`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "5a74e471b9d08bbd0686f236eac8109817fe3b51867c740a2680861778c57cba"}`
- passages: wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-756884bb1b2731780ff6c892 (context), wellbeing-at-work-code-2017/p-2a7cdb1896ff33005bfcbd33 (cited), wellbeing-at-work-code-2017/p-2ce4f495bd133b9e0180f56a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","kind":"obligation","title":"Codex on well-being at work, art. VII.1-22: containment in industrial processes that use agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7cdb1896ff33005bfcbd33","quote":"(1)<KB 2020-11-23/03, art. 4, 013; Inwerkingtreding : 06-12-2020>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer who runs the industrial process.","evidenceIds":["e1"]},"action":{"text":"Applies the principles on containment levels of art. VII.1-21, 1°, second paragraph, starting from the measures of annex VII.1-3.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The industrial process uses biological agents of group 2, 3 or 4.","evidenceIds":["e1"]},{"text":"On the basis of the risk assessment, the Minister may decide on suitable measures for this industrial use, on the advice of the bodies the Minister considers competent.","evidenceIds":["e4"]}],"limitations":["Whether the Minister has taken such a decision is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only industrial processes (art. VII.1-22).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: industrial processes (art. VII.1-22)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e2"],"note":"Art. VII.1-22, 1°, applies the containment principles of art. VII.1-21, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-06","evidenceIds":["e5","e6"],"note":"Start of the present annex VII.1-3, from whose measures the rule starts (royal decree of 23 November 2020, art. 4, Justel marker). Arts. VII.1-1, VII.1-21, 1°, and VII.1-22 carry no amendment marker and apply from 12 June 2017 with an earlier version of the annex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5

- inputSha256: `ceaef0123feb52aff7e8862ee346c5e412a5011f8feace5f481825ec1701133b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (cited), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-b7d786a556ba24df2d15170f (cited), wellbeing-at-work-code-2017/p-756884bb1b2731780ff6c892 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5","kind":"obligation","title":"Codex on well-being at work, art. VII.1-20: containment measures in isolation units with patients or animals that are or may be infected with agents of group 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ebf4230e5610c2c0e0eaf06","quote":"die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7d786a556ba24df2d15170f","quote":"(2)<KB 2024-10-06/03, art. 3, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer who runs the isolation unit.","evidenceIds":["e1"]},"action":{"text":"Chooses suitable containment measures from annex VII.1-2, column A, to keep the risk of infection to a minimum.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"The unit has patients or animals that are, or may be, infected with biological agents of group 3 or 4.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only isolation units (art. VII.1-20).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: isolation units (art. VII.1-20)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e3","e4"],"note":"Start of the present annex VII.1-2, from which the measures must be chosen (royal decree of 6 October 2024, art. 3, Justel marker). Arts. VII.1-1 and VII.1-20 carry no amendment marker and apply from 12 June 2017 with earlier versions of the annex."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07

- inputSha256: `c7bb79638e0a7c9925d34c691b09299903b316da3c9b467e6753e242cce20711`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "5a74e471b9d08bbd0686f236eac8109817fe3b51867c740a2680861778c57cba", "lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750": "4f3115bafea9fe7b7413f980433ece350bb14e2e21596a88034d256046380936"}`
- passages: wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (cited), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-b7d786a556ba24df2d15170f (cited), wellbeing-at-work-code-2017/p-756884bb1b2731780ff6c892 (context), wellbeing-at-work-code-2017/p-2a7cdb1896ff33005bfcbd33 (cited), wellbeing-at-work-code-2017/p-2ce4f495bd133b9e0180f56a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07","kind":"threshold","title":"Codex on well-being at work, art. VII.1-23: at least containment level 3 where an agent cannot yet be definitively assessed and its intended use may cause a serious health risk","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f3e8ac18137d616e24b1270","quote":"Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7d786a556ba24df2d15170f","quote":"(2)<KB 2024-10-06/03, art. 3, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7cdb1896ff33005bfcbd33","quote":"(1)<KB 2020-11-23/03, art. 4, 013; Inwerkingtreding : 06-12-2020>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer who carries out activities within arts. VII.1-21 and VII.1-22.","evidenceIds":["e1"]},"action":{"text":"Has these activities carried out only in workplaces with at least containment level 3.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"No definitive assessment of the biological agent has been possible yet.","evidenceIds":["e1"]},{"text":"There are also indications that the intended use can lead to a serious risk to the health of the workers. Both conditions must be met.","evidenceIds":["e1"]}],"quantities":[{"text":"At least containment level 3.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only agents without a definitive assessment (art. VII.1-23).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: agents without a definitive assessment (art. VII.1-23)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-21."},{"type":"DEPENDS_ON","target":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-22."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e3","e4","e5"],"note":"Start of the present annex VII.1-2, which with annex VII.1-3 (from 6 December 2020) gives containment level 3 its content (royal decree of 6 October 2024, art. 3, Justel marker). The quoted wording of arts. VII.1-1 and VII.1-23 carries no amendment marker and applies from 12 June 2017 with earlier versions of the annexes, so the date is later than the start of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f171887-890d-4694-9aad-91f296aa6168

- inputSha256: `a7513633ff569291065cea785ff19f6177135ba2f43db78181d67d3072623d7f`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-2b659ffd6d2786b72bec3cf4 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-ab3a0d07f6831d3fa8e02007 (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-732591e89edbf3cdd169b7c3 (context), wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (context), wellbeing-at-work-code-2017/p-45a98a69b63c4a1f4588852e (cited), wellbeing-at-work-code-2017/p-3769324eb1928cbc0aaf20f7 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-at-work-code-2017/p-83e3c7eb5cc3c4b521dabe11 (context), wellbeing-at-work-code-2017/p-faa609bd6e87ac040d9373a1 (cited), wellbeing-at-work-code-2017/p-335635e5d58af47e72689924 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-c24f0ac20720afb871dc5530 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-3b06ca722c66054e4b4eca98 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-61b2648b5aeb1b5c969fc758 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-e64752d0d4feb172021e1518 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-a43792f916423326cfcca3d4 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-a6d8452d7973ac2dc2da4923 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (context), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (cited), wellbeing-at-work-code-2017/p-4f0a5af4af88f5c5d4aff43c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f171887-890d-4694-9aad-91f296aa6168","kind":"obligation","title":"Code on well-being at work art. VI.4-5 (as amended by art. 116 of the royal decree of 12 May 2024, in force 20 June 2024, and art. 44 of the royal decree of 19 December 2025, in force 22 December 2025): an undertaking applying for accreditation or renewal to carry out demolition or removal work in which important quantities of asbestos may be released files the application and its documents with the general directorate HUA (the leading official HUA in the 2024 wording) using the form on the FPS Employment website; the application states in particular the types of demolition or asbestos-removal techniques it covers; with a renewal application unchanged paragraph 1 documents need not be attached again (art. VI.4-13, paragraph 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-ab3a0d07f6831d3fa8e02007","quote":"Art. 116. In artikel VI.4-5 van dezelfde codex worden de volgende wijzigingen aangebracht:"},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-ab3a0d07f6831d3fa8e02007","quote":"De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de leidend ambtenaar HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"in bij de [2 algemene directie]2 HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"De aanvraag vermeldt [1 inzonderheid]1 de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"(2)<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e6","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"Bij de aanvraag tot hernieuwing van de erkenning moeten de stukken bedoeld in [1 artikel VI.4-5,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"1]1 niet meer gevoegd worden voor zover er zich betreffende deze stukken geen wijzigingen hebben voorgedaan."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faa609bd6e87ac040d9373a1","quote":"KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025"},{"id":"e10","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-3b06ca722c66054e4b4eca98","quote":"in paragraaf 2, tweede lid, worden de woorden"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-a43792f916423326cfcca3d4","quote":"worden de woorden \"leidend ambtenaar\" vervangen door de woorden \"algemene directie\"."},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8662a5687d6e965715d351ce","quote":"die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8662a5687d6e965715d351ce","quote":"sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;"}],"actor":{"text":"An undertaking applying for accreditation (erkenning) or renewal of accreditation to carry out the work referred to in art. 6bis, first and second paragraphs, of the Act of 4 August 1996, that is demolition or removal work in which important quantities of asbestos may be released (Codex arts. VI.4-1, 1° and 2°, and VI.4-5).","evidenceIds":["e1","e3","e4","e13","e14"]},"action":{"text":"Files the application and its supporting documents with the general directorate HUA, using the form made available on the FPS Employment website, and states in the application in particular the types of demolition or asbestos-removal techniques the application covers.","evidenceIds":["e3","e4"]},"exceptions":[{"text":"Renewal: the documents referred to in art. VI.4-5, paragraph 1 need not be attached again to the renewal application insofar as no change has occurred in them (art. VI.4-13, paragraph 2, second paragraph, reference to art. VI.4-5, paragraph 1 as amended by art. 51 of the royal decree of 19 December 2025, in force 22 December 2025).","evidenceIds":["e7","e8","e9","e10","e12"]}],"timing":[{"text":"Art. 116 of the 2024 decree, in force from 20 June 2024, named the leading official HUA as recipient and added 'inzonderheid' to § 2; § 3 was repealed.","evidenceIds":["e1","e2","e6"]},{"text":"Art. 44 of the royal decree of 19 December 2025, in force 22 December 2025 (art. 64), replaced 'leidend ambtenaar' by 'algemene directie' in paragraph 1, as the Justel marker in the consolidated Codex also shows.","evidenceIds":["e3","e5","e11","e12"]}],"limitations":["Split in LR5 from lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6; passages: p-ab3a0d07f6831d3fa8e02007 (art. 116), p-45a98a69b63c4a1f4588852e (consolidated art. VI.4-5), p-8998b17a9ba5eba30a82f93c (header).","Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header, and in the archived Justel consolidation of the Code (wellbeing-at-work-code-2017, text updates to 3 June 2026 per its title note); force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","The royal decree of 19 December 2025 is archived (asbestos-codex-amendment-royal-decree-2025-12-19); its arts. 44 and 51 and its entry into force on 22 December 2025 (art. 64) were read. It also amended other articles of the accreditation chapter (arts. VI.4-1 to VI.4-13), as shown in the consolidated Codex; those amendments are not modelled here. Art. VI.4-13, paragraph 2 also requires a renewal application at the latest six months before the current accreditation expires, failing which the accreditation lapses; that deadline is not modelled in this record. The form published on the FPS Employment website was not read. Art. 132 of the 2024 decree repealed the annexes that held the former form models (among them annex II.2-1).","Concerns a construction or demolition undertaking that seeks or renews accreditation as asbestos remover; the conditions for accreditation (other articles of Codex book VI, title 4) were not re-read here.","LR5 improvement 2026-12-15: split from the compound record lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled three procedures with different applicants, authorities and timing; this record states the asbestos-remover accreditation application (art. VI.4-5). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final reviews run-lr5-opus-w5-abe9-fin-a (SCOPE, MINOR) and -b (EXCEPTIONS, MAJOR; CURRENCY, MINOR), added the art. VI.4-13, paragraph 2 relief for unchanged documents on renewal, qualified the actor by the art. VI.4-1 definitions, and corrected the statement that the royal decree of 19 December 2025 was not archived.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6","evidenceIds":["e1","e3"],"note":"Atomic successor: asbestos-remover accreditation application (Codex art. VI.4-5, royal decree of 12 May 2024 art. 116, royal decree of 19 December 2025 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e5","e12"],"note":"Art. 64 of the royal decree of 19 December 2025, whose arts. 44 and 51 set the present wording of arts. VI.4-5 and VI.4-13 of the Codex. The duty to apply with the form applied before, from 20 June 2024, with the leading official HUA as addressee."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-584fa5af-a224-4f07-93e1-a39a45d8087f

- inputSha256: `118abc86ad9ff6815af9fcd64710a9a56bf3abeb82d3346e7c5a72e7d2bb19e2`
- dependencyDigests: `{}`
- passages: wellbeing-codex-simplification-royal-decree-2024-05-12/p-15dfcc4a7a51424610c26978 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-34728f89d676e9fd1969eb7e (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-5246aaa6e2a9e1c8912ba744 (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-9aebf9c2a9e70f7d959465fa (context), wellbeing-codex-simplification-royal-decree-2024-05-12/p-8998b17a9ba5eba30a82f93c (cited), wellbeing-codex-simplification-royal-decree-2024-05-12/p-68ccb5f905bf4e4148011a54 (context), wellbeing-at-work-code-2017/p-0316f9bfcfcf57a498a7b09f (cited), wellbeing-at-work-code-2017/p-8647453ddc771bdab898e1b9 (cited), wellbeing-at-work-code-2017/p-d8830999138076d0b85675dd (context), wellbeing-at-work-code-2017/p-0607278c8995da0bec129e00 (context), wellbeing-at-work-code-2017/p-4ac301ea67946bf09c997a19 (cited), wellbeing-at-work-code-2017/p-6feae6c64c281cf6426a2ea8 (cited), wellbeing-at-work-code-2017/p-52af36501fe69342716f2e37 (context), wellbeing-at-work-code-2017/p-ae887d5765e7c311a3191580 (context), wellbeing-at-work-code-2017/p-e4f88de8c78c2ea7342936c2 (cited), wellbeing-at-work-code-2017/p-2a7609ac4c0ff3053431146d (cited), wellbeing-at-work-code-2017/p-b17d63d0d85663519fc68876 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-584fa5af-a224-4f07-93e1-a39a45d8087f","kind":"obligation","title":"Code on well-being at work art. II.2-3 (as replaced by art. 54 of the royal decree of 12 May 2024, in force 20 June 2024, and still shown in the consolidated Codex): an application to set up a common internal prevention and protection service, with its documents, is filed with the general directorate HUA using the form on the FPS Employment website; under title II.2 as restructured from 1 July 2024 the application is filed by the responsible employer for a large common internal service (arts. II.2-9 and II.2-10), while a small one is only notified by one of the employers (art. II.2-5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-34728f89d676e9fd1969eb7e","quote":"De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e2","sourceId":"wellbeing-codex-simplification-royal-decree-2024-05-12","passageId":"p-8998b17a9ba5eba30a82f93c","quote":"Inwerkingtreding : 20 juni 2024"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8647453ddc771bdab898e1b9","quote":"De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8647453ddc771bdab898e1b9","quote":"KB 2024-05-12/20, art. 54, 029; Inwerkingtreding : 20-06-2024"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers bestaat uit meer dan tien werkgevers;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"een kleine gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6feae6c64c281cf6426a2ea8","quote":"van de betrokken werkgevers meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4f88de8c78c2ea7342936c2","quote":"De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers zoals bedoeld in artikel II.2-1,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7609ac4c0ff3053431146d","quote":"De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The applicant (aanvrager) for the creation of a common internal service. In title II.2 as restructured from 1 July 2024, the application is filed by the responsible employer acting for a group of employers that meets at least one criterion of art. II.2-1, 1°: more than ten employers, more than 2000 workers in total, or its own medical-supervision department (large common internal service, arts. II.2-9 and II.2-10, paragraph 1).","evidenceIds":["e1","e3","e6","e7","e8","e13","e14"]},"action":{"text":"Files the application and its supporting documents with the general directorate HUA, using the form made available on the FPS Employment website.","evidenceIds":["e1","e3","e14"]},"exceptions":[{"text":"Small common internal service (set up by a group of employers meeting none of the criteria of art. II.2-1, 1°): from 1 July 2024 it follows the procedure of chapter III of title II.2, under which one of the employers concerned notifies its creation to the general directorate HUA as soon as possible and sends a current list of all employers concerned (arts. II.2-1, 2°, II.2-2, paragraph 2 and II.2-5); the consolidated text provides no application for it.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Wording of art. II.2-3 in force from 20 June 2024.","evidenceIds":["e2","e4"]},{"text":"Title II.2 was restructured by the royal decree of 26 March 2024 (art. 1) with effect from 1 July 2024, per the Justel markers in the consolidated Codex; art. II.2-3 is still shown there in its 12 May 2024 wording, placed after art. II.2-2 and before the new chapter II.","evidenceIds":["e5","e4"]}],"limitations":["Split in LR5 from lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6; passages: p-34728f89d676e9fd1969eb7e (art. 54), p-8998b17a9ba5eba30a82f93c (header), p-2c63879846b287b58692c5f8 (art. 132).","Text read in the archived Justel copy of the royal decree of 12 May 2024 on administrative simplification and updating of the Code on well-being at work (wellbeing-codex-simplification-royal-decree-2024-05-12, Dutch), published 10 June 2024, entry into force 20 June 2024 per the Justel header, and in the archived Justel consolidation of the Code (wellbeing-at-work-code-2017, text updates to 3 June 2026 per its title note); force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and some accented letters with U+FFFD, so quotes stop before those characters.","The royal decree of 26 March 2024 that restructured title II.2 is not archived; only its Justel markers in the consolidated Codex were read. Whether that decree kept art. II.2-3 or left it displaced, and how art. II.2-3 relates to art. II.2-10, paragraph 1, which states the same filing rule for the responsible employer of a large service, is not settled by the archived texts and is left unknown. The conditions for a common internal service (art. II.2-4) and the current small and large procedures are stated in lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527. The form published on the FPS Employment website was not read. Art. 132 of the 2024 decree repealed the annexes that held the former form models (among them annex II.2-1).","LR5 improvement 2026-12-15: split from the compound record lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6, which two blind Opus initial reviews (run-lr5-opus-w5-abe9-a and -b, package lp-abe99774de79d122d7d52896) found bundled three procedures with different applicants, authorities and timing; this record states the common internal service application (art. II.2-3). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-fix1-codex-imp): after blind final reviews run-lr5-opus-w5-abe9-fin-a (CURRENCY, MAJOR) and -b (SCOPE, MAJOR), the record now cites consolidated Codex arts. II.2-1, II.2-2, II.2-3, II.2-5, II.2-9 and II.2-10 (version from 1 July 2024), names the responsible employer of a large service as applicant, adds the notification-only route for a small service as an exception and records the relation between arts. II.2-3 and II.2-10 as unknown.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6","evidenceIds":["e1"],"note":"Atomic successor: common internal service application (Codex art. II.2-3, royal decree of 12 May 2024 art. 54)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e15"],"note":"Latest start among the parts stated here: arts. II.2-1, II.2-2, II.2-5, II.2-9 and II.2-10 of the Codex as set by the royal decree of 26 March 2024, art. 1, according to the Justel markers. Art. II.2-3 has this wording from 20 June 2024. The decree of 26 March 2024 is not archived, so its transitional rules, and whether art. II.2-3 keeps a function of its own beside art. II.2-10, are not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-royal-decrees-fisconet-collection-2026-02 p-24cfebfbd101468fbfd27562 (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 3. Le Ministre des Finances ou son délégué peuvent régler l'application des paragraphes 1er et 2,
lorsqu'ils le jugent nécessaire pour assurer l'application de la taxe et le contrôle de la perception exacte de
celle-ci.
CHAPITRE III
DÉCLARATION PÉRIODIQUE, DÉCLARATION DE SUBSTITUTION ET DÉCLARATION SPÉCIALE
(Le titre du chapitre III est remplacé (Art. 2, AR 29.09.2024, M.B. 23.10.2024, p. 123175, Numac: 2024009309) à partir du 01.01.2025 (Art. 22,
alinéa 1er, AR 29.09.2024))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-56fac0efda639e5cc344e921 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Article 17
Texte à partir du 10.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-c965c874ccd40bb41c06dcb6 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 1er. L'assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1er, alinéa 1er, 2°, du Code, remet cette
déclaration au service indiqué par le ministre des Finances, au plus tard le vingtième jour qui suit le mois
auquel elle se rapporte.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-83f4d94814f4700d6b956fb2 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 2. Par dérogation au paragraphe 1er, l'assujetti peut remettre une déclaration trimestrielle au plus tard le
vingt-cinquième jour du mois qui suit chaque trimestre civil, lorsque le chiffre d'affaires annuel, hors taxe sur
la valeur ajoutée, n'excède pas 2.500.000 euros pour l'ensemble de son activité économique.
L'assujetti qui est tenu, conformément à l'article 53sexies, § 1er, du Code, au dépôt mensuel du relevé à la
T.V.A. des opérations intracommunautaires, est exclu du régime visé à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-380a0c6f4d2bba3ab0964a3f (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 3. Le passage du régime de déclarations trimestrielles au régime de déclarations mensuelles a lieu à
l'expiration du premier trimestre civil au cours duquel les conditions prévues au paragraphe 2 ne sont plus
remplies. L'assujetti est tenu de faire connaître ce changement au plus tard le dixième jour du mois qui suit ce
trimestre civil au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10, du 29 décembre
1992, relatif aux modalités d'exercice des options , aux notifications préalables et aux déclarations de
commencement, de changement et de cessation d'activité en matière de taxe sur la valeur ajoutée.
Tous les autres passages d'un régime de déclaration à un autre peuvent, à la demande expresse de l'assujetti,
être autorisés par l'administration. Ils entrent en vigueur le premier jour de la période de déclaration du régime
sollicité par l'assujetti qui suit la date de l'acceptation de la demande par l'administration concernée. La
demande est effectuée au moyen de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10, du 29
décembre 1992, relatif aux modalités d'exercice des options, aux notifications préalables et aux déclarations
de commencement, de changement et de cessation d'activité en matière de taxe sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0a6f2a5c5cb5a534b9367233 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 4. Lorsque, après le dépôt de la déclaration visée au paragraphe 1er ou 2, l'assujetti constate dans cette
déclaration une erreur matérielle, il dépose, avant le terme du délai de dépôt de cette déclaration, une nouvelle
déclaration pour la même période qui annule et remplace la déclaration précédente.
- AR n°1 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
Lorsqu'aucune déclaration ne peut être déposée avant le terme du délai de dépôt de la déclaration à corriger,
l'assujetti rectifie cette erreur dans la première déclaration suivante qui doit être déposée.
Par erreur matérielle au sens de l'alinéa 1er, on entend toute erreur ou oubli qui ne donne pas lieu à
l'établissement ou à la délivrance d'un document rectificatif.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fbb7e0af0e8084dfad5670fc (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
§ 5. Par dérogation aux paragraphes 1er et 2 et sauf dans les cas prévus à l'article XX.140 du Code de droit
économique, le curateur d'un assujetti failli dépose, selon les modalités fixées à l'article 18, § 1er et § 2, et au
plus tard le 28 février de l'année civile qui suit celle à laquelle elle se rapporte, une déclaration annuelle pour
les opérations soumises à la taxe qu'il effectue chaque année au nom de cet assujetti, depuis le jour du
jugement déclaratif de la faillite.
Le curateur acquitte la taxe due au plus tard le 30 avril de l'année civile qui suit celle à laquelle la déclaration
visée à l'alinéa 1er se rapporte.
Par dérogation à l'alinéa 1er, lors de la clôture de la faillite, le curateur dépose la déclaration visée à l'alinéa
1er au plus tard le dernier jour du deuxième mois qui suit la date du jugement de clôture de la faillite.
Le curateur acquitte la taxe due au plus tard dans les trois mois qui suivent l'expiration du délai fixé pour le
dépôt de la déclaration visée à l'alinéa 3..
```

### vat-royal-decree-2025-12-17 p-b8bfd5b63d5d1d8617306c55 (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Art. 5. Artikel 1, § 2, van het koninklijk besluit nr. 27 van 26 juni 1973 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, ten aanzien van vlees van slachtdieren, laatstelijk gewijzigd bij het koninklijk besluit van 24 januari 2015, wordt aangevuld met een lid, luidende:
"Het in het eerste lid bedoelde register mag op elektronische wijze worden gehouden, in welk geval het tweede lid niet van toepassing is.".
HOOFDSTUK 3. - Periodiciteit voor de indiening van de periodieke btw-aangifte en de bezwaarprocedure in het kader van de nieuwe btw-ketting
```

### vat-royal-decree-2025-12-17 p-f8accbbebd3b15bba74c3560 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Art. 6. In artikel 17, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, hersteld bij het koninklijk besluit van 29 september 2024, wordt het eerste lid vervangen als volgt:
" § 2. In afwijking van paragraaf 1, mag de belastingplichtige een kwartaalaangifte indienen, uiterlijk de vijfentwintigste dag van de maand na ieder kalenderkwartaal, wanneer de jaaromzet, exclusief belasting over de toegevoegde waarde, voor de volledige economische activiteit niet meer bedraagt dan 2.500.000 euro.".
```

### vat-royal-decree-2025-12-17 p-e2e461d262c23b930a855970 (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Art. 7. In artikel 17bis, § 1, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 29 september 2024, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"Het in het eerste lid bedoelde bezwaar wordt ingediend op het door de minister van Financiën of zijn gemachtigde bepaalde elektronische adres en bevat, voor de betrokken aangifteperiode, de bedragen die vermeld hadden moeten worden in de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte die niet werd ingediend en die aanleiding heeft gegeven tot de definitieve vervangende aangifte.";
2° het derde lid wordt opgeheven.
HOOFDSTUK 4. - Gestructureerde elektronische facturen
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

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
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-c4db21de-c974-4662-9163-303c64c1bd3b)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2b0ec020956ed4f50f028fcb (context by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
§ 1er, 1°, du Code.
Section 2 : Biens emportés par l'acheteur qui n'est pas établi en Belgique ou pour son compte.
Exemption prévue par l'article 39, § 1er, 2°, du Code.
Section 3 : Prestations de services. Exemption prévue par l'article 39, § 1er, 3°, du Code.
Section 4 : Biens à emporter dans les bagages personnels des voyageurs. Exemption prévue par
l'article 39, § 1er, 4°, du Code.
CHAPITRE II : Exemption prévue par l'article 39, § 2 du Code.
CHAPITRE III : Disposition générale concernant les chapitres I et II.
CHAPITRE IV : Franchise prévue par l'article 40, § 1er, 3°, du Code.
CHAPITRE V : Dispositions générales.
- AR n° 18 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 18 -
CHAPITRE PREMIER
EXEMPTION PRÉVUE PAR L'ARTICLE 39, § 1ER, DU CODE
```

### vat-royal-decrees-fisconet-collection-2026-02 p-73704d7f73b7f7afd0ea514c (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 1
(Le texte de l’AR n° 18, article 1, est applicable à partir du 01.01.1993 (AR 29.12.1992))
L'exemption prévue par l'article 39, § 1er, du Code est subordonnée au respect des conditions, à
l'accomplissement des formalités et à la production des justifications prescrites par le présent chapitre.
Section première
Exportation de biens par le vendeur ou pour son compte.
Exemption prévue par l'article 39, § 1er, 1°, du Code
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e65001b5711bb0a023caab04 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 2
Texte à partir du 10.01.2026
Le vendeur qui se prévaut de l'exemption prévue par l'article 39, § 1er, 1°, du Code indique dans la déclaration
d'exportation qui est déposée conformément à la réglementation douanière en matière d'exportation une
référence à la facture de vente ou, à défaut de facture de vente, à une note d'envoi relative aux biens exportés
qui comprend toutes les mentions d'une facture de vente.
Le vendeur visé à l'alinéa 1er produit, à toute demande des agents de l'administration en charge des douanes
et accises, la facture ou la note d'envoi visée à l'alinéa 1er.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e45624a085af6bf3ab5373d6 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 3
(Le texte de l’AR n° 18, article 3, est applicable à partir du 01.01.1993 (AR 29.12.1992))
Le vendeur doit être à tout moment en possession de tous les documents justifiant la réalité de l'exportation
et produire ceux-ci à toute demande des agents chargés du contrôle. Ces documents comprennent
notamment les bons de commande, les documents de transport, les documents de paiement, ainsi que la
déclaration d'exportation visée à l'article 2.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-fe1cc45076a04fa2bc87bf09 (context by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 4
(Le texte de l’AR n° 18, article 4, est applicable à partir du 09.09.2005 (Art. 1, AR 24.08.2005, M.B. 09.09.2005))
Pour ce qui concerne les véhicules terrestres à moteur au sens de l'article 8bis, § 2, 1°, du Code, qui font l'objet
d'une livraison dans les conditions de l'article 39, § 1er, 1°, du Code, et pour lesquels une demande
d'immatriculation est introduite auprès de la Direction pour l'Immatriculation des Véhicules (D.I.V.), leur
exportation doit avoir lieu au plus tard à la fin du troisième mois qui suit celui au cours duquel l'immatriculation
a eu lieu.
- AR n° 18 / 2 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 18 -
Pour ces véhicules, seuls peuvent être demandés une marque d'immatriculation temporaire ainsi qu'un
certificat d'immatriculation y afférent, revêtu d'une mention spéciale précisant le statut fiscal du véhicule.
Pour ce qui concerne les véhicules terrestres à moteur au sens de l'article 8bis, § 2, 1°, du Code, qui font l'objet
d'une livraison dans les conditions de l'article 39, § 1er, 1°, du Code, et pour lesquels, conformément à la
réglementation relative à l'immatriculation des véhicules à moteur, des formalités établissant leur caractère
communautaire doivent être accomplies, le vendeur doit en informer le Service des douanes établi auprès de
la Direction pour l'Immatriculation des Véhicules (D.I.V.), de la manière prescrite par le Ministre des Finances
ou son délégué lorsque ces véhicules ne font l'objet d'aucune demande d'immatriculation.
Section 2
Biens emportés par l'acheteur qui n'est pas établi en Belgique ou pour
son compte. Exemption prévue par l'article 39, § 1er, 2°, du Code
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a5c6c6ff056dab4af6bbadce (context by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
§ 3 et de la section 4.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-9a5fd6a0c16435c2da6ab860 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
§ 2. L'acheteur non établi en Belgique, qui prend lui-même possession des biens en Belgique, doit délivrer,
lors de la prise de possession, un accusé de réception à son vendeur établi en Belgique. L'accusé de réception
à délivrer au vendeur doit mentionner la date de la remise des biens, la description de ceux-ci et le pays de
destination.
Le même document doit être délivré au vendeur lorsque la prise de possession des biens en Belgique est
réalisée par une tierce personne, qui agit pour le compte de l'acheteur qui n'est pas établi en Belgique. Dans
ce cas, le document doit être délivré par ladite tierce personne, qui y déclare agir pour le compte de son
donneur d'ordre.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-157e2210fd59adb9c5ce4ef6 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
§ 3. L'exemption n'est pas applicable aux livraisons de biens transportés par l'acheteur lui-même et
destinés à l'équipement ou à l'avitaillement de bateaux de plaisance, d'avions de tourisme ou de tout autre
moyen de transport à usage privé et qui, comme tels, se trouvent à bord de ces moyens de transport lors de
leur exportation. Le Ministre des Finances ou son délégué règle l'application de cette disposition.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b71b7511ea9d3c0ab6b4fe71 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 6
(Le texte de l’AR n° 18, article 6, est applicable à partir du 01.01.1993 (AR 29.12.1992))
Les dispositions des articles 2 et 4 sont rendues applicables à la présente section. La preuve de l'exportation
doit être fournie par le vendeur conformément à l'article 3, indépendamment du document prescrit par l'article
5, § 2.
Le vendeur n'est déchargé de sa responsabilité que s'il peut prouver que les biens ont été exportés dans les
conditions prévues.
- AR n° 18 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 18 -
Section 3
Prestations de services. Exemption prévue par
l'article 39, § 1er, 3°, du Code
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4d3d642375b976531dd7cdd3 (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 7
Texte à partir du 10.01.2026
Les dispositions des sections 1ere et 2 sont applicables aux prestations de services, autres que celles qui sont
exemptées par application des articles 41 et 42 du Code, qui consistent en des travaux portant sur des biens
meubles acquis ou importés en vue de faire l'objet de ces travaux et qui sont exportés par le prestataire de
services ou par le preneur de services qui n'est pas établi en Belgique, ou pour leur compte. Le redevable de
la taxe conformément à l’article 51, §§ 1er et 2, du Code, doit selon qu’il agit comme prestataire ou preneur
de services s’acquitter des mêmes obligations que celles qui sont imposées au vendeur ou à l’acheteur par les
sections précitées.
Lorsque la facture visée à l'article 2 ne mentionne pas la quantité et la dénomination usuelle des biens
exportés une note d'envoi où figurent ces mentions est également établie. Une référence à cette note d'envoi
est reprise dans la déclaration à l'exportation concernant les biens exportés, soumise conformément à la
réglementation douanière en matière d'exportation. La note d'envoi est tenue à la disposition des agents de
l'administration en charge des douanes et accises conformément à l'article 2, alinéa 2.
Section 4
Biens à emporter dans les bagages personnels des voyageurs.
Exemption prévue par l'article 39, § 1er, 4°, du Code
```

### vat-royal-decrees-fisconet-collection-2026-02 p-62ffd03d83b072d1c93620d8 (context by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 8
(Le texte de l’AR n° 18, article 8, 2°, est modifié à partir du 01.01.2020 (Art. 2, AR 07.11.2019, M.B. 20.11.2019, p. 106949))
La livraison de biens à un voyageur qui n'est pas établi à l'intérieur de la Communauté, qui prend possession
de ces biens en Belgique et les exporte dans ses bagages personnels en dehors de la Communauté au plus
tard à la fin du troisième mois qui suit celui au cours duquel la livraison a eu lieu, est exemptée dans les limites
et aux conditions suivantes :
1° l'achat doit être dépourvu de tout caractère commercial ou professionnel;
2° la valeur globale des biens, taxe comprise, doit être supérieure à 125 euros par facture;
3° le vendeur doit établir la réalité de l'exportation sur production d'un exemplaire de la facture, revêtu du
visa du bureau de douane de sortie de la Communauté. Le Ministre des Finances ou son délégué peut,
sous les conditions qu'il détermine, autoriser le remplacement de la facture par un document en tenant
lieu.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6dfe5585260e64d05f49bc3b (cited by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
Article 5
(Le texte de l’AR n° 18, article 5, est applicable à partir du 01.01.1993 (AR 29.12.1992))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f05a1c514e5ff2238210f940 (context by lk-d585f6e6-3fb0-4973-a90c-8367aad92561)

```text
§ 1er. L'exemption prévue par l'article 39, § 1er, 2°, du Code, est applicable sous réserve des dispositions du
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a898c4b72e645f463a8586e6 (context by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Article 2
(Le texte de l’AR n° 1, article 2, est remplacé à partir du 01.01.2013 (Art. 4, AR 19.12.2012, M.B. 31.12.2012, Ed. 1er))
L'assujetti établit un document et une copie pour les livraisons de biens visées à l'article 39bis, alinéa 1er, 4°,
du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-66cf00e097f7eae2814e1cb4 (cited by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Article 3
(Le texte de l’AR n° 1, article 3, alinéa 2, est abrogé à partir du 07.01.2016 (Art. 6, AR 18.12.2016, M.B. 28.12.2016, Ed. 2, p. 79604))
L'assujetti qui effectue une opération assimilée à une livraison par l'article 12 du Code, ou une opération
assimilée à une prestation de services par l'article 19 du Code, est tenu d'établir un document constatant
l'opération.
Section 2
Délai d'émission
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b548f7d4759b29aae94b4c9f (cited by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Article 4
(Le texte de l’AR n° 1, article 4, § 1er, est remplacé à partir du 01.01.2016 (Art. 2, AR 18.12.2015, M.B. 28.12.2015, Ed. 2, p. 79604))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-759a7898e17573f34a617759 (cited by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
§ 1er. La facture et le document visé à l'article 3, sont respectivement émis ou établis au plus tard le
quinzième jour du mois qui suit celui au cours duquel est intervenu le fait générateur de la taxe conformément
aux articles 16 et 22 du Code.
Par dérogation à l'alinéa 1er, la facture et le document visé à l'article 3, sont respectivement émis ou établis,
au plus tard le quinzième jour du mois qui suit celui au cours duquel la taxe devient exigible sur tout ou partie
du prix, conformément aux articles 17, § 1er, alinéa 3 et § 4, et 22bis, § 1er, alinéa 3 et § 4, du Code.
- AR n°1 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 1 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4448df694a2f43afcaa1004d (context by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
§ 2. Pour les livraisons de biens effectuées dans les conditions prévues à l'article 39bis du Code, la facture
et le document visé à l'article 2, sont respectivement émis ou établis, au plus tard le quinzième jour du mois
qui suit celui au cours duquel la livraison a été effectuée.
```

### vat-royal-decree-1-1992 p-d6795ae1143340511547914e (context by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Art. 2.[1 De belastingplichtige stelt een stuk en een kopie daarvan op voor de in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen van goederen.]1
----------
(1)<KB 2012-12-19/03, art. 4, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-3c7ceed4fc9758f002d7f62f (cited by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Art. 3.De belastingplichtige die een handeling verricht die door artikel 12 van het Wetboek met een levering of door artikel 19 van het Wetboek met een dienst wordt gelijkgesteld, dient een stuk op te maken dat de handeling vaststelt.
[1 ...]1
----------
(1)<KB 2015-12-18/13, art. 6, 042; Inwerkingtreding : 07-01-2016>
Afdeling 2. [1 - Uitreikingstermijn]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 5, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-9b7e31a2318b41c376be7cd1 (context by lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef)

```text
Art. 4.[1 § 1. [2 De factuur en het in artikel 3 bedoeld stuk worden respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin het belastbare feit van de belasting heeft plaatsgevonden overeenkomstig de artikelen 16 en 22 van het Wetboek.
In afwijking van het eerste lid, worden de factuur en het in artikel 3 bedoeld stuk respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin de belasting overeenkomstig de artikelen 17, § 1, derde lid en § 4, en 22bis, § 1, derde lid en § 4, van het Wetboek opeisbaar wordt over het geheel of een deel van de prijs.]2
§ 2. Voor de onder de voorwaarden van artikel 39bis van het Wetboek verrichte leveringen van goederen worden de factuur en het in artikel 2 bedoeld stuk respectievelijk uitgereikt of opgesteld uiterlijk de vijftiende dag van de maand na die waarin de levering werd verricht.
§ 3. Voor de leveringen van goederen bedoeld in artikel 16, § 2, eerste lid en de diensten bedoeld in artikel 22, § 2, eerste lid, van het Wetboek die aanleiding geven tot opeenvolgende afrekeningen of betalingen, wordt de factuur uitgereikt uiterlijk de vijftiende dag van de maand na het verstrijken van de periode waarop de afrekening of de betaling betrekking heeft.
Voor doorlopende diensten die gedurende een periode langer dan één jaar geen aanleiding geven tot afrekeningen of betalingen in die periode, bedoeld in artikel 22, § 2, tweede lid, van het Wetboek, wordt de factuur uitgereikt uiterlijk de vijftiende dag van de maand na het verstrijken van elk kalenderjaar.
§ 4. Het in artikel 53, § 3, eerste lid, van het Wetboek bedoeld stuk wordt uitgereikt uiterlijk de vijftiende dag van de maand na die waarin het goed of de dienst aan een ander lid werd verschaft.
Evenwel, wanneer de prijs of een deel ervan werd ontvangen vóór de levering van het goed of het verrichten van de dienst, wordt het stuk uitgereikt uiterlijk de vijftiende van de maand na die van de ontvangst van de prijs of een deel ervan.]1
----------
(1)<KB 2013-04-30/08, art. 1, 035; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 2, 042; Inwerkingtreding : 01-01-2016>
Afdeling 3. [1 - Vermeldingen]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 7, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6e98813bd167c4d8b7d2fe68 (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
§ 1er. Conformément à l'article 56ter, § 1er, alinéa 4, du Code, l'assujetti qui a établi le siège de son activité
économique en Belgique et qui commence une activité économique peut faire usage du régime de la franchise
de taxe lorsqu'il notifie préalablement à l'administration en charge de la taxe sur la valeur ajoutée son
- AR n° 19 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 19 (2024) -
intention de bénéficier de ce régime et que selon toute probabilité, son activité répondra aux conditions fixées
à l'article 56ter, § 1er, du Code pour l'application de ce régime.
L'assujetti envoie la notification visée à l'alinéa 1er au moyen de la déclaration visée à l'article 1er ou 7bis de
l'arrêté royal n° 10.
La notification visée à l'alinéa 1er produit ses effets pour une durée indéterminée à partir du premier jour de
l'activité de l'assujetti.
Un numéro d'identification à la T.V.A. visé à l'article 50, § 1er, alinéa 1er, 1°, du Code est attribué à l'assujetti
dans un délai de quinze jours ouvrables à compter de la notification visée à l'alinéa 1er, sauf si ce délai s'avère
insuffisant pour effectuer les contrôles nécessaires en vue d'éviter la fraude ou l'évasion fiscale.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-22147075ed2c329a684fff45 (cited by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
§ 2. Lorsque, pour l'année civile en cours, le chiffre d'affaires d'un assujetti soumis au régime normal de la
taxe ou au régime forfaitaire visé par l'article 56 du Code ne dépasse pas le montant visé à l'article 56ter, §
1er, alinéa 1er, du Code, cet assujetti peut faire usage du régime de la franchise de taxe à compter du 1er
janvier, du 1er avril, du 1er juillet ou du 1er octobre de l'année civile qui suit.
L'assujetti qui souhaite faire usage de ce régime en fait dans ce cas la demande avant le 15 décembre de
l'année civile en cours ou avant le 15 mars, le 15 juin ou le 15 septembre de l'année civile qui suit, au moyen
de la déclaration visée à l'article 2 ou 7bis de l'arrêté royal n° 10.
La déclaration visée à l'alinéa 2 mentionne également, selon l'hypothèse, le montant du chiffre d'affaires
réalisé au cours du ou des trimestres de l'année en cours écoulés, ainsi qu'une estimation du chiffre d'affaires
du ou des trimestres restant à courir de l'année en cours.
Pour autant que l'assujetti n'ait pas dépassé, au cours de l'année civile en cours, le montant de chiffre
d'affaires visé à l'article 56ter, § 1er, alinéa 1er, du Code, la déclaration visée à l'alinéa 2 produit ses effets
pour une durée indéterminée à partir du 1er janvier de l'année civile qui suit lorsque la déclaration est
introduite avant le 15 décembre.
Pour autant que l'assujetti n'ait pas dépassé, au cours de l'année civile qui précède et de l'année civile en cours,
le montant de chiffre d'affaires visé à l'article 56ter, § 1er, alinéa 1er, du Code, la déclaration visée à l'alinéa 2
produit ses effets pour une durée indéterminée à partir du 1er avril, du 1er juillet ou du 1er octobre de l'année
civile en cours lorsque la déclaration est introduite respectivement avant le 15 mars, le 15 juin ou le 15
septembre.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-00dac75f1624c9be75cba1d6 (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Article 4
```

### vat-royal-decrees-fisconet-collection-2026-02 p-12c2b92b55f4c509713c7f87 (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Article 14
L'arrêté royal n° 19, du 29 juin 2014, relatif au régime de la franchise de taxe sur la valeur ajoutée en faveur
des petites entreprises est abrogé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0ec2033c55d7e4d080bcb9ed (cited by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Article 15
Le présent arrêté entre en vigueur le 1er janvier 2025.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-a108d29ece0f283ac43a266a (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Article 16
Le ministre qui a les Finances dans ses attributions est chargé de l'exécution du présent arrêté.
- AR n° 19 / 7 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 20 -
Arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant la
répartition des biens et des services selon ces taux
Exécution de l'article 37 du Code de la TVA.
Dernièrement modifié par :
*14 FEVRIER 2026. - Arrêté royal modifiant l'arrêté royal n° 20, du 20 juillet 1970, fixant les taux de la taxe sur la valeur ajoutée et déterminant
la répartition des biens et des services selon ces taux en ce qui concerne la réforme de certains taux de T.V.A. dans le cadre de l'accord budgétaire
pluriannuel, Numac : 2026001322
* 10 FEVRIER 2026. - Loi portant des dispositions diverses en matière de taxe sur la valeur ajoutée, Numac: 2026001291
```

### vat-royal-decree-2025-12-17 p-ae205c02d328b3d8a088b5f0 (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Art. 25. In het opschrift van het koninklijk besluit nr. 10 van 29 december 1992 met betrekking tot de uitoefeningsmodaliteiten van de keuzen, bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 29 juni 2021, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-cf14228dc669c540e518421a (cited by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Art. 26. In artikel 2 van het koninklijk besluit nr. 19 van 15 december 2024 met betrekking tot de vrijstellingsregeling van belasting over de toegevoegde waarde in het voordeel van kleine ondernemingen, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decree-2025-12-17 p-564281cf9565cc72d64ef499 (context by lk-e9297f93-8386-4e3d-85b8-6c656bc67468)

```text
Art. 27. In artikel 8 van het koninklijk besluit nr. 22 van 15 september 1970 met betrekking tot de bijzondere regeling voor landbouwondernemers inzake belasting over de toegevoegde waarde, vervangen bij het koninklijk van 27 december 2021 en laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, worden de woorden "bedoeld in de artikelen 15, § 2, vierde lid, 21bis, § 2, 9°, vierde lid, 25ter, § 1, tweede lid, 2°, tweede lid en 44, § 3, 2°, d), van het Wetboek van de belasting over de toegevoegde waarde, de aangiften van aanvang, wijziging, stopzetting van activiteit en de voorafgaande kennisgevingen inzake de belasting over de toegevoegde waarde" vervangen door de woorden "de voorafgaande kennisgevingen en de aangiften van aanvang, wijziging en stopzetting van activiteit inzake belasting over de toegevoegde waarde".
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1adb40d70a35f0db65aab5b1 (context by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 23
(Le texte de l’AR n° 3, art. 23 est applicable à partir du 01.01.1971 (AR 10.12.1969))
Notre Ministre des Finances est chargé de l'exécution du présent arrêté.
- AR n° 3 / 19 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 4 -
Arrêté royal n° 4, du 29 décembre 1969, relatif aux restitutions en matière de taxe sur la valeur ajoutée
Exécution des articles 25quinquies, 53octies, 58, 75 à 80, 82 et 90 du Code de la TVA.
Dernièrement modifié à partir du 10.01.2026 par :
- 17 décembre 2025. - Arrêté royal modifiant les arrêtés royaux nos 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 et 59 en matière de taxe sur la
valeur ajoutée, p. 99208, Numac: 2025009888)
```

### vat-royal-decrees-fisconet-collection-2026-02 p-6e01855f91ee971b24c3a694 (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 1
(Le texte de l’AR n° 4, article 1, est modifié à partir du 01.01.1993 (Art.1, A et B, AR 29.12.1992 et Art.1, B, AR 14.04.1993))
La restitution prévue par les articles 77, §§ 1er et 1erbis, et 77bis du Code de la taxe sur la valeur ajoutée, est
accordée, selon le cas, à la personne qui a payé la taxe à l'Etat, ou à celle qui détient un document d'importation
la désignant comme destinataire et constatant le paiement de la taxe.
La personne qui, pour le paiement de la taxe, est tenue au dépôt d'une déclaration, est considérée comme
ayant payé la taxe à l'Etat lorsqu'elle l'a comprise dans le montant des taxes dues inscrit dans la déclaration
et qu'elle a acquitté l'impôt dont cette déclaration constate l'exigibilité.
Le Ministre des Finances ou son délégué peuvent, dans les cas qu'ils déterminent et aux conditions qu'ils
fixent, déroger à l'alinéa premier du présent article.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-68dea8ee0f9efb58f995dc5b (context by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 2
(Le texte de l’AR n° 4, article 2, alinéa 1er, est modifié à partir du 01.01.2004 (Art.3, AR 20.02.2004))
La restitution visée à l'article 77, § 1er bis, du Code, n'a pas lieu lorsqu'elle concerne l'importation d'un bien
autre qu'un bien d'investissement et que le destinataire est un assujetti tenu au dépôt de la déclaration visée
à l'article 53, § 1er, alinéa 1er, 2°, du Code qui peut déduire intégralement la taxe acquittée pour cette
importation.
Lorsque la restitution susvisée est relative à l'importation d'un bien d'investissement ou d'un autre bien pour
lequel la taxe payée à l'importation n'a pu être déduite que partiellement, le destinataire qui obtient la
restitution est tenu de reverser la taxe à l'Etat dans la mesure où elle a été initialement déduite. Le
reversement devra être compris dans le montant des taxes dues pour la période de déclaration au cours de
laquelle est survenue la restitution.
Le Ministre des Finances ou son délégué peuvent toutefois prévoir que, dans les cas prévus à l'alinéa
précédent, la restitution est limitée à la taxe qui n'a pas pu être déduite.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-509e548354252a29c5a33837 (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 4
(Le texte de l’AR n° 4, article 4, § 1, est modifié à partir du 01.01.2004 (Art.5, AR 20.02.2004))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1e07e7db986409feabb09324 (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
§ 1er. Pour pouvoir exercer l'action en restitution, l'assujetti ou la personne morale non assujettie qui, selon
le cas, est tenu au dépôt de la déclaration visée à l'article 53, § 1, alinéa 1er, 2°, ou à l'article 53ter, 1°, du
Code doit :
1° établir un document rectificatif indiquant le montant à restituer;
2° inscrire ce document dans un registre tenu à cet effet;
3° adresser à son cocontractant, dans les situations visées à l'article 79 du Code, un double de ce
document revêtu de la mention : "T.V.A. à reverser à l'Etat dans la mesure où elle a été initialement
déduite";
4° en cas de restitution de la taxe payée lors d'une acquisition intracommunautaire de biens, ou lors d'une
prestation de services ou d'une livraison de biens, pour lesquelles la taxe est due par le cocontractant,
reverser la taxe à l'Etat dans la mesure ou elle a été initialement déduite. Le reversement doit être
compris dans le montant des taxes dues pour la période de déclaration au cours de laquelle la
restitution est obtenue.
Le Ministre des Finances ou son délégué règlent la manière dont le document rectificatif doit être établi et le
registre tenu. Ils peuvent, dans les cas qu'ils déterminent et aux conditions qu'ils fixent, autoriser le
remplacement du registre par des feuilles mobiles.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4ae63fa3c98a9543e65cad96 (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
§ 2. Le registre prévu au § 1er, 2e, doit être produit à l'office de contrôle dont l'assujetti ou la personne
morale non assujettie relève, à toute réquisition du chef de cet office. A défaut de production du registre,
l'assujetti ou la personne morale non assujettie est tenu de reverser les taxes dont il a obtenu la restitution
et qui devaient être inscrites dans le registre. Le défaut de production du registre est constaté par un procès-
verbal dressé conformément à l'article 59 du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4ee65a37485e929d1ae2637f (context by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 5
(Le texte de l’AR n° 4, article 5, § 1, alinéa 1er, est modifié à partir du 01.01.2004 (Art. 6, AR 20.02.2004, M.B. 27.02.2004))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-dd1dd0ddc0f50a00950dc06c (context by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 6
(Le texte de l’AR n° 4, article 6, est modifié à partir du 01.04.2019 (Art. 1, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du 17.03.2019
n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR 17.03.2019))
Par dérogation à l'article 5, § 1er, la restitution des taxes, des intérêts de retard et des amendes fiscales,
acquittés sur réquisition de l'administration en charge de la taxe sur la valeur ajoutée, ne peut avoir lieu par
imputation sur le montant des taxes dues par l'assujetti ou la personne morale non assujettie, pour autant
qu'il ne s'agisse pas de la restitution de sommes à payer constatées dans une déclaration.
La demande en restitution de ces taxes, intérêts de retard et amendes n'est pas subordonnée à
l'accomplissement des formalités prévues à l'article 4; elle doit être introduite devant le tribunal désigné par
l'article 632 du Code judiciaire, par requête contradictoire établie conformément à l'article 1385decies du
même Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-90cc1d0dab3d9bc6fcc2bdec (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 7
(Le texte de l’AR n° 4, article 7, est modifié à partir du 01.01.2004 (Art.7, AR 20.02.2004, M.B. 27.02.2004))
Pour l'assujetti tenu au dépôt de la déclaration visée à l'article 53, § 1, alinéa 1er, 2°, du Code, les taxes à
restituer par voie d'imputation en vertu de l'article 5 s'ajoutent aux taxes pour lesquelles le droit à déduction
est exercé conformément à l'article 4 de l'arrêté royal n° 3 relatif aux déductions pour l'application de la taxe
sur la valeur ajoutée.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f96e874b8eadae16714a28cf (context by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 81
Texte à partir du 10.01.2026
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8080415a72b90f6e983bdb6d (cited by lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f)

```text
Article 3
(Le texte de l’AR n° 4, article 3, est modifié à partir du 09.08.2009 (Art. 81, L 31.01.2009, M.B. 09.02.2009))
L'action en restitution prend naissance à la date où survient la cause de la restitution. L'action en restitution
visée à l'article 77, § 1er, 7°, du Code prend naissance :
- en cas de faillite, à la date du jugement déclaratif de faillite;
- en cas de réorganisation judiciaire par accord collectif, à la date de l’homologation par le tribunal, en ce
qui concerne les créances dont l’abattement est acté dans le plan de réorganisation;
- AR n° 4 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 4 -
- en cas de réorganisation judiciaire par accord amiable, à la date du jugement qui constate l’accord
amiable, en ce qui concerne les créances dont l’abattement est acté dans l’accord;
- à la date du jugement de clôture de la procédure de réorganisation judiciaire par transfert sous autorité
de justice, en ce qui concerne les créances n’ayant pas pu être apurées à la suite du transfert.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0270f2f019ed889b412d3b61 (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 1
(Le texte de l’AR n° 15, article 1, est remplacé à partir du 01.01.2011 (Art. 13, AR 19 .12.2010, M.B. 24.12.2010))
Lorsque l’expertise prévue à l’article 59, § 2, du Code, pour fixer la valeur normale de biens visés à l’article 1er,
```

### vat-royal-decrees-fisconet-collection-2026-02 p-13bdf0f603cae0d0e4e77d63 (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
§ 9, du même Code, dans le cas prévu à l’article 36, § 1er , a), de ce Code, est requise par l’administration, elle
est introduite par une demande notifiée par le receveur de l’enregistrement dans le ressort duquel les biens
susvisés sont situés, à l’acquéreur desdits biens, ci-après qualifié de « partie adverse ».
```

### vat-royal-decrees-fisconet-collection-2026-02 p-accfc0d00c00243a76a3e286 (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 2
(Le texte de l’AR n° 15, article 2, § 1er, alinéa 1er, est remplacé à partir du 01.01.2011 (Art. 14, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-7ef4770d559bd3226cdf2925 (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
§ 1er. La notification de la demande d’expertise doit être faite dans les deux ans à compter du jour de la
convention, lorsque les biens à expertiser ont été cédés en suite d’un contrat postérieur à la notification du
revenu cadastral.
- AR n° 15 / 1 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
Dans tous les autres cas, la demande d'expertise doit être notifiée dans les deux ans à compter du jour de la
notification du revenu cadastral.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-507c80a4e37284e5b8d568b3 (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
§ 2. L'expertise ne peut plus être demandée par le receveur lorsqu'une demande d'expertise a déjà été
introduite conformément à l'article 19 du présent arrêté.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-413d1a0e22d470ab10de0eef (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 3
(Le texte de l’AR n° 15, article 3, est remplacé à partir du 01.01.2011 (Art. 15, AR 19.12.2010, M.B. 24.12.2010))
La demande d’expertise désigne les biens à expertiser et indique la valeur normale que l’administration leur
attribue, le montant des taxes et amendes qu’elle réclame, ainsi que l’époque à laquelle les experts doivent
se placer pour fixer leur valeur normale. Cette époque est déterminée par la date de la convention.
Lorsqu’un assujetti cède un bâtiment ou une fraction de bâtiment et le sol y attenant, avec application de la
taxe en même temps qu’un fonds autre que le sol y attenant, moyennant un prix unique, la demande
d’expertise indique, en outre, les valeurs attribuées respectivement aux bâtiment, fraction de bâtiment et sol
y attenant et au fonds autre que le sol y attenant, conformément aux articles 30 et 36, § 1er, a), du Code.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-51d9f1e3b28e3b0cb8126f9b (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 4
(Le texte de l’AR n° 15, article 4, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
Dans les quinze jours de la notification prévue à l'article 1er, le receveur et la partie adverse peuvent convenir
de faire procéder à l'évaluation par un ou trois experts de leur choix.
Cet accord est constaté par un procès-verbal qui énonce l'objet de l'expertise et désigne l'expert ou les experts
choisis.
Le procès-verbal est daté; il est signé par le receveur et par la partie adverse si celle-ci ne peut ou ne sait
signer, il en est fait mention au procès-verbal.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f5a1680ec9f45b18ab3af1dc (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 7
(Le texte de l’AR n° 15, article 7, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
Le jugement ordonnant l'expertise est signifié à la partie adverse à la diligence du receveur.
Le receveur ou la partie adverse, s'ils ont de justes motifs de mettre en doute la compétence, l'indépendance
ou l'impartialité des experts nommés, peuvent, dans les huit jours de ladite signification, en demander la
récusation au juge. Celle-ci peut toujours être demandée dans les cas visés à l'article 966 du Code judiciaire.
La demande en récusation est faite par requête spécifiant les causes de récusation. Le juge statue après avoir
entendu les intéressés. Par le même jugement il remplace les experts récusés.
Cette nouvelle décision est signifiée à la partie adverse.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-1ddbf815dd976c1c9e706fd3 (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 8
(Le texte de l’AR n° 15, article 8, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
Le receveur notifie aux experts la mission qui leur est confiée.
Aussitôt après réception de cette notification, les experts adressent, tant au receveur qu'à la partie adverse,
une lettre par laquelle ils les préviennent du jour et de l'heure auxquels ils procéderont aux visites des lieux
jugées utiles et où ils les entendront dans leurs dires et observations.
Tout document communiqué aux experts par l'une des parties doit en même temps être envoyé, en copie, par
elle à l'autre partie, sous pli recommandé.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-f4c00791ca0190187ba97f45 (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 9
(Le texte de l’AR n° 15, article 9, est modifié à partir du 01.01.2011 (Art. 17, AR 19.12.2010, M.B. 24.12.2010))
L'expert ou, le cas échéant, les trois experts opérant conjointement, recherchent la valeur normale des biens
désignés dans la demande d’expertise, à l'époque y indiquée.
Dans la situation prévue à l’article 3, alinéa 2, ils recherchent, en outre, la valeur vénale du fonds autre que le
sol y attenant et la valeur vénale de l’ensemble des biens cédés.
Ils dressent, au plus tard dans les trois mois à compter de la notification prévue à l'article 8, alinéa 1er, un seul
rapport, qui est daté et signé et dans lequel ils énoncent leur avis de manière raisonnée et avec justification à
l'appui, sans aucune restriction ni réserve.
"La signature des experts est précédée du serment :
- "Je jure que j'ai rempli ma mission en honneur et conscience, avec exactitude et probité."
ou :
- "Ik zweer dat ik in eer en geweten, nauwgezet en eerlijk mijn opdracht heb vervuld."
- AR n° 15 / 3 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
ou :
- "Ich schwöre, dass ich den mir erteilten Auftrag auf Ehre und Gewissen, genau und ehrlich erfüllt habe."
La minute du rapport est déposée au greffe de la justice de paix désignée à l'article 5.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-b8ad223fbad5e7172fd91195 (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 11
(Le texte de l’AR n° 15, article 11, est applicable à partir du 01.01.1971 (Art. 98, AR 03.07.1969))
Les significations et notifications à faire en vertu des articles précédents peuvent avoir lieu par lettre
recommandée. Le dépôt du pli à la poste vaut notification à compter du lendemain.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-025f28cbc3956de3ec53443f (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 12
(Le texte de l’AR n° 15, article 12, est applicable à partir du 21.01.2008 (Art. 4, AR 20.12.2007, M.B. 11.01.2008))
Tant le receveur que la partie adverse peut contester l’expertise en introduisant une action en justice. Cette
action doit être intentée, à peine de déchéance, dans le délai d’un mois à compter de la signification du rapport.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-0b19bc9e1a46a8e061e9e88a (cited by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 13
(Le texte de l’AR n° 15, article 13, alinéa 2, est modifié à partir du 01.04.2019 (Art. 8, AR 17.03.2019, M.B. 08.04.2019, p. 35699). L’arrêté du
17.03.2019 n'est pas applicable à la contrainte qui a été notifiée ou signifiée avant la date de son entrée en vigueur – 01.04.2019 (Art. 23, AR
17.03.2019))
La partie adverse est tenue aux frais de la procédure si l'insuffisance constatée atteint ou dépasse le huitième
de la base sur laquelle la taxe a été acquittée. Toutefois, ces frais restent à charge du Trésor si, avant la
notification de la demande d'expertise la partie adverse a offert de payer la taxe complémentaire, augmentée
d'une somme égale à titre d'amende, sur une base qui atteint ou dépasse l'insuffisance accusée par
l'expertise.
Le recouvrement est poursuivi sur base d'un registre de perception et recouvrement, de la manière indiquée
à l'article 85 du Code.
- AR n° 15 / 4 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 15 -
Section 2
Travaux immobiliers
```

### vat-royal-decrees-fisconet-collection-2026-02 p-4f0afa0903e42dd7193f21b2 (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
Article 14
(Le texte de l’AR n° 15, article 14, est remplacé à partir du 01.01.2011 (Art. 18, AR 19.12.2010, M.B. 24.12.2010))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-e10445d7f8a94ad9a7516c7e (context by lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1)

```text
(L’intitulé de la section 1er, du chapitre 1er, de l’AR n° 15, est remplacé à partir du 01.01.2011 (Art. 13, AR 19 .12.2010, M.B. 24.12.2010))
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### wellbeing-at-work-code-2017 p-b6c52ac87b1b2fb09b9e1124 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-24. Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats. Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden.
HOOFDSTUK VI. - Bijzondere bepalingen betreffende het gebruik van scherpe medische instrumenten in de ziekenhuis- en gezondheidszorgsector
Afdeling 1.-. Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-91f31a1292ea3033c10b6e28 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-25. � 1. Dit hoofdstuk is van toepassing op de werkgevers die instaan voor het beheer, de organisatie en de verstrekking van gezondheidszorg en rechtstreeks daarmee samenhangende diensten of werkzaamheden, evenals op de werknemers die ze tewerkstellen.
� 2. In toepassing van artikel 9, � 1 van de wet is de werkgever, indien in zijn inrichting werkzaamheden worden uitgevoerd door aannemers en, in voorkomend geval, onderaannemers wiens werknemers worden blootgesteld aan het risico verwond en/of ge�nfecteerd te raken door een scherp medisch instrument tijdens de uitvoering van hun werk, ertoe gehouden:
1� informatie te verstrekken aan deze aannemers over de risico's van scherpe medische instrumenten en over de te nemen preventiemaatregelen bedoeld in de afdelingen 2 tot 4;
2� zich ervan te vergewissen dat deze werknemers van de aannemers en onderaannemers, de nodige opleiding en instructies in verband met scherpe medische instrumenten en de te nemen preventiemaatregelen hebben ontvangen;
3� de risico's van scherpe medische instrumenten en de te nemen preventiemaatregelen toe te lichten tijdens het aan zijn inrichting specifiek onthaal;
4� ervoor te zorgen dat deze aannemers de maatregelen inzake de preventie van verwonding en/of infectie door een scherp medisch instrument naleven.
Afdeling 2.-. Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-f310fdba0199d0777d98f509 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. NVII.1-2.[1 BIJLAGE VII.1-2
Aanwijzingen voor beheersingsmaatregelen en beheersingsniveaus
bedoeld bij artikel VII.1-21
Opmerking vooraf
[2 Bij de toepassing van de maatregelen in deze bijlage wordt rekening gehouden met de aard van de werkzaamheden, de beoordeling van de risico's voor de werknemers en de aard van het betrokken biologische agens.
In de tabel betekent "aanbevolen" dat de maatregelen in beginsel moeten worden toegepast, tenzij uit de resultaten van de in artikel VII.1-4, 2� bedoelde beoordeling anders blijkt.]2
A. Beheersingsmaatregelen B. Beheersingsniveaus
2 3 4
Arbeidsplaats
1. De arbeidsplaats moet gescheiden zijn van de plaatsen voor andere werkzaamheden in hetzelfde gebouw 2. De arbeidsplaats moet hermetisch afsluitbaar zijn ten behoeve van fumigatie Nee Nee Aanbevolen Aanbevolen Ja Ja
Faciliteiten
3. Ge�nfecteerd materiaal, inclusief dieren, moet worden gehanteerd in een veiligheidskast of isolatieruimte of met gebruik van een andere passende afscherming Alleen indien nodig Ja, indien infectie via de lucht kan plaatsvinden Ja
Uitrusting
4. De luchttoevoer naar en -afvoer van de arbeidsplaats moeten gefiltreerd worden met behulp van HEPA (1) of soortgelijke middelen Nee Ja, op de luchtafvoer Ja, op de luchttoevoer en de luchtafvoer
5. De arbeidsplaats moet ten opzichte van de atmosfeer op een negatieve luchtdruk worden gehouden Nee Aanbevolen Ja
6. Voor water ondoorlaatbare oppervlakken die gemakkelijk zijn schoon te maken Ja, voor werktafel en bodem Ja, voor werktafel, bo dem en andere op grond van een risicobeoorde ling bepaalde oppervlakken Ja, voor werktafel, muren, bodem en plafond
7. Tegen zuren, alkali�n, oplosmiddelen en desinfectiemiddelen bestendige oppervlakken Aanbevolen Ja Ja
Modus operandi
8. Alleen bevoegde werknemers hebben toegang Aanbevolen Ja Ja, via een luchtsluis (2)
9. Doeltreffende controle van dragers/ overdragers, bijvoorbeeld knaagdieren en insecten Aanbevolen Ja Ja
```

### wellbeing-at-work-code-2017 p-b7d786a556ba24df2d15170f (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
10. Specifieke desinfectieprocedures Ja Ja Ja
11. Veilige opslag van biologische agentia Ja Ja Ja, opslag met beveiligde toegang
12. Het personeel dient een douche te nemen alvorens de afgesloten zone te verlaten Nee Aanbevolen Aanbevolen
Afval
13. Gevalideerd inactivatieproces voor de veilige verwijdering van dierlijke karkassen Aanbevolen Ja, al dan niet ter plaatse Ja, ter plaatse
Andere maatregelen
14. Een laboratorium dient zijn eigen uitrusting te omvatten 15. Er moet een kijkvenster of iets dergelijks aanwezig zijn in de ruimten zodat men kan zien wat er binnen gebeurt Nee Aanbevolen Aanbevolen Aanbevolen Ja Ja
(1) HEPA: Hoogeffici�nt deeltjesluchtfilter.
Luchtsluis: Als toegang fungeert een luchtsluis, die uit een van het laboratorium gescheiden kamer bestaat. Tussen de "schone" en de "afgeschermde" kant van de luchtsluis moeten zich omkleed- of douchevoorzieningen bevinden en de luchtsluis moet bij voorkeur voorzien zijn van deuren met gekoppelde vergrendeling.]1
----------
(1)<KB 2020-11-23/03, art. 3, 013; Inwerkingtreding : 06-12-2020>
(2)<KB 2024-10-06/03, art. 3, 031; Inwerkingtreding : 31-10-2024>
```

### wellbeing-at-work-code-2017 p-756884bb1b2731780ff6c892 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. NVII.1-3.[1 BIJLAGE VII.1-3
Beheersing bij industri�le proced�s bedoeld bij artikel VII.1-22, 1�
Opmerking vooraf
In de tabel betekent "aanbevolen" dat de maatregelen in beginsel moeten worden toegepast, tenzij uit de resultaten van de in artikel VII.1-4, 2� bedoelde beoordeling anders blijkt.
Biologische agentia van de groepen 2, 3 en 4
Het kan passend zijn beheersingsmaatregelen uit de verschillende onderstaande categorie�n te kiezen en te combineren op basis van een risicoanalyse die verband houdt met een bepaald proces of deel van een proces
A. Beheersingsmaatregelen B. Beheersingsniveaus
2 3 4
Algemeen
1. Het omgaan met levensvatbare organismen moet plaatsvinden in een systeem dat het proces fysiek van de omgeving scheidt Ja Ja Ja
2. Aan het systeem onttrokken gassen moeten zodanig worden behandeld dat: Lozing wordt geminimaliseerd Lozing wordt voorkomen Lozing wordt voorkomen
3. Monsterneming, toevoeging van stoffen aan het gesloten systeem en overdracht van levensvatbare organismen naar een ander gesloten systeem moeten op zodanige wijze plaatsvinden dat: Lozing wordt geminimaliseerd Lozing wordt voorkomen Lozing wordt voorkomen
4. Bulkkweekvloeistoffen mogen alleen uit het gesloten systeem worden verwijderd indien de levensvatbare organismen zijn: ge�nactiveerd met gevalideerde chemische of fysische methoden ge�nactiveerd met gevalideerde chemische of fysische methoden ge�nactiveerd met gevalideerde chemische of fysische methoden
5. Afdichtingen moeten zodanig zijn ontworpen dat: Lozing wordt geminimaliseerd Lozing wordt voorkomen Lozing wordt voorkomen
6. De gecontroleerde zone moet zo zijn ontworpen dat bij een eventueel lek de gehele inhoud van het gesloten systeem erin kan worden opgevangen Nee Aanbevolen Ja
7. De gecontroleerde zone moet met het oog op fumigatie hermetisch kunnen worden afgesloten Nee Aanbevolen Ja
Faciliteiten
8. Het personeel moet beschikken over was- en ontsmettingsvoorzieningen Ja Ja Ja
Uitrusting
9. De toegevoerde en afgevoerde lucht van de gecontroleerde zone moeten met een HEPA-filter (1) worden gezuiverd 10. De luchtdruk in de gecontroleerde zone moet lager zijn dan de atmosferische druk 11. De gecontroleerde zone moet afdoende worden geventileerd om besmetting van de lucht tot een minimum te reduceren Nee Nee Aanbevolen Aanbevolen Aanbevolen Aanbevolen Ja Ja Ja
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-67d634e5-f02a-42ef-8f7d-f57c5966b581, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-67d634e5-f02a-42ef-8f7d-f57c5966b581, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-67d634e5-f02a-42ef-8f7d-f57c5966b581, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (cited by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-2ffee8220e9d3baeaec9a101 (context by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. III.1-33. Arbeidsplaatsen waar werknemers bij het uitvallen van de kunstverlichting aan een verhoogd risico zijn blootgesteld, zijn uitgerust met een verlichting die bijdraagt aan de veiligheid van de personen die bezig zijn met een mogelijk gevaarlijke activiteit of zich in een mogelijk gevaarlijke situatie bevinden en die het hen mogelijk maakt een gepaste afsluitprocedure uit te voeren voor de veiligheid van de bediener en andere aanwezigen in het gebouw. De sterkte van deze verlichting mag niet minder zijn dan 10% van de normaal vereiste verlichtingssterkte voor de betreffende taak.
HOOFDSTUK IV. - Luchtverversing
```

### wellbeing-at-work-code-2017 p-be909e52383b16784785c640 (cited by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. III.1-34.[1 � 1. De werkgever zorgt ervoor dat de werknemers in de werklokalen over een goede binnenluchtkwaliteit beschikken.
� 2. Daartoe voert de werkgever overeenkomstig artikel I.2-6 een risicoanalyse uit van de binnenluchtkwaliteit in de werklokalen, waarbij hij rekening houdt met het debiet van de aangevoerde lucht en de mogelijke bronnen van verontreiniging, bijvoorbeeld :
1� de aanwezigheid en de fysieke activiteit van personen;
2� de in de werklokalen aanwezige producten en materialen, zoals bouwmaterialen, vloerbekleding en aankleding, meubilair, planten en dieren, technische uitrusting, aanwezige toestellen, werktuigen en machines;
3� onderhoud, herstel en reiniging van de arbeidsplaatsen;
4� kwaliteit van de aangevoerde lucht als gevolg van infiltratie en ventilatie, verontreiniging en werking van het ventilatie-, luchtbehandelings- en verwarmingssysteem.
De risicoanalyse wordt uitgevoerd door middel van visuele inspecties, controle van installaties en documenten, en met medewerking van de werknemers. Indien nodig worden metingen en/of berekeningen uitgevoerd.
� 3. De werkgever neemt de nodige technische en/of organisatorische maatregelen om ervoor te zorgen dat de CO2-concentratie in de werklokalen gewoonlijk lager is dan 900 ppm of dat een minimum ventilatiedebiet van 40 m3/u per aanwezige persoon wordt gerespecteerd.
In afwijking van het eerste lid, neemt de werkgever de nodige technische en/of organisatorische maatregelen om ervoor te zorgen dat de CO2-concentratie in de werklokalen gewoonlijk lager is dan 1200 ppm of dat er een minimum ventilatiedebiet van 25 m3/u per aanwezige persoon wordt gerespecteerd, op voorwaarde dat de volgende voorwaarden vervuld zijn :
1� de werkgever kan op basis van de resultaten van de risicoanalyse aantonen dat de werknemers een gelijkwaardig of beter beschermingsniveau genieten wat de binnenluchtkwaliteit betreft, doordat de verontreinigingsbronnen bedoeld in � 2, 2� tot 4� werden uitgeschakeld of aanzienlijk werden verminderd, bijvoorbeeld door het gebruik van emissiearme materialen;
2� de werkgever heeft hierover voorafgaand het advies gevraagd van de bevoegde preventieadviseur en van het comit�.
De CO2-concentratie in de werklokalen wordt beschouwd als gewoonlijk lager dan 900 ppm of 1200 ppm respectievelijk, wanneer de CO2-concentratie onder deze waarde blijft gedurende 95 % van de gebruikstijd, berekend over maximaal 8 uur, en uitgaande van een buitenconcentratie van 400 ppm. Als metingen aantonen dat de buitenconcentratie 400 ppm overstijgt, kan rekening worden gehouden met het verschil tussen 400 ppm en de werkelijke buitenconcentratie.
� 4. Voor werklokalen in gebouwen of in delen van gebouwen die worden gebouwd, verbouwd of gerenoveerd met een bouwaanvraag na 1 januari 2020, neemt de werkgever de nodige technische en/of organisatorische maatregelen om te voldoen aan de eisen van � 3.
Als in andere werklokalen dan bedoeld in het eerste lid, niet kan worden voldaan aan de eisen bepaald in � 3, stelt de werkgever een actieplan op, in overleg met de bevoegde preventieadviseur en met het comit�, waarin de nodige technische en/of organisatorische maatregelen op korte, middellange en lange termijn worden vastgelegd, evenals een tijdspad voor de implementatie van deze maatregelen, om ervoor te zorgen dat de binnenluchtkwaliteit wordt verbeterd en dat binnen afzienbare termijn kan worden voldaan aan de eisen bepaald in � 3. De resultaten van de risicoanalyse bedoeld in � 2 en het actieplan worden opgenomen in het globaal preventieplan.]1
----------
(1)<KB 2019-05-02/26, art. 2, 006; Inwerkingtreding : 31-05-2019>
```

### wellbeing-at-work-code-2017 p-c16c1db26355247edb2865b6 (context by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. III.1-35. De luchtverversing gebeurt op natuurlijke wijze of door middel van een luchtverversingsinstallatie.
```

### wellbeing-at-work-code-2017 p-ff5861b406fdf77e4959d701 (context by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. II.9-47. Het ondervoorzitterschap van de Hoge Raad wordt waargenomen door de leidend ambtenaar HUA of de leidend ambtenaar TWW.
De in het eerste lid bedoelde personen vervullen de opdrachten van de voorzitter wanneer deze verhinderd is, volgens de volgorde bepaald in het huishoudelijke reglement."
BOEK III. - ARBEIDSPLAATSEN
TITEL 1. - BASISEISEN BETREFFENDE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en algemene beginselen
```

### wellbeing-at-work-code-2017 p-aa0e03bae59da47b0a11d80b (cited by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. III.1-1. Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft.
Deze titel is niet van toepassing op:
1� buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;
2� tijdelijke of mobiele bouwplaatsen;
3� winningsindustrie�n;
4� vissersvaartuigen;
5� velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn.
```

### wellbeing-at-work-code-2017 p-9a97cb8c4a9b7c252f002552 (context by lk-67d634e5-f02a-42ef-8f7d-f57c5966b581)

```text
Art. III.1-2. Onverminderd de toepassing van specifieke maatregelen die voortvloeien uit de risicoanalyse, is de werkgever er toe gehouden de nodige maatregelen te treffen opdat de arbeidsplaatsen te allen tijde zouden beantwoorden aan de bepalingen van deze titel.
De werkgever vraagt het voorafgaand advies van het Comit� over de maatregelen die getroffen worden in toepassing van deze titel.
Hij verstrekt tevens alle informatie aan het Comit� en aan de werknemers betreffende de maatregelen die getroffen worden in toepassing van deze titel.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context by lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-2a7cdb1896ff33005bfcbd33 (cited by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Modus operandi
12. De gesloten systemen (2) moeten zich binnen een gecontroleerde zone bevinden Aanbevolen Aanbevolen Ja, en speciaal daarvoor gebouwd
13. Er moeten borden met het biorisicoteken worden aangebracht Aanbevolen Ja Ja
14. De toegang moet voor bevoegd personeel worden gereserveerd Aanbevolen Ja Ja, via een luchtsluis (3)
15. Het personeel dient een douche te nemen alvorens de gecontroleerde zone te verlaten 16. Het personeel moet beschermende kleding dragen Nee Ja, werkkleding Aanbevolen Ja Ja Ja, volledig omkleden
Afval
17. Afvalwater van gootstenen en douches moet worden verzameld en ge�nactiveerd alvorens te worden geloosd Nee Aanbevolen Ja
18. Effluentenbehandeling v��r uiteindelijke lozing ge�nactiveerd met gevalideerde chemische of fysische methoden ge�nactiveerd met gevalideerde chemische of fysische methoden ge�nactiveerd met gevalideerde chemische of fysische methoden
(1) HEPA: Hoogeffici�nt deeltjesluchtfilter.
(2) Gesloten systeem: Een systeem dat het proces fysiek van de omgeving scheidt (bv. incubatoren, tanks enz.).
(3) Luchtsluis: Als toegang fungeert een luchtsluis, die uit een van het laboratorium gescheiden kamer bestaat. Tussen de "schone" en de "afgeschermde" kant van de luchtsluis moeten zich omkleed- of douchevoorzieningen bevinden en de luchtsluis moet bij voorkeur voorzien zijn van deuren met gekoppelde vergrendeling.]1
----------
(1)<KB 2020-11-23/03, art. 4, 013; Inwerkingtreding : 06-12-2020>
```

### wellbeing-at-work-code-2017 p-2ce4f495bd133b9e0180f56a (context by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. NVII.1-4. Bijlage
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-06-2017, p. 61003)
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-2b659ffd6d2786b72bec3cf4 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 115. In de artikelen VI.2-3, tweede en vierde lid, VI.2-4, eerste lid en tweede lid, 1° en 2° en VI.2-8 van dezelfde codex worden de woorden "de veiligheid of de gezondheid" en de woorden "de gezondheid of, in voorkomend geval, voor de veiligheid" telkens vervangen door de woorden "het welzijn".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-ab3a0d07f6831d3fa8e02007 (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 116. In artikel VI.4-5 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen als volgt:
" § 1. De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de leidend ambtenaar HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.";
2° in paragraaf 2 wordt het woord "inzonderheid" ingevoegd tussen de woorden "De aanvraag vermeldt" en de woorden "de soorten technieken";
3° paragraaf 3 wordt opgeheven.
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-732591e89edbf3cdd169b7c3 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 117. In artikel VI.4-11 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in het derde lid worden de woorden "bij ter post aangetekend schrijven met ontvangstmelding" vervangen door de woorden "bij aangetekende zending";
2° het vierde lid wordt opgeheven.
```

### wellbeing-at-work-code-2017 p-1cd3cdbc6e3098192a3d1c97 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Afdeling 3. [1 - Erkenningsprocedure]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-45a98a69b63c4a1f4588852e (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-5.� 1. [1 De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de [2 algemene directie]2 HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
� 2. De aanvraag vermeldt [1 inzonderheid]1 de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft.
� 3. [1 ...]1
----------
(1)<KB 2024-05-12/20, art. 116, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3769324eb1928cbc0aaf20f7 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-6.[1 ...]1
De algemene directie HUA kan, indien zij dit nodig acht, alle terzake doende bijkomende documenten, bewijsstukken en inlichtingen eisen.
----------
(1)<KB 2025-12-19/29, art. 45, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-9aebf9c2a9e70f7d959465fa (context by lk-4f171887-890d-4694-9aad-91f296aa6168, lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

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
Dossiernummer : 2024051220
Naar boven
Naar boven
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-8998b17a9ba5eba30a82f93c (cited by lk-4f171887-890d-4694-9aad-91f296aa6168, lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Titel
2024202318
12 MEI 2024. - Koninklijk besluit tot administratieve vereenvoudiging en actualisering van diverse bepalingen van de codex over het welzijn op het werk
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 10 juni 2024
Nummer: 2024202318
bladzijde: 71767
Dossiernummer: 2024-05-12/20
Inwerkingtreding : 20 juni 2024
Deze tekst heeft de volgende teksten gewijzigd:
1992013276 2010012163 2017A10461
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-68ccb5f905bf4e4148011a54 (context by lk-4f171887-890d-4694-9aad-91f296aa6168, lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Inhoudstafel
```

### wellbeing-at-work-code-2017 p-83e3c7eb5cc3c4b521dabe11 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-12.[1 � 1. De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld.
� 2. Met uitzondering van de werkgevers bedoeld in artikel VI.4-2, tweede lid, worden de ondernemingen die erkend zijn voor het uitvoeren van sloop- en verwijderingswerkzaamheden overeenkomstig dit hoofdstuk, opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt.]1
----------
(1)<KB 2025-12-19/29, art. 50, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-faa609bd6e87ac040d9373a1 (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-13.� 1. De eerste erkenning die wordt verleend op basis van een aanvraag tot erkenning met toepassing van de bepalingen van [1 dit hoofdstuk]1, geldt voor twee jaar.
Gedurende deze periode is de erkende onderneming verplicht :
1� ten minste ��n melding te doen, bedoeld in de artikelen VI.3-27 en VI.3-28 betreffende de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
2� ten minste twee onderzoeken te ondergaan uitgevoerd door de algemene directie TWW; deze onderzoeken betreffen de uitoefening van de activiteit in het domein waarop de erkenning betrekking heeft;
3� twee onderzoeken te ondergaan uitgevoerd door de geaccrediteerde certificatie-instelling.
� 2. Elke aanvraag tot hernieuwing van de erkenning wordt ten laatste [1 zes]1 maanden voor het verstrijken van de lopende erkenningsduur ingediend, zo niet vervalt de erkenning op de datum van verstrijking.
Bij de aanvraag tot hernieuwing van de erkenning moeten de stukken bedoeld in [1 artikel VI.4-5, � 1]1 niet meer gevoegd worden voor zover er zich betreffende deze stukken geen wijzigingen hebben voorgedaan.
De hernieuwing van de erkenning wordt verleend voor een duur van maximum vijf jaar, voor zover deze periode volledig gedekt is door een certificaat of certificaten bedoeld in artikel VI.4-4, 2�, tweede lid.
� 3. [1 Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is.]1
[1 � 4. Indien de onderneming, na niet-hernieuwing van de vorige erkenning, een nieuwe erkenningsaanvraag indient, dient zij aan te tonen dat zij de nodige maatregelen heeft getroffen om ervoor te zorgen dat de redenen die aanleiding hebben gegeven tot de niet-hernieuwing van de vorige erkenning zonder voorwerp zijn geworden.]1
----------
(1)<KB 2025-12-19/29, art. 51, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. [1 - Wijzigingen tijdens een lopende erkenning]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-335635e5d58af47e72689924 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-14. De erkende onderneming of werkgever deelt aan de algemene directie HUA, op eigen initiatief en onverwijld, elke beduidende wijziging mee van de gegevens bedoeld in artikel VI.4-4, die zich voordoet tijdens de duur van de erkenning.
Afdeling 5. [1 - Toezicht en sancties]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-c24f0ac20720afb871dc5530 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 50. Artikel VI.4-12 van dezelfde codex wordt vervangen als volgt:
"Art. VI.4-12.- § 1. De erkenning is beperkt tot de soorten technieken voor sloop- of verwijderingswerkzaamheden die in het erkenningsbesluit zijn vermeld.
§ 2. Met uitzondering van de werkgevers bedoeld in artikel VI.4-2, tweede lid, worden de ondernemingen die erkend zijn voor het uitvoeren van sloop- en verwijderingswerkzaamheden overeenkomstig dit hoofdstuk, opgenomen in de lijst van erkende ondernemingen op de website van de FOD Werkgelegenheid, met vermelding van de soorten technieken waarvoor de erkenning geldt.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-3b06ca722c66054e4b4eca98 (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 51. In artikel VI.4-13 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid worden de woorden "deze titel" vervangen door de woorden "dit hoofdstuk";
2° in paragraaf 2, eerste lid, wordt het woord "drie" vervangen door het woord "zes";
3° in paragraaf 2, tweede lid, worden de woorden "artikel VI.4-5, § 3" vervangen door de woorden "artikel VI.4-5, § 1";
4° paragraaf 3 wordt vervangen als volgt:
" § 3. Indien de aanvraag tot hernieuwing van de erkenning binnen de termijn vermeld in paragraaf 2 werd ingediend, mag de onderneming haar werkzaamheden na het verstrijken van de erkenning blijven uitvoeren totdat de beslissing over de hernieuwing van de erkenning is genomen, tenzij de algemene directie TWW heeft meegedeeld dat dit verboden is.";
5° het artikel wordt aangevuld met een paragraaf 4, luidende:
" § 4. Indien de onderneming, na niet-hernieuwing van de vorige erkenning, een nieuwe erkenningsaanvraag indient, dient zij aan te tonen dat zij de nodige maatregelen heeft getroffen om ervoor te zorgen dat de redenen die aanleiding hebben gegeven tot de niet-hernieuwing van de vorige erkenning zonder voorwerp zijn geworden.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-61b2648b5aeb1b5c969fc758 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 52. In de Nederlandse tekst van artikel VI.4-15 van dezelfde codex worden de woorden "of werkgever" telkens opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-e64752d0d4feb172021e1518 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 43. In artikel VI.4-4 van dezelfde codex worden de volgende wijzigingen aangebracht:
1° de woorden "De aanvrager moet" worden vervangen door de woorden "Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden";
2° in de bepaling onder 1° worden de woorden "indien het een onderneming betreft, opgericht zijn" vervangen door de woorden "een onderneming zijn, opgericht";
3° in de Nederlandse tekst worden in de bepaling onder 3° de woorden "vermeld in de aanvraag" ingevoegd tussen de woorden "asbestverwijderingswerken " en ", het referentieel";
4° de bepaling onder 4° wordt vervangen als volgt:
"4° zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;";
5° het artikel wordt aangevuld met de bepalingen onder 7°, 8°, 9°, 10°, 11° en 12°, luidende:
"7° erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4° worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8° indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7° inzetten, waarbij de opleiding van minstens één persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, § 1;
9° indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10° geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11° indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12° de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a43792f916423326cfcca3d4 (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 44. In artikel VI.4-5, § 1, van dezelfde codex worden de woorden "leidend ambtenaar" vervangen door de woorden "algemene directie".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-a6d8452d7973ac2dc2da4923 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 45. In artikel VI.4-6 van dezelfde codex worden het eerste en tweede lid opgeheven.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### wellbeing-at-work-code-2017 p-2e13fc2b194c1e38eafd1c97 (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.3-73. [1 Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met ��n of meerdere bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW.
In dat geval legt de werkgever die de werken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW:
1� een gedetailleerde beschrijving van de nieuwe methode of werkwijze, gebruikte installaties en werktuigen, en de structuren/materialen waarop deze zal toegepast worden;
2� een lijst van de bepalingen waarvan wordt afgeweken;
3� een motivering die aantoont dat deze nieuwe methode een beter resultaat waarborgt en minstens een equivalent beschermingsniveau garandeert;
4� een werkplan.
De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd, in de aanwezigheid van een met het toezicht belaste ambtenaar. Na uitvoering van de proefwerf wordt de validering van de methode voorgelegd aan de leidend ambtenaar TWW.
Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
TITEL 4. [1 - Specifieke bepalingen voor asbestverwijderaars]1
----------
(1)<KB 2025-12-19/29, art. 38, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK I. [1 - Erkenning van ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren waarbij belangrijke hoeveelheden asbest kunnen vrijkomen]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
Afdeling 1. [1 - Algemene bepalingen en definities]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (cited by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-4f0a5af4af88f5c5d4aff43c (context by lk-4f171887-890d-4694-9aad-91f296aa6168)

```text
Art. VI.4-2.[1 De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis, eerste en tweede lid van de wet, moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk.
Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten.]1
----------
(1)<KB 2025-12-19/29, art. 41, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-15dfcc4a7a51424610c26978 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. 53. In artikel II.1-25 van dezelfde codex worden de woorden "mindervaliden" vervangen door de woorden "personen met een handicap".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-34728f89d676e9fd1969eb7e (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. 54. Artikel II.2-3 van dezelfde codex wordt vervangen als volgt:
"Art. II.2-3. De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
```

### wellbeing-codex-simplification-royal-decree-2024-05-12 p-5246aaa6e2a9e1c8912ba744 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. 55. In artikel II.2-6, zesde lid van dezelfde codex worden de woorden "bij aangetekend schrijven" vervangen door de woorden "bij aangetekende zending".
```

### wellbeing-at-work-code-2017 p-0316f9bfcfcf57a498a7b09f (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-2.[1 � 1. In toepassing van artikel 38, � 1 van de wet, kunnen werkgevers een gemeenschappelijke interne dienst voor preventie en bescherming op het werk oprichten overeenkomstig de bepalingen in deze titel, op voorwaarde dat deze gemeenschappelijke interne dienst een aantoonbare meerwaarde biedt voor het preventiebeleid van de betrokken werkgevers en voor het bevorderen van het welzijn op het werk van hun werknemers.
� 2. Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 3. Een groep van werkgevers mag een grote gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk IV van deze titel wordt gevolgd;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 4. Een werkgever in de publieke sector die meerdere interne diensten moet oprichten krachtens artikel 36 van de wet mag eveneens een gemeenschappelijke interne dienst oprichten onder de voorwaarden bepaald in � 2 of � 3 al naargelang het geval.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-8647453ddc771bdab898e1b9 (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-3.[1 De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2024-05-12/20, art. 54, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. [1 - Voorwaarden voor de oprichting van een gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-d8830999138076d0b85675dd (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-4.[1 Een groep van werkgevers mag een gemeenschappelijke interne dienst oprichten als de volgende voorwaarden vervuld zijn:
1� de gemeenschappelijke interne dienst is bevoegd voor alle werknemers die door de betrokken werkgevers worden tewerkgesteld;
2� er bestaat een juridische, economische, geografische of technische band tussen de betrokken werkgevers;
3� er wordt aangetoond dat de gemeenschappelijke interne dienst een duidelijke meerwaarde heeft voor de betrokken werkgevers en een effici�nter preventiebeleid mogelijk maakt ten opzichte van de afzonderlijke interne diensten van deze werkgevers, inzonderheid omdat:
- er een groter aantal preventieadviseurs aanwezig is;
- er een groter aantal preventiedisciplines vertegenwoordigd is;
- de preventieadviseurs beschikken over een hoger niveau van aanvullende vorming;
- er meer tijd aan preventietaken wordt besteed;
4� er bestaat een akkoord tussen de betrokken werkgevers over de organisatie van de gemeenschappelijke interne dienst, met inbegrip van het aantal preventieadviseurs, hun niveau van vorming en de leiding van de gemeenschappelijke interne dienst. De minimumprestatieduur van de preventieadviseurs van de gemeenschappelijke interne dienst wordt bepaald zodat de aan de interne dienst toegewezen opdrachten en taken bij alle betrokken werkgevers te allen tijde volledig en doeltreffend worden vervuld, en zodat de tijdsbesteding voor preventietaken van de enige of leidinggevende preventieadviseur van de gemeenschappelijke interne dienst minstens de helft van een voltijdse betrekking bedraagt;
5� elke betrokken werkgever duidt een contactpersoon aan die tewerkgesteld is in de onderneming of instelling van die werkgever, en die
- hetzij een preventieadviseur is die deel uitmaakt van de gemeenschappelijke interne dienst,
- hetzij een ander personeelslid dat minstens beschikt over een voldoende kennis van de wetgeving inzake het welzijn op het werk zoals bedoeld in artikel II.1-20;
6� er bestaat een akkoord tussen de betrokken werkgevers als zij een beroep wensen te doen op de deskundigheden ergonomie, arbeidshygi�ne of psychosociale aspecten van de arbeid, voor zover werknemers van ��n of meerdere betrokken werkgevers over de deskundigheid beschikken bedoeld in artikel II.3-30, � 1, eerste lid, 3�, 4� of 5�;
7� er bestaat een akkoord van alle betrokken Comit�s zoals bedoeld in artikel I.1-3, 14�, met betrekking tot de oprichting van de gemeenschappelijke interne dienst, de aanstelling van de preventieadviseurs en hun prestatieduur.
Bij gebrek aan een akkoord van alle betrokken Comit�s zoals bedoeld in 7�, vragen de betrokken werkgevers de tussenkomst van de ambtenaar belast met het toezicht. Deze ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Als er geen verzoening wordt bereikt, neemt de ambtenaar een gemotiveerde beslissing over de oprichting van de gemeenschappelijke interne dienst en bezorgt deze aan de betrokken werkgevers, die de betrokken Comit�s hiervan zo snel mogelijk in kennis stellen.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III. [1 - Procedure voor de oprichting en wijziging van een kleine gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-0607278c8995da0bec129e00 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.1-25.De preventieadviseurs hebben het recht en de plicht alle contacten die nodig zijn voor de uitvoering van hun opdrachten te onderhouden met de externe dienst, de EDTC en alle andere diensten of instellingen die gespecialiseerd zijn of bijzonder bevoegd zijn op het gebied van arbeidsveiligheid, gezondheid, arbeidshygi�ne, ergonomie, leefmilieu en psychosociale aspecten van de arbeid of op het gebied van de [1 personen met een handicap]1, onder dezelfde voorwaarden als deze bepaald in artikel II.1-3, vierde lid.
----------
(1)<KB 2024-05-12/20, art. 53, 029; Inwerkingtreding : 20-06-2024>
TITEL 2. - DE GEMEENSCHAPPELIJKE INTERNE DIENST VOOR PREVENTIE EN BESCHERMING OP HET WERK
HOOFDSTUK I. [1 - Algemene bepalingen en definities]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-4ac301ea67946bf09c997a19 (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-1.[1 Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� een grote gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die minstens aan ��n van de volgende criteria beantwoordt:
- De groep van werkgevers bestaat uit meer dan tien werkgevers;
- De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk, berekend overeenkomstig artikel II.1-2, � 2;
- De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht.
2� een kleine gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1� beantwoordt.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK II.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-6feae6c64c281cf6426a2ea8 (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-5.[1 E�n van de betrokken werkgevers meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-52af36501fe69342716f2e37 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-6.[1 Bij elke wijziging die een impact kan hebben op de gemeenschappelijke interne dienst, wordt nagegaan of de voorwaarden bedoeld in hoofdstuk II nog steeds vervuld zijn, en indien nodig wordt de organisatie van de gemeenschappelijke interne dienst aangepast. Over deze aanpassingen is een akkoord vereist van alle betrokken werkgevers en van de betrokken Comit�s.
Dit is ook van toepassing wanneer een werkgever wil toetreden of zich wil terugtrekken uit een bestaande gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-ae887d5765e7c311a3191580 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-8.[1 � 1. De groep van werkgevers mag een beroep doen op deze gemeenschappelijke interne dienst zolang de voorwaarden bepaald in hoofdstuk II en III vervuld zijn; indien deze voorwaarden niet of niet langer vervuld zijn, zijn alle betrokken werkgevers ertoe gehouden te beschikken over een eigen interne dienst zoals bepaald in artikel 33 van de wet.
� 2. De ontbinding van de gemeenschappelijke interne dienst vereist een akkoord van alle betrokken werkgevers en van de betrokken Comit�s. E�n van de betrokken werkgevers meldt dit zo snel mogelijk aan de algemene directie HUA.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VI.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV. [1 - Procedure voor de oprichting en wijziging van een grote gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-e4f88de8c78c2ea7342936c2 (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-9.[1 De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers zoals bedoeld in artikel II.2-1, 1�, de toelating geven om voor de groep van werkgevers een grote gemeenschappelijke interne dienst op te richten overeenkomstig de procedure bepaald in dit hoofdstuk.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-2a7609ac4c0ff3053431146d (cited by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-10.[1 � 1. De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
� 2. De verantwoordelijke werkgever voegt bij de aanvraag:
1� de vereiste documenten om aan te tonen dat de voorwaarden bedoeld in hoofdstuk II vervuld zijn;
2� een actuele lijst van alle bij de gemeenschappelijke interne dienst betrokken werkgevers, hun hoofdactiviteit en aantal werknemers;
3� in voorkomend geval, het akkoord tussen de betrokken werkgevers dat zij de opname wensen in de gemeenschappelijke interne dienst van een bestaand departement belast met het medisch toezicht, evenals de erkenning van dit departement door de bevoegde overheden;
4� in voorkomend geval, het akkoord van de betrokken werkgevers en van de betrokken Comit�s over de oprichting en de bevoegdheden van een beheerscomit� voor de gemeenschappelijke interne dienst. Dit beheerscomit� bestaat uit alle betrokken werkgevers en uit vertegenwoordigers van de werknemers, en kan inzonderheid worden belast met:
- het aanstellen, vervangen en verwijderen van de preventieadviseurs, en hun prestatieduur;
- het toetreden van werkgevers tot de gemeenschappelijke dienst en zich terugtrekken van werkgevers uit de gemeenschappelijke interne dienst;
- het ontbinden van de gemeenschappelijke interne dienst;
- financieel beheer van de gemeenschappelijke interne dienst;
- het toezicht op het beleid en de activiteiten van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VII.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-b17d63d0d85663519fc68876 (context by lk-584fa5af-a224-4f07-93e1-a39a45d8087f)

```text
Art. II.2-11.[1 De algemene directie TWW onderzoekt de aanvraag, en geeft een gemotiveerd advies over de oprichting van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

