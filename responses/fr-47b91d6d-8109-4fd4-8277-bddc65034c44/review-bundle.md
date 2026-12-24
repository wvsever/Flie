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
  "seconds": 13.5,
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

## lk-ce1615a0-f466-469d-839b-30adad4454af

- inputSha256: `eda97c3470ccafc33e299257f96b560979e222a843ab98d32d898d0420bed138`
- dependencyDigests: `{"lk-a6a6457c-9d42-4db6-93fb-677fd75d7e15": "791457f2d4c0be0493de237f5e57beb97569c8d1a1490b920858a34ef37924e7"}`
- passages: breyne-royal-decree-1971/p-b8b8036ab7b68bba8070ad1e (context), breyne-royal-decree-1971/p-78828b49887d5a6ae1fe3779 (cited), breyne-royal-decree-1971/p-89b0b75e0ddd2891abf04dc4 (context), breyne-act-1971/p-fa24d4c06202abc861badcef (context), breyne-act-1971/p-2a6a66654b2fb17346c311c4 (cited), breyne-act-1971/p-73e1f26d0f74ff0a6fa278f1 (context), breyne-act-1971/p-18143fe42df5f27ac2187dfc (context), breyne-act-1971/p-6a3d7c7fdb10138a76c7fa19 (cited), breyne-act-1971/p-c3743f1c103f2d0f3757c0c3 (cited), breyne-act-1971/p-35878eea666dbbce4cb2c91c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce1615a0-f466-469d-839b-30adad4454af","kind":"financial","title":"Royal decree of 21 October 1971 implementing the Breyne Act, art. 3, fifth paragraph: on delay in performance or full or partial non-performance of the contract attributable to the seller or contractor, the buyer or principal may draw from the security lodged under Act art. 12, first paragraph, the sums owed to it for the loss suffered","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"breyne-royal-decree-1971","passageId":"p-78828b49887d5a6ae1fe3779","quote":"Bij vertraging in de uitvoering of bij volledige of gedeeltelijke niet-uitvoering van de overeenkomst, te wijten aan de verkoper of aan de aannemer, mag de koper of de opdrachtgever op het bedrag van de borgtocht de sommen voorafnemen die hem toekomen wegens het geleden nadeel."},{"id":"e2","sourceId":"breyne-act-1971","passageId":"p-2a6a66654b2fb17346c311c4","quote":"is hij verplicht zekerheid te stellen, waarvan de Koning het bedrag bepaalt, alsmede de wijze waarop ze wordt gedeponeerd en bevrijd."},{"id":"e3","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is v"},{"id":"e4","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"(Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning"},{"id":"e5","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Art. 2. Deze wet is niet toepasselijk op de overeenkomsten aangegaan door :"},{"id":"e6","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"(de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;)"},{"id":"e7","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de gemeenten en de intercommunale verenigingen;"},{"id":"e8","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden;"},{"id":"e9","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Deze wet is evenmin van toepassing op overeenkomsten die een studieopdracht tot voorwerp hebben met betrekking tot werken vermeld in artikel 1"},{"id":"e10","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"De kostprijs van de studieopdracht mag bovendien niet meer bedragen dan 2 % van de voorziene bouwkost en de verkrijger of opdrachtgever dient steeds een bedenktijd van minstens zeven dagen te worden gewaarborgd"},{"id":"e11","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"<W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"<W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>"}],"actor":{"text":"The buyer or principal under a contract within the Breyne Act for which the seller or contractor lodged the security of Act art. 12, first paragraph.","evidenceIds":["e1","e2"]},"action":{"text":"May draw from the amount of the security the sums owed to it for the loss suffered.","evidenceIds":["e1"]},"conditions":[{"text":"Delay in performance, or full or partial non-performance, of the contract attributable to the seller or contractor.","evidenceIds":["e1"]},{"text":"A security was lodged under Act art. 12, first paragraph, and royal decree art. 3 by a seller or contractor that meets the contractor-recognition requirements (lk-a6a6457c-9d42-4db6-93fb-677fd75d7e15).","evidenceIds":["e2"]},{"text":"The contract falls within art. 1 of the Act: transfer of ownership of a house or apartment to be built or under construction, or an undertaking to build, have built or procure one, intended for housing or for professional use and housing, where the buyer or principal must make one or more payments before completion; since 1 October 1993 also the conversion or extension of such a house or apartment above a minimum price whose calculation the King sets (royal decree of 21 October 1971, art. 1; see lk-08a66e31-37d4-4c63-b12f-cf0fc2a1fbca).","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The Act does not apply (art. 2) to contracts made by the regional housing companies and their recognised companies, by municipalities and intermunicipal associations, or by a buyer or principal whose regular activity is building houses or apartments to transfer them for consideration, nor to study assignments that describe the works and the buyer's or principal's needs, cost at most 2% of the planned building cost and give at least seven days to reconsider.","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 9 July 1971 regulating house building and the sale of dwellings to be built or under construction (Breyne Act; breyne-act-1971; text updated to 21 March 2024; in force 1 January 1972). Its change list (p-2c36030e800c1ad7aee2f278) names the Act of 3 May 1993 (arts. 1, 2, 7, 10, 12 and 13; in force 1 October 1993), the Act of 9 February 2024 (arts. 14 to 14/8; in force 31 March 2024) and the Act of 22 July 2026 (arts. 5 and 6 only; archived as civil-code-book-7-act-2026, arts. 41-42, in force on the first day of the twelfth month after publication on 23 September 2026 under its art. 50, that is 1 September 2027). Force on 16 December 2026 and amendments after the archived copy were not verified against the Belgian Official Gazette. The extractor renders some accented characters as U+FFFD, so quotes stop before them.","Source: Justel consolidated Dutch text of the royal decree of 21 October 1971 implementing the Breyne Act (breyne-royal-decree-1971; text updated to 28 September 2012; in force with the Act on 1 January 1972, art. 6). Arts. 3 and 4 carry amendments of the royal decree of 21 September 1993 (in force 1 October 1993) and art. 4 of the royal decree of 21 September 2012 (in force 28 September 2012). Force on 16 December 2026 and later amendments were not verified. The extractor renders some accented characters as U+FFFD.","Deposit and Consignment Office: under art. 19/1 of the Act of 11 July 2018 the Office may release a security lodged under art. 3 of the royal decree to the depositor ten years after provisional acceptance or, without one, fifteen years after lodging, unless the buyer or principal has started proceedings to draw on it and informed the Office (lk-64e32f38-fad2-4c0d-b2af-5f8da725b59a). The ministerial decree setting the documents for lodging and release was not read.","The royal decree does not say how the loss is established or how the drawing is carried out at the Deposit and Consignment Office; that is unknown here.","The release duty of art. 3, sixth and seventh paragraphs, applies 'without prejudice to the fourth paragraph' (lk-2d28f234-0808-4782-abdc-2145254f3448); whether that reference means this drawing right is not settled by the archived text, so no typed relationship is recorded.","Transitional rules: art. 3 of the royal decree has applied since 1 January 1972 (art. 6) and carries the 1993 insertion of the suspensive-condition sentence; the Act of 22 July 2026 amends only arts. 5 and 6 of the Act, not art. 12, and no transitional provision on the security was found in the archived texts.","For Flie: nothing for the worker; an office note per Breyne project could record a claim on the security; Flie does not verify deposits or claims.","LR5 improvement 2026-12-16: split from lk-7ea0b22b-e165-4e49-b683-93da168d55f4, which two blind Opus final reviews (run-lr5-opus-w8-58a72-fin-a and -b, package lp-679701c966823f6530c08f34) found joined the buyer's or principal's drawing right with the release regime; this record states the drawing right of art. 3, fifth paragraph, only.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7ea0b22b-e165-4e49-b683-93da168d55f4","evidenceIds":["e1"],"note":"Atomic successor: royal decree art. 3, fifth paragraph (drawing right)."},{"type":"DEPENDS_ON","target":"lk-a6a6457c-9d42-4db6-93fb-677fd75d7e15","evidenceIds":["e2","e1"],"note":"The drawing right operates on the security lodged under Act art. 12, first paragraph, and royal decree art. 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e11","e12"],"note":"Latest start among the parts used: the record states the scope of the Breyne Act of 9 July 1971 (arts. 1 and 2, including conversion and extension contracts) as amended by the Act of 3 May 1993, in force 1 October 1993. Art. 3, fifth paragraph, of the royal decree of 21 October 1971 carries no later amendment mark in the archived text, so the rule may have applied earlier within the narrower scope. Contracts signed before that date were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d327f658-515f-40f3-8f82-f7eba75946a6

- inputSha256: `f8488ea789243030173efdcd6c208752bfd99cb2de0cccf887697649e768eb92`
- dependencyDigests: `{"lk-8ed815ac-ae29-4c9b-91b6-fb88d4a0cd97": "71d0fa51bb401fd8e66475ab599d876784e9a6d06cbfd706285ebf413d7ca2e0"}`
- passages: breyne-royal-decree-1971/p-6773ce067ac301f9c31860bc (context), breyne-royal-decree-1971/p-b8b8036ab7b68bba8070ad1e (cited), breyne-royal-decree-1971/p-78828b49887d5a6ae1fe3779 (context), breyne-act-1971/p-18143fe42df5f27ac2187dfc (context), breyne-act-1971/p-6a3d7c7fdb10138a76c7fa19 (cited), breyne-act-1971/p-c3743f1c103f2d0f3757c0c3 (cited), breyne-act-1971/p-35878eea666dbbce4cb2c91c (context), breyne-royal-decree-1971/p-fffe1ce6deb50b0dcffc19b5 (context), breyne-royal-decree-1971/p-3b139e47e12f4d02ff2a0565 (cited), breyne-royal-decree-1971/p-1160e2fd644a56b26da58294 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d327f658-515f-40f3-8f82-f7eba75946a6","kind":"exception","title":"Royal decree of 21 October 1971 implementing the Breyne Act, art. 2 § 2, second and third sentences: the buyer or principal is presumed to accept the works provisionally or finally, as the case may be, if it ignored the seller's or contractor's written request to carry out acceptance on a set date and, within fifteen days after a bailiff's summons, does not appear for acceptance on the date set in it; not for the acceptance of common parts of a building","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"breyne-royal-decree-1971","passageId":"p-b8b8036ab7b68bba8070ad1e","quote":"De koper of de opdrachtgever wordt vermoed de werken voorlopig of definitief, naargelang van het geval, te aanvaarden, indien hij het geschreven verzoek van de verkoper of aannemer, de oplevering op een gestelde datum te doen, zonder gevolg heeft gelaten en indien hij binnen vijftien dagen nadat hij door de verkoper of aannemer daartoe bij deurwaarders-exploot werd aangemaand, op de daarin gestelde datum, voor de oplevering niet verschenen is."},{"id":"e2","sourceId":"breyne-royal-decree-1971","passageId":"p-b8b8036ab7b68bba8070ad1e","quote":"Deze bepaling is niet van toepassing op de oplevering van gemeenschappelijke gedeelten van een gebouw."},{"id":"e3","sourceId":"breyne-royal-decree-1971","passageId":"p-b8b8036ab7b68bba8070ad1e","quote":"De oplevering van een werk ingevolge een in artikel 1 van dezelfde wet bedoelde overeenkomst, moet aan de volgende minimumvoorwaarden beantwoorden."},{"id":"e4","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van het gebouw een of meer stortingen te doen."},{"id":"e5","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning en de koper of opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van deze werken ��n of meer stortingen te doen.)"},{"id":"e6","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Deze wet is niet toepasselijk op de overeenkomsten aangegaan door"},{"id":"e7","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;"},{"id":"e8","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de gemeenten en de intercommunale verenigingen;"},{"id":"e9","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden;"},{"id":"e10","sourceId":"breyne-royal-decree-1971","passageId":"p-3b139e47e12f4d02ff2a0565","quote":"Dit besluit treedt samen met de wet van 9 juli 1971 in werking op 1 januari 1972."},{"id":"e11","sourceId":"breyne-royal-decree-1971","passageId":"p-b8b8036ab7b68bba8070ad1e","quote":"<KB 1993-09-21/33, art. 5, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"<W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e13","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"<W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>"}],"actor":{"text":"The buyer or principal and the seller or contractor under a contract within art. 1 of the Breyne Act: transfer of ownership of, or an undertaking to build, have built or procure, a house or apartment to be built or under construction intended for housing or for professional use and housing, where the buyer or principal must make one or more payments before completion; or a transfer of ownership with an undertaking to renovate or extend such a house or apartment where the total price of those works exceeds the minimum amount whose calculation the King sets and payments are due before their completion.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"The buyer or principal is presumed to accept the works provisionally or finally, as the case may be.","evidenceIds":["e1"]},"conditions":[{"text":"The seller or contractor asked in writing for acceptance on a set date and the buyer or principal left that request without follow-up.","evidenceIds":["e1"]},{"text":"The seller or contractor then summoned the buyer or principal by bailiff's writ, and the buyer or principal did not appear for acceptance on the date set in it, within fifteen days after the summons.","evidenceIds":["e1"]}],"exceptions":[{"text":"Does not apply to the acceptance of common parts of a building.","evidenceIds":["e2"]},{"text":"The Breyne Act does not apply to contracts entered into by the regional housing and land companies and their recognised companies, by municipalities and intercommunal associations, or by a buyer or principal whose regular activity is building or having built houses or apartments to sell them for consideration (art. 2); nor, under the conditions of art. 2, last paragraph, to study assignments concerning such works (not stated as a claim here).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Within fifteen days after the bailiff's summons, on the date set in it. The Breyne Act and the royal decree entered into force on 1 January 1972 (royal decree art. 6).","evidenceIds":["e1","e10"]}],"limitations":["The wording of how the fifteen days and the date set in the writ relate ('binnen vijftien dagen nadat hij ... werd aangemaand, op de daarin gestelde datum') is quoted as is; how to count the period was not researched. The final-acceptance case remains subject to the one-year minimum of Breyne Act art. 9 (separate proposition). For common parts with an absent co-owner, § 3 provides a court decision (separate proposition).","The Act of 22 July 2026 (in force 1 September 2027) amends only arts. 5 and 6 of the Breyne Act (its arts. 41 and 42, read 10 December 2026) and leaves art. 9 and the royal decree unchanged. Its art. 49 applies Book 7 to legal acts and facts after its entry into force, while the previous rules keep governing the future effects of earlier acts and facts unless the parties agree otherwise. Book 7 art. 7.4.56 (p-445062ffc3c241e10f29c820; proposition lk-2bd51a70) says that where the contract provides a provisional and then a final handover, the client takes receipt at the provisional one and accepts at the final one; the saved texts do not say how that general rule and the Breyne rules relate, which is a question for the company's advisor.","Source: Justel consolidated Dutch text of the Act of 9 July 1971 regulating house building and the sale of dwellings to be built or under construction (Breyne Act; text updated to 21 March 2024). The change list of the archived page names an Act of 22 July 2026 (published 23 September 2026) amending arts. 5 and 6 (passage p-2c36030e800c1ad7aee2f278); that amendment is archived as the Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 41-42, p-51027582bc5fd5cd18d441bc and p-fd94fc2e8c3b7464c42aacc3; in force 1 September 2027 per its Justel header): art. 41 replaces the reference to old Civil Code arts. 1788 and 1789 in art. 5 by arts. 7.4.24 and 7.4.25, and art. 42 repeals the first paragraph of art. 6 and replaces its second paragraph so that the seller's liability for stability-threatening conformity defects under art. 7.4.57 also benefits successive owners of the house or apartment, the action lying only against the original seller. Arts. 5 and 6 are not part of this proposition's claims, so the amendment does not change them. The extractor renders some accented characters as U+FFFD.","Source: Justel consolidated Dutch text of the royal decree of 21 October 1971 implementing the Breyne Act (text updated to 28 September 2012). Force on 9 December 2026 and later amendments were not verified. The extractor renders some accented characters and paragraph signs as U+FFFD.","For Flie: a handover record with date, type (provisional or final), reservations and both parties' signatures fits the customer-signature topic; Flie could remind the office that final acceptance is not before one year after provisional acceptance. A signature in Flie is not proof that legal formalities (registered letter, bailiff's writ) were met.","LR5 improvement 2026-12-16: split from the compound record lk-9097b2d7-dbef-44c8-a1a9-cac55e632ef2, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined independently amendable rules from the Act and the royal decree with different triggers; this record states royal decree art. 2 § 2, second and third sentences (presumption after an ignored request and bailiff's summons; not for common parts). Quotations re-checked against the archived texts; the art. 1 scope, the art. 2 exclusions and the entry into force are added. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9097b2d7-dbef-44c8-a1a9-cac55e632ef2","evidenceIds":["e1"],"note":"Atomic successor: royal decree art. 2 § 2, second and third sentences (presumption after an ignored request and bailiff's summons; not for common parts)."},{"type":"EXCEPTION_TO","target":"lk-8ed815ac-ae29-4c9b-91b6-fb88d4a0cd97","evidenceIds":["e1"],"note":"A presumed acceptance after an ignored written request and bailiff's summons is an alternative to the written contradictory deed of art. 2 § 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e11","e12","e13"],"note":"Latest start among the parts used: the record states the scope of the Breyne Act of 9 July 1971 (arts. 1 and 2, including conversion and extension contracts) as amended by the Act of 3 May 1993, in force 1 October 1993. Art. 2 § 2, second and third sentences, of the royal decree of 21 October 1971 belongs to the paragraph amended by the royal decree of 21 September 1993 with effect from that day. Contracts signed before that date were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8

- inputSha256: `5134996e4694d39c81063091ef578aabb5566a2506713314e1f9384c96097030`
- dependencyDigests: `{"lk-67d9bb3b-6c41-40ba-a602-df1471227f60": "91a618877aeddb373c40d82c80da87db88aa8ac10abac8c016e3c642e0186b97"}`
- passages: breyne-royal-decree-1971/p-78828b49887d5a6ae1fe3779 (context), breyne-royal-decree-1971/p-89b0b75e0ddd2891abf04dc4 (cited), breyne-royal-decree-1971/p-fffe1ce6deb50b0dcffc19b5 (context), breyne-act-1971/p-fa24d4c06202abc861badcef (context), breyne-act-1971/p-2a6a66654b2fb17346c311c4 (cited), breyne-act-1971/p-73e1f26d0f74ff0a6fa278f1 (context), breyne-act-1971/p-18143fe42df5f27ac2187dfc (context), breyne-act-1971/p-6a3d7c7fdb10138a76c7fa19 (cited), breyne-act-1971/p-c3743f1c103f2d0f3757c0c3 (cited), breyne-act-1971/p-35878eea666dbbce4cb2c91c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8","kind":"deadline","title":"Royal decree of 21 October 1971 implementing the Breyne Act, art. 4, third paragraph: under a contract for works within the Breyne Act for which the completion guarantee of Act art. 12, second paragraph, is given, the contractor delivers to the principal a certificate of the surety within thirty days of the contract for works or, if that contract was made under a suspensive condition, of the day the contractor learns that the condition is fulfilled","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"breyne-royal-decree-1971","passageId":"p-89b0b75e0ddd2891abf04dc4","quote":"De aannemer levert aan de opdrachtgever een bewijsschrift van de borg, binnen dertig dagen na de aannemingsovereenkomst."},{"id":"e2","sourceId":"breyne-royal-decree-1971","passageId":"p-89b0b75e0ddd2891abf04dc4","quote":"(Wanneer de aannemingsovereenkomst onder een opschortende voorwaarde is gesloten, begint de termijn van dertig dagen te lopen vanaf de dag waarop de aannemer kennis heeft van het vervuld zijn van die voorwaarde.)"},{"id":"e3","sourceId":"breyne-royal-decree-1971","passageId":"p-89b0b75e0ddd2891abf04dc4","quote":"De waarborg van voltooiing bedoeld in artikel 12, tweede lid, van dezelfde wet, wordt verstrekt bij wege van een hoofdelijke borgstelling waarbij een kredietinstelling"},{"id":"e4","sourceId":"breyne-act-1971","passageId":"p-2a6a66654b2fb17346c311c4","quote":"Wanneer de verkoper of de aannemer aan de eisen van (de wet van 20 maart 1991), zoals bepaald in voorgaande alinea, niet voldoet"},{"id":"e5","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is v"},{"id":"e6","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"(Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning"},{"id":"e7","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Art. 2. Deze wet is niet toepasselijk op de overeenkomsten aangegaan door :"},{"id":"e8","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"(de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;)"},{"id":"e9","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"de gemeenten en de intercommunale verenigingen;"},{"id":"e10","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden;"},{"id":"e11","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"Deze wet is evenmin van toepassing op overeenkomsten die een studieopdracht tot voorwerp hebben met betrekking tot werken vermeld in artikel 1"},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"De kostprijs van de studieopdracht mag bovendien niet meer bedragen dan 2 % van de voorziene bouwkost en de verkrijger of opdrachtgever dient steeds een bedenktijd van minstens zeven dagen te worden gewaarborgd"},{"id":"e13","sourceId":"breyne-royal-decree-1971","passageId":"p-89b0b75e0ddd2891abf04dc4","quote":"<KB 1993-09-21/33, art. 8, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e14","sourceId":"breyne-act-1971","passageId":"p-6a3d7c7fdb10138a76c7fa19","quote":"<W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e15","sourceId":"breyne-act-1971","passageId":"p-c3743f1c103f2d0f3757c0c3","quote":"<W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>"}],"actor":{"text":"The contractor under a contract for works within the Breyne Act.","evidenceIds":["e1"]},"action":{"text":"Delivers to the principal a certificate (bewijsschrift) of the surety.","evidenceIds":["e1"]},"conditions":[{"text":"A contract for works (aannemingsovereenkomst) within the Act, for which the completion surety of royal decree art. 4, first paragraph, is given by a contractor that does not meet the contractor-recognition requirements (reading: the paragraph sits in art. 4, which concerns that guarantee).","evidenceIds":["e1","e3","e4"]},{"text":"The contract falls within art. 1 of the Act: transfer of ownership of a house or apartment to be built or under construction, or an undertaking to build, have built or procure one, intended for housing or for professional use and housing, where the buyer or principal must make one or more payments before completion; since 1 October 1993 also the conversion or extension of such a house or apartment above a minimum price whose calculation the King sets (royal decree of 21 October 1971, art. 1; see lk-08a66e31-37d4-4c63-b12f-cf0fc2a1fbca).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The Act does not apply (art. 2) to contracts made by the regional housing companies and their recognised companies, by municipalities and intermunicipal associations, or by a buyer or principal whose regular activity is building houses or apartments to transfer them for consideration, nor to study assignments that describe the works and the buyer's or principal's needs, cost at most 2% of the planned building cost and give at least seven days to reconsider.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Within thirty days of the contract for works; if the contract was made under a suspensive condition, the thirty days run from the day the contractor learns that the condition is fulfilled (sentence inserted by the royal decree of 21 September 1993, in force 1 October 1993).","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thirty days.","evidenceIds":["e1","e2"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 9 July 1971 regulating house building and the sale of dwellings to be built or under construction (Breyne Act; breyne-act-1971; text updated to 21 March 2024; in force 1 January 1972). Its change list (p-2c36030e800c1ad7aee2f278) names the Act of 3 May 1993 (arts. 1, 2, 7, 10, 12 and 13; in force 1 October 1993), the Act of 9 February 2024 (arts. 14 to 14/8; in force 31 March 2024) and the Act of 22 July 2026 (arts. 5 and 6 only; archived as civil-code-book-7-act-2026, arts. 41-42, in force on the first day of the twelfth month after publication on 23 September 2026 under its art. 50, that is 1 September 2027). Force on 16 December 2026 and amendments after the archived copy were not verified against the Belgian Official Gazette. The extractor renders some accented characters as U+FFFD, so quotes stop before them.","Source: Justel consolidated Dutch text of the royal decree of 21 October 1971 implementing the Breyne Act (breyne-royal-decree-1971; text updated to 28 September 2012; in force with the Act on 1 January 1972, art. 6). Arts. 3 and 4 carry amendments of the royal decree of 21 September 1993 (in force 1 October 1993) and art. 4 of the royal decree of 21 September 2012 (in force 28 September 2012). Force on 16 December 2026 and later amendments were not verified. The extractor renders some accented characters as U+FFFD.","For a sale, the surety agreement is instead mentioned in and annexed to the deed of sale by the notary (lk-6f0d6d4b-84f2-479f-998b-5172bbdf22a1). The form of the certificate is not prescribed in the archived text.","Sanctions: fines for breaching art. 12 or its implementing decrees under art. 14/6, second sentence (lk-5b401d4e-7773-4eb0-a17c-d801b5ee9bd6); relative nullity under art. 13, second and third paragraphs (lk-c2d0623d-324b-4e89-b914-788f84f0a6ae); the authentic deed must state that art. 12 was complied with (art. 13, fourth paragraph; lk-cbaf99ef-6573-4aa0-9bcd-06022abf0ebd).","Transitional rules: royal decree art. 4 has applied since 1 January 1972 (art. 6), with the 1993 wording (in force 1 October 1993) and the 2012 insurance-company option (in force 28 September 2012); Act art. 12 has its 1993 wording (in force 1 October 1993); the Act of 22 July 2026 amends only arts. 5 and 6 of the Act, and no transitional provision on the guarantee was found in the archived texts.","For Flie: an office checklist per Breyne project could track the surety certificate date as a reminder; Flie does not verify recognition or guarantees.","LR5 improvement 2026-12-16: split from lk-81e2256c-e3d4-46c8-bd54-78a356ee8667, which two blind Opus final reviews (run-lr5-opus-w8-58a72-fin-a and -b, package lp-679701c966823f6530c08f34) found joined rules of different actors and triggers; this record keeps the contractor's thirty-day certificate duty of royal decree art. 4, third paragraph.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-81e2256c-e3d4-46c8-bd54-78a356ee8667","evidenceIds":["e1"],"note":"Atomic successor: royal decree art. 4, third paragraph (certificate of the surety)."},{"type":"DEPENDS_ON","target":"lk-67d9bb3b-6c41-40ba-a602-df1471227f60","evidenceIds":["e3","e1"],"note":"The certificate concerns the completion surety required by Act art. 12, second paragraph, and royal decree art. 4, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e13","e14","e15"],"note":"Latest start among the parts used: the record states the scope of the Breyne Act of 9 July 1971 (arts. 1 and 2, including conversion and extension contracts) as amended by the Act of 3 May 1993, in force 1 October 1993. The sentence on contracts under a suspensive condition in art. 4, third paragraph, of the royal decree of 21 October 1971 was added by the royal decree of 21 September 1993 with effect from that day; the thirty-day rule itself may be older. Contracts signed before that date were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0491741b-9ebf-4562-87d6-3c7b56569a4e

- inputSha256: `7815fa0f76902442125e0dbae78253ad2e01a1e54ae7d8ee8b62f6de982bf191`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-a417bdef8d33488fc6d0677a (context), chamber-doc-56-0743-009/p-aa6b7e4de54aba3e42907e41 (cited), chamber-doc-56-0743-009/p-12cb3c944c29113b672ffc58 (context), chamber-doc-56-0743-009/p-a8d3232ca95d75af443a0406 (context), chamber-doc-56-0743-009/p-420178528f5630678d42320a (cited), chamber-doc-56-0743-009/p-a8e0d8c716333f2884bd865a (context), civil-code-book-7-act-2026/p-25bd8f202062072942145d90 (context), civil-code-book-7-act-2026/p-e755598e135028d7576bcaf1 (cited), civil-code-book-7-act-2026/p-833684110a2fe32f64f4dae6 (context), civil-code-book-7-act-2026/p-0443f70364f6878059e7767b (context), civil-code-book-7-act-2026/p-6172bf4061593befbdc45de4 (cited), civil-code-book-7-act-2026/p-febefbfdec5dc1db373c03b3 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0491741b-9ebf-4562-87d6-3c7b56569a4e","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.28, repeated in art. 7.4.12 § 1, 5° (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): where several providers are appointed to perform one service, each bound to the client by a separate contract, each provider must cooperate with the other providers","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"Art. 7.4.28. Meerdere opdrachtnemers Art. 7.4.28. Pluralité de prestataires"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"Si plusieurs prestataires ont été désignés pour l’exé-"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"cution d’un service, liés chacun par un contrat distinct"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"avec le client, chacun d’eux est tenu de coopérer avec"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-aa6b7e4de54aba3e42907e41","quote":"les autres prestataires."},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-420178528f5630678d42320a","quote":"5° met de andere opdrachtnemers bedoeld in arti- 5° de coopérer avec les autres prestataires visés à"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-e755598e135028d7576bcaf1","quote":"Indien meerdere opdrachtnemers aangesteld zijn voor de uitvoering van een opdracht, die elk door een afzonderlijk contract verbonden zijn met de opdrachtgever, is ieder van hen verplicht om samen te werken met de andere opdrachtnemers."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-6172bf4061593befbdc45de4","quote":"met de andere opdrachtnemers bedoeld in artikel 7.4.28 samen te werken."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"Each provider (opdrachtnemer) appointed to perform the same service and bound to the client by its own separate contract, for example one of several trade contractors on one site.","evidenceIds":["e1","e2","e3","e7"]},"action":{"text":"Cooperates with the other providers appointed for that service.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"Several providers are appointed to perform the same service and each is linked to the client by a distinct contract.","evidenceIds":["e2","e3","e7"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passage p-aa6b7e4de54aba3e42907e41 (art. 7.4.28); art. 7.4.12 § 1 (p-420178528f5630678d42320a) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; arts. 7.4.12 and 7.4.28 in passages p-6172bf4061593befbdc45de4 and p-e755598e135028d7576bcaf1) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law; both provisions read the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f-541e-4e42-9d65-1570c6c32d70); the contract may arrange this differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The article does not say what cooperation requires in a given case or what follows from a breach; that was not researched. The client's separate duty to coordinate the providers it contracted with is lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d. Safety coordination on temporary or mobile sites follows the royal decree of 25 January 2001 (separate propositions) and is a different regime.","For Flie: a shared site plan showing which companies work on the same site and day supports this cooperation; Flie does not take over the providers' legal duty.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-037c6a7b-2363-4721-8eb9-8310879371a6, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the providers' duty to cooperate (arts. 7.4.28 and 7.4.12 § 1, 5°) and adds the art. 7.1.1 supplementary-law limitation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-037c6a7b-2363-4721-8eb9-8310879371a6","evidenceIds":["e1","e4","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e9","e10","e11"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d

- inputSha256: `27d469679248b71b6064e91ffc62dfa859032eefa371bb8f8c57ab818afbd24d`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (context), chamber-doc-56-0743-009/p-458231c074e0647b6ca5184c (cited), chamber-doc-56-0743-009/p-afa3043d114efbc3140dbdf8 (context), chamber-doc-56-0743-009/p-4e602bf6efe11620b503776e (context), chamber-doc-56-0743-009/p-eb6846d801c452e92200c6d6 (cited), chamber-doc-56-0743-009/p-f535f62ec1ab08894ef26bf6 (context), civil-code-book-7-act-2026/p-ac0fff023dfebb2d68499136 (context), civil-code-book-7-act-2026/p-2f2baf6797b904e582cf5e5f (cited), civil-code-book-7-act-2026/p-0443f70364f6878059e7767b (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (context), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (cited), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.10, repeated in art. 7.4.6, 3° (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): where several providers, each bound to the client by a separate contract, take part in performing a service, the client must coordinate the activities of the providers it contracted with","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-458231c074e0647b6ca5184c","quote":"3° de coordonner les activités des différents pres-"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-eb6846d801c452e92200c6d6","quote":"l’exécution du service, chacun étant lié au client par"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-eb6846d801c452e92200c6d6","quote":"un contrat distinct, ce dernier veille à leur coordination."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-2f2baf6797b904e582cf5e5f","quote":"Wanneer in de uitvoering van de opdracht meerdere opdrachtnemers tussenkomen die elk met de opdrachtgever door een afzonderlijk contract verbonden zijn, verzorgt de opdrachtgever hun"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-6477e2a43209710a6092a647","quote":"de werkzaamheden van de verschillende opdrachtnemers die desgevallend bij de uitvoering van de opdracht betrokken zijn en waarmee hij heeft gecontracteerd, te"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The client (opdrachtgever) of several providers that each take part in performing the service under a separate contract with it.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Coordinates the activities of the different providers involved in performing the service with whom it contracted.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Several providers take part in performing the service, each linked to the client by a distinct contract.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Arts. 7.4.6 (p-458231c074e0647b6ca5184c) and 7.4.10 (p-eb6846d801c452e92200c6d6) of the committee text read as context to the assigned passage p-aa6b7e4de54aba3e42907e41.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; arts. 7.4.6 and 7.4.10 in passages p-6477e2a43209710a6092a647 and p-2f2baf6797b904e582cf5e5f) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law; both provisions read the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f-541e-4e42-9d65-1570c6c32d70); the contract may arrange this differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The coordination duty here is civil-law; safety coordination on temporary or mobile sites follows the royal decree of 25 January 2001 (separate propositions) and is a different regime.","The article does not say what coordination requires in a given case or what follows from a breach; that was not researched. The providers' separate duty to cooperate with each other is lk-0491741b-9ebf-4562-87d6-3c7b56569a4e.","For Flie: a shared site plan showing which companies work on the same site and day supports cooperation; Flie does not take over the client's legal coordination duty.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-037c6a7b-2363-4721-8eb9-8310879371a6, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the client's duty to coordinate (arts. 7.4.10 and 7.4.6, 3°) and adds the art. 7.1.1 supplementary-law limitation."],"relationships":[{"type":"SPLIT_FROM","target":"lk-037c6a7b-2363-4721-8eb9-8310879371a6","evidenceIds":["e1","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e6","e7","e8"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-36f658e0-d98a-4754-86e9-33d6b2bf473e

- inputSha256: `92b41f1b8ff9dafda106529b130ebd0f11c7e10e3b1526f0eb4ef14e894ad743`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-3cf40c9663372467af599606 (context), chamber-doc-56-0743-009/p-0611cef31cc0f304d98c1e22 (cited), chamber-doc-56-0743-009/p-54b1c222d781d3e7bc10f889 (context), civil-code-book-7-act-2026/p-dae21a6032876b4d0bbc7922 (context), civil-code-book-7-act-2026/p-4895c52d1f0b3955bd301a8c (cited), civil-code-book-7-act-2026/p-ac0fff023dfebb2d68499136 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36f658e0-d98a-4754-86e9-33d6b2bf473e","kind":"prohibition","title":"Book 7 Civil Code, art. 7.4.8, first and second paragraphs (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): the provider performs the service for the agreed price; where a lump-sum price was agreed, it cannot claim any increase even if the service required more work or expense than foreseen","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Art. 7.4.8. Ongekende omstandigheden Art. 7.4.8. Sujétions imprévues"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Le prestataire est tenu d’exécuter le service pour le"},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"De opdrachtnemer voert de opdracht voor de overeengekomen prijs uit."},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Lorsque le prix a été fixé à forfait, le prestataire ne"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"peut réclamer aucune augmentation, même si le service"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"a exigé plus de travail ou de dépenses que ce qui avait"},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"Wanneer een forfaitaire prijs werd overeengekomen, kan de opdrachtnemer geen enkele verhoging eisen, zelfs wanneer de opdracht meer werk of meer uitgaven vereist dan hetgeen werd voorzien."},{"id":"e8","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"Toutefois et sans préjudice de l’article 5.74, le presta-"},{"id":"e9","sourceId":"chamber-doc-56-0743-009","passageId":"p-0611cef31cc0f304d98c1e22","quote":"taire peut demander au client de renégocier le contrat en"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-4895c52d1f0b3955bd301a8c","quote":"Onverminderd de toepassing van artikel 5.74, kan de opdrachtnemer evenwel aan de opdrachtgever vragen om het contract opnieuw te onderhandelen"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The provider (opdrachtnemer) of a service contract, for example a construction contractor.","evidenceIds":["e2","e3"]},"action":{"text":"Performs the service for the agreed price; under a lump-sum price, claims no increase even if the service required more work or more expense than foreseen.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The bar on any increase applies where a lump-sum (forfaitaire) price was agreed.","evidenceIds":["e4","e7"]}],"exceptions":[{"text":"However, the provider may ask the client to renegotiate the contract under the conditions of the third paragraph (lk-cbfc32ef-12af-4ca5-99ae-9d94fd8238c2), without prejudice to art. 5.74.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-0611cef31cc0f304d98c1e22; the continuation (p-54b1c222d781d3e7bc10f889) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.8 in passage p-4895c52d1f0b3955bd301a8c) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.8 reads the same in both, apart from 'bij contractsluiting' (committee) and 'bij de contractsluiting' (Act) in 2°. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Art. 5.74 of the Civil Code (change of circumstances) was not read in this batch; it is proposed separately in P1-072 (lk-01441f08-510f-43dd-b52c-67980a9027a2). For public contracts the procurement regime on unforeseeable circumstances may prevail (royal decree of 14 January 2013, arts. 38/9 and 38/10, proposed in P1-074 as lk-b7ea09ba-8318-48e7-a754-e26b7217269c). Supplementary law (art. 7.1.1, lk-54e6b07f-541e-4e42-9d65-1570c6c32d70): the contract may allocate the risk differently. What counts as a lump-sum price and how agreed changes to the work affect it are not stated in the article and were not researched.","For Flie: work orders could show whether a job has a lump-sum price, so that extra hours are visible as cost without implying a price increase; Flie must not decide whether a price increase can be claimed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-afb1b28c-d748-4508-a0f5-7b222e2dc117, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the agreed-price rule and the bar on increases under a lump-sum price (first and second paragraphs)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb1b28c-d748-4508-a0f5-7b222e2dc117","evidenceIds":["e3","e7"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e11","e12","e13"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2

- inputSha256: `2d9d40be916016385f60a0c5f4b86f06799dc9b117638d3748ec8d7b3d2a7dd7`
- dependencyDigests: `{}`
- passages: chamber-doc-56-0743-009/p-50a6e0a84fb957094bd57bc2 (context), chamber-doc-56-0743-009/p-57a3fe8359c1eba3a389f1a3 (cited), chamber-doc-56-0743-009/p-7cc96514e6d5857ae05d890f (context), civil-code-book-7-act-2026/p-6f7e9b60c62cd93d9307a9e0 (context), civil-code-book-7-act-2026/p-b59a146b41a7da63a795622a (cited), civil-code-book-7-act-2026/p-6477e2a43209710a6092a647 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.5, first and second paragraphs (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): client and provider must cooperate according to the nature and scope of the contract; in particular the client must make available to the provider the instructions, information, permits and authorisations that the provider can reasonably expect from it and that are needed to perform the service","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"Art. 7.4.5. Samenwerkingsverbintenis Art. 7.4.5. Obligation de collaboration"},{"id":"e2","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"Le client et le prestataire sont tenus de coopérer, selon"},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"la nature et la portée du contrat, à la réalisation du service."},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"tructions, informations, permis et autorisations que le"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"prestataire peut raisonnablement attendre du client et"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-57a3fe8359c1eba3a389f1a3","quote":"qui sont nécessaires pour l’exécution du service."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-b59a146b41a7da63a795622a","quote":"In het bijzonder stelt de opdrachtgever de opdrachtnemer de instructies en inlichtingen, evenals de vergunningen en machtigingen ter beschikking die de opdrachtnemer redelijkerwijze kan verwachten van de opdrachtgever en die noodzakelijk zijn voor de uitvoering van de opdracht."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"}],"actor":{"text":"The client (opdrachtgever) of a service contract, including the client of a construction contractor.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Makes available to the provider the instructions and information, and the permits and authorisations, that the provider can reasonably expect from the client and that are necessary for performing the service.","evidenceIds":["e4","e5","e6","e8"]},"conditions":[{"text":"The duty is part of the mutual duty of client and provider to cooperate in performing the service; its extent depends on the nature and scope of the contract and on what the provider can reasonably expect.","evidenceIds":["e2","e3","e7","e5","e8"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49).","evidenceIds":["e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-576fd29c670c95825e225e12c8bedcb7 (chamber-doc-56-0743-009). Assigned passage p-57a3fe8359c1eba3a389f1a3; the end of the article (p-7cc96514e6d5857ae05d890f) read as context.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.5 in passage p-b59a146b41a7da63a795622a) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.5 reads the same in both, apart from 'met oog op' (committee) and 'met het oog op' (Act). The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","Book 7 is supplementary law unless its text or scope shows otherwise (art. 7.1.1, proposition lk-54e6b07f); contracts may arrange cooperation differently. Book 7 consumer rules and Code of Economic Law rules were not compared.","The provider's duties under the third paragraph of the same article (information, verification, following instructions, refusal or reservations) are lk-fdce8a06-bd78-44f4-b198-856f112a1488. The article does not state what follows from a breach; that was not researched.","For Flie: work orders could record client-supplied permits and instructions with date and author; Flie must not judge whether the client supplied what the provider could reasonably expect.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-51863153-0c46-4add-9423-9da8c84a920e, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the general mutual duty and the client's duty of the second paragraph."],"relationships":[{"type":"SPLIT_FROM","target":"lk-51863153-0c46-4add-9423-9da8c84a920e","evidenceIds":["e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e9","e10","e11"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39

- inputSha256: `26b1ae2a737bda82fba4f8c71d285b9b1e5ed97fed76a42979492bb6027983c9`
- dependencyDigests: `{"lk-da2eceb7-ca89-43a0-8ab7-65a137575944": "7f5b8ad356997cde258521b1e888962ee9716e50d6bcea4a40230ba2853d85c7"}`
- passages: chamber-doc-56-0743-009/p-3bfa828d1ded45cf48625c44 (context), chamber-doc-56-0743-009/p-61c15f16c841707be71030c0 (cited), chamber-doc-56-0743-009/p-6898e7498fc05e07a6eb5e87 (context), civil-code-book-7-act-2026/p-85b726e57decb73e71512963 (context), civil-code-book-7-act-2026/p-dad6b47254772facee67ce58 (cited), civil-code-book-7-act-2026/p-7f6dd7219c06e0dea0aed233 (context), chamber-doc-56-0743-009/p-cfb12920c742acd915aba9df (context), chamber-doc-56-0743-009/p-72d9efadc9233822126f2a94 (cited), chamber-doc-56-0743-009/p-4b3623672e50c81e25d88189 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-1804-contracts-part/p-419ba592eec096904c29839f (context), civil-code-1804-contracts-part/p-e07a3ea7381e92db5fabd7bf (cited), civil-code-1804-contracts-part/p-2b42c15a403f32801af28f23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39","kind":"obligation","title":"Book 7 Civil Code, art. 7.4.31 § 3 (Act of 22 July 2026, in force 1 September 2027; also the committee text DOC 56 0743/009): in a dispute between an auxiliary (such as a subcontractor) and the provider over the direct claim, the provider's client may deposit the amount with the Deposit and Consignment Office or on a blocked account in the names of provider and auxiliary at a financial institution, and must do so if the provider or the auxiliary asks in writing","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"chamber-doc-56-0743-009","passageId":"p-61c15f16c841707be71030c0","quote":"Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client"},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever."},{"id":"e3","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"§ 3. En cas de désaccord entre l’auxiliaire et le pres-"},{"id":"e4","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"tataire, le client peut consigner les sommes dues à la"},{"id":"e5","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"Caisse des dépôts et consignations ou sur un compte"},{"id":"e6","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"d’un établissement financier. Le client y est tenu si le"},{"id":"e7","sourceId":"chamber-doc-56-0743-009","passageId":"p-72d9efadc9233822126f2a94","quote":"prestataire ou l’auxiliaire l’y invite par écrit."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"Bij betwisting tussen de hulppersoon en de opdrachtnemer, kan de opdrachtgever het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de opdrachtnemer en de hulppersoon"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-dad6b47254772facee67ce58","quote":"De opdrachtgever is hiertoe verplicht indien de opdrachtnemer of de hulppersoon hierom schriftelijk verzoekt."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e16","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"In geval van betwisting tussen de onderaannemer en de aannemer, kan de bouwheer het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de aannemer en onderaannemer bij een financi"},{"id":"e17","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"De bouwheer is hiertoe verplicht indien hij hiertoe schriftelijk wordt verzocht door de hoofdaannemer of de onderaannemer."},{"id":"e18","sourceId":"civil-code-1804-contracts-part","passageId":"p-e07a3ea7381e92db5fabd7bf","quote":"datum vervangen in 01-01-2018 bij W 2016-12-25/12, art. 36, Inwerkingtreding : 01-01-2018"}],"actor":{"text":"The client (opdrachtgever) of a provider whose unpaid auxiliary has a direct claim against the client under art. 7.4.31 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"May deposit the amount with the Deposit and Consignment Office or on a blocked account in the names of the provider and the auxiliary at a financial institution; must do so if the provider or the auxiliary asks in writing.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"There is a dispute between the auxiliary and the provider.","evidenceIds":["e3","e8"]},{"text":"The deposit becomes compulsory only on a written request of the provider or the auxiliary.","evidenceIds":["e6","e7","e9"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50 and the Justel header). Book 7 applies to juridical acts and facts from then on; unless the parties agree otherwise, the earlier rules keep applying to the future effects of earlier acts and facts and to later acts and facts that relate to an obligation born from an earlier one (art. 49). Art. 45, 49°, of the Act repeals art. 1798 of the old Civil Code from the same date.","evidenceIds":["e11","e12","e13","e14","e15","e10"]},{"text":"Until then, and for contracts that stay under the old rules (art. 49), old art. 1798, third paragraph, already lets the building owner deposit the amount in a dispute between subcontractor and contractor with the Deposit and Consignment Office or on a blocked account in the names of contractor and subcontractor, and obliges it to do so on a written request of the main contractor or the subcontractor; according to the Justel note that paragraph has been in force since 1 January 2018.","evidenceIds":["e10","e16","e17","e18"]}],"limitations":["Research package rq-33e4b00347df8921ea9d13536788818f (chamber-doc-56-0743-009). Assigned passage p-72d9efadc9233822126f2a94 (§ 3); the heading (p-61c15f16c841707be71030c0) read as context. The index labels some of these passages 'Art. 5.110' mechanically; they belong to art. 7.4.31.","Sources: the Dutch text of the Act of 22 July 2026 inserting Book 7 'Specific contracts' in the Civil Code (civil-code-book-7-act-2026, Justel text, Belgian Official Gazette 23 September 2026; art. 7.4.31 in passage p-dad6b47254772facee67ce58) and Chamber document DOC 56 0743/009 of 10 July 2026, the bilingual text adopted in second reading by the Justice committee, which is a parliamentary document and not law. 10 December 2026 review: the enacted Dutch text was read next to the committee text and is now quoted; art. 7.4.31 reads the same in both. The Act is the text to cite; the French quotes come from the committee text only, because the French text of the Act is not archived. The Act is not in force before 1 September 2027 (art. 50); under art. 49 the old Civil Code rules keep applying to earlier contracts unless the parties agree otherwise. Justel texts are reading aids; amendments after the saved copy were not checked.","Quotes are fragments of single extracted lines because the two-column layout interleaves Dutch and French text on each line; hyphenated line breaks were not joined.","The article does not say what the deposit means for the client's debt to the provider or to the auxiliary, or how it ends; that was not researched. The direct claim itself is lk-da2eceb7-ca89-43a0-8ab7-65a137575944. Old art. 1798 (civil-code-1804-contracts-part, p-e07a3ea7381e92db5fabd7bf) read 16 December 2026 for the comparison.","For Flie: where a company is a principal, Flie could let the office record a written deposit request with its date on the project, as dated evidence; Flie must not make or block payments.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26, which two blind Opus initial reviews (run-lr5-opus-w8-eb59-a and -b, 16 December 2026) found joined separate rules; this record keeps the client's deposit permission and duty on written request (§ 3), compared with old art. 1798, third paragraph."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6932e6f-7d7b-41a5-a124-476c1b65ac26","evidenceIds":["e8","e9"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"DEPENDS_ON","target":"lk-da2eceb7-ca89-43a0-8ab7-65a137575944","evidenceIds":["e8"],"note":"The deposit rule applies in a dispute between auxiliary and provider about the direct claim of § 1 of the same article."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-09-01","evidenceIds":["e11","e12","e13"],"note":"Future rule: art. 50 of the Act of 22 July 2026, published on 23 September 2026, brings it into force on the first day of the twelfth month after the month of publication, that is 1 September 2027. Art. 49 keeps the old rules for earlier contracts as set out there. The old rule that the record gives for the time before is background only and ends on that date for new contracts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01441f08-510f-43dd-b52c-67980a9027a2

- inputSha256: `7c3e2e3517dd61e772aecb5fe86c7b3d69f4408af917ae2135da9aa860d3630b`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-bccd2fee97f000bf05ac91b0 (context), civil-code-book-5-obligations-2022/p-053c2d5997cd6ed8be36b88f (cited), civil-code-book-5-obligations-2022/p-ae55e817f5d4c23bdffa92e6 (context), civil-code-book-7-act-2026/p-83f27e940685b403569b150e (context), civil-code-book-7-act-2026/p-ebfe24441a9f734d245d20f1 (cited), civil-code-book-7-act-2026/p-9018335caad3884ba01affb0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01441f08-510f-43dd-b52c-67980a9027a2","kind":"exception","title":"Change of circumstances (Civil Code art. 5.74): each party must perform even if performance became more onerous because costs rose or the counter-performance lost value; the debtor may ask the creditor to renegotiate with a view to adapting or ending the contract only if an unforeseeable change not attributable to it makes performance excessively onerous, it did not assume that risk and neither law nor contract excludes renegotiation; performance continues during renegotiation; if renegotiation is refused or fails within a reasonable time, the court may adapt or end the contract in summary-type proceedings","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of be"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden ge"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering onvoorzienbaar was bij de contractsluiting;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de schuldenaar dit risico niet voor zijn rekening heeft genomen; en"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de wet noch het contract die mogelijkheid uitsluiten."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-ebfe24441a9f734d245d20f1","quote":"wordt het woord \"noch\" toegevoegd voor de woorden \"de wet\"."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"A contractual debtor whose performance has become more onerous, for example a contractor facing higher material or labour costs.","evidenceIds":["e1","e2"]},"action":{"text":"Must keep performing even if costs rose or the counter-performance lost value; may only ask the creditor to renegotiate with a view to adapting or ending the contract when all listed requirements are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A change of circumstances makes performance excessively onerous, so that it can no longer reasonably be demanded.","evidenceIds":["e3"]},{"text":"The change was unforeseeable when the contract was concluded.","evidenceIds":["e4"]},{"text":"The change cannot be attributed to the debtor within the meaning of art. 5.225.","evidenceIds":["e5"]},{"text":"The debtor did not take this risk upon itself.","evidenceIds":["e6"]},{"text":"Neither the law nor the contract excludes this possibility.","evidenceIds":["e7"]}],"exceptions":[{"text":"If renegotiation is refused or fails within a reasonable time, the court, at either party's request, may adapt the contract to what the parties would reasonably have agreed had they taken the change into account, or end it wholly or partly from a date not earlier than the change; the claim is brought and handled as in summary proceedings.","evidenceIds":["e9"]}],"timing":[{"text":"The parties keep performing their obligations during the renegotiation.","evidenceIds":["e8"]},{"text":"Art. 6 of the Act of 22 July 2026 adds the word 'noch' before 'de wet' in point 5° of the second paragraph, so that it reads 'noch de wet noch het contract'; the requirement stated here is unchanged. Art. 6 entered into force on the tenth day after the Act's publication on 23 September 2026 (3 October 2026 by Fable's count).","evidenceIds":["e10","e11","e12"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-053c2d5997cd6ed8be36b88f.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; the archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026), so quote e7 is the wording of point 5° before art. 6 of that Act added one word; the amendment is stated above from the amending Act. The change list on the archived page names no other act amending art. 5.74 after 1 July 2024; amendments not on that list were not searched.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Art. 5.225 (non-attributable non-performance, force majeure) was not read for this batch. Price-revision clauses in the contract, and specific statutes such as public-procurement revision rules or the residential construction rules, may allocate the risk differently and were not researched.","From 1 September 2027, Book 7 art. 7.4.8 (p-4895c52d1f0b3955bd301a8c of civil-code-book-7-act-2026) adds for contracts for works, without prejudice to art. 5.74, a separate request to renegotiate where circumstances that already existed at conclusion and could not reasonably be known make performance excessively onerous; it is not stated here. For fixed-price building contracts under the old Code see art. 1793 (lk-57e4f983-b001-41ef-90f2-f01e94f64314).","For Flie: rising costs alone do not let a company stop work; Flie could keep dated cost or delay notes and a record of a renegotiation request, without saying whether the requirements are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-03","evidenceIds":["e11","e12","e10"],"note":"Civil Code art. 5.74, point 5, got its current wording through art. 6 of the Act of 22 July 2026, in force on the tenth day after publication on 23 September 2026 (art. 50). The archive gives no calendar date; 3 October 2026 is our count. The rest of the article has applied since 1 January 2023, and the old rules still govern the future effects of earlier acts unless agreed otherwise. The quoted point 5 is the wording before that change, which only adds a word and leaves the meaning the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-11e0af14-8f50-4016-be8b-98123681ab62

- inputSha256: `340e396ca97382c11de0a62d7165d9a32f32b931443ca06345dd14cd60d81095`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-c3fee4bed63ec0124e5265a7 (context), civil-code-book-5-obligations-2022/p-bdb7b040f1267f86c597b917 (cited), civil-code-book-5-obligations-2022/p-31a60dbc1e6b9a3404a84ee6 (cited), civil-code-book-5-obligations-2022/p-c1a3a39f5adcbe6a94aefa47 (cited), civil-code-book-5-obligations-2022/p-2248f63f6d9ad64c457bc0c4 (cited), civil-code-book-5-obligations-2022/p-bf0b7f0819e99f6cbf650b80 (cited), civil-code-book-5-obligations-2022/p-aac7f837d5991b4d5e154ee5 (cited), civil-code-book-5-obligations-2022/p-ed1f7bd300ed39ecf1b8d1a5 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11e0af14-8f50-4016-be8b-98123681ab62","kind":"obligation","title":"Transfer of a debt (Civil Code arts. 5.187 to 5.192): a debt can be transferred to a third party with the creditor's consent (consent given in advance takes effect only after notification or acknowledgement of the transfer contract); the transfer frees the original debtor for the future unless otherwise agreed with the creditor, and that release makes personal and real securities lapse unless the security provider consents; where the transferee intends to bind itself towards a creditor that has not consented, the transfer is imperfect and transferor and transferee are jointly and severally bound (that intention is presumed if the transferee notified the creditor); a takeover without that intention has effect only between the parties","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-bdb7b040f1267f86c597b917","quote":"Een schuld kan met toestemming van de schuldeiser aan een derde worden overgedragen."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-bdb7b040f1267f86c597b917","quote":"Indien de schuldeiser bij voorbaat zijn toestemming heeft gegeven, heeft de schuldoverdracht pas uitwerking na kennisgeving of erkenning van het contract gesloten tussen overdrager en overnemer."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-31a60dbc1e6b9a3404a84ee6","quote":"De schuldoverdracht bevrijdt de oorspronkelijke schuldenaar voor de toekomst, tenzij anders is overeengekomen met de schuldeiser."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c1a3a39f5adcbe6a94aefa47","quote":"De schuldovernemer kan tegen de schuldeiser een beroep doen op alle excepties waarover de overdrager beschikte krachtens de overgedragen schuld."},{"id":"e10","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c1a3a39f5adcbe6a94aefa47","quote":"Overdrager en overnemer kunnen ook hun persoonlijke excepties opwerpen."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-2248f63f6d9ad64c457bc0c4","quote":"De bevrijding van de overdrager heeft tot gevolg dat de persoonlijke en zakelijke zekerheidsrechten vervallen, behoudens de toestemming van de zekerheidsteller."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-bf0b7f0819e99f6cbf650b80","quote":"Er is een onvolkomen schuldoverdracht wanneer de overnemer de bedoeling heeft zich te verbinden tegenover de schuldeiser die zijn toestemming niet heeft gegeven. Zij heeft de hoofdelijke gehoudenheid van de overdrager en de overnemer tot gevolg."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-bf0b7f0819e99f6cbf650b80","quote":"Deze bedoeling wordt vermoed indien de overnemer van de overdracht kennis heeft gegeven aan de schuldeiser."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-bf0b7f0819e99f6cbf650b80","quote":"Indien de schuldeiser de overdracht nadien aanvaardt, zijn de artikelen 5.187 tot 5.190 van overeenkomstige toepassing."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-aac7f837d5991b4d5e154ee5","quote":"Er is een interne schuldovername wanneer de overnemer niet de bedoeling heeft zich tegenover de schuldeiser te verbinden. Zij heeft slechts uitwerking tussen de partijen."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor that transfers a debt (transferor), the third party taking it over (transferee) and the creditor, for example a contractor whose debt to a supplier is taken over by another company.","evidenceIds":["e1"]},"action":{"text":"A debt may be transferred to a third party with the creditor's consent; the transfer frees the original debtor for the future.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where the creditor gave its consent in advance, the transfer takes effect only after the contract between transferor and transferee has been notified to or acknowledged by the creditor.","evidenceIds":["e2"]},{"text":"The transferee may raise against the creditor all defences the transferor had under the transferred debt; transferor and transferee may also raise their personal defences (art. 5.189).","evidenceIds":["e4","e10"]}],"exceptions":[{"text":"The original debtor is not freed where it was agreed otherwise with the creditor.","evidenceIds":["e3"]},{"text":"Personal and real securities survive the release of the transferor only if the security provider consents.","evidenceIds":["e5"]},{"text":"Imperfect transfer: where the transferee intends to bind itself towards a creditor that has not consented, transferor and transferee are jointly and severally bound; that intention is presumed if the transferee notified the transfer to the creditor; if the creditor later accepts the transfer, arts. 5.187 to 5.190 apply by analogy (art. 5.191).","evidenceIds":["e6","e7","e8"]},{"text":"Internal takeover: where the transferee does not intend to bind itself towards the creditor, the takeover has effect only between the parties (art. 5.192).","evidenceIds":["e9"]}],"timing":[{"text":"The release of the original debtor operates for the future; on that release personal and real securities lapse unless the security provider consents (art. 5.190).","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-2ff370bbb3ddf2a2f325a78eb9d40bb5 (civil-code-book-5-obligations-2022). Passages: p-bdb7b040f1267f86c597b917 (art. 5.187), p-31a60dbc1e6b9a3404a84ee6 (art. 5.188), p-c1a3a39f5adcbe6a94aefa47 (art. 5.189), p-2248f63f6d9ad64c457bc0c4 (art. 5.190), p-bf0b7f0819e99f6cbf650b80 (art. 5.191), p-aac7f837d5991b4d5e154ee5 (art. 5.192); Chapter 2 'Overdracht van schuld'.","LR5 improvement 2026-12-16: split from the compound record lk-73e38075-a369-497f-b5eb-86b263971eba, which two blind Opus initial reviews (run-lr5-opus-w8-8490-a and -b, package lp-8490d0ad5fbe3feae19c4767) found joined separate rules with different triggers and consequences; this record states the transfer of a debt (arts. 5.187 to 5.192, Chapter 2), now including art. 5.187, second paragraph, and art. 5.191, second and third paragraphs; the transfer of a contract position (art. 5.193) is in lk-847b9415-1c13-4b45-98b0-597e01e9b50e. Quotations re-checked against the archived text. The original keeps its text and history.","Source: Justel consolidated Dutch text of Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022; header: in force 1 January 2023, text updated to 1 July 2024). The extraction replaces the section sign, the degree sign and some accented letters with a replacement character, so some quotes stop before them. Not the Official Gazette text.","Currency checked on 16 December 2026: the archived Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 5 to 9, p-83f27e940685b403569b150e to p-3ea282754549fc1e246f7924) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160; the Book 5 articles cited here are not amended by it. Any other amendment after 1 July 2024 is unknown (not archived).","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Art. 5.193 applies these Chapter 2 rules by analogy to a consented transfer of a contract position, and art. 5.191 to a transfer of a position without consent (lk-847b9415-1c13-4b45-98b0-597e01e9b50e).","For Flie: a takeover of a debt is office data; Flie could record the creditor's consent as a document, never infer it.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-73e38075-a369-497f-b5eb-86b263971eba","evidenceIds":["e1","e3"],"note":"Atomic successor: arts. 5.187 to 5.192 (transfer of a debt: perfect, imperfect and internal)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11","e12","e13"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1629af6b-4e51-4a54-92de-beff1820d0aa

- inputSha256: `ca19970bf043da46d0a3f8421cc9348de1310449f3e045f6f0380c432e7624ff`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-848bc02fe70598eff68a1282 (context), civil-code-book-5-obligations-2022/p-0650f0e96c46a6e958b5db9d (cited), civil-code-book-5-obligations-2022/p-0e552f3863132de7072dc6aa (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1629af6b-4e51-4a54-92de-beff1820d0aa","kind":"definition","title":"Tacit resolutory condition (Civil Code art. 5.142): a condition may be express or tacit; obligations depend on a tacit resolutory condition when, given the nature and scope of the contract, the parties' intention shows with certainty that it must end, notably on the death, incapacity or insolvency of the person in view of whom it was made, or when another contract on which the parties meant its fate to depend comes to an end","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0650f0e96c46a6e958b5db9d","quote":"De voorwaarde is uitdrukkelijk of stilzwijgend."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0650f0e96c46a6e958b5db9d","quote":"Aldus hangen de verbintenissen af van een stilzwijgende ontbindende voorwaarde wanneer, gelet op de aard en de strekking van het contract, met zekerheid uit de bedoeling van de partijen blijkt dat het een einde moet nemen, met name:"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0650f0e96c46a6e958b5db9d","quote":"bij overlijden, onbekwaamheid of insolvabiliteit van de persoon in aanmerking van wie het contract is gesloten; of"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-0650f0e96c46a6e958b5db9d","quote":"bij tenietgaan van een ander contract waarvan de partijen het lot van het eerste contract bedoelden te laten afhangen."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"Parties to a contract whose fate depends on a person or on another contract (for example a subcontract linked to a main works contract).","evidenceIds":["e2"]},"action":{"text":"Their obligations depend on a tacit resolutory condition when, given the nature and scope of the contract, the parties' intention shows with certainty that the contract must end in the listed events.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Listed events: death, incapacity or insolvency of the person in view of whom the contract was concluded; the end of another contract on which the parties intended the first contract's fate to depend.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-71eb7a228ca3b3abb20ef5d13bae8ded (civil-code-book-5-obligations-2022). Assigned passage p-0650f0e96c46a6e958b5db9d.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","The text requires that the parties' intention appear 'with certainty'; whether a subcontract ends when the main contract ends is therefore a question of the contract and the facts, not a general rule. The effects of fulfilment of the condition (arts. 5.143 ff.) were not read.","For Flie: when a main contract is ended, Flie could remind the office to review linked subcontracts and planned work orders; Flie must not mark them as ended.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5","e6","e7"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a59db47-8fbf-4810-a6db-5cfb971671b8

- inputSha256: `57b344215bda68a2ccd1199eb06907ef1cb7758679dec26071718b6e10ecbe47`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-e28f6fe0cce4a4628ec4d2c5 (context), civil-code-book-5-obligations-2022/p-f93f03e2b7f45e7e466bf29f (cited), civil-code-book-5-obligations-2022/p-e95bda19ccd47edbbe9998ba (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a59db47-8fbf-4810-a6db-5cfb971671b8","kind":"financial","title":"Damages (penalty) clauses (Civil Code art. 5.88): parties may agree in advance a fixed sum or performance owed on attributable non-performance, which then can be neither increased nor reduced, but the court reduces a manifestly unreasonable clause, of its own motion or on request, not below a reasonable amount; the same applies to agreed late-payment interest, not below the legal interest rate; a clause for total non-performance is reduced proportionally after partial performance; clauses contrary to these rules are deemed unwritten","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"De partijen kunnen vooraf overeenkomen dat in geval van toerekenbare niet-nakoming, de schuldenaar als vergoeding gehouden is tot de betaling van een forfaitair bedrag of tot het leveren van een bepaalde prestatie. In dit geval kan aan de andere partij geen grotere, noch kleinere vergoeding worden toegekend."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Niettemin matigt de rechter, ambtshalve of op verzoek van de schuldenaar, het schadebeding als het kennelijk onredelijk is, waarbij hij rekening houdt met de schade en alle andere omstandigheden, in het bijzonder met de rechtmatige belangen van de schuldeiser."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Bij matiging kan de rechter de schuldenaar niet veroordelen tot een vergoeding die lager is dan een redelijk bedrag of een redelijke prestatie."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Wanneer interest is bedongen voor vertraging in de betaling van een geldsom, is paragraaf 2, eerste lid, van overeenkomstige toepassing. Bij matiging kan de rechter de schuldenaar niet veroordelen tot een interest die lager is dan de wettelijke interest."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Wanneer zij opgenomen zijn in de algemene voorwaarden van een toetredingscontract en betrekking hebben op de niet-nakoming van een geldschuld, kan de Koning bij koninklijk besluit, overlegd in Ministerraad, in afwijking van de tweede en derde paragraaf, het maximum bedrag van het schadebeding en de maximale moratoire intrest vastleggen."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Indien de verbintenis gedeeltelijk is uitgevoerd, herleidt de rechter naar evenredigheid het schadebeding dat betrekking heeft op de volledige niet-nakoming door de schuldenaar."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Indien het schadebeding betrekking heeft op een onredelijk gering bedrag of geringe prestatie, rekening houdend met de schade en alle andere omstandigheden, in het bijzonder de rechtmatige belangen van de schuldeiser, is artikel 5.89 van overeenkomstige toepassing."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Ieder beding dat strijdig is met de bepalingen van paragrafen 2, 3 of 5 wordt voor niet-geschreven gehouden."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-f93f03e2b7f45e7e466bf29f","quote":"Afwijkende bedingen worden voor niet-geschreven gehouden in de mate dat zij het toegelaten maximum overschrijden."},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"Contracting parties that agree a damages clause, for example a delay penalty in a construction contract or late-payment interest on invoices.","evidenceIds":["e1"]},"action":{"text":"May agree in advance a lump sum or a specific performance owed on attributable non-performance; the creditor then receives neither more nor less, subject to judicial moderation.","evidenceIds":["e1"]},"conditions":[{"text":"Agreed late-payment interest is subject to the same moderation.","evidenceIds":["e4"]},{"text":"An unreasonably low clause is treated like an exemption clause under art. 5.89.","evidenceIds":["e7"]},{"text":"Any clause contrary to the moderation rules of §§ 2, 3 or 5 is deemed unwritten.","evidenceIds":["e8"]}],"exceptions":[{"text":"The court reduces, of its own motion or at the debtor's request, a manifestly unreasonable clause, considering the damage and all circumstances, but not below a reasonable amount or performance, and agreed interest not below the legal interest rate.","evidenceIds":["e2","e3","e4"]},{"text":"After partial performance the court reduces proportionally a clause covering total non-performance.","evidenceIds":["e6"]},{"text":"Where such clauses are in the general terms of an adhesion contract and concern non-payment of a money debt, the King may, by decree deliberated in the Council of Ministers and in derogation from §§ 2 and 3, set the maximum amount of the damages clause and the maximum default interest; clauses that depart from it are deemed unwritten to the extent that they exceed the permitted maximum.","evidenceIds":["e5","e9"]}],"quantities":[{"text":"Floors on moderation: a reasonable amount or performance; for interest, the legal interest rate.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-f93f03e2b7f45e7e466bf29f.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Whether a royal decree under § 4 has been adopted, and the separate consumer and business-to-business rules (Code of Economic Law, Late Payment Act of 2 August 2002), were not verified here.","For Flie: a delay penalty or interest clause in a contract is the company's own value entered by the office; Flie may compute a displayed amount from it but must not present it as legally due.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10","e11","e12"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d

- inputSha256: `8b556802aed85d6d0efe24f6af9be2aa66232288559d09e8e6c5ddfb5ba67241`
- dependencyDigests: `{"lk-676e66a6-df99-446e-a5c8-c0caf9c35014": "9004ea678353fb0210ecea0953bad1253d5b2e099d1b46cb87af38668e744154"}`
- passages: civil-code-book-5-obligations-2022/p-356db569d390f66ddf77b491 (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (cited), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d","kind":"obligation","title":"Remedies of the creditor for attributable non-performance (Civil Code art. 5.224, first and second paragraphs): without prejudice to special rules for non-performance of a contractual obligation, the creditor may claim performance in kind, repair of the damage caused by the non-performance, or suspend performance of its own obligation; incompatible remedies cannot be combined","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"Onverminderd bijzondere regels voor de niet-nakoming van een contractuele verbintenis, beschikt de schuldeiser in geval van toerekenbare niet-nakoming door de schuldenaar over de volgende sancties:"},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"het recht op uitvoering in natura van de verbintenis;"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"het recht op herstel van de schade veroorzaakt door de niet-nakoming;"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"het recht om de uitvoering van zijn eigen verbintenis op te schorten."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"De sancties die onverenigbaar zijn, kunnen niet worden gecumuleerd."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"dienen te worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"A creditor facing non-performance attributable to its debtor.","evidenceIds":["e1"]},"action":{"text":"May invoke the right to performance in kind of the obligation, the right to repair of the damage caused by the non-performance, and the right to suspend performance of its own obligation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The non-performance is attributable to the debtor.","evidenceIds":["e1"]},{"text":"Remedies that are incompatible cannot be combined.","evidenceIds":["e5"]},{"text":"Performance in kind and damages must be preceded by a notice of default in accordance with arts. 5.231 to 5.233 (stated in lk-676e66a6-df99-446e-a5c8-c0caf9c35014).","evidenceIds":["e6"]}],"exceptions":[{"text":"Special rules for the non-performance of a contractual obligation apply without prejudice to this list (art. 5.224, first paragraph, opening words).","evidenceIds":["e1"]}],"timing":[{"text":"Transition (art. 64 and 65 of the Act of 28 April 2022, in force 1 January 2023): Book 5 applies to legal acts and facts that took place after its entry into force; unless the parties agreed otherwise, the previous rules (old Civil Code) keep applying to the future effects of legal acts and facts that took place before it, and to later legal acts and facts concerning an obligation that arose from such an earlier act or fact.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Split in LR5 from lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; passage p-6bb41cecc58406c53f501640 (art. 5.224), with arts. 64-65 and the header of the Act of 28 April 2022 for the transition.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023; text updated to 1 July 2024). The archived change list names the Act of 22 July 2026 (arts. 5.11, 5.74, 5.80, 5.89, 5.160), the Act of 7 February 2024 (arts. 5.89, 5.127, 5.237) and the Act of 30 July 2022 (arts. 5.211, 5.245); arts. 5.224 to 5.234 are not among them, so the archived wording is taken as current on 16 December 2026. Not the Official Gazette text. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Linked rule: for contracts, art. 5.83 (lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15) gives the contractual list of remedies, adding dissolution and price reduction, 'unless the parties agreed otherwise'; attributability is defined in art. 5.225 (lk-4d424513-e0ba-43c2-8a89-060b5f540994); suspension is detailed in art. 5.239 (lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e); performance in kind in art. 5.234 (lk-db35bf7b-1fe5-4462-a2ed-c9f0d09ec581) and damages in arts. 5.237-5.238 (lk-622618cf-97fb-4d5e-b9db-db3b70180f4e, lk-e4eba544-e7a0-4788-afef-5a4d2d71bd67).","Special rules for particular contracts (art. 5.13; for works contracts the old Civil Code arts. 1787-1799 and, from 1 September 2027, Book 7 of the Civil Code under the Act of 22 July 2026) and public procurement rules can derogate; they were not researched for this record.","For Flie: the office chooses and invokes remedies; Flie may keep dated records of facts and notices but must not decide which remedy applies or that a party is in breach.","LR5 improvement 2026-12-16: split from the compound record lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef, which two blind Opus initial reviews (run-lr5-opus-w8-1d8c-a and -b, package lp-1d8cd4ec5ac772338266a8b5) found to combine independently amendable rules; this record states only the list of remedies and the ban on combining incompatible remedies (art. 5.224, first and second paragraphs); the notice requirement and art. 5.234 are separate successors. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef","evidenceIds":["e1"],"note":"Atomic successor: art. 5.224, first and second paragraphs (remedies and non-cumulation)."},{"type":"DEPENDS_ON","target":"lk-676e66a6-df99-446e-a5c8-c0caf9c35014","evidenceIds":["e6"],"note":"Performance in kind and damages require a notice of default under arts. 5.231 to 5.233."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11","e12","e7"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e

- inputSha256: `f8309171d6811fc9ce28e4923bb92229711880ed6789310eeca119703c4e1ea7`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-aceaf750f8e1b9fa23bd2f08 (context), civil-code-book-5-obligations-2022/p-e855560933a90dee4018f909 (cited), civil-code-book-5-obligations-2022/p-1f04c04b7de3bb21ed8323c7 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e","kind":"obligation","title":"Suspension of performance (exceptio non adimpleti contractus, Civil Code art. 5.239): in a reciprocal relationship the creditor of a due obligation may suspend its own performance, in good faith, until the debtor performs or offers to perform, and also when it is clear the debtor will not have performed by the end of the performance period with sufficiently serious consequences, unless the debtor gives sufficient guarantees; the debtor bears the burden of proving performance or an offer, and the creditor bears it when it disputes conformity; when the debtor's obligation is not yet due or good faith requires, the suspension must be notified in writing without undue delay, stating the reason and justifying circumstances","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"In een wederkerige rechtsverhouding kan de schuldeiser van een opeisbare verbintenis de nakoming van zijn eigen verbintenis opschorten totdat de schuldenaar de zijne uitvoert of aanbiedt ze uit te voeren. De opschorting moet te goeder trouw worden toegepast."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"De bewijslast dat de schuldenaar zijn verbintenis is nagekomen of heeft aangeboden na te komen, rust op de schuldenaar."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"Indien de schuldeiser meent dat die nakoming of dat aanbod tot nakoming niet overeenstemt met hetgeen verschuldigd was, draagt hij de bewijslast."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"De schuldeiser kan de nakoming van zijn verbintenis tevens opschorten wanneer het duidelijk is dat zijn schuldenaar zijn verbintenis niet zal hebben uitgevoerd op het einde van de uitvoeringstermijn en dat de gevolgen van die niet-nakoming voldoende ernstig zijn voor hem."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"De schuldeiser kan de nakoming van zijn verbintenis niet meer opschorten indien de schuldenaar voldoende waarborgen biedt voor de goede uitvoering van de zijne."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-e855560933a90dee4018f909","quote":"Wanneer de verbintenis van de schuldenaar nog niet opeisbaar is of wanneer de goede trouw dat vereist, moet de opschorting zonder onnodige vertraging schriftelijk ter kennis worden gebracht. De kennisgeving vermeldt de reden van de opschorting en de omstandigheden die de opschorting rechtvaardigen."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A party in a reciprocal relationship whose counterparty does not perform (for example a contractor whose client does not pay).","evidenceIds":["e1"]},"action":{"text":"May suspend its own performance in good faith until the other party performs or offers to perform; where required, notify the suspension in writing stating the reason and the justifying circumstances.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The other party's obligation is due; or it is clear that the other party will not have performed by the end of the performance period and the consequences are sufficiently serious.","evidenceIds":["e1","e4"]},{"text":"The burden of proving performance or an offer to perform lies on the other party (the debtor); a creditor that disputes the conformity of the performance or offer bears that burden.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Anticipatory suspension is no longer possible when the debtor offers sufficient guarantees of proper performance.","evidenceIds":["e5"]}],"timing":[{"text":"When the debtor's obligation is not yet due or good faith so requires, written notice without undue delay.","evidenceIds":["e6"]}],"limitations":["Research package rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Assigned passage p-e855560933a90dee4018f909.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","Contractual clauses and special rules (for example public works contracts) may limit suspension.","For Flie: when the office stops work on a site for non-payment, Flie could store the dated written notice and its stated reason with the site; Flie must not decide that suspension is justified, and stopping a site must not block workers' own time records.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7","e8","e9"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d424513-e0ba-43c2-8a89-060b5f540994

- inputSha256: `79d4fc2317f72104c58d81e70173b712f88b38c3bdb1c631f82108b08ea0b268`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (context), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (cited), civil-code-book-5-obligations-2022/p-c9e5420f14b3f69486f5b5f0 (context), civil-code-book-5-obligations-2022/p-4c53dc2ac535adfc4a2b4a5d (context), civil-code-book-5-obligations-2022/p-9358eb2ed9fafe4a2f45a3a5 (cited), civil-code-book-5-obligations-2022/p-402b986f8f146875e5221b3d (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d424513-e0ba-43c2-8a89-060b5f540994","kind":"definition","title":"Attributable non-performance (Civil Code arts. 5.225 and 5.230): non-performance is attributable to the debtor only if a fault can be blamed on it or it must answer for it under law or a legal act, fault being judged by the standard of a prudent and reasonable person in the same circumstances; non-performance due to the use of a defective object is attributable to the debtor, save force majeure","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ca68629469110d8b7ac66a5c","quote":"De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ca68629469110d8b7ac66a5c","quote":"wordt de fout beoordeeld volgens het criterium van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-9358eb2ed9fafe4a2f45a3a5","quote":"Indien de niet-nakoming van een verbintenis te wijten is aan het gebruik van een gebrekkig voorwerp, is deze niet-nakoming de schuldenaar toerekenbaar, behoudens overmacht."},{"id":"e4","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e6","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor who fails to perform an obligation.","evidenceIds":["e1"]},"action":{"text":"Non-performance is attributable to the debtor only where a fault can be blamed on it or it answers for the non-performance under law or a legal act.","evidenceIds":["e1"]},"conditions":[{"text":"Fault is assessed by the standard of a prudent and reasonable person in the same circumstances (without prejudice to art. 5.72 and the rules of extracontractual liability).","evidenceIds":["e2"]},{"text":"Non-performance caused by the use of a defective object (such as a defective tool or auxiliary good) is attributable to the debtor.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not where the use of the defective object amounts to force majeure.","evidenceIds":["e3"]}],"limitations":["Research package rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Assigned passages p-ca68629469110d8b7ac66a5c, p-9358eb2ed9fafe4a2f45a3a5.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023 and updated to 1 July 2024 per the source register). Justel lists the Act of 22 July 2026 amending other Book 5 articles (5.11, 5.74, 5.80, 5.89, 5.160), not in this copy; amendments to the cited articles and their force on 9 December 2026 were not verified. The extraction shows '§' and '°' as replacement characters.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d).","Arts. 5.228-5.229 (liability for auxiliaries and exemption clauses) were not assigned and not cited. 'Defective tool or auxiliary good' paraphrases the article heading 'gebrekkige hulpgoederen'.","For Flie: equipment inspection and maintenance records kept in Flie may later serve as evidence; Flie must not conclude that a non-performance is or is not attributable.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4","e5","e6"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-676e66a6-df99-446e-a5c8-c0caf9c35014

- inputSha256: `9004ea678353fb0210ecea0953bad1253d5b2e099d1b46cb87af38668e744154`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-356db569d390f66ddf77b491 (context), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (cited), civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (context), civil-code-book-5-obligations-2022/p-9358eb2ed9fafe4a2f45a3a5 (context), civil-code-book-5-obligations-2022/p-402b986f8f146875e5221b3d (cited), civil-code-book-5-obligations-2022/p-42311350b51cfa532c8aa924 (context), civil-code-book-5-obligations-2022/p-8d0c6e33f5ef86d2fde1602a (cited), civil-code-book-5-obligations-2022/p-a2b48fde1659ebd30c5479dc (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676e66a6-df99-446e-a5c8-c0caf9c35014","kind":"obligation","title":"Notice of default before performance in kind or damages (Civil Code arts. 5.224, third paragraph, 5.231 and 5.233): the creditor must first give the debtor a notice of default, the unilateral legal act by which it clearly and unambiguously notifies its will to demand performance; law, contract or good faith may require granting a period to perform; no notice is required where it is no longer useful, notably in the six cases listed in art. 5.233","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-6bb41cecc58406c53f501640","quote":"dienen te worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-402b986f8f146875e5221b3d","quote":"De ingebrekestelling is de eenzijdige rechtshandeling waarbij de schuldeiser duidelijk en ondubbelzinnig kennis geeft aan de schuldenaar van zijn wil om de nakoming van diens verbintenis te eisen."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-402b986f8f146875e5221b3d","quote":"Aan iedere sanctie wegens niet-nakoming moet een ingebrekestelling voorafgaan in de gevallen voorzien in de artikelen 5.83 en 5.224."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-402b986f8f146875e5221b3d","quote":"De wet, het contract of de goede trouw kunnen vereisen dat de schuldeiser de schuldenaar een termijn toekent opdat hij de uitstaande verbintenis uitvoert."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"De ingebrekestelling is niet vereist wanneer zij geen nut meer heeft. Dat is met name het geval:"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"wanneer de verbintenis om iets niet te doen werd geschonden;"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"wanneer de uitvoering van de verbintenis onmogelijk is geworden;"},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"wanneer de uitvoering van de verbintenis geen belang meer heeft voor de schuldeiser;"},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"wanneer de schuldenaar laat weten dat hij zijn verbintenis niet zal uitvoeren;"},{"id":"e10","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"wanneer de wet of het contract vermeldt dat de schuldenaar in gebreke zal zijn louter door het verstrijken van de tijdsbepaling; of"},{"id":"e11","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-8d0c6e33f5ef86d2fde1602a","quote":"inzake buitencontractuele aansprakelijkheid."},{"id":"e12","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e13","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e14","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e15","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e16","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e17","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"}],"actor":{"text":"A creditor that wants to invoke performance in kind or damages for attributable non-performance (art. 5.224), or a contractual remedy for which art. 5.83 requires notice.","evidenceIds":["e1","e3"]},"action":{"text":"Before invoking the remedy, gives the debtor a notice of default: a unilateral legal act clearly and unambiguously notifying the creditor's will to demand performance of the debtor's obligation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Law, the contract or good faith may require the creditor to grant the debtor a period to perform the outstanding obligation.","evidenceIds":["e4"]}],"exceptions":[{"text":"No notice of default is required where it is no longer useful; the listed cases are examples ('met name'), not an exhaustive list.","evidenceIds":["e5"]},{"text":"Listed cases: (1) breach of an obligation not to do something; (2) performance has become impossible; (3) performance no longer has any interest for the creditor; (4) the debtor announces that it will not perform; (5) law or contract states that the debtor is in default by the mere expiry of the term; (6) extra-contractual liability.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Transition (art. 64 and 65 of the Act of 28 April 2022, in force 1 January 2023): Book 5 applies to legal acts and facts that took place after its entry into force; unless the parties agreed otherwise, the previous rules (old Civil Code) keep applying to the future effects of legal acts and facts that took place before it, and to later legal acts and facts concerning an obligation that arose from such an earlier act or fact.","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Split in LR5 from lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; passages p-6bb41cecc58406c53f501640 (art. 5.224, third paragraph), p-402b986f8f146875e5221b3d (art. 5.231), p-8d0c6e33f5ef86d2fde1602a (art. 5.233), with arts. 64-65 and the header of the Act of 28 April 2022 for the transition.","Source: Justel consolidated Dutch text of Civil Code Book 5 (Act of 28 April 2022; in force 1 January 2023; text updated to 1 July 2024). The archived change list names the Act of 22 July 2026 (arts. 5.11, 5.74, 5.80, 5.89, 5.160), the Act of 7 February 2024 (arts. 5.89, 5.127, 5.237) and the Act of 30 July 2022 (arts. 5.211, 5.245); arts. 5.224, 5.231 and 5.233 are not among them, so the archived wording is taken as current on 16 December 2026. Not the Official Gazette text. The extraction shows the section and degree signs as replacement characters, so some quotes stop before them.","Art. 5.231, second paragraph, also requires notice for the contractual remedies of art. 5.83 (performance in kind, damages, dissolution, price reduction; lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15). Art. 5.232 (notice given shortly before the term expires takes effect only on expiry) and art. 5.227 (a debtor in default bears the consequences of force majeure from then on; lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b) were read as context and are not claimed here. The form of the notice is not prescribed in these articles.","Special rules for particular contracts (art. 5.13; for works contracts the old Civil Code arts. 1787-1799 and, from 1 September 2027, Book 7 of the Civil Code under the Act of 22 July 2026) and public procurement rules can derogate; they were not researched for this record.","For Flie: a notice of default is the office's legal act. Flie could keep a dated record of it (who, when, what was demanded, which period) linked to a site or work order; Flie must never send one automatically, decide that a notice was valid or useless, or say that a party is in default.","LR5 improvement 2026-12-16: split from the compound record lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef, which two blind Opus initial reviews (run-lr5-opus-w8-1d8c-a and -b, package lp-1d8cd4ec5ac772338266a8b5) found to combine independently amendable rules; this record states only the notice-of-default requirement, its definition, the possible period and the art. 5.233 cases (all six now listed, as both reviews asked). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef","evidenceIds":["e1"],"note":"Atomic successor: notice of default (art. 5.224, third paragraph, arts. 5.231 and 5.233)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e16","e17","e12"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-752764c5-187a-4725-bfa6-8963841f2f3e

- inputSha256: `a9e12c62b409295db4da3de9039ed954206d4cd7400bb830ee9129ebf93ef556`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-2dc3af942bb49c64548af10a (context), civil-code-book-5-obligations-2022/p-91366592756776a31ef5f02b (cited), civil-code-book-5-obligations-2022/p-9e8daef4a6c2f72484f2319b (cited), civil-code-book-5-obligations-2022/p-a91a997c8cc8d7f821c35343 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-752764c5-187a-4725-bfa6-8963841f2f3e","kind":"definition","title":"Acceptance of an offer and formation of the contract (Civil Code arts. 5.20-5.21): acceptance is any statement or conduct of the offeree expressing agreement without additions, limitations or other changes to essential or substantial elements; such changes count as a rejection and, where applicable, a new offer; unless law, usage or circumstances provide otherwise, acceptance cannot be inferred from silence; the contract is formed when and where the acceptance reaches the offeror","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-91366592756776a31ef5f02b","quote":"De aanvaarding is elke verklaring of andere gedraging van de bestemmeling van het aanbod die uitdrukt dat hij ermee instemt, zonder aanvullingen, beperkingen of andere wijzigingen van essenti"},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-91366592756776a31ef5f02b","quote":"Dergelijke aanvullingen, beperkingen of andere wijzigingen gelden als afwijzing van het oorspronkelijke aanbod en desgevallend als een nieuw aanbod."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-91366592756776a31ef5f02b","quote":"Tenzij anders voortvloeit uit de wet, gebruiken of concrete omstandigheden, kan een aanvaarding niet worden afgeleid uit stilzwijgen."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-91366592756776a31ef5f02b","quote":"De intrekking van de aanvaarding is mogelijk zolang deze de aanbieder niet heeft bereikt."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-9e8daef4a6c2f72484f2319b","quote":"Het contract komt tot stand op het ogenblik en op de plaats waar de aanvaarding de aanbieder bereikt in de zin van artikel 1.5."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-9e8daef4a6c2f72484f2319b","quote":"Bij een langs elektronische weg gesloten contract wordt, tenzij partijen anders zijn overeengekomen, deze plaats vermoed de woonplaats van de aanbieder te zijn."},{"id":"e7","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"The offeree (recipient of an offer, for example a customer receiving a quote) and the offeror.","evidenceIds":["e1","e5"]},"action":{"text":"Acceptance is any statement or other conduct of the offeree expressing agreement with the offer without additions, limitations or other changes to its essential or substantial elements; the contract is formed when and where the acceptance reaches the offeror.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Additions, limitations or other changes count as a rejection of the original offer and, where applicable, as a new offer.","evidenceIds":["e2"]},{"text":"For a contract concluded electronically, the place of formation is presumed to be the offeror's domicile unless the parties agreed otherwise.","evidenceIds":["e6"]}],"exceptions":[{"text":"Acceptance cannot be inferred from silence, unless the law, usage or the concrete circumstances provide otherwise.","evidenceIds":["e3"]}],"timing":[{"text":"The acceptance may be withdrawn as long as it has not reached the offeror.","evidenceIds":["e4"]}],"limitations":["Research package rq-f337ceaaaffb7fab18194fb88a8305bc (civil-code-book-5-obligations-2022). Assigned passages p-91366592756776a31ef5f02b, p-9e8daef4a6c2f72484f2319b.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). The extracted text replaces accented characters and the section sign with a replacement character, so some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","9 December 2026 follow-up: Book 1 art. 1.5 says a notification reaches its addressee when the addressee takes notice of it or could reasonably have done so, for electronic means only if the addressee accepted them in advance (lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06).","For Flie: a quote or work order should not be shown as accepted because the customer did not react; a customer's acceptance with changes is a new proposal the office must confirm. Flie records the acceptance and when it was received, not whether a contract exists.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7","e8","e9"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f

- inputSha256: `700bbd919b0a3c4017ae05430cd8c50858e0c27561ede1333be4ff7900f5fe4b`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-ca68629469110d8b7ac66a5c (cited), civil-code-book-5-obligations-2022/p-c9e5420f14b3f69486f5b5f0 (cited), civil-code-book-5-obligations-2022/p-442cb7c36cafb6ff66893cd1 (cited), civil-code-book-5-obligations-2022/p-6bb41cecc58406c53f501640 (context), civil-code-book-5-obligations-2022/p-35c0017866e3a265c7b087a1 (context), civil-code-book-5-act-2022-04-28/p-ec68c9bc6829c50e8c130298 (cited), civil-code-book-5-act-2022-04-28/p-56863efe20a13cc8232bd947 (cited), civil-code-book-5-act-2022-04-28/p-da17d9d1102014260475c450 (context), civil-code-book-5-act-2022-04-28/p-dbc8f03bc4d8ba54df75d2dd (context), civil-code-book-5-act-2022-04-28/p-640f08cb1879c71abcc28e49 (cited), civil-code-book-5-act-2022-04-28/p-8ca75b688e654e333399f120 (context), civil-code-book-5-act-2022-04-28/p-29fe2eee1fb6f43e4ffc9925 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f","kind":"obligation","title":"Force majeure (Civil Code art. 5.226): force majeure is a non-attributable impossibility for the debtor to perform, judged by the unforeseeable and unavoidable character of the obstacle; permanent impossibility frees the debtor and temporary impossibility suspends performance for its duration; as soon as the debtor knows or should know of a cause of impossibility it must inform the creditor within a reasonable period, failing which it must repair the resulting damage","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c9e5420f14b3f69486f5b5f0","quote":"Er is sprake van overmacht in geval van ontoerekenbare onmogelijkheid voor de schuldenaar om zijn verbintenis na te komen. Hierbij wordt rekening gehouden met het onvoorzienbaar en het onvermijdbaar karakter van het beletsel tot nakoming."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c9e5420f14b3f69486f5b5f0","quote":"De schuldenaar is bevrijd indien de nakoming van de verbintenis blijvend onmogelijk is geworden door de overmacht."},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c9e5420f14b3f69486f5b5f0","quote":"De nakoming van de verbintenis is opgeschort voor de duur van de tijdelijke onmogelijkheid."},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c9e5420f14b3f69486f5b5f0","quote":"Zodra de schuldenaar kennis heeft of behoort te hebben van een oorzaak van onmogelijkheid tot nakoming, dient hij de schuldeiser hiervan binnen een redelijke termijn op de hoogte te brengen."},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-c9e5420f14b3f69486f5b5f0","quote":"Komt de schuldenaar aan deze verplichting te kort, is hij gehouden tot het herstel van de schade die hiervan het gevolg is."},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-ca68629469110d8b7ac66a5c","quote":"De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-442cb7c36cafb6ff66893cd1","quote":"Vanaf dat ogenblik komen de gevolgen van overmacht voor zijn rekening, behoudens anders is overeengekomen en behoudens het geval van artikel 5.267."},{"id":"e8","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-56863efe20a13cc8232bd947","quote":"Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-640f08cb1879c71abcc28e49","quote":"Inwerkingtreding : 1 januari 2023"},{"id":"e10","sourceId":"civil-code-book-5-act-2022-04-28","passageId":"p-ec68c9bc6829c50e8c130298","quote":"De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."}],"actor":{"text":"A debtor (for example a contractor or subcontractor) prevented from performing its obligation.","evidenceIds":["e1","e4"]},"action":{"text":"Inform the creditor within a reasonable period as soon as it knows or should know of a cause of impossibility to perform; failing that, repair the damage that results.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Force majeure requires an impossibility to perform that is not attributable to the debtor; the unforeseeable and unavoidable character of the obstacle is taken into account.","evidenceIds":["e1"]},{"text":"Non-performance is attributable only if the debtor can be blamed for a fault or must answer for it under the law or a legal act (art. 5.225).","evidenceIds":["e6"]}],"exceptions":[{"text":"A debtor already in default (art. 5.227) bears the consequences of force majeure from that moment, unless agreed otherwise and save the case of art. 5.267 (lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb).","evidenceIds":["e7"]}],"timing":[{"text":"Permanent impossibility caused by force majeure frees the debtor.","evidenceIds":["e2"]},{"text":"Temporary impossibility suspends performance for its duration.","evidenceIds":["e3"]},{"text":"The duty to inform arises as soon as the debtor knows or should know of the cause of impossibility, and must be fulfilled within a reasonable period.","evidenceIds":["e4"]}],"limitations":["Research package rq-c4d9cff9b2a53cefc0d895cb8b02227d (civil-code-book-5-obligations-2022). Passages: p-c9e5420f14b3f69486f5b5f0 (art. 5.226), with p-ca68629469110d8b7ac66a5c (art. 5.225) and p-442cb7c36cafb6ff66893cd1 (art. 5.227).","LR5 improvement 2026-12-16: split from the compound record lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b, which two blind Opus initial reviews (run-lr5-opus-w8-8490-b, package lp-8490d0ad5fbe3feae19c4767) found joined separate rules with different triggers and consequences; this record states art. 5.226 (force majeure and the duty to inform); the default rule of art. 5.227 with its art. 5.267 exception is in lk-933db9f0-6ab3-42f5-bbf5-804426f3a2fb. Quotations re-checked against the archived text. The original keeps its text and history.","Source: Justel consolidated Dutch text of Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022; header: in force 1 January 2023, text updated to 1 July 2024). The extraction replaces the section sign, the degree sign and some accented letters with a replacement character, so some quotes stop before them. Not the Official Gazette text.","Currency checked on 16 December 2026: the archived Act of 22 July 2026 (civil-code-book-7-act-2026, arts. 5 to 9, p-83f27e940685b403569b150e to p-3ea282754549fc1e246f7924) amends Book 5 only in arts. 5.11, 5.74, 5.80, 5.89 and 5.160; the Book 5 articles cited here are not amended by it. Any other amendment after 1 July 2024 is unknown (not archived).","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","For an obligation of result, the debtor's fault is presumed if the result is not reached, unless force majeure is shown; for an obligation of means the creditor must prove the fault (art. 5.72, p-89cd8eee66d8e67c2e4c631a). Whether bad weather, supply shortages or other site events are force majeure is a question of fact not answered by the text; contract clauses (and, for public works, the general implementing rules) may regulate delay and suspension differently.","For Flie: when a work order or site is stopped, the office could record the cause, the date it became known and the date the client was informed, and Flie could remind the office to inform the client. Flie must not label an event force majeure.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b","evidenceIds":["e1","e4"],"note":"Atomic successor: art. 5.226 (force majeure and the duty to inform)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8","e9","e10"],"note":"Book 5 of the Civil Code has applied since 1 January 2023, to legal acts and facts after its entry into force (Act of 28 April 2022, arts. 64 and 65), and the cited articles show no later amendment in the archived text. Unless the parties agreed otherwise, the old rules still govern the future effects of earlier acts and facts. The old Civil Code or case law may have had a similar rule before; that was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### breyne-royal-decree-1971 p-b8b8036ab7b68bba8070ad1e (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6)

```text
Art. 2. § 1. De oplevering van een werk ingevolge een in artikel 1 van dezelfde wet bedoelde overeenkomst, moet aan de volgende minimumvoorwaarden beantwoorden.
Zowel de voorlopige als de eindoplevering van de werken wordt slechts bewezen door een schriftelijke en tegensprekelijk tussen partijen opgemaakte akte.
De weigering om tot de oplevering over te gaan wordt samen met de redenen waarop zij steunt ter kennis van de verkoper of aannemer gebracht bij een ter post aangetekende brief.
§ 2. (De bewoning of het in gebruik nemen van het gebouw of van de verbouwde of uitgebreide gedeelten ervan, geldt echter als vermoeden dat de koper of opdrachtgever stilzwijgend de voorlopige oplevering aanvaardt, behoudens tegenbewijs.) <KB 1993-09-21/33, art. 5, 002; Inwerkingtreding : 01-10-1993>
De koper of de opdrachtgever wordt vermoed de werken voorlopig of definitief, naargelang van het geval, te aanvaarden, indien hij het geschreven verzoek van de verkoper of aannemer, de oplevering op een gestelde datum te doen, zonder gevolg heeft gelaten en indien hij binnen vijftien dagen nadat hij door de verkoper of aannemer daartoe bij deurwaarders-exploot werd aangemaand, op de daarin gestelde datum, voor de oplevering niet verschenen is. Deze bepaling is niet van toepassing op de oplevering van gemeenschappelijke gedeelten van een gebouw.
§ 3. De verkoper of de aannemer die eigenaar blijft van een gedeelte van het gebouw dat hij oplevert, bij de oplevering van de gemeenschappelijke gedeelten geen der aan de mede-eigendom verbonden rechten uit.
Indien voor de geldigheid van de voorlopige oplevering of van de eindoplevering van gemeenschappelijke gedeelten, de aanwezigheid van een van de mede-eigenaars is vereist en deze verzuimt te verschijnen binnen de redelijke termijn die de verkoper of aannemer hem bij deurwaardersexploot heeft gesteld, beslist, wat hem betreft, de rechtbank over de oplevering.
```

### breyne-royal-decree-1971 p-78828b49887d5a6ae1fe3779 (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 3. Het bedrag van de zekerheidstelling of borgtocht, bedoeld in artikel 12, eerste lid, van dezelfde wet, beloopt 5 pct. van de prijs van het gebouw, zo nodig afgerond naar het hoger liggend duizendtal.
De borgtocht wordt gesteld bij de Deposito- en Consignatiekas, hetzij in speciën, hetzij in publieke fondsen, hetzij in de vorm van een solidaire borgtocht, overeenkomstig het koninklijk besluit van 11 maart 1926 houdende toelating voor de ondernemers, de vergunningshouders en de aannemers van werken van algemeen nut om, door bemiddeling der daartoe aangenomen vennootschappen, gebruik te maken van een gezamenlijke en solidaire waarborg, hetzij in de vorm van een globale borgtocht, overeenkomstig het ministerieel besluit van 23 januari 1937 betreffende de globale borgstelling.
Binnen de dertig dagen na de ondertekening van de overeenkomst, moet de verkoper of de aannemer aan de koper of aan de opdrachtgever een door de Deposito- en Consignatiekas ondertekend bewijs voorleggen van de bedoelde zekerheidstelling.
(Wanneer de overeenkomst onder een opschortende voorwaarde is gesloten, begint de termijn van dertig dagen te lopen vanaf de dag waarop de verkoper of de aannemer kennis heeft van het vervuld zijn van die voorwaarde.) <KB 1993-09-21/33, art. 6, 002; Inwerkingtreding : 01-10-1993>
Bij vertraging in de uitvoering of bij volledige of gedeeltelijke niet-uitvoering van de overeenkomst, te wijten aan de verkoper of aan de aannemer, mag de koper of de opdrachtgever op het bedrag van de borgtocht de sommen voorafnemen die hem toekomen wegens het geleden nadeel.
De borgtocht wordt per helften vrijgemaakt, de eerste helft bij de voorlopige oplevering, de tweede helft bij de eindoplevering, overeenkomstig de in volgende alinea bepaalde modaliteiten.
Binnen de vijftien dagen na de aanvraag, die tot hem werd gericht door de verkoper of de aannemer, en onverminderd het vierde lid van dit artikel, zal de koper of de opdrachtgever aan de Deposito- en Consignatiekas opheffing verleden voor de eerste of de tweede helft van de borgtocht, naargelang van het geval. Na het verstrijken van deze termijn van vijftien dagen, heeft de verkoper of de aannemer, als vergoeding verschuldigd door de koper of de opdrachtgever, recht op een intrest, tegen de wettelijke rentevoet, op het bedrag van de borgtocht waarvoor geen opheffing werd verleend.
```

### breyne-royal-decree-1971 p-89b0b75e0ddd2891abf04dc4 (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 4.(De waarborg van voltooiing bedoeld in artikel 12, tweede lid, van dezelfde wet, wordt verstrekt bij wege van een hoofdelijke borgstelling waarbij een kredietinstelling als bedoeld in de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen, of een hypotheekonderneming als bedoeld in de wet van 4 augustus 1992 op het hypothecair krediet [1 of een verzekeringsonderneming die voldoet, naar gelang van het geval, aan de voorschriften van de artikelen 3 en 64 van de wet van 9 juli 1975 betreffende de controle der verzekeringsondernemingen,]1, zich ertoe verbindt, bij ingebreke blijven van de verkoper of de aannemer, aan de koper of de opdrachtgever de sommen te betalen die nodig zijn voor de voltooiing van het huis of van het gebouw waarvan het appartement deel uitmaakt of, in het desbetreffende geval, van de verbouwings- of de uitbreidingswerken.) <KB 1993-09-21/33, art. 7, 002; Inwerkingtreding : 01-10-1993>
De notaris vermeldt in de verkoopakte de overeenkomst waarbij de borgtocht werd verleend en voegt een afschrift van die overeenkomst bij de verkoopakte.
De aannemer levert aan de opdrachtgever een bewijsschrift van de borg, binnen dertig dagen na de aannemingsovereenkomst. (Wanneer de aannemingsovereenkomst onder een opschortende voorwaarde is gesloten, begint de termijn van dertig dagen te lopen vanaf de dag waarop de aannemer kennis heeft van het vervuld zijn van die voorwaarde.) <KB 1993-09-21/33, art. 8, 002; Inwerkingtreding : 01-10-1993>
De verbintenis van de borg eindigt bij de voorlopige oplevering der werken.
----------
(1)<KB 2012-09-21/04, art. 1, 004; Inwerkingtreding : 28-09-2012>
```

### breyne-act-1971 p-fa24d4c06202abc861badcef (context by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 11. De overeenkomst mag geen beding van wederinkoop inhouden.
```

### breyne-act-1971 p-2a6a66654b2fb17346c311c4 (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 12. Wanneer de verkoper of de aannemer, wat de aard en de omvang van de hem opgedragen werken betreft, voldoet aan de eisen van (de wet van 20 maart 1991) houdende erkenning der aannemers, is hij verplicht zekerheid te stellen, waarvan de Koning het bedrag bepaalt, alsmede de wijze waarop ze wordt gedeponeerd en bevrijd. <W 1993-05-03/36, art. 5, 002; Inwerkingtreding : 01-10-1993>
Wanneer de verkoper of de aannemer aan de eisen van (de wet van 20 maart 1991), zoals bepaald in voorgaande alinea, niet voldoet, is hij ertoe gehouden te waarborgen hetzij de voltooiing (van het huis of van het appartement, of in het desbetreffende geval, van de verbouwing of de uitbreiding,) hetzij, bij ontbinding van het contract wegens niet-voltooiing, de terugbetaling van de gestorte bedragen. <W 1993-05-03/36, art. 5, 002; Inwerkingtreding : 01-10-1993>
De Koning bepaalt de aard van de waarborg en de voorwaarden waaronder deze wordt verleend, alsook de wijze waarop de koper of de opdrachtgever daarvan wordt ingelicht. Deze hebben op die waarborg een voorrecht, dat rang neemt onmiddellijk na het voorrecht voorzien in artikel 27, 5�, van de hypotheekwet.
```

### breyne-act-1971 p-73e1f26d0f74ff0a6fa278f1 (context by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 13. Elk beding dat strijdig is met de artikelen 3 tot 6 en 8 tot 11, alsmede met de koninklijke besluiten genomen in uitvoering van artikel 8, alinea 2, wordt voor niet geschreven gehouden.
De niet-nakoming van de bepalingen van artikel 7, van artikel 12 of van de koninklijke besluiten genomen in uitvoering van deze artikelen, heeft de nietigheid van de overeenkomst ofwel de nietigheid van het met de wet strijdige beding tot gevolg.
De ene of de andere nietigheid kan naar keuze door de verkrijger of de opdrachtgever, in de zin van artikel 1, en alleen door hen, worden aangevoerd v��r het verlijden van de authentieke akte of, indien het een aannemingsovereenkomst betreft, v��r de voorlopige oplevering bedoeld in artikel 9.
(De authentieke akte moet vermelden dat alle voorschriften van de artikelen 7 en 12 van deze wet nageleefd werden.) <W 1993-05-03/36, art. 6, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-18143fe42df5f27ac2187dfc (context by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Tekst
```

### breyne-act-1971 p-6a3d7c7fdb10138a76c7fa19 (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Artikel 1. Deze wet is toepasselijk op iedere overeenkomst tot eigendomsovergang van een te bouwen of in aanbouw zijnde huis of appartement, alsmede op iedere overeenkomst waarbij de verbintenis wordt aangegaan om een zodanig onroerend goed te bouwen, te doen bouwen of te verschaffen, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van het gebouw een of meer stortingen te doen.
(Deze wet is ook van toepassing op iedere overeenkomst tot eigendomsovergang waarbij de verbintenis wordt aangegaan een huis of appartement, bestemd tot huisvesting of tot beroepsdoeleinden en huisvestig, te verbouwen of uit te breiden waarbij de totale prijs van de verbouwings- of uitbreidingswerken hoger is dan het minimumbedrag waarvan de berekeningsmodaliteiten zullen bepaald worden door de Koning en de koper of opdrachtgever volgens de overeenkomst verplicht is v��r de voltooiing van deze werken ��n of meer stortingen te doen.) <W 1993-05-03/36, art. 1, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-c3743f1c103f2d0f3757c0c3 (cited by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 2. Deze wet is niet toepasselijk op de overeenkomsten aangegaan door :
1� (de regionale Huisvestings- en Landmaatschappijen en hun erkende maatschappijen;) <W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>
2� de gemeenten en de intercommunale verenigingen;
3� een verkrijger of een opdrachtgever wiens geregelde werkzaamheid erin bestaat huizen of appartementen op te richten of te laten oprichten om ze onder bezwarende titel te vervreemden; iedere overeenkomst door deze verkrijger of opdrachtgever aangegaan, wordt geacht afgesloten te zijn in het kader van zijn geregelde werkzaamheid.
(Deze wet is evenmin van toepassing op overeenkomsten die een studieopdracht tot voorwerp hebben met betrekking tot werken vermeld in artikel 1 op voorwaarde dat de overeenkomst een beschrijving omvat van de werken waarop de opdracht betrekking heeft en een opgave van de behoeftenstudie van de verkrijger of opdrachtgever. De kostprijs van de studieopdracht mag bovendien niet meer bedragen dan 2 % van de voorziene bouwkost en de verkrijger of opdrachtgever dient steeds een bedenktijd van minstens zeven dagen te worden gewaarborgd vooraleer de overeenkomst definitief van kracht kan worden.) <W 1993-05-03/36, art. 2, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-35878eea666dbbce4cb2c91c (context by lk-ce1615a0-f466-469d-839b-30adad4454af, lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 3. De overeenkomsten bedoeld in artikel 1 vallen onder de bepalingen van het Burgerlijk Wetboek betreffende de koop of de huur van werk en van diensten ingevolge bestekken en aannemingen, behoudens de afwijkingen bij deze wet bepaald.
```

### breyne-royal-decree-1971 p-6773ce067ac301f9c31860bc (context by lk-d327f658-515f-40f3-8f82-f7eba75946a6)

```text
Artikel 1. § 1. (De overeenkomsten bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, vermelden benevens de totale prijs de daarin begrepen prijs van het terrein.
Voor de toepassing van dit besluit wordt als prijs van het gebouw beschouwd :
a) in de gevallen bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 : de totale prijs verminderd met de prijs van het terrein;
b) in de gevallen bedoeld in artikel 1, tweede lid, van deze wet : de totale prijs van de verbouwings- of uitbreidingswerken.) <KB 1993-09-21/33, art. 2, 002; Inwerkingtreding : 01-10-1993>
De prijs van het gebouw is ten hoogste voor 80 pct. vatbaar voor herziening omwille van de schommelingen van de lonen en daarop betrekking hebbende sociale lasten, en omwille van de schommelingen van de prijs van de in het bouwwerk gebruikte of verwerkte materialen, grondstoffen of produkten.
§ 2. Voor de toepassing van de in dit artikel bedoelde herziening wordt rekening gehouden met de laatste schommelingen van de lonen, sociale lasten, materialen, grondstoffen en produkten, opgenomen vooraleer de werken waarop de gevraagde gedeeltelijke betaling betrekking heeft, aangevat werden.
§ 3. De herziening omwille van de schommelingen van de lonen en van de sociale lasten mag ten hoogste op een gedeelte dat 50 pct. van de prijs van het gebouw niet overschrijdt, berekend worden.
§ 4. Voor de toepassing van dit artikel worden verstaan:
1° onder schommelingen van de lonen en sociale lasten, de schommelingen gebaseerd op het gemiddeld uurloon, gevormd door het gemiddelde van de lonen der geschoolde werklieden, geoefende werklieden en handlangers, zoals die door het Nationaal Paritair Comité van de bouwbedrijf vastgesteld zijn voor de categorie die overeenstemt met de plaats waar de bouwplaats van de aanneming gelegen is. De lonen worden verhoogd met het door (het Ministerie van Verkeer en Infrastructuur) aangenomen totaal percentage van de sociale lasten en verzekeringen; <KB 1993-09-21/33, art. 3, 002; Inwerkingtreding : 01-10-1993>
2° onder schommelingen van de prijzen der materialen, grondstoffen of produkten, de schommelingen gebaseerd op het maandelijks indexcijfer, berekend op basis van een jaarlijks verbruik van de voornaamste materialen en grondstoffen door het bouwbedrijf op de binnenlandse markt. Dit indexcijfer is bepaald door de Commissie van de prijslijst der bouwmaterialen, dit zetelt in het Ministerie van Economische Zaken.
(§ 5. De in het contract overeengekomen totale prijs van de verbouwings- of uitbreidingswerken bedoeld in artikel 1, tweede lid, van de wet van 9 juli 1971, moet ten minste 80 % bedragen van de verkoopprijs van het onroerend goed waarvan de eigendom wordt overgedragen en moet hoger zijn dan (18.600 EUR).) <KB 1993-09-21/33, art. 4, 002; Inwerkingtreding : 01-10-1993> <KB 2000-07-20/56, art. 12, 003; Inwerkingtreding : 01-01-2002>
```

### breyne-royal-decree-1971 p-fffe1ce6deb50b0dcffc19b5 (context by lk-d327f658-515f-40f3-8f82-f7eba75946a6, lk-f6a3f0f8-e23f-4a0a-8f0b-7f3e02fbe8c8)

```text
Art. 5. Het koninklijk besluit van 1 juli 1969 waarbij de bescherming van diegenen die volkswoningen of daarmee gelijkgestelde woningen verkrijgen of bouwen wordt geregeld, wordt opgeheven.
```

### breyne-royal-decree-1971 p-3b139e47e12f4d02ff2a0565 (cited by lk-d327f658-515f-40f3-8f82-f7eba75946a6)

```text
Art. 6. Dit besluit treedt samen met de wet van 9 juli 1971 in werking op 1 januari 1972.
```

### breyne-royal-decree-1971 p-1160e2fd644a56b26da58294 (context by lk-d327f658-515f-40f3-8f82-f7eba75946a6)

```text
Aanhef
Gelet op de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, inzonderheid op de artikelen 7, 8 en 12;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Minister van Justitie en van Onze Minister van het Gezin en van de Huisvesting,
```

### chamber-doc-56-0743-009 p-a417bdef8d33488fc6d0677a (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
plaats die het contract aanwijst. Indien geen plaats is le contrat. Si aucun lieu n’est désigné, les biens sont
aangewezen, worden de goederen teruggegeven op de restitués au lieu où ils se trouvent.
plaats waar zij zich bevinden.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 0743/009 55
Afdeling 7. Samenwerking Section 7. Coopération
```

### chamber-doc-56-0743-009 p-aa6b7e4de54aba3e42907e41 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.28. Meerdere opdrachtnemers Art. 7.4.28. Pluralité de prestataires
Indien meerdere opdrachtnemers aangesteld zijn Si plusieurs prestataires ont été désignés pour l’exé-
voor de uitvoering van een opdracht, die elk door een cution d’un service, liés chacun par un contrat distinct
afzonderlijk contract verbonden zijn met de opdracht- avec le client, chacun d’eux est tenu de coopérer avec
gever, is ieder van hen verplicht om samen te werken les autres prestataires.
met de andere opdrachtnemers.
Afdeling 8. Sancties Section 8. Sanctions
```

### chamber-doc-56-0743-009 p-12cb3c944c29113b672ffc58 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.29. Sancties Art. 7.4.29. Sanctions
Als de opdrachtnemer zijn verbintenissen op een toe- En cas d’inexécution imputable au prestataire de ses
rekenbare wijze niet nakomt, beschikt de opdrachtgever obligations, le client dispose des sanctions énumérées
over de sancties bepaald in artikel 5.83. à l’article 5.83.
De opdrachtgever kan zich niet beroepen op de nie- Le client ne peut se prévaloir de la nullité du contrat
tigheid van het dienstencontract wegens dwaling die de service en raison d’une erreur découlant d’un défaut
voortvloeit uit een conformiteitsgebrek van de opdracht de conformité du service ou d’une prétention juridique
of uit een juridische aanspraak van een derde op de d’un tiers sur le service.
opdracht.
Hoofdstuk 4. Hulppersonen Chapitre 4. Auxiliaires
```

### chamber-doc-56-0743-009 p-a8d3232ca95d75af443a0406 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.12. Opsomming Art. 7.4.12. Énumération
```

### chamber-doc-56-0743-009 p-420178528f5630678d42320a (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
§ 1. De opdrachtnemer heeft de verbintenis: § 1er. Le prestataire a l’obligation:
1° de opdracht conform uit te voeren en te leveren 1° de procéder à l’exécution conforme et à la délivrance
en, desgevallend, de goederen te bewaren die de op- du service et, le cas échéant, de garder les biens dont
drachtgever hem in dat kader toevertrouwt; le client lui confie la garde dans ce cadre;
2° de eigendom van een goed over te dragen wan- 2° de transférer la propriété d’un bien, lorsque cela
neer dit voortvloeit uit de aard of de strekking van het résulte de la nature ou de la portée du contrat de service;
dienstencontract;
3° in te staan voor de gevallen van uitwinning door 3° de répondre des cas d’éviction de son fait personnel
zijn eigen daad en door daden van derden die hem et du fait des tiers qui lui est imputable;
toerekenbaar zijn;
4° de opdrachtgever informatie te verschaffen over de 4° d’informer le client de l’exécution du service et
uitvoering van de opdracht en hem op het ogenblik van de lui restituer, au moment de la délivrance du service,
levering van de opdracht de goederen terug te geven les biens que le prestataire a reçus dans le cadre de
die de opdrachtnemer in het kader van de uitvoering l’exécution du service; et
van de opdracht ontvangen heeft; en
5° met de andere opdrachtnemers bedoeld in arti- 5° de coopérer avec les autres prestataires visés à
kel 7.4.28 samen te werken. l’article 7.4.28.
```

### chamber-doc-56-0743-009 p-a8e0d8c716333f2884bd865a (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
§ 2. De opdrachtnemer neemt binnen de grenzen van § 2. Le prestataire prend dans les limites de son
zijn opdracht de veiligheidsmaatregelen die de wet, de service les mesures de sécurité que la loi, la bonne foi
goede trouw en de gebruiken vereisen. et les usages requièrent.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
50 DOC 56 0743/009
```

### civil-code-book-7-act-2026 p-25bd8f202062072942145d90 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.27. Begrip en draagwijdte
§ 1. De opdrachtnemer verschaft de opdrachtgever informatie over de moeilijkheden die zich bij de uitvoering van de opdracht voordoen.
Bij de levering verschaft de opdrachtnemer de opdrachtgever informatie over de wijze waarop hij de opdracht heeft uitgevoerd. In voorkomend geval legt de opdrachtnemer verantwoording af met betrekking tot de bedragen die hij heeft beheerd en geeft hij het saldo ervan aan de opdrachtgever terug.
§ 2. Bij de levering geeft de opdrachtnemer aan de opdrachtgever terug:
1° de goederen die de opdrachtgever hem in bewaring heeft gegeven;
2° de andere goederen die hij voor rekening van de opdrachtgever ontvangen heeft; en
3° de vruchten en opbrengsten die deze goederen hebben voortgebracht.
De opdrachtnemer geeft de goederen aan de opdrachtgever terug in de staat waarin hij ze heeft ontvangen, onder voorbehoud van de beschadigingen ten gevolge van ouderdom en normaal gebruik van het goed, indien dit laatste is toegestaan, en onder voorbehoud van de wijzigingen die zijn overeengekomen in het contract.
Indien, gelet op de aard van de goederen, redelijkerwijs niet kan worden verwacht dat de opdrachtnemer dezelfde goederen teruggeeft, geeft hij goederen van dezelfde soort en in dezelfde staat terug als die waarin hij ze heeft ontvangen.
De opdrachtnemer geeft de goederen terug op de plaats die het contract aanwijst. Indien geen plaats is aangewezen, worden de goederen teruggegeven op de plaats waar zij zich bevinden.
Afdeling 7. Samenwerking
```

### civil-code-book-7-act-2026 p-e755598e135028d7576bcaf1 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.28. Meerdere opdrachtnemers
Indien meerdere opdrachtnemers aangesteld zijn voor de uitvoering van een opdracht, die elk door een afzonderlijk contract verbonden zijn met de opdrachtgever, is ieder van hen verplicht om samen te werken met de andere opdrachtnemers.
Afdeling 8. Sancties
```

### civil-code-book-7-act-2026 p-833684110a2fe32f64f4dae6 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.29. Sancties
Als de opdrachtnemer zijn verbintenissen op een toerekenbare wijze niet nakomt, beschikt de opdrachtgever over de sancties bepaald in artikel 5.83.
De opdrachtgever kan zich niet beroepen op de nietigheid van het dienstencontract wegens dwaling die voortvloeit uit een conformiteitsgebrek van de opdracht of uit een juridische aanspraak van een derde op de opdracht.
Hoofdstuk 4. Hulppersonen
```

### civil-code-book-7-act-2026 p-0443f70364f6878059e7767b (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.11. Sancties
Als de opdrachtgever zijn verbintenissen op een toerekenbare wijze niet nakomt, beschikt de opdrachtnemer over de sancties opgesomd in artikel 5.83.
Hoofdstuk 3. Verbintenissen van de opdrachtnemer
Afdeling 1. Algemene bepalingen
```

### civil-code-book-7-act-2026 p-6172bf4061593befbdc45de4 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.12. Opsomming
§ 1. De opdrachtnemer heeft de verbintenis:
1° de opdracht conform uit te voeren en te leveren en, desgevallend, de goederen te bewaren die de opdrachtgever hem in dat kader toevertrouwt;
2° de eigendom van een goed over te dragen wanneer dit voortvloeit uit de aard of de strekking van het dienstencontract;
3° in te staan voor de gevallen van uitwinning door zijn eigen daad en door daden van derden die hem toerekenbaar zijn;
4° de opdrachtgever informatie te verschaffen over de uitvoering van de opdracht en hem op het ogenblik van levering van de opdracht de goederen terug te geven die de opdrachtnemer in het kader van de uitvoering van de opdracht ontvangen heeft; en
5° met de andere opdrachtnemers bedoeld in artikel 7.4.28 samen te werken.
§ 2. De opdrachtnemer neemt binnen de grenzen van zijn opdracht de veiligheidsmaatregelen die de wet, de goede trouw en de gebruiken vereisen.
§ 3. De opdrachtnemer vermijdt belangenconflicten wanneer de wet, het gebruik, het contract of de goede trouw dit vereisen.
```

### civil-code-book-7-act-2026 p-febefbfdec5dc1db373c03b3 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e)

```text
Art. 7.4.13. Matiging van schadeherstel bij dienstencontract ten kosteloze titel
Bij een dienstencontract ten kosteloze titel kan de rechter het herstel van de schade die door de nalatigheid van de opdrachtnemer is veroorzaakt, matigen, tenzij het contract hoofdzakelijk in het belang van de opdrachtnemer gesloten werd.
Afdeling 2. Conforme uitvoering en levering
Onderafdeling 1. Inleidende bepaling
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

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

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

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

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39, lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0491741b-9ebf-4562-87d6-3c7b56569a4e, lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2, lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### chamber-doc-56-0743-009 p-7cc96514e6d5857ae05d890f (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
DOC 56 0743/009 47
opdrachtnemer, indien die instructies onaangepast of le prestataire peut refuser de les suivre ou, s’il accepte
manifest onredelijk zijn, de uitvoering ervan weigeren de s’y conformer, émet préalablement des réserves.
of, indien hij instemt met de uitvoering ervan, maakt hij
voorafgaandelijk voorbehoud.
Hoofdstuk 2. Verbintenissen van de opdrachtgever Chapitre 2. Obligations du client
```

### chamber-doc-56-0743-009 p-458231c074e0647b6ca5184c (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.6. Opsomming Art. 7.4.6. Énumération
De opdrachtgever heeft de verbintenis: Le client a l’obligation:
1° de prijs en de kosten te betalen; 1° de payer le prix et les frais;
2° de afgewerkte opdracht te aanvaarden en in ont- 2° d’agréer et de retirer le service achevé; et
vangst te nemen; en
3° de werkzaamheden van de verschillende opdracht- 3° de coordonner les activités des différents pres-
nemers die desgevallend bij de uitvoering van de opdracht tataires susceptibles d’intervenir dans l’exécution du
betrokken zijn en waarmee hij heeft gecontracteerd, te service et avec lesquels il a contracté.
coördineren.
```

### chamber-doc-56-0743-009 p-afa3043d114efbc3140dbdf8 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.7. Prijs en kosten Art. 7.4.7. Prix et frais
```

### chamber-doc-56-0743-009 p-4e602bf6efe11620b503776e (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
§ 2. Als de opdracht de overhandiging veronderstelt § 2. Lorsque le service comprend la remise d’un bien
van een goed dat het resultaat is van de opdracht, neemt résultant du service, le client le retire aux lieu et temps
de opdrachtgever het in ontvangst op de plaats en het de l’agréation.
tijdstip van aanvaarding.
```

### chamber-doc-56-0743-009 p-eb6846d801c452e92200c6d6 (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.10. Coördinatie Art. 7.4.10. Coordination
Wanneer in de uitvoering van de opdracht meerdere Lorsque plusieurs prestataires interviennent dans
opdrachtnemers tussenkomen die elk met de opdracht- l’exécution du service, chacun étant lié au client par
gever door een afzonderlijk contract verbonden zijn, un contrat distinct, ce dernier veille à leur coordination.
verzorgt de opdrachtgever hun coördinatie.
```

### chamber-doc-56-0743-009 p-f535f62ec1ab08894ef26bf6 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.11. Sancties Art. 7.4.11. Sanctions
Als de opdrachtgever zijn verbintenissen op een toe- En cas d’inexécution imputable au client de ses obli-
rekenbare wijze niet nakomt, beschikt de opdrachtnemer gations, le prestataire dispose des sanctions énumérées
over de sancties opgesomd in artikel 5.83. à l’article 5.83.
Hoofdstuk 3. Verbintenissen van de opdrachtnemer Chapitre 3. Obligations du prestataire
Afdeling 1. Algemene bepalingen Section 1re. Dispositions générales
```

### civil-code-book-7-act-2026 p-ac0fff023dfebb2d68499136 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
Art. 7.4.9. Aanvaarding en inontvangstname
§ 1. De opdrachtgever aanvaardt de afgewerkte opdracht op de plaats en het tijdstip van levering.
De aanvaarding kan uitdrukkelijk of stilzwijgend gebeuren, op voorwaarde dat zij vaststaat. De opdrachtnemer kan een uitdrukkelijke aanvaarding eisen.
Wanneer de opdracht niet tijdig afgewerkt of niet conform is, weigert de opdrachtgever de opdracht te aanvaarden of aanvaardt hij de opdracht al dan niet met formulering van een of meerdere voorbehouden.
De aanvaarding van de opdracht zonder voorbehoud houdt de bevestiging in door de opdrachtgever dat de opdracht tijdig is geleverd en vrij is van enig conformiteitsgebrek dat na een aandachtig onderzoek door een voorzichtige en redelijke opdrachtgever in dezelfde omstandigheden aan het licht kan komen.
§ 2. Als de opdracht de overhandiging veronderstelt van een goed dat het resultaat is van de opdracht, neemt de opdrachtgever het in ontvangst op de plaats en het tijdstip van aanvaarding.
```

### civil-code-book-7-act-2026 p-2f2baf6797b904e582cf5e5f (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d)

```text
Art. 7.4.10. Coördinatie
Wanneer in de uitvoering van de opdracht meerdere opdrachtnemers tussenkomen die elk met de opdrachtgever door een afzonderlijk contract verbonden zijn, verzorgt de opdrachtgever hun coördinatie.
```

### civil-code-book-7-act-2026 p-b59a146b41a7da63a795622a (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
Art. 7.4.5. Samenwerkingsverbintenis
De opdrachtgever en de opdrachtnemer zijn, naargelang de aard en strekking van het contract, met het oog op de uitvoering van de opdracht tot wederzijdse samenwerking verplicht.
In het bijzonder stelt de opdrachtgever de opdrachtnemer de instructies en inlichtingen, evenals de vergunningen en machtigingen ter beschikking die de opdrachtnemer redelijkerwijze kan verwachten van de opdrachtgever en die noodzakelijk zijn voor de uitvoering van de opdracht.
Evenzo verschaft de opdrachtnemer de opdrachtgever alle inlichtingen over de uitvoering van de opdracht die de opdrachtgever redelijkerwijze kan verwachten. De opdrachtnemer verschaft de opdrachtgever de mogelijkheid om na te gaan of hij de opdracht conform het contract uitvoert. Met inachtneming van zijn onafhankelijkheid volgt de opdrachtnemer de instructies van de opdrachtgever als bedoeld in het tweede lid. Niettemin kan de opdrachtnemer, indien die instructies onaangepast of manifest onredelijk zijn, de uitvoering ervan weigeren of, indien hij instemt met de uitvoering ervan, maakt hij voorafgaandelijk voorbehoud.
Hoofdstuk 2. Verbintenissen van de opdrachtgever
```

### civil-code-book-7-act-2026 p-6477e2a43209710a6092a647 (cited by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
Art. 7.4.6. Opsomming
De opdrachtgever heeft de verbintenis:
1° de prijs en de kosten te betalen;
2° de afgewerkte opdracht te aanvaarden en in ontvangst te nemen; en
3° de werkzaamheden van de verschillende opdrachtnemers die desgevallend bij de uitvoering van de opdracht betrokken zijn en waarmee hij heeft gecontracteerd, te coördineren.
```

### civil-code-book-7-act-2026 p-dae21a6032876b4d0bbc7922 (context by lk-1099d080-3088-49ea-9b79-ecd0c4d28f8d, lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
Art. 7.4.7. Prijs en kosten
§ 1. Bij een dienstencontract onder bezwarende titel moet de opdrachtgever de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen.
De prijs wordt vermoed de kosten te omvatten voor de uitvoering van de opdracht, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
§ 2. Bij een dienstencontract ten kosteloze titel, vergoedt de opdrachtgever aan de opdrachtnemer de uitgaven en kosten die de opdrachtnemer voor de uitvoering van de opdracht heeft gemaakt, met inbegrip van de kosten verbonden aan de bewaring van een goed dat de opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor de verliezen die de opdrachtnemer door de uitvoering van de opdracht lijdt, voor zover zij niet voortvloeien uit de onvoorzichtigheid van de opdrachtnemer.
```

### chamber-doc-56-0743-009 p-3cf40c9663372467af599606 (context by lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
§ 2. Bij een dienstencontract ten kosteloze titel, ver- § 2. Lorsque le contrat de service est conclu à titre
goedt de opdrachtgever aan de opdrachtnemer de uitga- gratuit, le client rembourse au prestataire les dépenses
ven en kosten die de opdrachtnemer voor de uitvoering et frais que le prestataire a faits pour l’exécution du
van de opdracht heeft gemaakt, met inbegrip van de service, y compris les frais de garde d’un bien que le
kosten verbonden aan de bewaring van een goed dat de client a confié au prestataire.
opdrachtgever aan de opdrachtnemer heeft toevertrouwd.
De opdrachtgever vergoedt de opdrachtnemer ook voor De même, le client indemnise le prestataire des pertes
de verliezen die de opdrachtnemer door de uitvoering que le prestataire a subies à l’occasion de l’exécution
van de opdracht lijdt, voor zover zij niet voortvloeien uit du service, sauf dans la mesure où celles-ci résultent
de onvoorzichtigheid van de opdrachtnemer. de l’imprudence du prestataire.
```

### chamber-doc-56-0743-009 p-0611cef31cc0f304d98c1e22 (cited by lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
Art. 7.4.8. Ongekende omstandigheden Art. 7.4.8. Sujétions imprévues
De opdrachtnemer voert de opdracht voor de over- Le prestataire est tenu d’exécuter le service pour le
eengekomen prijs uit. prix convenu.
Wanneer een forfaitaire prijs werd overeengekomen, Lorsque le prix a été fixé à forfait, le prestataire ne
kan de opdrachtnemer geen enkele verhoging eisen, peut réclamer aucune augmentation, même si le service
zelfs wanneer de opdracht meer werk of meer uitgaven a exigé plus de travail ou de dépenses que ce qui avait
vereist dan hetgeen werd voorzien. été prévu.
Onverminderd de toepassing van artikel 5.74, kan de Toutefois et sans préjudice de l’article 5.74, le presta-
opdrachtnemer evenwel aan de opdrachtgever vragen taire peut demander au client de renégocier le contrat en
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
48 DOC 56 0743/009
om het contract opnieuw te onderhandelen met het oog vue de l’adapter ou d’y mettre fin lorsque les conditions
op de aanpassing of beëindiging ervan indien aan de suivantes sont réunies:
volgende vereisten is voldaan:
1° omstandigheden die bij de contractsluiting al be- 1° des circonstances préexistant à la conclusion du
stonden, maken de uitvoering van het contract door de contrat rendent excessivement onéreuse l’exécution
opdrachtnemer buitensporig bezwarend, dermate dat de du contrat par le prestataire, de sorte qu’on ne puisse
uitvoering ervan redelijkerwijze niet kan worden geëist; raisonnablement l’exiger;
2° die omstandigheden waren bij contractsluiting 2° ces circonstances ne pouvaient raisonnablement
redelijkerwijze niet kenbaar; être connues lors de la conclusion du contrat;
```

### chamber-doc-56-0743-009 p-54b1c222d781d3e7bc10f889 (context by lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
3° die omstandigheden zijn niet aan de opdrachtne- 3° ces circonstances ne sont pas imputables au
mer toerekenbaar; prestataire;
4° de opdrachtnemer heeft dit risico niet voor zijn 4° le prestataire n’a pas assumé ce risque; et
rekening genomen; en
5° noch de wet noch het contract sluiten die moge- 5° ni la loi ni le contrat n’excluent cette possibilité.
lijkheid uit.
De partijen blijven hun verbintenissen nakomen in de Les parties continuent à exécuter leurs obligations
loop van de heronderhandelingen. pendant la durée des renégociations.
Bij afwijzing of mislukking van de heronderhandelingen En cas de refus ou d’échec des renégociations dans
binnen een redelijke termijn, kan de rechter, op verzoek un délai raisonnable, le juge peut, à la demande du
van de opdrachtnemer, ofwel het contract aanpassen prestataire, adapter le contrat afin de le mettre en confor-
om het in overeenstemming te brengen met hetgeen mité avec ce que les parties auraient raisonnablement
de partijen redelijkerwijze zouden zijn overeengekomen convenu au moment de la conclusion du contrat si elles
op het tijdstip van de contractsluiting indien zij met de avaient tenu compte des circonstances préexistantes, ou
daaraan voorafbestaande omstandigheden rekening had- mettre fin au contrat en tout ou en partie à une date qui
den gehouden, ofwel het contract geheel of gedeeltelijk ne peut être antérieure à la demande de renégociation
beëindigen op een datum die niet mag voorafgaan aan et selon des modalités fixées par le juge. L’action est
de vraag tot heronderhandeling en volgens de nadere formée et instruite selon les formes du référé.
regels die de rechter vaststelt. De vordering wordt in-
gesteld en behandeld zoals in kort geding.
```

### civil-code-book-7-act-2026 p-4895c52d1f0b3955bd301a8c (cited by lk-36f658e0-d98a-4754-86e9-33d6b2bf473e)

```text
Art. 7.4.8. Ongekende omstandigheden
De opdrachtnemer voert de opdracht voor de overeengekomen prijs uit.
Wanneer een forfaitaire prijs werd overeengekomen, kan de opdrachtnemer geen enkele verhoging eisen, zelfs wanneer de opdracht meer werk of meer uitgaven vereist dan hetgeen werd voorzien.
Onverminderd de toepassing van artikel 5.74, kan de opdrachtnemer evenwel aan de opdrachtgever vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° omstandigheden die bij de contractsluiting al bestonden, maken de uitvoering van het contract door de opdrachtnemer buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet kan worden geëist;
2° die omstandigheden waren bij de contractsluiting redelijkerwijze niet kenbaar;
3° die omstandigheden zijn niet aan de opdrachtnemer toerekenbaar;
4° de opdrachtnemer heeft dit risico niet voor zijn rekening genomen; en
5° noch de wet noch het contract sluiten die mogelijkheid uit.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van de opdrachtnemer, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij met de daaraan voorafbestaande omstandigheden rekening hadden gehouden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de vraag tot heronderhandeling en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
```

### chamber-doc-56-0743-009 p-50a6e0a84fb957094bd57bc2 (context by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
Art. 7.4.4. Levenslange verbintenis Art. 7.4.4. Engagement à vie
Het dienstencontract dat voor de duur van het profes- Le contrat de service conclu pour la durée de la vie
sionele leven van de opdrachtnemer is gesloten, wordt professionnelle du prestataire est réputé conclu pour
geacht voor onbepaalde duur te zijn gesloten. une durée indéterminée.
Het eerste lid is niet van toepassing op vervoers- L’alinéa 1er ne s’applique pas aux contrats de transport
contracten die door het Belgisch Scheepvaartwetboek qui sont régis par le Code belge de la Navigation.
worden geregeld.
Ondertitel 2. Regels gemeenschappelijk aan diensten- Sous-titre 2. Règles communes aux contrats de service
contracten
Hoofdstuk 1. Wederzijdse verbintenissen van de partijen Chapitre 1er. Obligations réciproques des parties
```

### chamber-doc-56-0743-009 p-57a3fe8359c1eba3a389f1a3 (cited by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
Art. 7.4.5. Samenwerkingsverbintenis Art. 7.4.5. Obligation de collaboration
De opdrachtgever en de opdrachtnemer zijn, naar- Le client et le prestataire sont tenus de coopérer, selon
gelang de aard en strekking van het contract, met oog la nature et la portée du contrat, à la réalisation du service.
op de uitvoering van de opdracht tot wederzijdse sa-
menwerking verplicht.
In het bijzonder stelt de opdrachtgever de opdracht- En particulier, le client fournit au prestataire les ins-
nemer de instructies en inlichtingen, evenals de ver- tructions, informations, permis et autorisations que le
gunningen en machtigingen ter beschikking die de prestataire peut raisonnablement attendre du client et
opdrachtnemer redelijkerwijze kan verwachten van de qui sont nécessaires pour l’exécution du service.
opdrachtgever en die noodzakelijk zijn voor de uitvoering
van de opdracht.
Evenzo verschaft de opdrachtnemer de opdrachtgever De même, le prestataire fournit au client toutes les
alle inlichtingen over de uitvoering van de opdracht die informations relatives à l’exécution du service que le
de opdrachtgever redelijkerwijze kan verwachten. De op- client peut raisonnablement attendre. Le prestataire
drachtnemer verschaft de opdrachtgever de mogelijkheid permet au client de vérifier s’il exécute ses obligations
om na te gaan of hij de opdracht conform het contract conformément au contrat. Dans le respect de son indé-
uitvoert. Met inachtneming van zijn onafhankelijkheid pendance, le prestataire se conforme aux instructions
volgt de opdrachtnemer de instructies van de opdracht- du client visées à l’alinéa 2. Toutefois, si ces instructions
gever als bedoeld in het tweede lid. Niettemin kan de sont inappropriées ou manifestement déraisonnables,
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
```

### civil-code-book-7-act-2026 p-6f7e9b60c62cd93d9307a9e0 (context by lk-845d4ca5-58d9-4eb9-b756-a4511c5afac2)

```text
Art. 7.4.4. Levenslange verbintenis
Het dienstencontract dat voor de duur van het professionele leven van de opdrachtnemer is gesloten, wordt geacht voor onbepaalde duur te zijn gesloten.
Het eerste lid is niet van toepassing op vervoerscontracten die door het Belgisch Scheepvaartwetboek worden geregeld.
Ondertitel 2. Regels gemeenschappelijk aan dienstencontracten
Hoofdstuk 1. Wederzijdse verbintenissen van de partijen
```

### chamber-doc-56-0743-009 p-3bfa828d1ded45cf48625c44 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 7.4.30. Beroep op hulppersonen Art. 7.4.30. Recours aux auxiliaires
De opdrachtnemer kan voor de uitvoering van de op- Le prestataire peut s’adjoindre un auxiliaire pour
dracht beroep doen op een hulppersoon, tenzij de aard l’exécution du service, à moins que la nature ou la portée
of de strekking van de opdracht zich daar tegen verzet. du service s’y oppose.
```

### chamber-doc-56-0743-009 p-61c15f16c841707be71030c0 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulpper- Art. 7.4.31. Action directe de l’auxiliaire contre le client
soon tegen de opdrachtgever
```

### chamber-doc-56-0743-009 p-6898e7498fc05e07a6eb5e87 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
§ 1. Indien de opdrachtnemer aan zijn hulppersoon § 1er. Si le prestataire ne paie pas les sommes qu’il
de contractueel verschuldigde sommen niet betaalt, doit à un auxiliaire en vertu du contrat, ce dernier dis-
beschikt de hulppersoon over een rechtstreekse vor- pose d’une action directe en paiement contre le client,
dering tegenover de opdrachtgever, ten belope van de correspondant aux services réalisés au profit de ce
prestaties verricht ten behoeve van de opdrachtgever. dernier. L’exercice de l’action directe suppose que le
De uitoefening van de rechtstreekse vordering vereist client demeure débiteur envers le prestataire à raison
dat de opdrachtgever schuldenaar is gebleven tegenover des services réalisés pour le client, et dont le prestataire
de opdrachtnemer omwille van prestaties geleverd voor a, en tout ou en partie, confié l’exécution à l’auxiliaire.
de opdrachtgever, en waarvan de opdrachtnemer de
uitvoering geheel of gedeeltelijk aan de hulppersoon
heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving L’action directe s’exerce par notification. Elle est inef-
uitgeoefend. Zij is onwerkzaam wanneer zij de opdracht- ficace lorsqu’elle parvient au client après que l’action
gever bereikt nadat de vordering tot betaling van de en paiement du prestataire est devenue indisponible
opdrachtnemer onbeschikbaar is geworden door een par l’effet d’une saisie ou d’une situation de concours
beslag of een situatie van samenloop die het vermogen affectant le patrimoine du prestataire.
van de opdrachtnemer aantast.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
56 DOC 56 0743/009
Bij een keten van hulppersonen kan elke hulppersoon En cas de chaîne d’auxiliaires, l’action directe peut
```

### civil-code-book-7-act-2026 p-85b726e57decb73e71512963 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 7.4.30. Beroep op hulppersonen
De opdrachtnemer kan voor de uitvoering van de opdracht beroep doen op een hulppersoon, tenzij de aard of de strekking van de opdracht zich daar tegen verzet.
```

### civil-code-book-7-act-2026 p-dad6b47254772facee67ce58 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 7.4.31. Rechtstreekse vordering van de hulppersoon tegen de opdrachtgever
§ 1. Indien de opdrachtnemer aan zijn hulppersoon de contractueel verschuldigde sommen niet betaalt, beschikt de hulppersoon over een rechtstreekse vordering tegenover de opdrachtgever, ten belope van de prestaties verricht ten behoeve van de opdrachtgever. De uitoefening van de rechtstreekse vordering vereist dat de opdrachtgever schuldenaar is gebleven tegenover de opdrachtnemer omwille van prestaties geleverd voor de opdrachtgever, en waarvan de opdrachtnemer de uitvoering geheel of gedeeltelijk aan de hulppersoon heeft toegekend.
De rechtstreekse vordering wordt op kennisgeving uitgeoefend. Zij is onwerkzaam wanneer zij de opdrachtgever bereikt nadat de vordering tot betaling van de opdrachtnemer onbeschikbaar is geworden door een beslag of een situatie van samenloop die het vermogen van de opdrachtnemer aantast.
Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen.
§ 2. De tegenstelbaarheid van de excepties die de opdrachtgever kan tegenwerpen, wordt geregeld door artikel 5.110.
§ 3. Bij betwisting tussen de hulppersoon en de opdrachtnemer, kan de opdrachtgever het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de opdrachtnemer en de hulppersoon bij een financiële instelling. De opdrachtgever is hiertoe verplicht indien de opdrachtnemer of de hulppersoon hierom schriftelijk verzoekt.
§ 4. Elke beperking of uitsluiting van de rechtstreekse vordering van de hulppersoon tegen de opdrachtgever wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract
```

### civil-code-book-7-act-2026 p-7f6dd7219c06e0dea0aed233 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 7.4.32. Opzegging door de opdrachtgever
De opdrachtgever kan het contract van bepaalde duur te allen tijde opzeggen.
Als de opdrachtgever een dergelijk contract onder bezwarende titel opzegt, vergoedt hij de opdrachtnemer voor de al door hem gedane uitgaven, voor zijn verliezen, voor de al geleverde prestaties en, behoudens andersluidende gebruiken, voor zijn gederfde winst.
Als de opdrachtgever een dergelijk contract ten kosteloze titel opzegt, vergoedt hij de opdrachtnemer voor alle uitgaven, verliezen en kosten als bedoeld in artikel 7.4.7.
Dit artikel is niet van toepassing wanneer de prijs van een dienstencontract bestaat in een opdracht.
```

### chamber-doc-56-0743-009 p-cfb12920c742acd915aba9df (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
artikel 5.110.
```

### chamber-doc-56-0743-009 p-72d9efadc9233822126f2a94 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
§ 3. Bij betwisting tussen de hulppersoon en de op- § 3. En cas de désaccord entre l’auxiliaire et le pres-
drachtnemer, kan de opdrachtgever het bedrag storten tataire, le client peut consigner les sommes dues à la
in de Deposito- en Consignatiekas of op een geblok- Caisse des dépôts et consignations ou sur un compte
keerde rekening op naam van de opdrachtnemer en de bloqué au nom du prestataire et de l’auxiliaire auprès
hulppersoon bij een financiële instelling. De opdracht- d’un établissement financier. Le client y est tenu si le
gever is hiertoe verplicht indien de opdrachtnemer of de prestataire ou l’auxiliaire l’y invite par écrit.
hulppersoon hierom schriftelijk verzoekt.
```

### chamber-doc-56-0743-009 p-4b3623672e50c81e25d88189 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
§ 4. Elke beperking of uitsluiting van de rechtstreekse § 4. Toute clause excluant ou limitant l’action directe
vordering van de hulppersoon tegen de opdrachtgever de l’auxiliaire contre le client est réputée non écrite.
wordt voor niet-geschreven gehouden.
Hoofdstuk 5. Tenietgaan van het contract Chapitre 5. Extinction du contrat
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-1804-contracts-part p-419ba592eec096904c29839f (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 1797. De aannemer is aansprakelijk voor de daad van de personen die hij bezigt.
```

### civil-code-1804-contracts-part p-e07a3ea7381e92db5fabd7bf (cited by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 1798. <W 19-02-1990, art. 2> Metselaars, timmerlieden, arbeiders, vaklui en onderaannemers gebezigd bij het oprichten van een gebouw of voor andere werken die bij aanneming zijn uitgevoerd, hebben tegen de bouwheer een rechtstreekse vordering ten belope van hetgeen deze aan de aannemer verschuldigd is op het ogenblik dat hun rechtsvordering word ingesteld.
De onderaannemer wordt als aannemer en de aannemer als bouwheer beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde.
[1 In geval van betwisting tussen de onderaannemer en de aannemer, kan de bouwheer het bedrag storten in de Deposito- en Consignatiekas of op een geblokkeerde rekening op naam van de aannemer en onderaannemer bij een financi�le instelling. De bouwheer is hiertoe verplicht indien hij hiertoe schriftelijk wordt verzocht door de hoofdaannemer of de onderaannemer.]1
----------
(1)<W 2013-07-11/19, art. 90, 019; Inwerkingtreding : 01-01-2017, datum vervangen in 01-01-2018 bij W 2016-12-25/12, art. 36, Inwerkingtreding : 01-01-2018 !!!>
```

### civil-code-1804-contracts-part p-2b42c15a403f32801af28f23 (context by lk-bc7efd92-7d8c-43e7-bbc8-e2c59386ab39)

```text
Art. 1799. Metselaars, timmerlieden, slotenmakers en andere werklieden die rechtstreeks werken aannemen tegen vaste prijs, zijn gehouden aan de regels in deze afdeling voorgeschreven : zij zijn aannemers voor het werk dat zij uitvoeren.
HOOFDSTUK IV. - VEEPACHT.
AFDELING I. - ALGEMENE BEPALINGEN.
```

### civil-code-book-5-obligations-2022 p-bccd2fee97f000bf05ac91b0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.73. Uitvoering te goeder trouw en verbod van rechtsmisbruik
Een contract moet te goeder trouw uitgevoerd worden.
Krachtens het eerste lid:
1° moet elk van de partijen zich bij de uitvoering van het contract gedragen zoals een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst;
2° mag niemand misbruik maken van de rechten die hij aan het contract ontleent.
Elke afwijking van dit artikel wordt voor niet-geschreven gehouden.
```

### civil-code-book-5-obligations-2022 p-053c2d5997cd6ed8be36b88f (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.74. Verandering van omstandigheden
Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd.
De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden geëist;
2° die verandering onvoorzienbaar was bij de contractsluiting;
3° die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;
4° de schuldenaar dit risico niet voor zijn rekening heeft genomen; en
5° de wet noch het contract die mogelijkheid uitsluiten.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
Onderafdeling 2. Duur van het contract
```

### civil-code-book-5-obligations-2022 p-ae55e817f5d4c23bdffa92e6 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.75. Contract van onbepaalde duur
Een contract wordt voor een onbepaalde duur gesloten wanneer het geen uitdovende tijdsbepaling bevat.
Iedere partij kan het te allen tijde opzeggen, met inachtneming van de vereisten die de wet of het contract oplegt of, bij gebreke daarvan, door de kennisgeving aan de andere partij van een opzegging die een redelijke opzegtermijn vermeldt.
```

### civil-code-book-7-act-2026 p-83f27e940685b403569b150e (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5. In artikel 5.11 van hetzelfde Wetboek worden de volgende wijzigingen aangebracht:
a) de woorden "in de zin van het Wetboek van economisch recht" worden opgeheven;
b) de woorden "in de zin van dat Wetboek" worden opgeheven.
```

### civil-code-book-7-act-2026 p-ebfe24441a9f734d245d20f1 (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 6. In artikel 5.74, tweede lid, 5°, wordt het woord "noch" toegevoegd voor de woorden "de wet".
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materiële, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-5-obligations-2022 p-c3fee4bed63ec0124e5265a7 (context by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.186. Solvabiliteit van de schuldenaar
Voor de solvabiliteit van de schuldenaar moet de overdrager niet instaan tenzij hij zich daartoe heeft verbonden, en slechts ten belope van de prijs die hij voor de schuldvordering ontvangen heeft.
Wanneer hij beloofd heeft voor de solvabiliteit van de schuldenaar te zullen instaan, geldt die belofte slechts voor de solvabiliteit op het ogenblik zelf en strekt zij zich niet uit tot de toekomst, tenzij de overdrager dat uitdrukkelijk heeft bedongen.
Hoofdstuk 2. Overdracht van schuld
```

### civil-code-book-5-obligations-2022 p-bdb7b040f1267f86c597b917 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.187. Volkomen overdracht van schuld
Een schuld kan met toestemming van de schuldeiser aan een derde worden overgedragen.
Indien de schuldeiser bij voorbaat zijn toestemming heeft gegeven, heeft de schuldoverdracht pas uitwerking na kennisgeving of erkenning van het contract gesloten tussen overdrager en overnemer.
```

### civil-code-book-5-obligations-2022 p-31a60dbc1e6b9a3404a84ee6 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.188. Gevolgen voor de oorspronkelijke schuldenaar
De schuldoverdracht bevrijdt de oorspronkelijke schuldenaar voor de toekomst, tenzij anders is overeengekomen met de schuldeiser.
```

### civil-code-book-5-obligations-2022 p-c1a3a39f5adcbe6a94aefa47 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.189. Tegenwerpelijkheid van excepties
De schuldovernemer kan tegen de schuldeiser een beroep doen op alle excepties waarover de overdrager beschikte krachtens de overgedragen schuld.
Overdrager en overnemer kunnen ook hun persoonlijke excepties opwerpen.
```

### civil-code-book-5-obligations-2022 p-2248f63f6d9ad64c457bc0c4 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.190. Zekerheidsrechten
De bevrijding van de overdrager heeft tot gevolg dat de persoonlijke en zakelijke zekerheidsrechten vervallen, behoudens de toestemming van de zekerheidsteller.
```

### civil-code-book-5-obligations-2022 p-bf0b7f0819e99f6cbf650b80 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.191. Onvolkomen overdracht van schuld
Er is een onvolkomen schuldoverdracht wanneer de overnemer de bedoeling heeft zich te verbinden tegenover de schuldeiser die zijn toestemming niet heeft gegeven. Zij heeft de hoofdelijke gehoudenheid van de overdrager en de overnemer tot gevolg.
Deze bedoeling wordt vermoed indien de overnemer van de overdracht kennis heeft gegeven aan de schuldeiser.
Indien de schuldeiser de overdracht nadien aanvaardt, zijn de artikelen 5.187 tot 5.190 van overeenkomstige toepassing.
```

### civil-code-book-5-obligations-2022 p-aac7f837d5991b4d5e154ee5 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62)

```text
Art. 5.192. Interne overname van schuld
Er is een interne schuldovername wanneer de overnemer niet de bedoeling heeft zich tegenover de schuldeiser te verbinden. Zij heeft slechts uitwerking tussen de partijen.
Hoofdstuk 3. Overdracht van contract
```

### civil-code-book-5-obligations-2022 p-ed1f7bd300ed39ecf1b8d1a5 (context by lk-11e0af14-8f50-4016-be8b-98123681ab62)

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

### civil-code-book-5-act-2022-04-28 p-ec68c9bc6829c50e8c130298 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 64. De bepalingen van boek 5 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling of rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-5-act-2022-04-28 p-56863efe20a13cc8232bd947 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 65. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
Onverminderd het eerste lid, treedt artikel 29 in werking op 1 juli 2022.
```

### civil-code-book-5-act-2022-04-28 p-da17d9d1102014260475c450 (context by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55 1806 Integraal Verslag : 21 april 2022.
```

### civil-code-book-5-act-2022-04-28 p-dbc8f03bc4d8ba54df75d2dd (context by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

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

### civil-code-book-5-act-2022-04-28 p-640f08cb1879c71abcc28e49 (cited by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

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

### civil-code-book-5-act-2022-04-28 p-8ca75b688e654e333399f120 (context by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-5-act-2022-04-28 p-29fe2eee1fb6f43e4ffc9925 (context by lk-11e0af14-8f50-4016-be8b-98123681ab62, lk-1629af6b-4e51-4a54-92de-beff1820d0aa, lk-2a59db47-8fbf-4810-a6db-5cfb971671b8, lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-752764c5-187a-4725-bfa6-8963841f2f3e, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 63. In het vierde deel, boek IV, van het Gerechtelijk Wetboek wordt hoofdstuk XVIII, dat de artikelen 1352 tot 1357 bevat, opgeheven.
HOOFDSTUK 5. - Overgangsbepalingen
```

### civil-code-book-5-obligations-2022 p-848bc02fe70598eff68a1282 (context by lk-1629af6b-4e51-4a54-92de-beff1820d0aa)

```text
Art. 5.141. Extern karakter van de voorwaarde
Een gebeurtenis waarvan de geldigheid van het contract afhangt, kan niet als voorwaarde bedongen worden door de partijen. Aldus kan de verbintenis niet afhangen van een zuiver potestatieve opschortende voorwaarde in hoofde van de schuldenaar.
De nakoming of niet-nakoming van een andere verbintenis ontstaan uit hetzelfde contract kan evenmin als voorwaarde worden bedongen.
```

### civil-code-book-5-obligations-2022 p-0650f0e96c46a6e958b5db9d (cited by lk-1629af6b-4e51-4a54-92de-beff1820d0aa)

```text
Art. 5.142. Vorm van de voorwaarde
De voorwaarde is uitdrukkelijk of stilzwijgend.
Aldus hangen de verbintenissen af van een stilzwijgende ontbindende voorwaarde wanneer, gelet op de aard en de strekking van het contract, met zekerheid uit de bedoeling van de partijen blijkt dat het een einde moet nemen, met name:
1° bij overlijden, onbekwaamheid of insolvabiliteit van de persoon in aanmerking van wie het contract is gesloten; of
2° bij tenietgaan van een ander contract waarvan de partijen het lot van het eerste contract bedoelden te laten afhangen.
```

### civil-code-book-5-obligations-2022 p-0e552f3863132de7072dc6aa (context by lk-1629af6b-4e51-4a54-92de-beff1820d0aa)

```text
Art. 5.143. Interpretatie van de voorwaarde
Om na te gaan welke gemeenschappelijke bedoeling de partijen hadden, wordt met name rekening gehouden met de volgende richtlijnen:
1° indien een verbintenis is aangegaan onder voorwaarde dat een gebeurtenis zich binnen een bepaalde tijd zal voordoen, wordt die voorwaarde voor onvervuld gehouden, wanneer de tijd verstreken is zonder dat de gebeurtenis zich heeft voorgedaan. Indien geen tijd bepaald is, kan de voorwaarde altijd vervuld worden; en zij wordt pas voor onvervuld gehouden, wanneer het redelijkerwijze zeker is dat de gebeurtenis zich niet zal voordoen;
2° indien een verbintenis is aangegaan onder voorwaarde dat een gebeurtenis zich niet zal voordoen binnen een bepaalde tijd, is die voorwaarde vervuld, wanneer de tijd verstreken is zonder dat de gebeurtenis zich heeft voorgedaan; zij is ook vervuld, wanneer het, voor het verstrijken van die tijd, redelijkerwijze zeker is dat de gebeurtenis zich niet zal voordoen; en indien geen tijd is bepaald, is zij pas vervuld, wanneer het redelijkerwijze zeker is dat de gebeurtenis zich niet zal voordoen.
```

### civil-code-book-5-obligations-2022 p-e28f6fe0cce4a4628ec4d2c5 (context by lk-2a59db47-8fbf-4810-a6db-5cfb971671b8)

```text
Art. 5.87. Herstel van de voorzienbare schade
Enkel de schade waarvan de partijen het beginsel redelijkerwijs konden voorzien bij de totstandkoming van het contract moet worden hersteld, tenzij de niet-nakoming het gevolg is van een opzettelijke fout van de schuldenaar.
```

### civil-code-book-5-obligations-2022 p-f93f03e2b7f45e7e466bf29f (cited by lk-2a59db47-8fbf-4810-a6db-5cfb971671b8)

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

### civil-code-book-5-obligations-2022 p-e95bda19ccd47edbbe9998ba (context by lk-2a59db47-8fbf-4810-a6db-5cfb971671b8)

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

### civil-code-book-5-obligations-2022 p-356db569d390f66ddf77b491 (context by lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

```text
Art. 5.223. Gedeeltelijke betaling
De subrogatie mag de subrogerende schuldeiser niet benadelen, wanneer deze slechts gedeeltelijk betaald is; in dit geval kan hij zijn rechten, voor wat hem nog verschuldigd blijft, uitoefenen bij voorkeur boven degene van wie hij slechts een gedeeltelijke betaling verkregen heeft.
Ondertitel 6. Niet-nakoming van de verbintenis
Hoofdstuk 1. Inleidende bepaling
```

### civil-code-book-5-obligations-2022 p-6bb41cecc58406c53f501640 (cited by lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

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

### civil-code-book-5-obligations-2022 p-ca68629469110d8b7ac66a5c (cited by lk-3575ed7b-7ae8-4d47-81c4-97c48dea740d, lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 5.225. Definitie van toerekenbaarheid
De niet-nakoming is aan de schuldenaar slechts toerekenbaar, indien hem een fout kan worden verweten of indien hij hiervoor krachtens de wet of een rechtshandeling moet instaan.
Onverminderd artikel 5.72 en de regels eigen aan de buitencontractuele aansprakelijkheid, wordt de fout beoordeeld volgens het criterium van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst.
```

### civil-code-book-5-obligations-2022 p-aceaf750f8e1b9fa23bd2f08 (context by lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e)

```text
Art. 5.238. Schadebeperkingsplicht
De schuldeiser dient redelijke maatregelen te treffen om de schadelijke gevolgen van de niet-nakoming te voorkomen en te beperken.
De redelijke kosten die hieraan werden besteed, kunnen worden verhaald op de schuldenaar.
Laat de schuldeiser na deze maatregelen te nemen, dan komt de schade die hieruit voortvloeit voor zijn rekening.
Hoofdstuk 6. Opschortingsrecht
```

### civil-code-book-5-obligations-2022 p-e855560933a90dee4018f909 (cited by lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e)

```text
Art. 5.239. Exceptie van niet-uitvoering
§ 1. In een wederkerige rechtsverhouding kan de schuldeiser van een opeisbare verbintenis de nakoming van zijn eigen verbintenis opschorten totdat de schuldenaar de zijne uitvoert of aanbiedt ze uit te voeren. De opschorting moet te goeder trouw worden toegepast.
De bewijslast dat de schuldenaar zijn verbintenis is nagekomen of heeft aangeboden na te komen, rust op de schuldenaar. Indien de schuldeiser meent dat die nakoming of dat aanbod tot nakoming niet overeenstemt met hetgeen verschuldigd was, draagt hij de bewijslast.
§ 2. De schuldeiser kan de nakoming van zijn verbintenis tevens opschorten wanneer het duidelijk is dat zijn schuldenaar zijn verbintenis niet zal hebben uitgevoerd op het einde van de uitvoeringstermijn en dat de gevolgen van die niet-nakoming voldoende ernstig zijn voor hem. De schuldeiser kan de nakoming van zijn verbintenis niet meer opschorten indien de schuldenaar voldoende waarborgen biedt voor de goede uitvoering van de zijne.
§ 3. Wanneer de verbintenis van de schuldenaar nog niet opeisbaar is of wanneer de goede trouw dat vereist, moet de opschorting zonder onnodige vertraging schriftelijk ter kennis worden gebracht. De kennisgeving vermeldt de reden van de opschorting en de omstandigheden die de opschorting rechtvaardigen.
Hoofdstuk 7. Nalatigheidsinterest
```

### civil-code-book-5-obligations-2022 p-1f04c04b7de3bb21ed8323c7 (context by lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e)

```text
Art. 5.240. Moratoire interest
Onverminderd het recht op buitengerechtelijke invorderingskosten, bestaat het herstel verschuldigd wegens vertraging in de nakoming van een geldschuld uitsluitend in de interest aan de wettelijke interestvoet, behoudens de uitzonderingen waarin de wet of het contract voorzien.
Deze moratoire interest is verschuldigd zonder dat de schuldeiser het bestaan en de omvang van de schade hoeft te bewijzen.
Zij is verschuldigd vanaf de dag van de ingebrekestelling, tenzij de wet of het contract ze van rechtswege doet lopen.
Bij een opzettelijke fout van de schuldenaar kan het herstel de interest aan de wettelijke interestvoet te boven gaan.
```

### civil-code-book-5-obligations-2022 p-c9e5420f14b3f69486f5b5f0 (cited by lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 5.226. Overmacht
§ 1. Er is sprake van overmacht in geval van ontoerekenbare onmogelijkheid voor de schuldenaar om zijn verbintenis na te komen. Hierbij wordt rekening gehouden met het onvoorzienbaar en het onvermijdbaar karakter van het beletsel tot nakoming.
De schuldenaar is bevrijd indien de nakoming van de verbintenis blijvend onmogelijk is geworden door de overmacht.
De nakoming van de verbintenis is opgeschort voor de duur van de tijdelijke onmogelijkheid.
§ 2. Zodra de schuldenaar kennis heeft of behoort te hebben van een oorzaak van onmogelijkheid tot nakoming, dient hij de schuldeiser hiervan binnen een redelijke termijn op de hoogte te brengen.
Komt de schuldenaar aan deze verplichting te kort, is hij gehouden tot het herstel van de schade die hiervan het gevolg is.
```

### civil-code-book-5-obligations-2022 p-4c53dc2ac535adfc4a2b4a5d (context by lk-4d424513-e0ba-43c2-8a89-060b5f540994)

```text
Art. 5.229. Toerekenbaarheid van de fout van hulppersonen
Indien de schuldenaar een beroep doet op andere personen voor de nakoming van de verbintenis, is de fout die deze hulppersonen hebben begaan aan hem toerekenbaar.
```

### civil-code-book-5-obligations-2022 p-9358eb2ed9fafe4a2f45a3a5 (cited by lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

```text
Art. 5.230. Toerekenbaarheid van het gebruik van gebrekkige hulpgoederen in de uitvoering
Indien de niet-nakoming van een verbintenis te wijten is aan het gebruik van een gebrekkig voorwerp, is deze niet-nakoming de schuldenaar toerekenbaar, behoudens overmacht.
Hoofdstuk 3. Ingebrekestelling
```

### civil-code-book-5-obligations-2022 p-402b986f8f146875e5221b3d (cited by lk-4d424513-e0ba-43c2-8a89-060b5f540994, lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

```text
Art. 5.231. Beginsel
De ingebrekestelling is de eenzijdige rechtshandeling waarbij de schuldeiser duidelijk en ondubbelzinnig kennis geeft aan de schuldenaar van zijn wil om de nakoming van diens verbintenis te eisen.
Aan iedere sanctie wegens niet-nakoming moet een ingebrekestelling voorafgaan in de gevallen voorzien in de artikelen 5.83 en 5.224.
De wet, het contract of de goede trouw kunnen vereisen dat de schuldeiser de schuldenaar een termijn toekent opdat hij de uitstaande verbintenis uitvoert.
```

### civil-code-book-5-obligations-2022 p-42311350b51cfa532c8aa924 (context by lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

```text
Art. 5.232. Vervroegde ingebrekestelling
De schuldeiser kan de schuldenaar in gebreke stellen vóór het verstrijken van de tijdsbepaling, voor zover deze ingebrekestelling zich voldoende nabij het verstrijken ervan situeert. Zij heeft evenwel pas uitwerking zodra de tijdsbepaling is verstreken.
```

### civil-code-book-5-obligations-2022 p-8d0c6e33f5ef86d2fde1602a (cited by lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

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

### civil-code-book-5-obligations-2022 p-a2b48fde1659ebd30c5479dc (context by lk-676e66a6-df99-446e-a5c8-c0caf9c35014)

```text
Art. 5.234. Beginsel
De schuldeiser heeft het recht om de uitvoering van de verschuldigde prestatie in rechte te vorderen, tenzij dit onmogelijk of abusief zou zijn.
Behoudens de gevallen die de wet bepaalt, kan een veroordeling die niet strekt tot betaling van een geldsom niet worden ten uitvoer gelegd indien zij noodzakelijk gepaard gaat met de uitoefening van dwang op de persoon van de schuldenaar of indien zij in strijd is met de menselijke waardigheid.
```

### civil-code-book-5-obligations-2022 p-2dc3af942bb49c64548af10a (context by lk-752764c5-187a-4725-bfa6-8963841f2f3e)

```text
Art. 5.19. Aanbod
Het aanbod is een voorstel tot contracteren dat alle essentiële en substantiële bestanddelen omvat van het beoogde contract en de wil van de aanbieder impliceert om door het contract gebonden te zijn in geval van aanvaarding.
Een mededelingsplichtig aanbod mag worden gewijzigd of ingetrokken zolang het aanbod de bestemmeling niet heeft bereikt in de zin van artikel 1.5. Een aanbod aan het publiek kan niet worden gewijzigd of ingetrokken zodra het veruitwendigd is.
Een aanbod blijft onherroepelijk gedurende de erin bepaalde termijn of, bij gebrek daaraan, gedurende een redelijke termijn.
Na het verstrijken van die termijn of nadat de afwijzing van het aanbod de aanbieder heeft bereikt, is het aanbod niet langer bindend ten aanzien van de persoon die het afwijst.
```

### civil-code-book-5-obligations-2022 p-91366592756776a31ef5f02b (cited by lk-752764c5-187a-4725-bfa6-8963841f2f3e)

```text
Art. 5.20. Aanvaarding
De aanvaarding is elke verklaring of andere gedraging van de bestemmeling van het aanbod die uitdrukt dat hij ermee instemt, zonder aanvullingen, beperkingen of andere wijzigingen van essentiële of substantiële bestanddelen.
Dergelijke aanvullingen, beperkingen of andere wijzigingen gelden als afwijzing van het oorspronkelijke aanbod en desgevallend als een nieuw aanbod.
Tenzij anders voortvloeit uit de wet, gebruiken of concrete omstandigheden, kan een aanvaarding niet worden afgeleid uit stilzwijgen.
De intrekking van de aanvaarding is mogelijk zolang deze de aanbieder niet heeft bereikt.
```

### civil-code-book-5-obligations-2022 p-9e8daef4a6c2f72484f2319b (cited by lk-752764c5-187a-4725-bfa6-8963841f2f3e)

```text
Art. 5.21. Tijdstip en plaats van totstandkoming
Het contract komt tot stand op het ogenblik en op de plaats waar de aanvaarding de aanbieder bereikt in de zin van artikel 1.5.
Bij een langs elektronische weg gesloten contract wordt, tenzij partijen anders zijn overeengekomen, deze plaats vermoed de woonplaats van de aanbieder te zijn.
```

### civil-code-book-5-obligations-2022 p-a91a997c8cc8d7f821c35343 (context by lk-752764c5-187a-4725-bfa6-8963841f2f3e)

```text
Art. 5.22. Herroepingsrecht
De wet of het contract kan een herroepingsrecht toekennen. Op grond hiervan beschikt een partij na het sluiten van het contract over een termijn waarbinnen zij aan de andere partij ter kennis kan brengen dat zij afziet van het contract.
In dat geval, tenzij anders bepaald door de wet of het contract, mag die partij het contract herroepen zonder betaling van kosten of van een vergoeding en zonder opgave van redenen.
```

### civil-code-book-5-obligations-2022 p-442cb7c36cafb6ff66893cd1 (cited by lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 5.227. Verzuim
Wanneer de niet-nakoming van de verbintenis hem toerekenbaar is en hij in gebreke werd gesteld volgens de eisen van de artikelen 5.231 tot 5.233, is de schuldenaar in verzuim. Vanaf dat ogenblik komen de gevolgen van overmacht voor zijn rekening, behoudens anders is overeengekomen en behoudens het geval van artikel 5.267.
```

### civil-code-book-5-obligations-2022 p-35c0017866e3a265c7b087a1 (context by lk-835b6bd3-7185-4fa1-8473-0cf13a45c86f)

```text
Art. 5.228. Zuivering van het verzuim
Eenmaal in verzuim, behoudt de schuldenaar het recht om de uitvoering van de verschuldigde prestatie aan te bieden voor zover deze nog nut vertoont voor de schuldeiser. Desgevallend is de schuldenaar gehouden tot herstel van de schade.
```

