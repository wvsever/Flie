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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at b52a12575c4cbe4143df14732ad8348bc4f14f62"
 }
]
```

## lk-20d86327-ecf3-4026-9d57-e1dcf3c36118

- inputSha256: `d6f4453f5c6ab4ebb5427f419d9425e0f0c260826b25198e9563ff830bb211ec`
- dependencyDigests: `{}`
- passages: economic-law-code-2013-recopy-2026-12/p-71ee52b016ac5121dceac459 (cited), economic-law-code-2013-recopy-2026-12/p-691d383836241627855e41eb (cited), economic-law-code-2013-recopy-2026-12/p-86b29c39fdd398f40c836e56 (cited), economic-law-code-2013-recopy-2026-12/p-33d5b9a7830ddb48c44ee40e (context), economic-law-code-2013-recopy-2026-12/p-7b43947c1e74d7dc569e0898 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20d86327-ecf3-4026-9d57-e1dcf3c36118","kind":"prohibition","title":"In contracts between enterprises (other than public contracts and financial services), a term that alone or with others creates a manifest imbalance between the parties' rights and obligations is unfair, assessed on all circumstances at conclusion, and is prohibited and void (Code of Economic Law arts. VI.91/3 and VI.91/6, from 1 December 2020)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig."},{"id":"e6","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-71ee52b016ac5121dceac459","quote":"Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien."},{"id":"e7","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-86b29c39fdd398f40c836e56","quote":"Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan."},{"id":"e8","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>"},{"id":"e9","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst"},{"id":"e10","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-71ee52b016ac5121dceac459","quote":"Deze titel is niet van toepassing op financiële diensten."},{"id":"e11","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-71ee52b016ac5121dceac459","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt."},{"id":"e12","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-71ee52b016ac5121dceac459","quote":"TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1"},{"id":"e13","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e14","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>"},{"id":"e15","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen"},{"id":"e16","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-691d383836241627855e41eb","quote":"Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding."}],"actor":{"text":"An enterprise contracting with another enterprise (for example a main contractor with a subcontractor or supplier), or with an association of co-owners of a building in forced co-ownership in which more than 25% of the shares in the common parts belong to lots that may have a professional use under the statutes.","evidenceIds":["e1","e12","e13"]},"action":{"text":"Does not use a term that, alone or combined with one or more other terms, creates a manifest imbalance between the parties' rights and obligations. Consequence: the unfair term is prohibited and void; the contract remains binding if it can continue without it (art. VI.91/6).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Assessment: all circumstances surrounding the conclusion of the contract, the general economy of the contract, applicable commercial customs and all other terms of the contract or of a contract on which it depends, at the time of conclusion and taking into account the nature of the products; the requirement of art. VI.91/2 that written terms be clear and comprehensible is also taken into account.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Title 3/1 does not apply to financial services (unless extended by royal decree on advice of the National Bank and the FSMA) nor to public contracts and contracts arising from them (unless extended by royal decree deliberated in the Council of Ministers).","evidenceIds":["e6","e10","e11"]},{"text":"The assessment does not cover the definition of the main subject matter of the contract nor the adequacy of price or remuneration against the products supplied, provided the terms are clear and comprehensible.","evidenceIds":["e9"]}],"timing":[{"text":"Inserted with effect from 1 December 2020 according to the amendment notes; the co-ownership extension of art. VI.91/1 § 3 since 31 March 2024.","evidenceIds":["e8","e14"]}],"limitations":["Transition: Title 3/1 was inserted by the Act of 4 April 2019 with effect from 1 December 2020 (Justel notes); the transitional rule of that Act (which contracts concluded, renewed or amended before 1 December 2020 are covered) is not in the Code text, that Act is not archived, and the point stays unknown. The co-ownership extension of art. VI.91/1 § 3 applies since 31 March 2024 (Act of 9 February 2024, art. 22); its transitional effect on existing contracts was not read and stays unknown.","Art. VI.91/3 is not listed in art. XV.83 12°/1, which penalises art. VI.91/4 (see the blacklist record); no criminal penalty specific to art. VI.91/3 was found in the passages read. The grey list of art. VI.91/5 (presumed unfair) and the blacklist of art. VI.91/4 are separate records.","For Flie: subcontracting and supplier templates are the company's own; Flie may store them but provides no unfair-terms review. Public works contracts are outside this title.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from lk-96d2302b-1924-4272-ae8c-9ff5e1b12873, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found joined the general unfairness test of art. VI.91/3 and the blacklist of art. VI.91/4, with different triggers and penalties, and filed the nullity of art. VI.91/6 as a condition; this record states the general unfairness test, with nullity as the consequence and the co-ownership extension of art. VI.91/1 § 3. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 25 December 2026: the quotations from economic-law-code-2013 now cite the fresh official Justel copy archived as economic-law-code-2013-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. The new copy has text updates to 3 December 2026 instead of 4 August 2026."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e14","e8"],"note":"Latest start among the parts this record states: the extension to associations of co-owners (Art. VI.91/1 § 3 of the Code of Economic Law), in force 31 March 2024. For contracts between enterprises Art. VI.91/3 (with Art. VI.91/6) applies from 1 December 2020. The transitional rules of the Acts of 4 April 2019 and 9 February 2024 are not archived, so the effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-96d2302b-1924-4272-ae8c-9ff5e1b12873","evidenceIds":["e1"],"note":"Atomic successor: art. VI.91/3 general unfairness test with the art. VI.91/6 consequence."}]}
```

## lk-61ecc235-7088-42b1-831c-436f5138a34f

- inputSha256: `aeac6c2db8858286653a6cb14f6a938b40e53d72d55d199ac693f2b2f663974e`
- dependencyDigests: `{}`
- passages: economic-law-code-2013-recopy-2026-12/p-c1517f48169957308ef16fff (context), economic-law-code-2013-recopy-2026-12/p-42aeb9938a3f2a5927dbe7db (cited), economic-law-code-2013-recopy-2026-12/p-6de46b3b8ef24e21c2199255 (cited), economic-law-code-2013-recopy-2026-12/p-6e369c7497be958af27107c3 (context), economic-law-code-2013-recopy-2026-12/p-a38e5aa571d586c7b7575c13 (cited), economic-law-code-2013-recopy-2026-12/p-419016209221e2d45629bfdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61ecc235-7088-42b1-831c-436f5138a34f","kind":"definition","title":"Code of Economic Law art. I.1, 1°-2°: “enterprise” covers every self-employed natural person, every legal person and other organisations without legal personality (with exclusions); a “consumer” is a natural person acting outside a trade or profession","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;"},{"id":"e2","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"(b) iedere rechtspersoon;"},{"id":"e3","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"(c) iedere andere organisatie zonder rechtspersoonlijkheid."},{"id":"e4","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft"},{"id":"e5","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;"},{"id":"e6","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;"},{"id":"e7","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"Behoudens andersluidende bepaling"},{"id":"e8","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten"},{"id":"e9","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :"},{"id":"e10","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-6de46b3b8ef24e21c2199255","quote":"<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>"},{"id":"e11","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-a38e5aa571d586c7b7575c13","quote":"<W 2018-04-15/14, art. 36, 059; Inwerkingtreding : 01-11-2018>"},{"id":"e12","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-6de46b3b8ef24e21c2199255","quote":"Het eerste lid, 1°, 4°, en 5°, is niet van toepassing op boek XI."},{"id":"e13","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-6de46b3b8ef24e21c2199255","quote":"<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>"},{"id":"e14","sourceId":"economic-law-code-2013-recopy-2026-12","passageId":"p-42aeb9938a3f2a5927dbe7db","quote":"iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;"}],"actor":{"text":"Parties classified under the Code of Economic Law and laws referring to it (for example Civil Code Book 8 art. 8.11).","evidenceIds":["e7"]},"action":{"text":"An enterprise is any self-employed natural person, any legal person and any other organisation without legal personality; a consumer is any natural person acting for purposes outside his trade, business, craft or profession.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Not enterprises, unless provided otherwise: organisations without legal personality that have no aim to make distributions and that in fact make none to their members or to persons with a decisive influence on their policy (both conditions must be met), public-law legal persons that offer no goods or services on a market, and the listed public authorities (State, regions, communities, provinces, municipalities, public social welfare centres and others).","evidenceIds":["e4","e5","e8","e9","e14"]},{"text":"The definition of enterprise (point 1°) does not apply to Book XI of the Code (art. I.1, last paragraph).","evidenceIds":["e12"]}],"limitations":["Research package rq-3e7e017257813eb61ea0117ffb9a90ef.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Several books of the Code use their own enterprise definitions (for example art. I.4/1 and art. I.20, 7°: any natural or legal person pursuing an economic purpose on a lasting basis; and, for the consumer-protection rules of Book VI, art. I.8, 39°: any natural or legal person pursuing an economic purpose on a lasting basis, and its associations); the general definition applies only “unless otherwise provided”.","For Flie: customer records could distinguish business customers (enterprises) from consumers because evidence (art. 8.9 / 8.11 Book 8) and consumer-protection rules differ; no such field is claimed to exist.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 25 December 2026: the quotations from economic-law-code-2013 now cite the fresh official Justel copy archived as economic-law-code-2013-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. The new copy has text updates to 3 December 2026 instead of 4 August 2026. Its change list names the Act of 8 October 2026 (published 22 October 2026) as changing art. I.2, but the text of art. I.2 has no change from it; the commencement of that change is UNKNOWN."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e10","e11","e13"],"note":"Start of the general application of this wording. Justel shows 1 May 2018 for Art. I.1 (art. 35 of the Act of 15 April 2018) and 1 November 2018 for the neighbouring definitions changed by the same Act. According to its art. 260, read in the text adopted by the Chamber (DOC 54 2828/010) and not archived here, the new definition applied from 1 May 2018 only for Book XX (insolvency) and from 1 November 2018 for everything else. An earlier wording applied before this date. The exclusion of Book XI (art. I.1, last paragraph) dates from 1 December 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858

- inputSha256: `9fb2d99f63bcdd59e3f0d6788d3e93881dc9a61868a6523217bec72120c429be`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-6d0e606b3cfe7f234ee518b7 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-ed8679f4b90e192ed02150e1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e1c912297a0209db010d0f21 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2935b3554a9df53d7a722a2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f5d0b3e9d4f25844c48c4934 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-d0eba18ae3ff0f073948c471 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6338035900330658213df422 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858","kind":"deadline","title":"Brussels Planning Code art. 197/21, first to third paragraphs (inserted with effect from 20 August 2026): for urban planning permit applications under chapter IIIter (solely solar installations of 100 kW or less, solely non-geothermal heat pumps under 50 MW, or a combination of both), the delegated official must notify the decision granting or refusing the permit within thirty days of sending the art. 176 acknowledgement of a complete file or, failing it, of the expiry of the period for sending it; for applications solely for geothermal heat pumps within ninety days; arts. 177/1, 178 § 2 second paragraph and 191 do not apply during the procedure","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:\n1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;\n2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;\n3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;\n4° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovolta"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in § 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ed8679f4b90e192ed02150e1","quote":"wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f5d0b3e9d4f25844c48c4934","quote":"Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is."},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-87e2dd8f98c214a041c34b22","quote":"In het laatste geval blijft artikel 178/1 van toepassing."}],"actor":{"text":"Delegated official (gemachtigde ambtenaar), the permitting authority for applications solely for solar installations of 100 kW or less or a heat pump under chapter IIIter (art. 123/2 § 1, 6°); the applicant (owner, self-consumer, energy community or installer filing for them) relies on the period.","evidenceIds":["e5","e9"]},"action":{"text":"Notify the decision granting or refusing the permit within 30 days (art. 197/19 § 1, 1° to 3°) or 90 days (4°, geothermal heat pumps), counted from the sending of the art. 176 acknowledgement of a complete file or, if none is sent, from the expiry of the period for sending it (45 days after receipt of the application or of the missing documents).","evidenceIds":["e5","e6","e10"]},"conditions":[{"text":"Scope (art. 197/19 § 1): applications concerning exclusively the placing of solar installations of 100 kW or less (including for renewable self-consumers and renewable energy communities) (1°), exclusively non-geothermal heat pumps under 50 MW (2°), a combination of 1° and 2° (3°), or exclusively geothermal heat pumps (4°). Applications that include any other acts or works fall outside the chapter.","evidenceIds":["e1"]},{"text":"For property referred to in art. 123/2 § 1, 3° (on the safeguard list, protected, or under a listing or protection procedure), chapter IIIter applies only to solar-only applications (1°); heat-pump applications for such property follow the general procedure.","evidenceIds":["e2"]},{"text":"Solar installations are all installations converting solar energy into thermal or electrical energy, in particular solar thermal and photovoltaic installations.","evidenceIds":["e3"]},{"text":"Chapter III of Title IV (the general permit procedure) applies to these applications for what chapter IIIter does not expressly regulate.","evidenceIds":["e4"]},{"text":"During the procedure the period is not suspended by an applicant's amendment (art. 177/1) or by authority-imposed changes (art. 191), and the 30-day summer-holiday extension of art. 178 § 2 second paragraph is not available.","evidenceIds":["e7"]}],"exceptions":[{"text":"Silence: for solar-only applications (1°) a permit is deemed granted within the existing grid-connection capacity (art. 197/22, record lk-975381cf-f9db-4694-bbc7-f704285ed112); where that does not apply, art. 197/22 states that art. 178/1 (deemed refusal) remains applicable.","evidenceIds":["e11"]}],"timing":[{"text":"30 days (1° to 3°) or 90 days (4°) from sending the acknowledgement of a complete file, or from expiry of the period for sending it.","evidenceIds":["e5","e6"]},{"text":"Chapter IIIter was inserted by the Brussels Government decree of 9 July 2026 (BESL 2026-07-09/28), in force 20 August 2026, per the Justel notes.","evidenceIds":["e8"]}],"quantities":[{"text":"30 days; 90 days; solar installations of 100 kW or less; non-geothermal heat pumps under 50 MW.","evidenceIds":["e1","e5","e6"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The consequence of silence is in art. 197/22 (record lk-975381cf-f9db-4694-bbc7-f704285ed112): a deemed grant only for solar-only applications within the existing grid-connection capacity; that article states that art. 178/1 (deemed refusal) otherwise remains applicable. For heat-pump applications (2° to 4°) chapter IIIter states no consequence of its own; that art. 178/1 then applies through art. 197/19 § 2 is a reading, not stated in terms. Whether the 60-day extension of art. 178 § 4 (additional study ordered by the Royal Commission for Monuments and Sites or Brussels Mobility) can apply was not established.","The no-consultation and no-special-publicity rule of art. 197/21, fourth paragraph, is stated in record lk-8926333a-3849-4fe7-86d8-51a9458ed729.","Whether the installation needs a permit at all depends on the exemption decree of 13 November 2008 (archived as brussels-permit-architect-exemption-decree-2008-11-13), not checked for this record. Transitional rules of BESL 2026-07-09/28 for applications pending on 20 August 2026, the legal basis of a government decree inserting articles into the Code and its confirmation were not found in the archive and stay unknown.","Periods are counted under art. 12/1 (from the day after the triggering act; an expiry date on a Saturday, Sunday or public holiday moves to the next working day).","Relevant to installers and renovation contractors: a project record could hold the acknowledgement date and the 30- or 90-day limit.","LR5 improvement 2026-12-16: split from the compound record lk-0a19d790-0cf4-4641-8dd5-0b27404585cd, which a blind Opus initial review (run-lr5-opus-w20-d51c-b; review -a passed it with two minor findings) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 197/21 decision periods with the chapter scope; the heritage restriction is moved from the limitations into the conditions as both reviews asked. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e8"],"note":"Justel note on arts. 197/19-197/22 (BESL 2026-07-09/28, art. 5)."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a19d790-0cf4-4641-8dd5-0b27404585cd","evidenceIds":["e5"],"note":"Atomic successor: art. 197/21, first to third paragraphs (decision periods of the delegated official for chapter IIIter applications)."}]}
```

## lk-f05a9841-9a3f-4582-b02b-e2929113c545

- inputSha256: `47b2e396c8069397c2189e76b31dba6f6d52f4d171b2d9c2993bd3fcb6679410`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-25fd2506f4e362a3d7ab48d2 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-94194c3545c158a4e8fba9ff (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-8bf63c2bbf4c54f22eeb4534 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-88820ae825fec67b1aa6d638 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-1dc573ce51b71ec29ed9e547 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-88193af7aefeb47a68f4c0d8 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-e847f9189da5d7e4834758a3 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-60c95ec1024bc3a8e8a55730 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d765758c316f3d56e3dcbf3e (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c35bc78bbbca4de5806bf010 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-97783544200de0c7451cd269 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e30bc7d353ac0c5c8c47970d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c1401d4044114cd1543b979d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-00c87efe94cce066d7d86daf (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6db9c6b5ae3836e0926f7c10 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-f10391c172b243652dedd857 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f05a9841-9a3f-4582-b02b-e2929113c545","kind":"deadline","title":"Brussels Planning Code art. 156 §§ 1-2 (as replaced with effect from 1 September 2019): the college of mayor and aldermen must notify its decision granting or refusing an urban planning permit by registered letter to the applicant and the delegated official at the same time, within 75 days of sending the art. 125 acknowledgement of a complete file (or of the expiry of the period for sending it) where the application needs neither the delegated official's involvement under art. 126 §§ 9 and/or 11 nor special publicity measures, 90 days where it needs one of them and 160 days where it needs both; the college may extend the period by thirty days around the summer holidays; without notification in time the application passes automatically to the delegated official, who decides within 45 days (art. 156/1 with art. 178/2)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"De beslissing van het college van burgemeester en schepenen tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemachtigde ambtenaar bij een ter post aangetekende brief betekend."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"Deze kennisgeving geschiedt binnen de volgende termijnen te rekenen vanaf de datum van [1 de verzending, [2 ...]2 van]1 het in artikel 125 [1 derde lid]1 voorgeschreven ontvangbewijs [2 of, bij ontstentenis, vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling \" ingevoegd]2 :"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"vijfenzeventig]2 dagen indien de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11]2 noch speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 vereist;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"negentig dagen indien de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11 vereist, of speciale regelen van openbaarmaking]2;\n4° [2 honderdzestig]2 dagen wanneer de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11]2 vereist en speciale regelen van openbaarmaking."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"Het college van burgemeester en schepenen kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :\n1° wanneer deze termijn verstrijkt tijdens de zomervakantie;\n2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-8bf63c2bbf4c54f22eeb4534","quote":"Bij ontstentenis van kennisgeving van de beslissing van het college van burgemeester en schepenen binnen de termijnen bepaald in artikel 156, wordt de aanvraag automatisch bij de gemachtigde ambtenaar aanhangig gemaakt, en behandelt hij deze conform artikel 178/2."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-88193af7aefeb47a68f4c0d8","quote":"betekent de gemachtigde ambtenaar, wanneer hij automatisch conform artikel 156/1 met het dossier belast wordt, gelijktijdig aan de aanvrager en aan het college van burgemeester en schepenen zijn beslissing over de toekenning of de weigering van de vergunning binnen vijfenveertig dagen te rekenen vanaf de datum van aanhangigmaking.\nBij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen deze termijn, wordt de vergunning geacht geweigerd te zijn."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"De in artikel 156 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e30bc7d353ac0c5c8c47970d","quote":"De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94194c3545c158a4e8fba9ff","quote":"(2)<ORD 2017-11-30/19, art. 138, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-88193af7aefeb47a68f4c0d8","quote":"Indien de gemachtigde ambtenaar overgaat tot de ene en/of andere maatregel, bedoeld in het eerste lid, wordt de termijn van vijfenveertig dagen voorzien in § 1, met dertig dagen verlengd."},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten."},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222"},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.\nDe opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd."},{"id":"e15","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-6db9c6b5ae3836e0926f7c10","quote":"(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"College of mayor and aldermen deciding on an urban planning permit application for which it is the competent authority; the applicant relies on the period.","evidenceIds":["e1"]},"action":{"text":"Notify the decision granting or refusing the permit by registered letter to the applicant and the delegated official simultaneously, within the applicable period counted from the sending of the art. 125 acknowledgement of a complete file or, failing it, from the expiry of the period for sending it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"75 days where the application needs neither the delegated official's involvement (art. 126 §§ 9 and/or 11) nor special publicity measures (art. 188/7); 90 days where it needs one of them; 160 days where it needs both.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The college may extend its period by thirty days, by a decision notified to the applicant within the period, when the period expires during the summer holidays or when the special publicity measures must be postponed because of them.","evidenceIds":["e5"]},{"text":"The period is suspended from the sending of the applicant's registered letter announcing an amendment of the application (art. 126/1 § 2; see record lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef).","evidenceIds":["e8"]},{"text":"The period is suspended from the sending of the authority's request to amend the application (art. 191 § 1; see record lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335).","evidenceIds":["e9"]},{"text":"Art. 194/1 § 1 (in force since 1 September 2019): the examination of the application and the periods of arts. 156, 178 and 178/2 are suspended ('opgeheven') from the notification of the acknowledgement of a complete file of a protection proposal or request concerning all or part of the property targeted by the application until the notification of the Government's decision whether to start the protection procedure under arts. 222, 223 and 227, or until that procedure becomes void by operation of law under art. 222 § 5; the authority handling the permit sends the applicant a copy of these notifications. The automatic referral under art. 156/1 and the art. 178/2 period count only once the suspended period has run.","evidenceIds":["e12","e13","e15"]},{"text":"Art. 194/1 § 2: the examination and the periods of arts. 156, 178 and 178/2 may be suspended at the applicant's request or on the competent authority's initiative where the examination must take account of a separate administrative act; the suspension starts on the date the authority accepts or decides it and ends on the date the separate act is definitively approved.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Default: if the college does not notify its decision in time, the application is automatically referred to the delegated official (art. 156/1), who must notify a decision within 45 days of the referral, failing which the permit is deemed refused (art. 178/2 § 1); the 45 days are extended by 30 days where the delegated official must still request opinions or have the college organise special publicity measures (art. 178/2 § 2); the periods are subject to the suspensions listed in the exceptions, including art. 194/1.","evidenceIds":["e6","e7","e11"]},{"text":"Version in force since 1 September 2019 (ORD 2017-11-30/19, art. 138), per the Justel note.","evidenceIds":["e10"]}],"quantities":[{"text":"75, 90 or 160 days; 30-day summer extension; 45 days for the delegated official after automatic referral.","evidenceIds":["e3","e4","e5","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The text of art. 156 § 2, 1° to 4°, is partly struck through and amended in brackets in the Justel consolidation; the reading follows the bracketed (current) amounts. Art. 178/2 § 2 adds further holiday extensions (10 or 45 days) when the delegated official has the special publicity measures organised during school holidays (read, not quoted). The Government decree setting the start and end dates of the summer holidays (art. 12/1) is not archived; those dates stay unknown.","Periods are counted under art. 12/1 (from the day after the triggering act; an expiry date on a Saturday, Sunday or public holiday moves to the next working day). Art. 328 § 5 sets transitional rules for applications filed before 1 July 1992 only.","Mixed projects (art. 176/1) are handled by the delegated official, not the college. The college's permit may be used only if the delegated official does not suspend it within twenty days (art. 157 § 1; record lk-1846c63d-bf60-4aad-995c-900348398241).","LR5 improvement 2026-12-16: split from the compound record lk-12d6d195-b602-4d5e-a6df-fd68db546352, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the college's decision periods under art. 156 § 2 with the art. 156/1 consequence of default; the delegated official's periods under art. 178 § 2 are in record lk-6ceff5ed-2137-4126-a87a-ece2d342a23f. Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-16 (run-lr5-opus-w20-fxa-fix): after a blind Opus final review (run-lr5-opus-w20-g8-fb, package lp-82b08ae9b80f04d5099e7729) the suspensions of art. 194/1 (inserted by ORD 2017-11-30/19, art. 170, in force 1 September 2019; passage p-ec2415b4a7d8b6a93bd51b3d) were added as exceptions: mandatory suspension of the art. 156 periods and of the art. 178/2 period after automatic referral while a complete protection proposal or request concerning the property is pending before the Government decides whether to start the protection procedure, and optional suspension pending a separate administrative act. The Dutch text says the periods are 'opgeheven' in § 1 and 'opgeschort' in § 2; § 1 is read as a suspension because it ends on the Government's decision, and the equally authentic French text is not archived. The § 1 second subparagraph (suspension of appeal periods before the Government) is outside this record. No record of art. 194/1 existed. Which separate administrative acts qualify under § 2 is not defined in the article.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e10"],"note":"Entry into force of the current wording of art. 156 § 2 (ORD 2017-11-30/19, art. 138), per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-12d6d195-b602-4d5e-a6df-fd68db546352","evidenceIds":["e2"],"note":"Atomic successor: art. 156 §§ 1-2 (college of mayor and aldermen) with the art. 156/1 consequence of default."}]}
```

## lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6

- inputSha256: `783b5e2d914ae42228a54aa47a2522ae3a665ceefb922ea8f2092b74e6fe0d98`
- dependencyDigests: `{"lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb": "e29ea87f0cb898c6ac735bf405064e104a307e309e7af49120aba70be2b49d1d"}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-725393f63737a115a2e2d6b6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-94a9105c87b7c77cfb1a4db6 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-fb315d43a5e8faecf09c0c46 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3744a9601261d5ca980046ae (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2a17a4ac5bd5316e3089bcd (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-afdba3a48c441200adee0db9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1cf8c0e021c3afb25fdd270d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6","kind":"obligation","title":"Brussels CoBAT art. 245 § 3, first to third paragraphs: where the surveys or excavations reveal archaeological goods of exceptional value and the Government declares an extension of the operations of public utility, notified to the permit holder by registered letter, the permit holder must within five days of receiving that notice inform the owner, the tenant or the user of the property and everyone who would have been charged with carrying out the permitted acts and works, by registered letter; failing to give this notice is an offence (art. 300, 12°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-94a9105c87b7c77cfb1a4db6","quote":"De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 § 1, vierde lid en § 2, tweede lid, 245 § 3, derde lid en 246, § 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-afdba3a48c441200adee0db9","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Holder of the urban planning or subdivision permit; recipients include the owner, tenant or user of the property and every contractor who would have carried out the permitted works.","evidenceIds":["e3"]},"action":{"text":"Inform the owner, tenant or user of the property and everyone who would have been charged with executing the permitted acts and works of the Government's extension decision, by registered letter. Failing to give this notice is an offence (art. 300, 12°).","evidenceIds":["e3","e5"]},"conditions":[{"text":"Triggered by a Government decision declaring of public utility the extension of the § 2 surveys or excavations, for a period it sets and may renew, after goods of exceptional value were found; the decision is notified to the permit holder by registered letter, and that notice mentions the holder's duty.","evidenceIds":["e1","e2","e4"]}],"timing":[{"text":"Within five days of receipt of the Government's notice.","evidenceIds":["e3"]}],"quantities":[{"text":"Five days.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Art. 245 carries no amendment note in the consolidation. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Omitting the art. 245 § 3, third paragraph, notice is an offence under art. 300, 12° (owner or permit holder); the penalties are set elsewhere in the Code and were not read for this record. Periods are counted under art. 12/1.","The suspension or lapse of the permit that follows the extension decision is in record lk-14f48186-3d96-4960-8e1f-f030e843d6c8; the § 2 permit condition is in record lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb.","LR5 improvement 2026-12-16: split from the compound record lk-2ad7c532-8559-4778-bba3-cda998627889, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 245 § 3 duty of the permit holder to notify the persons concerned within five days. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e6"],"note":"Art. 245 § 3 itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 12° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ad7c532-8559-4778-bba3-cda998627889","evidenceIds":["e3"],"note":"Atomic successor: art. 245 § 3, third paragraph (permit holder's five-day notice duty)."},{"type":"DEPENDS_ON","target":"lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb","evidenceIds":["e1"],"note":"The Government's extension decision concerns the operations under art. 245 § 2 stated in that record."}]}
```

## lk-f550e5ce-2796-4d99-9713-ff0d51bb645e

- inputSha256: `9d788e7e6257faca633c4da84df741ee4dacac99a2f0e91590041987c90e5314`
- dependencyDigests: `{}`
- passages: brussels-cobat-194-2-notice-decree-2011-09-08/p-bbf7f5ceecd0dc9aff7a8ae6 (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-e656cd7159e9f1de6127cefb (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-4bcf474ee53daf30302e1a53 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-39a571f7a095f377980efdff (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-b200dcb18c0eac9bc6e38f6c (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-8b5c353ecfd2ed65b4c763b5 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-d0624c953c169a7cba4984a4 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-6db9c6b5ae3836e0926f7c10 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-f10391c172b243652dedd857 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c15afedcd549887df0bd8b08 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-daf0a01577c9b094b91254ef (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-e7f0c280009a80baafd09103 (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-2e4069298e74fd5887f701db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f550e5ce-2796-4d99-9713-ff0d51bb645e","kind":"obligation","title":"Brussels government decree of 8 September 2011 (COBAT art. 194/2) art. 5: the notice that a planning permit was granted is printed black on white DIN A3 paper and displayed legibly at the boundary of the property and the adjacent public road, parallel to it, at a height of 1.50 m, if need be on a hoarding or a panel on a post, and kept visible and legible for the whole display period; for infrastructure works it is displayed at least at two places on the section concerned, and every 100 m or on each section for works over 100 m or on several sections; for works over 1,000 m² of floor area the annex particulars are also reproduced in large characters on a panel of at least 4 m²","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-e656cd7159e9f1de6127cefb","quote":"Art. 2. L'avis requis par l'article 194/2, alinéa 1er, du CoBAT est conforme au modèle d'affiche figurant à l'annexe au présent arrêté."},{"id":"e2","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"L'affiche est imprimée en noir sur papier blanc de format DIN A3. Elle est disposée de façon à pouvoir être lue aisément, à la limite du bien et de la voie publique contiguë, parallèlement à celle-ci et à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet. Elle est maintenue en parfait état de visibilité et de lisibilité durant toute la durée de l'affichage."},{"id":"e3","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"2. Lorsqu'il s'agit d'un permis d'urbanisme relatif à des travaux d'infrastructure, l'avis doit être affiché de la même manière à deux endroits au moins sur la section de l'infrastructure concernée.\nSi les actes et travaux portent sur une section de plus de 100 mètres de long ou sur plusieurs sections différentes, cet affichage est requis, selon le cas, tous les 100 mètres ou sur chacune des sections."},{"id":"e4","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"3. Lorsqu'il s'agit d'actes ou de travaux portant sur une superficie de plancher de plus de 1 000 m2, les mentions reprises dans l'annexe doivent, en outre, être reproduites en grands caractères sur un panneau d'au moins 4 m2."},{"id":"e5","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-bbf7f5ceecd0dc9aff7a8ae6","quote":"2° \"travaux d'infrastructure : la création, la modification, la transformation et la suppression des voiries, ponts, tunnels, parkings sur le domaine public, voies ferrées, métro, ouvrages hydrauliques, égouts, canaux, ports, installations anti-bruit, ainsi que des conduites et installations de transport d'énergies, de matières premières et de télécommunications."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-f10391c172b243652dedd857","quote":"Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan."},{"id":"e7","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-39a571f7a095f377980efdff","quote":"Art. 4. L'avis est affiché au moins huit jours avant l'ouverture du chantier ou avant de poser les actes pour lesquels le permis a été délivré."},{"id":"e8","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-e7f0c280009a80baafd09103","quote":"vigueur : 1 octobre 2011"}],"actor":{"text":"The permit applicant, who under COBAT art. 194/2, first paragraph must post the notice on the site ('door de aanvrager'); the decree itself does not name the person.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Displays the notice (model in the annex) as a black-on-white DIN A3 poster, legible, at the boundary between the property and the adjacent public road, parallel to the road, at 1.50 m height, on a hoarding or panel on a post if needed, and keeps it visible and legible throughout the display period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For a planning permit for infrastructure works (roads, bridges, tunnels, public car parks, railways, metro, hydraulic works, sewers, canals, ports, noise barriers and energy, raw-material and telecommunication pipes and installations), the notice is displayed in the same way at least at two places on the section concerned, and every 100 m, or on each section, when the works cover more than 100 m or several sections.","evidenceIds":["e3","e5"]},{"text":"For acts or works on a floor area of more than 1,000 m², the annex particulars are also reproduced in large characters on a panel of at least 4 m².","evidenceIds":["e4"]}],"timing":[{"text":"The notice is displayed at least eight days before the site opens or before the acts for which the permit was issued are carried out (art. 4 of the decree), and under COBAT art. 194/2 before the start of the works and for their whole duration.","evidenceIds":["e7","e6"]},{"text":"The decree entered into force on 1 October 2011.","evidenceIds":["e8"]}],"quantities":[{"text":"Poster format DIN A3, height 1.50 m; at least two places for infrastructure works, one per 100 m beyond 100 m; extra panel of at least 4 m² above 1,000 m² of floor area.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel web page of the decree of 8 September 2011 in French (SHA-256 ce3156dd…); the page shows no consolidation date and no later amendment. Whether the decree is still in force unchanged on 9 December 2026, and whether COBAT art. 194/2 has since been renumbered or replaced, was not verified.","COBAT art. 194/2 is archived in Dutch (brussels-planning-code-cobat-2004) and is the subject of proposition lk-797f65bf-0ee7-4105-be1b-d325590496e8; art. 300, 4° of the Code makes non-compliance with art. 194/2 an offence (lk-f817d258-3f2e-4c61-96de-3c9f27a84dec). Art. 194/2 names the applicant as the person who posts the notice and the permit holder as the person who warns the municipality and the delegated official (art. 6 of the decree lists what that warning says). Art. 3 of the decree (contents: municipality, permit type and dates, authority, object, planned duration, contractor or site manager contact, site hours) was read as context and is not part of this proposition. The annex model was republished by an erratum in the Gazette of 27 September 2011.","The definition of infrastructure works quoted is from art. 1, 2°; the extracted text lacks a closing quotation mark after 'travaux d'infrastructure'.","Flie could remind the office to place and keep the poster and could hold the planned site data the poster needs; it cannot check placement on site.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-cobat-194-2-notice-decree-2011-09-08 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e8"],"note":"Entry into force that Justel shows for the Brussels Government Decree of 8 September 2011. The quoted Art. 194/2 of the planning code (CoBAT) already applied from 1 January 2010. No amendment markers appear in the archived text, whose copy is from 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f817d258-3f2e-4c61-96de-3c9f27a84dec

- inputSha256: `44db1603635de41ee0dab9a2dba75655f8fcdaecc203828971aa328cd43fb475`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-3744a9601261d5ca980046ae (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2a17a4ac5bd5316e3089bcd (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-afdba3a48c441200adee0db9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1cf8c0e021c3afb25fdd270d (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-619ed63b963878cc2b820e30 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-fd1f08d0b6c64ce2c064cbf9 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3350181c8fb114a8f8ec1c70 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-da5dc5849f4baf8808319601 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f817d258-3f2e-4c61-96de-3c9f27a84dec","kind":"prohibition","title":"Brussels CoBAT art. 300: carrying out acts and works that need a planning permit without that permit or after it has expired, continuing or keeping such works, infringing the binding provisions of plans, building regulations or permits, and failing to comply with art. 194/2 are offences","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"1° [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"2° [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"3° [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"4° de bepalingen [2 van het artikel 194/2]2 niet in acht nemen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-1cf8c0e021c3afb25fdd270d","quote":"Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1°, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-3350181c8fb114a8f8ec1c70","quote":"Kan worden bestraft met een administratieve geldboete van 250 tot 100.000 euro in functie van het aantal en de ernst van de vastgestelde inbreuken, elke persoon die één van de in artikel 300 bedoelde misdrijven heeft gepleegd en die niet aan strafrechtelijke vervolging is onderworpen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-afdba3a48c441200adee0db9","quote":"(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone who carries out, continues or maintains the acts and works concerned, which can include the contractor executing them.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Must not carry out acts and works subject to a planning permit (arts. 98 and 103) without a prior permit or after its expiry, nor infringe plans, building regulations or permit conditions, nor disregard art. 194/2.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The acts and works are of the kind that require a planning permit under arts. 98 and 103.","evidenceIds":["e1"]},{"text":"The offences lead either to criminal prosecution or to an administrative fine, without prejudice to the restoration claim of art. 310.","evidenceIds":["e5"]},{"text":"A person other than the offender commits an offence only by knowingly continuing acts or maintaining works carried out without a permit or after its expiry or annulment (2°/1).","evidenceIds":["e6"]}],"exceptions":[{"text":"Failure to carry out urban charges imposed under art. 100 or 112 is excluded from offence 3°.","evidenceIds":["e3"]}],"quantities":[{"text":"Administrative fine of 250 to 100,000 euro, by the number and gravity of the offences, for a person who committed an art. 300 offence and is not prosecuted (art. 313/2).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). Whether the article is unchanged on 9 December 2026 was not verified.","The offences lead either to criminal prosecution or to an administrative fine (art. 300/1); the criminal penalties in the following articles were not read. Art. 313/1 concerns estate agents and notaries, not these offences.","Art. 194/2 (posting the permit notice, keeping the permit on site, notifying the start of works at least eight days before) is in the archived text and is covered by proposition lk-797f65bf. The heritage and archaeology offences of art. 300, 5° and 9° to 12°, and 3°/1 (sale and lease advertising) and 13° (tax on derelict business sites), are not restated here; several are referred to in the propositions on arts. 214, 232, 245 and 246.","Whether a contractor, as opposed to the client, is the 'overtreder' in a given case is a question of criminal law the quoted text does not settle.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e8"],"note":"Start that Justel shows for Art. 300 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. The administrative fine of Arts. 300/1 and 313/2 dates from 1 August 2014. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f917b531-6442-4c6f-a007-c8a25908ba22

- inputSha256: `ec84e712173b53aed1708df8b772df77b3f0fffddaf6e96d962b5c1c52fa151e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-94a9105c87b7c77cfb1a4db6 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-fb315d43a5e8faecf09c0c46 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2c5890565f28d0e208021f5d (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-3744a9601261d5ca980046ae (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-e2a17a4ac5bd5316e3089bcd (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-afdba3a48c441200adee0db9 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-1cf8c0e021c3afb25fdd270d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f917b531-6442-4c6f-a007-c8a25908ba22","kind":"obligation","title":"Brussels CoBAT art. 246 § 2: where surveys or excavations reveal archaeological goods of exceptional value and the Government declares of public utility an extension of the preservation period, the decision is notified by registered letter to the owner of the site and, for a find during the execution of a planning or subdivision permit, to the permit holder; within five days of receiving it the owner informs the tenant or user of the property by registered letter and the permit holder informs everyone who would have been charged with carrying out the permitted acts; failing to give these notices is an offence (art. 300, 12°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-fb315d43a5e8faecf09c0c46","quote":"De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-e2a17a4ac5bd5316e3089bcd","quote":"wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 § 1, vierde lid en § 2, tweede lid, 245 § 3, derde lid en 246, § 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-afdba3a48c441200adee0db9","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The owner of the archaeological site and, for a find during the execution of a planning or subdivision permit, the permit holder.","evidenceIds":["e1","e3"]},"action":{"text":"Within five days of receiving the Government's extension decision, the owner informs the tenant or user of the property by registered letter, and the permit holder informs everyone who would have been charged with carrying out the acts covered by the permit. Failing to give these notices is an offence for the owner or the permit holder (art. 300, 12°).","evidenceIds":["e1","e5"]},"conditions":[{"text":"The Government has declared of public utility an extension of the § 1 period, for additional surveys or excavations or to start a listing or protection procedure, because goods of exceptional value were revealed.","evidenceIds":["e2"]},{"text":"The decision has been notified by registered letter to the owner and, where applicable, to the permit holder; the notice to the permit holder mentions the obligation.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within five days of receiving the notification of the extension decision.","evidenceIds":["e1"]}],"quantities":[{"text":"Five days.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked.","Failing to give these notices is an offence for the owner or the permit holder (art. 300, 12°, which also covers the parallel notices of arts. 244 and 245 § 3); the penalties are not restated here. The parallel duty after an extension under art. 245 § 3 is record lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6. A contractor named in the permit-holder's notice receives information only; the text puts no duty on the contractor.","Damage from excavations and surveys declared of public utility under art. 246 § 2 must be compensated (art. 247); the Government's compensation rules are not archived.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report with the § 2 extension notices (filed there as a condition, with only the permit holder's half); this successor states both five-day notices, the owner's to the tenant or user and the permit holder's to those charged with the works, and the art. 300, 12° offence. Quotations re-read in p-eea72aef133e190c47573fc7 and p-3d1af81072f7a12b6fe5693c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e6"],"note":"Art. 246 § 2 itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 12° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 2 (extension decision and the owner's and permit holder's five-day notices), with art. 300, 12°."}]}
```

## lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef

- inputSha256: `746338e2f8038f2cfd61f3e206e52e5bc692289315bf6c63c0af611e09101dc8`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-60c95ec1024bc3a8e8a55730 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-d765758c316f3d56e3dcbf3e (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-c35bc78bbbca4de5806bf010 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-005e7a01954ee91d154b0028 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-cdbf8898f370633049a6a5f7 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-b75e7fefba4b6b17fe10bf37 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-8d263095d2978f15c4d85725 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-056ea7a136ce8bfd6ff8d916 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-2d9353fe1a9b58a9c87db796 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-5c92ce64cef171a2218f6d86 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-9749a58b754ce73a6f3aaa39 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-87e2dd8f98c214a041c34b22 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-b9d64b0f4581d5906ce4d5b8 (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-64f96c328452505fd58f69a2 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef","kind":"deadline","title":"Brussels Planning Code arts. 126/1, 177/1 and 188/4: before the decision the applicant may amend its permit application (not during the special publicity measures), by first announcing it by registered letter, which suspends the decision period until the authority acknowledges the complete amended file (or fails to act within thirty days); the amendments must be filed within six months or the application lapses; from 20 August 2026 art. 177/1 does not apply to renewable-energy applications under chapter IIIter (art. 197/21, third paragraph)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Voorafgaand aan de beslissing van het college van burgemeester en schepenen kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 125, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"De aanvrager verwittigt het college van burgemeester en schepenen bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 156 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Binnen een termijn van zes maanden vanaf de kennisgeving aan het college van burgemeester en schepenen, worden de wijzigingen ingediend door de aanvrager.\nNa deze termijn, vervalt de vergunningsaanvraag."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.\nNa deze termijn vervalt de vergunningsaanvraag."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"Voorafgaand aan de beslissing van de Regering, kan de aanvrager zijn vergunningsaanvraag wijzigen."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan bezwaren die het oorspronkelijke project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project, bedoeld in artikel 126, § 11, uit de aanvraag willen schrappen, dan beslist het college van burgemeester en schepenen over de gewijzigde aanvraag, zonder deze opnieuw te onderwerpen aan de reeds uitgevoerde onderzoekshandelingen."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de voorwaarden bedoeld in § 5, wordt de gewijzigde aanvraag opnieuw onderworpen aan de onderzoekshandelingen die het college van burgemeester en schepenen bepaalt."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief."},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"De aanvrager verwittigt de Regering per aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 188/3 bedoelde termijn wordt geschorst vanaf de datum van verzending van de aangetekende brief."},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"Binnen een termijn van zes maanden na de kennisgeving aan de Regering, worden de wijzigingen aangebracht door de aanvrager.\nNa deze termijn vervalt de vergunningsaanvraag."},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking in toepassing van artikel 188/2, mag de aanvraag niet worden gewijzigd tussen de datum van instelling van het beroep en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9."},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"controleert de Regering of het dossier volledig is en of de gewijzigde aanvraag met het oog op de in § 5 bedoelde voorwaarden opnieuw moet worden onderworpen aan onderzoekshandelingen"},{"id":"e15","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag."},{"id":"e16","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-64f96c328452505fd58f69a2","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:"},{"id":"e17","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-9749a58b754ce73a6f3aaa39","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e18","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"Bij ontstentenis van afgifte van het ontvangstbewijs, of van de kennisgeving dat het dossier niet volledig is binnen de termijn bedoeld in het eerste lid, wordt de in § 2 bedoelde opschorting opgeheven en begint de termijn waarin het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 van dit Wetboek, opnieuw te lopen vanaf de dag volgend op de vervaldag van de in dit lid genoemde termijn."},{"id":"e19","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het in § 4 bedoelde ontvangstbewijs van het volledige dossier, en de termijn waarbinnen het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 begint opnieuw te lopen."},{"id":"e20","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-d765758c316f3d56e3dcbf3e","quote":"In dat geval vervalt de in § 2 bedoelde opschorting en begint, in afwijking op artikel 156 van dit Wetboek, de termijn waarin het college van burgemeester en schepenen zijn beslissing moet bekendmaken pas te lopen vanaf de verzending van het ontvangstbewijs bedoeld in § 4, eerste lid.]1"},{"id":"e21","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn."},{"id":"e22","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in § 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in."},{"id":"e23","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-cdbf8898f370633049a6a5f7","quote":"In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid.]1"},{"id":"e24","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"Bij ontstentenis van afgifte van het ontvangstbewijs of van kennisgeving van de onvolledigheid van het dossier binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde opschorting opgeheven en begint de termijn waarbinnen de Regering haar beslissing ter kennis moet brengen overeenkomstig artikel 188/3 opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde vervaltermijn."},{"id":"e25","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-056ea7a136ce8bfd6ff8d916","quote":"De in § 2 bedoelde schorsing wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 4, en de termijn waarbinnen de Regering haar beslissing moet meedelen overeenkomstig artikel 188/3, begint opnieuw te lopen.]1"}],"actor":{"text":"Applicant for an urban planning permit (before the municipality, the delegated official or the Government on appeal).","evidenceIds":["e1","e5","e7"]},"action":{"text":"May amend the application before the decision, after notifying the authority by registered letter of its intention; the decision period is suspended from the sending of that letter.","evidenceIds":["e1","e3","e5","e10","e7","e11"]},"conditions":[{"text":"When the application is subject to special publicity measures: no amendment between receipt of the acknowledgement of a complete file (before the Government: the date the appeal was lodged) and the end of those measures.","evidenceIds":["e2","e13"]},{"text":"Minor amendments that do not affect the object of the project and answer objections, or that remove derogations, are decided without repeating the inquiry steps. Before the college (art. 126/1 § 6) and the delegated official (art. 177/1 § 6, read, not quoted) other amendments go through new inquiry steps; art. 188/4 has no such paragraph for the Government, but its § 4 has the Government check, within thirty days of receiving the amendment, whether the amended application must again go through inquiry steps in view of the § 5 conditions.","evidenceIds":["e8","e9","e14"]}],"exceptions":[{"text":"From 20 August 2026, art. 177/1 (amendment before the delegated official) does not apply while an application under chapter IIIter is being handled, i.e. applications concerning exclusively solar installations of 100 kW or less, exclusively non-geothermal heat pumps under 50 MW, a combination of both, or exclusively geothermal heat pumps (art. 197/19 § 1, 1° to 4°) (record lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858). Art. 197/21 does not mention art. 188/4; whether an amendment on appeal before the Government is possible for such applications was not established.","evidenceIds":["e15","e16","e17"]}],"timing":[{"text":"The amendments must be filed within six months of the notification to the authority; after that the application lapses.","evidenceIds":["e4","e6","e12"]},{"text":"End of the suspension: if the amendments are minor (§ 5), the suspension is lifted on the date the acknowledgement of the complete file is sent and the decision period resumes; otherwise (§ 6, municipality and delegated official) the suspension lapses and the decision period only starts from that acknowledgement. If neither an acknowledgement nor a notice of incompleteness is sent within thirty days of receiving the amended application (or the missing documents), the suspension is lifted and the decision period runs again from the day after that period expires. Art. 188/4 § 5 states the same lifting for the Government; it has no § 6.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The authority then checks completeness within 30 days; if documents are missing and none are supplied within six months, the application lapses (art. 126/1 § 4, art. 177/1 § 4, art. 188/4 § 4, read). Art. 191 (separate proposition) covers amendments asked by the authority.","Art. 197/10bis § 1 (inserted with effect from 13 May 2021) reduces the two thirty-day periods of art. 177/1 § 4, first paragraph, to twenty days for chapter IIIbis applications; under art. 197/1 that chapter covers school-capacity and social-housing applications filed between 13 May 2021 and 30 June 2025, so it matters only for applications still pending from that period.","The three articles (college, delegated official, Government on appeal) are kept in one record because they lay down the same amendment mechanism with stated per-article differences (publicity window, suspended period, § 6 only for the college and delegated official, the 2026 exclusion of art. 177/1 alone); each is independently amendable and must be re-checked separately.","LR5 improvement 2026-12-16: both blind Opus initial reviews (run-lr5-opus-w21-97ea-a and -b, package lp-97ea8894074056870669813f) found the record missed the art. 197/21, third paragraph, exclusion of art. 177/1 for chapter IIIter applications since 20 August 2026; added it as an exception with the art. 197/19 § 1 scope, added the end of the suspension (§§ 4-6 of each article) to the timing and the art. 197/10bis § 1 chapter IIIbis variant to the limitations. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 25 December 2026: the quotations from brussels-planning-code-cobat-2004 now cite the fresh official Justel copy archived as brussels-planning-code-cobat-2004-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs and hashes of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e17"],"note":"Latest start among the parts the record states: the exception of Art. 197/21, third paragraph, of the Brussels Planning Code (CoBAT/BWRO), inserted by the Government decree of 9 July 2026. The main rules of Arts. 126/1, 177/1 and 188/4 applied without that exception from 1 September 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013-recopy-2026-12 p-71ee52b016ac5121dceac459 (cited by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
Art. VI.91.[1 § 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 § 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
§ 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
§ 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorieën van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
§ 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorieën van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 § 1. Deze titel is niet van toepassing op financiële diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van België en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financiële diensten die Hij bepaalt.
§ 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### economic-law-code-2013-recopy-2026-12 p-691d383836241627855e41eb (cited by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
[2 § 3. Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan meer dan vijfentwintig procent van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die een professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]2
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 14, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/2. [1 Indien alle of bepaalde bedingen van de overeenkomst schriftelijk zijn, moeten ze duidelijk en begrijpelijk zijn opgesteld.
Een overeenkomst kan onder meer worden geïnterpreteerd aan de hand van de marktpraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 15, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/3. [1 § 1. Voor de toepassing van deze titel is elk beding van een overeenkomst gesloten tussen ondernemingen dat, alleen of in samenhang met één of meer andere bedingen, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig.
§ 2. Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van enerzijds de prijs of vergoeding en anderzijds de als tegenprestatie te leveren producten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/4. [1 Zijn onrechtmatig, de bedingen die ertoe strekken :
1° te voorzien in een onherroepelijke verbintenis van de andere partij terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil;
2° de onderneming het eenzijdige recht te geven om een of ander beding van de overeenkomst te interpreteren;
3° in geval van betwisting, de andere partij te doen afzien van elk middel van verhaal tegen de onderneming;
4° op onweerlegbare wijze de kennisname of de aanvaarding van de andere partij vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen vóór het sluiten van de overeenkomst.]1
----------
```

### economic-law-code-2013-recopy-2026-12 p-86b29c39fdd398f40c836e56 (cited by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 17, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/5.[1 Worden behoudens bewijs van het tegendeel vermoed onrechtmatig te zijn de bedingen die ertoe strekken :
1° de onderneming het recht te verlenen om zonder geldige reden de prijs, de kenmerken of de voorwaarden van de overeenkomst eenzijdig te wijzigen;
2° een overeenkomst van bepaalde duur stilzwijgend te verlengen of te vernieuwen, zonder opgave van een redelijke opzegtermijn;
3° zonder tegenprestatie het economische risico op een partij leggen indien die normaliter op de andere onderneming of op een andere partij bij de overeenkomst rust;
4° op ongepaste wijze de wettelijke rechten van een partij uit te sluiten of te beperken in geval van volledige of gedeelde wanprestatie of gebrekkige uitvoering door de andere onderneming van een van haar contractuele verplichtingen;
5° onverminderd [2 artikelen 5.90 tot 5.96]2 van het Burgerlijk Wetboek, de partijen te verbinden zonder opgave van een redelijke opzegtermijn;
6° de onderneming te ontslaan van haar aansprakelijkheid voor haar opzet, haar zware fout of voor die van haar aangestelden of, behoudens overmacht, voor het niet-uitvoeren van de essentiële verbintenissen die het voorwerp van de overeenkomst uitmaken;
7° de bewijsmiddelen waarop de andere partij een beroep kan doen te beperken;
8° in geval van niet-uitvoering of vertraging in de uitvoering van de verbintenissen van de andere partij, schadevergoedingsbedragen vast te stellen die kennelijk niet evenredig zijn aan het nadeel dat door de onderneming kan worden geleden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 18, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2022-04-28/25, art. 17, 118; Inwerkingtreding : 01-01-2023>
Art. VI.91/6. [1 Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 19, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/7. [1 Teneinde het evenwicht van de rechten en de plichten tussen partijen te verzekeren bij de verkoop van producten of teneinde de eerlijkheid bij transacties tussen ondernemingen te verzekeren, kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad en op de gemeenschappelijke voordracht van de ministers bevoegd voor Economie en Middenstand, voor de sectoren van de professionele activiteit of voor de categorieën van producten die hij aanwijst, de artikelen VI.91/4 en VI.91/5 aanvullen.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadplegen de ministers de Hoge Raad voor de Zelfstandigen en de K.M.O. en de bijzondere raadgevende commissie "Onrechtmatige bedingen", bedoeld in artikel VI.86, en bepalen de redelijke termijn waarbinnen het advies moet worden gegeven. Eenmaal deze termijn is verstreken, is het advies niet meer vereist.
De Ministers die Economie en Middenstand tot hun bevoegdheid hebben stellen om de vier jaar een verslag over de toepassing van het eerste lid voor aan de Kamer van volksvertegenwoordigers.]1
----------
```

### economic-law-code-2013-recopy-2026-12 p-33d5b9a7830ddb48c44ee40e (context by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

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

### economic-law-code-2013-recopy-2026-12 p-7b43947c1e74d7dc569e0898 (context by lk-20d86327-ecf3-4026-9d57-e1dcf3c36118)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 20, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/8.[1 § 1. In voorkomend geval kan op de bijzondere raadgevende commissie "Onrechtmatige bedingen" een beroep worden gedaan door de minister of de minister bevoegd voor Middenstand, wanneer deze het bestaan van een onevenwicht tussen de rechten en plichten van de partijen in de contractvoorwaarden van sommige beroepsactiviteitsectoren vaststellen.
De interprofessionele en bedrijfsgroeperingen kunnen de bijzondere raadgevende commissie "Onrechtmatige bedingen" om advies verzoeken over modelovereenkomsten gesloten in hun beroepsactiviteitsectoren.
In de gevallen bedoeld in de vorige leden, zal de bijzondere raadgevende commissie "Onrechtmatige bedingen" kennis nemen van de bedingen en voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
[2 § 1/1. De bijzondere raadgevende commissie Onrechtmatige bedingen kan de ondernemingen die actief zijn in een sector die het voorwerp uitmaakt van een vraag om advies, eisen dat zij haar, binnen de termijn die zij vaststelt, hun bedingen en contractvoorwaarden overmaken.
De betrokken ondernemingen kunnen zich bij dit verzoek niet beroepen op het bedrijfsgeheim, noch op een geheimhoudingsclausule.
De leden van de bijzondere raadgevende commissie Onrechtmatige bedingen en al diegenen die aan haar werkzaamheden deelnemen, zijn gehouden tot geheimhouding voor de feiten, daden en inlichtingen waarvan zij uit hoofde van hun ambt kennis hebben.]2
§ 2. De bijzondere raadgevende commissie "Onrechtmatige bedingen" maakt geen vertrouwelijke of bedrijfsgevoelige bedingen of voorwaarden bekend in hun beroepsactiviteitsectoren.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 21, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 23, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/9. [1 § 1. De bijzondere raadgevende commissie Onrechtmatige bedingen doet de volgende aanbevelingen :
1° de wijziging van de artikelen VI.91/4 en VI.91/5;
2° de formulering of interpretatie van bedingen of voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
§ 2. In het raam van haar bevoegdheden kan de bijzondere raadgevende commissie Onrechtmatige bedingen aan de ministers wijzigingen in de reglementaire besluiten voorstellen die haar wenselijk lijken.
§ 3. De bijzondere raadgevende commissie Onrechtmatige bedingen stelt jaarlijks een verslag op over haar werkzaamheden en maakt dit verslag bekend. Dat verslag omvat onder meer de volledige tekst van de aanbevelingen en voorstellen die zij in de loop van het jaar gedaan heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 22, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/10. [1 Om de vier jaar vanaf de datum van inwerkingtreding van de betrokken bepalingen evalueert de FOD Economie de toepassing van de bepalingen van artikelen VI.91/2 tot VI.91/6, en in voorkomend geval de besluiten genomen in uitvoering van de artikelen VI.91/1 en VI.91/7.]1
----------
```

### economic-law-code-2013-recopy-2026-12 p-c1517f48169957308ef16fff (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Tekst
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
```

### economic-law-code-2013-recopy-2026-12 p-42aeb9938a3f2a5927dbe7db (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.1.[1 Behoudens andersluidende bepaling [3 ...]3, wordt voor de toepassing van dit Wetboek verstaan onder :
1° [3 onderneming : elk van volgende organisaties :
(a) iedere natuurlijke persoon die zelfstandig een beroepsactiviteit uitoefent;
(b) iedere rechtspersoon;
(c) iedere andere organisatie zonder rechtspersoonlijkheid.
Niettegenstaande het voorgaande zijn geen ondernemingen, behoudens voor zover anders bepaald in de hierna volgende boeken of andere wettelijke bepalingen die in dergelijke toepassing voorzien :
(a) iedere organisatie zonder rechtspersoonlijkheid die geen uitkeringsoogmerk heeft en die ook in feite geen uitkeringen verricht aan haar leden of aan personen die een beslissende invloed uitoefenen op het beleid van de organisatie;
(b) iedere publiekrechtelijke rechtspersoon die geen goederen of diensten aanbiedt op een markt;
(c) de Federale Staat, de gewesten, de gemeenschappen, de provincies, de hulpverleningszones, de prezones, de Brusselse Agglomeratie, de gemeenten, de meergemeentezones, de binnengemeentelijke territoriale organen, de Franse Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie, de Gemeenschappelijke Gemeenschapscommissie en de openbare centra voor maatschappelijk welzijn;]3
2° consument : iedere natuurlijke persoon die handelt voor doeleinden die buiten zijn handels-, bedrijfs-, ambachts- of beroepsactiviteit vallen;
3° minister : de minister bevoegd voor Economie;
4° producten : goederen en diensten, onroerende goederen, rechten en verplichtingen;
5° dienst : elke prestatie verricht door een onderneming in het kader van haar professionele activiteit of in uitvoering van haar statutair doel;
6° goederen : de lichamelijke roerende zaken;
7° gedragscode : een overeenkomst of een aantal niet bij wettelijke, reglementaire of bestuursrechtelijke bepalingen voorgeschreven regels waarin wordt vastgesteld hoe ondernemingen die zich aan de code binden, zich moeten gedragen met betrekking tot een of meer handelspraktijken of bedrijfssectoren;
8° lidstaat : een lidstaat van de Europese Unie of in zoverre het akkoord over de Europese Economische Ruimte het voorziet, een Staat die dit akkoord heeft ondertekend;
9° werkdagen : het geheel van alle kalenderdagen met uitsluiting van de zondagen en wettelijke feestdagen. Als een termijn, uitgedrukt in werkdagen, op een zaterdag afloopt, wordt hij verlengd tot de eerstvolgende werkdag;
10° adres : een geografisch adres en, in voorkomend geval, het elektronisch adres;
11° elektronisch adres : een geheel van elektronische gegevens waarmee een persoon elektronisch kan gecontacteerd worden;
12° geografisch adres : het geheel van geografische gegevens omvattend, in voorkomend geval, het huisnummer, de straat, de postcode en de gemeente waar een persoon een vestiging heeft of gecontacteerd kan worden;
```

### economic-law-code-2013-recopy-2026-12 p-6de46b3b8ef24e21c2199255 (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
13° FOD Economie : de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie;
[2 14° beoefenaar van een vrij beroep: elke onderneming wiers activiteit er hoofdzakelijk in bestaat om, op onafhankelijke wijze en onder eigen verantwoordelijkheid, intellectuele prestaties te verrichten waarvoor een voorafgaande opleiding en een permanente vorming is vereist en die onderworpen is aan een plichtenleer waarvan de naleving door of krachtens een door de wet aangeduide tuchtrechtelijke instelling kan worden afgedwongen;]2
[4 15° duurzame gegevensdrager: elk hulpmiddel dat een fysieke persoon of rechtspersoon in staat stelt om persoonlijk aan hem gerichte informatie op te slaan, op een wijze die deze informatie voor hem toegankelijk maakt voor toekomstig gebruik gedurende een tijdsduur die is afgestemd op het doel waarvoor de informatie kan dienen, en die een ongewijzigde reproductie van de opgeslagen informatie mogelijk maakt. Voor zover deze functionaliteiten bewaard worden, kunnen als duurzame gegevensdrager beschouwd worden het papier of, in een digitale omgeving, een e-mail ontvangen door de bestemmeling of een elektronisch document bewaard op een opslagapparaat of toegevoegd aan een e-mail ontvangen door de bestemmeling;]4
[5 16° omzet voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het bedrag van de andere dan niet-recurrente ontvangsten;
17° balanstotaal voor de ondernemingen die in toepassing van artikel III.85 een vereenvoudigde boekhouding voeren: het grootste van de twee bedragen vermeld onder de bezittingen en de schulden.]5
[4 Wanneer de uitdrukking "duurzame gegevensdrager" voorkomt in een wettelijke of reglementaire bepaling, moet ervan worden uitgegaan dat het begrip gedefinieerd is overeenkomstig de definitie bedoeld in 15° van het eerste lid;]4
[7 18° persoonsgegevens: de persoonsgegevens zoals gedefinieerd in artikel 4, punt 1), van Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.]7
[6 Het eerste lid, 1°, 4°, en 5°, is niet van toepassing op boek XI. Het eerste lid, 8°, is niet van toepassing op boek XI, titels 3 tot en met 8.]6]1
----------
(1)<Ingevoegd bij W 2013-11-07/33, art. 2, 006; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 5)>
(2)<W 2017-08-11/14, art. 65, 058; Inwerkingtreding : 01-05-2018>
(3)<W 2018-04-15/14, art. 35, 059; Inwerkingtreding : 01-05-2018>
(4)<W 2018-09-20/14, art. 3, 067; Inwerkingtreding : 20-10-2018>
(5)<W 2019-03-23/06, art. 27, 070; Inwerkingtreding : 01-05-2019>
(6)<W 2018-07-08/06, art. 3, 061; Inwerkingtreding : 01-12-2020>
(7)<W 2022-05-08/01, art. 3, 107; Inwerkingtreding : 28-05-2022>
Titel 2. - Definities eigen aan bepaalde boeken
HOOFDSTUK 1. [1 Definities eigen aan boek III.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013-recopy-2026-12 p-6e369c7497be958af27107c3 (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.2.[1 Voor de toepassing van boek III gelden de volgende definities :
1° Kruispuntbank van Ondernemingen : register, opgericht binnen de FOD Economie, K.M.O., Middenstand en Energie, die belast is met de opdrachten bedoeld in artikel III.15;
2° bevoegde autoriteit : elke autoriteit of instantie die een toezichthoudende of regelgevende rol vervult ten aanzien van dienstenactiviteiten; met name de administratieve autoriteiten, met inbegrip van de rechtbanken die in die hoedanigheid optreden, de beroepsorden of andere professionele organen die in het kader van hun juridische autonomie de toegang tot de dienstenactiviteiten of de uitoefening ervan collectief regelen;
3° dienstverrichter : iedere natuurlijke persoon onderdaan van een lidstaat of rechtspersoon in de zin van artikel 54 van het VWEU, gevestigd in een lidstaat die een dienst aanbiedt of verricht;
4° vergunningstelsel : elke procedure die voor een dienstverrichter of voor een afnemer de verplichting inhoudt bij een bevoegde autoriteit stappen te ondernemen ter verkrijging van een formele of stilzwijgende beslissing over de toegang tot of de uitoefening van een dienstenactiviteit;
5° dienst : elke economische activiteit, anders dan in loondienst, die gewoonlijk tegen vergoeding geschiedt, bedoeld in artikel 57 van het VWEU;
6° vestiging : de daadwerkelijke uitoefening van een economische activiteit, zoals bedoeld in artikel 49 van het VWEU, door de dienstverrichter voor onbepaalde tijd en vanuit een duurzame infrastructuur van waaruit daadwerkelijk diensten worden verricht;
7° afnemer : iedere natuurlijke persoon die onderdaan is van een lidstaat of die rechten heeft die hem door communautaire besluiten zijn verleend, of iedere rechtspersoon in de zin van artikel 54 van het VWEU die in een lidstaat is gevestigd en, al dan niet voor beroepsdoeleinden, van een dienst gebruik maakt of wil maken;
8° gereglementeerd beroep : een beroepswerkzaamheid of een geheel van beroepswerkzaamheden waartoe de toegang of waarvan de uitoefening of één van de wijzen van uitoefening krachtens wettelijke of bestuursrechtelijke bepalingen direct of indirect afhankelijk wordt gesteld van het bezit van bepaalde beroepskwalificaties; met name het voeren van een beroepstitel die door wettelijke of bestuursrechtelijke bepalingen beperkt is tot personen die een specifieke beroepskwalificatie bezitten, geldt als een wijze van uitoefening;
9° [3 ...]3
10° [3 ...]3
11° [3 ...]3
12° vereiste : elke verplichting, verbodsbepaling, voorwaarde of beperking uit hoofde van de wet, het reglement of administratieve bepalingen of voortvloeiend uit de rechtspraak, de administratieve praktijk, de regels van beroepsorden of de collectieve regels van beroepsverenigingen of andere beroepsorganisaties, die deze in het kader van de hun toegekende juridische bevoegdheden hebben vastgesteld;
13° ondernemingsloket : de instelling die erkend is in uitvoering van boek III, titel 2, hoofdstuk 3 en belast is met taken van openbare dienst of van algemeen belang bedoeld in deze titel 2;
14° [3 ...]3
15° rechtspersonenregister : deelverzameling van de Kruispuntbank van Ondernemingen omvattende de gegevens van de in de Kruispuntbank van Ondernemingen geregistreerde rechtspersonen;
16° vestigingseenheid : een plaats die men geografisch gezien kan identificeren door een adres [4 in België]4, waar ten minste een activiteit van de [3 geregistreerde entiteit]3 wordt uitgeoefend of van waaruit de activiteit wordt uitgeoefend;]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2016-05-04/13, art. 12, 034; Inwerkingtreding : 01-06-2016>
```

### economic-law-code-2013-recopy-2026-12 p-a38e5aa571d586c7b7575c13 (cited by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
(3)<W 2018-04-15/14, art. 36, 059; Inwerkingtreding : 01-11-2018>
(4)<W 2024-02-09/19, art. 3, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013-recopy-2026-12 p-419016209221e2d45629bfdb (context by lk-61ecc235-7088-42b1-831c-436f5138a34f)

```text
Art. I.3. [1 Voor de toepassing van boek III, titel 1, gelden de volgende definities :
1° dwingende redenen van algemeen belang : redenen zoals in het bijzonder de openbare orde, de openbare veiligheid, de staatsveiligheid, de volksgezondheid, de handhaving van het financiële evenwicht van het sociale zekerheidsstelsel, de bescherming van consumenten, afnemers van diensten en werknemers, de eerlijkheid van handelstransacties, de fraudebestrijding, de bescherming van het milieu en het stedelijke milieu, dierenwelzijn, de intellectuele eigendom, het behoud van het nationaal historisch en artistiek erfgoed en doelstellingen van het sociaal beleid en het cultuurbeleid;
2° beroepsaansprakelijkheidsverzekering : een door de dienstverrichter afgesloten verzekering ter dekking, jegens afnemers en, in voorkomend geval, derden, van zijn eventuele aansprakelijkheid in het geval van schade voortvloeiend uit de verrichting van de dienst;
3° arbeidsrecht : alle wettelijke, reglementaire of conventionele bepalingen betreffende de arbeids- en tewerkstellingsvoorwaarden met inbegrip van het welzijn van werknemers bij de uitvoering van hun werk en de daarmee gepaard gaande organisatorische structuren, alsook de controles en de sancties die daarop betrekking hebben en ook de relaties tussen de sociale partners, zoals het recht om collectieve arbeidsovereenkomsten te onderhandelen en deze te sluiten en toe te passen en het recht om te staken en vakbondsacties te voeren;
4° lidstaat van vestiging : de lidstaat op wiens grondgebied de betrokken dienstverrichter is gevestigd;
5° recht van sociale zekerheid : alle wets-, verordenings- en sectorale bepalingen betreffende de inning van de bijdragen en de organisatie en toekenning van de sociale uitkeringen waarop de sociaal verzekerden recht hebben en die tot doel hebben een al dan niet beroepsgebonden inkomen toe te kennen, te vervangen of aan te vullen, om ze te vrijwaren tegen de gevolgen van de sociale risico's die gedekt worden in de reglementeringen betreffende de verzekeringsplicht voor werknemers en zelfstandigen, geneeskundige verzorging en uitkeringen, arbeidsongevallen en beroepsziekten, pensioenen, gezinsbijslag, werkloosheid, jaarlijkse vakantie, tegemoetkomingen voor personen met een handicap;
6° federale coördinator : de natuurlijke persoon benoemd binnen de FOD Economie, om in het kader van de administratieve samenwerking, bepaald in de artikelen XV.35 tot XV.48, het aanspreekpunt te zijn tussen de Europese Commissie en de bevoegde autoriteiten bedoeld in artikel I.2, 2°.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b9d64b0f4581d5906ce4d5b8 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1° of 2°, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-64f96c328452505fd58f69a2 (cited by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/19. [1 § 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3° die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1° en 2° ;
4° die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, § 1, 3°, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1°.
§ 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in § 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
§ 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovoltaïsche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-5c92ce64cef171a2218f6d86 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-9749a58b754ce73a6f3aaa39 (cited by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4° bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, § 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, § 11, 177, § 2, 207 § 3 en 237 § 1, wordt de aanvraag, voor de in artikel 197/19, 1° tot en met 3° bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-87e2dd8f98c214a041c34b22 (cited by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, § 1, 1°, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6d0e606b3cfe7f234ee518b7 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ed8679f4b90e192ed02150e1 (cited by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 123/2.[1 § 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1° wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3° wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4° wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5° wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6° wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
§ 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
§ 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e1c912297a0209db010d0f21 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e2935b3554a9df53d7a722a2 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 175/21. (oud artikel 148) [1 § 1. In uitzonderlijke omstandigheden kan de overlegcommissie in een bijzonder met redenen omkleed advies, de Regering aanbevelen een effectenstudie te laten verrichten.
[1 Onder uitzonderlijke omstandigheden moet worden begrepen elk aanzienlijk negatief effect dat een project, opgenomen in bijlage B, kan hebben op een of meer van de factoren, opgenomen in artikel 175/1, § 2, en waarvan de vermoedelijke omvang van dien aard is dat het gerechtvaardigd is om een effectenbeoordeling van het project te laten opmaken door een erkende opdrachthouder voor effectenstudies, onder toezicht van een begeleidingscomité]1
§ 2. Wanneer de Regering van mening is dat een effectenstudie dient te worden verricht, brengt ze haar beslissing ter kennis van de aanvrager [1 en van de gemachtigde ambtenaar]1 binnen dertig dagen vanaf de ontvangst van het dossier.
[1 In dit geval wordt de procedure voortgezet overeenkomstig artikelen 175/5 en volgende.]1
§ 2/1. Wanneer de Regering een dergelijke studie niet geschikt acht, omkleedt zij haar beslissing met redenen en zendt zij het dossier binnen de in het eerste lid van § 2 bedoelde termijn aan de uitreikende overheid.
§ 3. Het stilzwijgen van de Regering na het verstrijken van de in § 2 bedoelde termijn geldt als een weigering om de effectenstudie te laten uitvoeren.
§ 4. Wanneer de effectenstudie is uitgevoerd, moet het dossier dat overeenkomstig artikel [1 175/13]1, aan het openbaar onderzoek wordt onderworpen, bovendien volgende gegevens bevatten :
1° de bezwaren en de opmerkingen die in het kader van het in artikelen [1 175/19 en 175/20]1, bedoelde openbaar onderzoek aan het college van burgemeester en schepenen werden gericht, alsmede het proces-verbaal van sluiting van dit onderzoek;
2° de notulen van de overlegcommissie;
3° het in § 1 bedoeld advies van de overlegcommissie.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 130, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Indiening en behandeling van de aanvragen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 151, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f5d0b3e9d4f25844c48c4934 (cited by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 176.[1 De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd.
Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren. Hiertoe kan hij het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing.
In de hypothese dat het dossier moet worden onderworpen aan een openbaar onderzoek overeenkomstig artikel 188/8, stuurt de gemachtigde ambtenaar de uitnodiging tot organisatie van het openbaar onderzoek naar het (de) betrokken college(s) van burgemeester en schepenen tegelijk met de verzending van het ontvangstbewijs van het volledige dossier.]1
----------
(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d0eba18ae3ff0f073948c471 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1° moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2° is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3° [1 elk van de in artikel 177, § 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4° de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5° de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van één effectenverslag of van één voorbereidende nota op de effectenstudie, [1 ...]1 en één effectenstudie]1;
6° de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7° [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8° [1 ...]1
[1 9° wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10° de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2°, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6338035900330658213df422 (context by lk-ec53492b-3e83-4a90-ab4c-c4ff77db4858)

```text
Art. 198. Het stedebouwkundig attest is een document dat mag aangevraagd worden vóór de stedenbouwkundige vergunning of vóór de verkavelingsvergunning en dat niet tot vrijstelling van het verkrijgen van deze vergunningen leidt. (414)
Afdeling II. - Afgifteprocedure.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-25fd2506f4e362a3d7ab48d2 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 155.
<Opgeheven bij ORD 2017-11-30/19, art. 137, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-94194c3545c158a4e8fba9ff (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 156.§ 1. De beslissing van het college van burgemeester en schepenen tot verlening of weigering van de vergunning wordt gelijktijdig aan de aanvrager en aan de gemachtigde ambtenaar bij een ter post aangetekende brief betekend.
§ 2. Deze kennisgeving geschiedt binnen de volgende termijnen te rekenen vanaf de datum van [1 de verzending, [2 ...]2 van]1 het in artikel 125 [1 derde lid]1 voorgeschreven ontvangbewijs [2 of, bij ontstentenis, vanaf het verstrijken van de termijn voor verzending die is voorzien in deze bepaling " ingevoegd]2 :
1° [2 vijfenzeventig]2 dagen indien de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11]2 noch speciale regelen van openbaarmaking bedoeld [2 in artikel 188/7]2 vereist;
2° [2 ...]2
3° negentig dagen indien de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11 vereist, of speciale regelen van openbaarmaking]2;
4° [2 honderdzestig]2 dagen wanneer de aanvraag [2 de tussenkomst van de gemachtigde ambtenaar met toepassing van artikel 126, § 9 en/of 11]2 vereist en speciale regelen van openbaarmaking.
[2 Het college van burgemeester en schepenen kan beslissen om deze termijn van dertig dagen te verlengen, mits kennisgeving van deze beslissing aan de aanvrager binnen de overeenkomstig het eerste lid berekende termijn :
1° wanneer deze termijn verstrijkt tijdens de zomervakantie;
2° wanneer volgens de bepalingen van het Wetboek de speciale regelen van openbaarmaking moeten worden uitgesteld vanwege de zomervakantie.]2
[2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
§ 5. De Regering [2 kan]2 de nadere regels voor de uitvoering van dit artikel [2 vaststellen]2. (330)
----------
(1)<ORD 2009-05-14/09, art. 66, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 138, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-8bf63c2bbf4c54f22eeb4534 (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 156/1. [1 Bij ontstentenis van kennisgeving van de beslissing van het college van burgemeester en schepenen binnen de termijnen bepaald in artikel 156, wordt de aanvraag automatisch bij de gemachtigde ambtenaar aanhangig gemaakt, en behandelt hij deze conform artikel 178/2.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 139, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-88820ae825fec67b1aa6d638 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 156/2. [1 Het college van burgemeester en schepenen kan, in zijn beslissing om de vergunning te verlenen, voorwaarden opleggen om de goede plaatselijke aanleg te vrijwaren.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1dc573ce51b71ec29ed9e547 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 178/1. [1 Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen de in artikel 178 gestelde termijnen, wordt de vergunning geacht geweigerd te zijn.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 157, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-88193af7aefeb47a68f4c0d8 (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 178/2. [1 § 1. In afwijking van de artikelen 178 en 178/1 en onder voorbehoud van de volgende paragrafen, betekent de gemachtigde ambtenaar, wanneer hij automatisch conform artikel 156/1 met het dossier belast wordt, gelijktijdig aan de aanvrager en aan het college van burgemeester en schepenen zijn beslissing over de toekenning of de weigering van de vergunning binnen vijfenveertig dagen te rekenen vanaf de datum van aanhangigmaking.
Bij ontstentenis van de kennisgeving van de beslissing van de gemachtigde ambtenaar binnen deze termijn, wordt de vergunning geacht geweigerd te zijn.
§ 2. Indien de gemachtigde ambtenaar vaststelt dat het college van burgemeester en schepenen :
1° niettegenstaande dat verplicht is, de aanvraag niet ter advies voorgelegd heeft aan besturen en instanties, vraagt hij zelf deze adviezen en brengt hij het college en de aanvrager hiervan op de hoogte;
2° de aanvraag niet aan de vereiste speciale regelen van openbaarmaking onderworpen heeft, verzoekt hij het college deze maatregelen binnen de tien dagen na zijn vraag te nemen.
Indien de gemachtigde ambtenaar overgaat tot de ene en/of andere maatregel, bedoeld in het eerste lid, wordt de termijn van vijfenveertig dagen voorzien in § 1, met dertig dagen verlengd.
Aanvullend bij het tweede lid, indien de gemachtigde ambtenaar overgaat tot de maatregel, bedoeld in het eerste lid, 2°, en het onderzoek van de speciale regelen van openbaarmaking tijdens de schoolvakantie valt, wordt de termijn die in § 1 voorzien wordt, bovendien verlengd met :
- tien dagen voor de paas- of kerstvakantie;
- vijfenveertig dagen voor de zomervakantie.
§ 3. Aanvullend bij de algemene bepalingen die op alle procedures van toepassing zijn, zijn van toepassing in de procedure die in dit artikel bedoeld wordt :
1° artikel 177/1, onder voorbehoud van de verwijzingen die erin gemaakt worden naar artikel 178, die hier vervangen worden door verwijzingen naar dit artikel;
2° artikel 188.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 158, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e847f9189da5d7e4834758a3 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 179. <Opgeheven bij ORD 2009-05-14/09, art. 87, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-60c95ec1024bc3a8e8a55730 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
- wanneer de aanvraag is onderworpen aan de speciale regelen van openbaarmaking : binnen de tien dagen na het advies van de overlegcommissie of binnen de tien dagen na het verstrijken van de termijn waarbinnen de overlegcommissie haar advies moet uitbrengen of, wanneer dit advies niet vereist is, binnen de tien dagen na de afsluiting van het openbaar onderzoek.
De termijn waarbinnen de gemachtigde ambtenaar zijn advies moet overmaken aan het college van burgemeester en schepenen, bedraagt vijfenveertig dagen vanaf de ontvangst van de in het voorgaande lid bedoelde documenten. Bij ontstentenis wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht in aanmerking moet worden genomen. Indien het advies van de gemachtigde ambtenaar wordt betekend binnen deze termijn, kan het college van burgemeester en schepenen de vergunning enkel afleveren met het eensluidende advies van de gemachtigde ambtenaar, daar de vergunning het beschikkende gedeelte moet omvatten van het advies van de gemachtigde ambtenaar.
In afwijking van het voorgaande lid, wanneer de aanvraag is onderworpen aan het advies van de overlegcommissie en als deze een gunstig advies heeft uitgebracht dat echter niet voldoet aan de vereisten van § 7, wordt de gemachtigde ambtenaar geacht om gunstig te staan tegenover de aanvraag indien hij, binnen acht dagen na de ontvangst van de in het tweede lid bedoelde documenten, het college van burgemeester en schepenen niet zijn beslissing heeft gestuurd om zijn met redenen omklede advies uit te brengen binnen de in het voorgaande lid gestelde termijn.
§ 10. Wanneer de overlegcommissie niet instemt met de afwijkingen, bedoeld in § 11, worden ze toegestaan door de gemachtigde ambtenaar.
De gemachtigde ambtenaar spreekt zich uit over de afwijkingen onder dezelfde voorwaarden en binnen dezelfde termijn als deze bedoeld in § 9. Indien geen beslissing wordt genomen binnen de gestelde termijn, worden de afwijkingen als geweigerd beschouwd.
§ 11. In toepassing van de §§ 7 en 10 kan worden afgeweken mits uitdrukkelijke motivering :
1° van de voorschriften van een bijzonder bestemmingsplan of een verkavelingsvergunning voor zover deze afwijkingen geen afbreuk doen aan de wezenlijke gegevens van het plan of van de vergunning, waaronder de bestemmingen, en de vergunningsaanvraag voorafgaandelijk aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking werd onderworpen.
Een afwijking met betrekking tot de plaatsing of de omvang van de bouwwerken in een gebied kan een afwijking van de bestemming van een aangrenzend gebied met zich meebrengen, in zoverre zij de wezenlijke kenmerken van het aangrenzend gebied niet in gevaar brengt.
2° van de voorschriften van de stedenbouwkundige verordeningen, de bouwverordeningen of de verordeningen betreffende de achteruitbouwstroken voor zover, wanneer de afwijking betrekking heeft op de omvang, de plaatsing en de esthetische aard van de bouwwerken, de vergunningsaanvraag voorafgaandelijk onderworpen werd aan de speciale regelen van openbaarmaking, bedoeld in artikel 188/7.
3° [3 de reglementaire voorschriften van het Gewestelijk mobiliteitsplan, op voorwaarde dat deze afwijking door Brussel Mobiliteit is goedgekeurd.]3]1
----------
(1)<ORD 2017-11-30/19, art. 106, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 23, 027; Inwerkingtreding : 01-01-2020>
(3)<ORD 2023-10-13/20, art. 36, 030; Inwerkingtreding : 24-12-2023>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-d765758c316f3d56e3dcbf3e (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 126/1.[1 § 1. Voorafgaand aan de beslissing van het college van burgemeester en schepenen kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 125, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt het college van burgemeester en schepenen bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 156 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden vanaf de kennisgeving aan het college van burgemeester en schepenen, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn, vervalt de vergunningsaanvraag.
§ 4. De gemeente controleert binnen dertig dagen na ontvangst van de gewijzigde aanvraag of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan de onderzoekshandelingen gelet op de voorwaarden bedoeld in § 5 en stuurt de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt zij hem op dezelfde wijze mede dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemeente geeft het ontvangstbewijs af binnen dertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen bezorgd heeft, vervalt de vergunnningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Bij ontstentenis van afgifte van het ontvangstbewijs, of van de kennisgeving dat het dossier niet volledig is binnen de termijn bedoeld in het eerste lid, wordt de in § 2 bedoelde opschorting opgeheven en begint de termijn waarin het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 van dit Wetboek, opnieuw te lopen vanaf de dag volgend op de vervaldag van de in dit lid genoemde termijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan bezwaren die het oorspronkelijke project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project, bedoeld in artikel 126, § 11, uit de aanvraag willen schrappen, dan beslist het college van burgemeester en schepenen over de gewijzigde aanvraag, zonder deze opnieuw te onderwerpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het in § 4 bedoelde ontvangstbewijs van het volledige dossier, en de termijn waarbinnen het college van burgemeester en schepenen zijn beslissing moet betekenen overeenkomstig artikel 156 begint opnieuw te lopen.
§ 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de voorwaarden bedoeld in § 5, wordt de gewijzigde aanvraag opnieuw onderworpen aan de onderzoekshandelingen die het college van burgemeester en schepenen bepaalt.
In dat geval vervalt de in § 2 bedoelde opschorting en begint, in afwijking op artikel 156 van dit Wetboek, de termijn waarin het college van burgemeester en schepenen zijn beslissing moet bekendmaken pas te lopen vanaf de verzending van het ontvangstbewijs bedoeld in § 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 107, 025; Inwerkingtreding : 01-09-2019>
Afdeling II.
<Opgeheven bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c35bc78bbbca4de5806bf010 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545, lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 127.
<Opgeheven bij ORD 2017-11-30/19, art. 109, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling 1.
<Opgeheven bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-97783544200de0c7451cd269 (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 190/1. [1 § 1. Voor de toepassing van dit artikel moet worden verstaan onder:
1° "wettige activiteit": de uitbating van de inrichting die geluidsoverlast veroorzaakt conform de bestemming ervan in de zin van artikel 98, § 1, 5°, a);
2° "beoogde inrichting die geluidsoverlast veroorzaakt": de discotheken, muziekhallen, feestzalen en concertzalen, waar zich clubbing-activiteiten kunnen voordoen, zoals bedoeld in de rubrieken 135A en 135B van de bijlage bij het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, en de inrichtingen waar zich clubbing-activiteiten kunnen voordoen bedoeld in de rubriek 135C van dezelfde bijlage, met uitzondering van tijdelijke inrichtingen en evenementen buiten.
Met clubbing wordt de nachtelijke praktijk bedoeld, meestal tussen 22.00 uur en 8.00 uur, van het uitgaan naar een publiek toegankelijke inrichting om zich te amuseren, collectief naar muziek te luisteren, te dansen en te interageren met andere mensen. Om clubbing mogelijk te maken, zijn een dansvloer en een muzikale programmering met versterkt geluid onontbeerlijk;
3° "straal van twintig meter": de straal van twintig meter wordt berekend tussen de perimeters van de kadastrale planpercelen van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt;
De Regering is gemachtigd om de straal van twintig meter geval per geval op nauwkeurige en gemotiveerde wijze uit te breiden vanwege de bijzondere ligging van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt.
§ 2. Elke aanvraag voor een stedenbouwkundige vergunning voor handelingen en werken die ertoe strekken een beoogde inrichting die geluidsoverlast veroorzaakt te bouwen of grondig te renoveren, bevat afdoende maatregelen om de geluidsoverlast die het project zou kunnen veroorzaken voor naburige wettige activiteiten binnen een straal van twintig meter errond te voorkomen of te verminderen, met inachtneming van de toepasselijke normen inzake versterkt geluid en buurtlawaai.
De normen inzake versterkt geluid zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 26 januari 2017 tot vaststelling van de voorwaarden voor het verspreiden van versterkt geluid in voor publiek toegankelijke inrichtingen.
De normen inzake buurtlawaai zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen buurtlawaai en het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen de geluids- en trillingenhinder voortgebracht door de ingedeelde inrichtingen.
§ 3. Elke aanvraag voor een stedenbouwkundige vergunning voor een volledige of gedeeltelijke woon- en/of hotelbestemming die betrekking heeft op een project voor bouw, afbraak-wederopbouw of grondige renovatie voorziet in aangepaste en effectieve maatregelen om de geluidsoverlast van naburige wettige activiteiten van de beoogde inrichtingen die geluidsoverlast veroorzaken in een straal van twintig meter rond het project te voorkomen of te beperken, om de toekomstige bewoners ertegen te beschermen met inachtneming van de toepasselijke geluidsnormen voor buurtlawaai.
Onder "grondige renovatie" wordt verstaan een substantiële wijziging van een gebouw waarvan enkel de structuur of het geraamte behouden blijft.
§ 4. De Regering kan de handelingen en werken preciseren die binnen het toepassingsgebied van de paragrafen 2 en 3 vallen en/of de handelingen en werken bepalen die wegens hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de desbetreffende handelingen en werken, niet binnen het toepassingsgebied van de paragrafen 2 en 3 vallen.]1
----------
(1)<Ingevoegd bij ORD 2026-06-18/03, art. 3, 031; Inwerkingtreding : 06-07-2026>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e30bc7d353ac0c5c8c47970d (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 191.[1 § 1. De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren.
De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen.
§ 2. De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in § 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm.
§ 3. Binnen de dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de vergunnende overheid na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet onderworpen worden aan onderzoekshandelingen, volgens de voorwaarden bedoeld in § 4 en stuurt ze de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval, laat ze aan de aanvrager onder dezelfde voorwaarden weten dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de vergunnende overheid levert het ontvangstbewijs af binnen dertig dagen vanaf de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na kennisgeving van het onvolledige karakter van het dossier, geen enkel van de ontbrekende documenten of inlichtingen meedeelt, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien het ontvangstbewijs niet is verzonden of de onvolledigheid van het dossier niet is meegedeeld binnen de in het eerste lid bedoelde termijnen, wordt de in § 1, tweede lid bedoelde opschorting opgeheven en begint de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 opnieuw te lopen vanaf de dag volgend op het verstrijken van de in het eerste lid bedoelde termijn.
§ 4. Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 § 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 1, tweede lid bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 3, en de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 begint opnieuw te lopen.
§ 5. Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in § 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt.
In dat geval, vervalt de in § 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 3.
§ 6. In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in § 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid.]1
----------
(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c1401d4044114cd1543b979d (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financiële waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financiële waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan één van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-00c87efe94cce066d7d86daf (context by lk-f05a9841-9a3f-4582-b02b-e2929113c545)

```text
Art. 194.§ 1. [2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering weigeren de vergunning wanneer de aanvraag niet conform de voorwaarden is van een besluit van de Regering tot weigering van het instellen van de beschermingsprocedure of van een besluit van de Regering tot weigering van de bescherming van een goed dat het voorwerp uitmaakt van de aanvraag.]2
[2 Het college van burgemeester en schepenen, de gemachtigde ambtenaar en de Regering]2 kunnen de vergunning weigeren met name :
1° wanneer de Regering beslist heeft het gewestelijk bestemmingsplan [2 of het richtplan van aanleg]2 te wijzigen door, indien nodig, af te wijken van de bepalingen die men beslist heeft te wijzigen en er, voor het grondgebied waarop het goed gelegen is, geen geldend bijzonder bestemmingsplan of niet-vervallen verkavelingsvergunning bestaat;
2° wanneer zij van mening zijn dat de in de vergunningsaanvraag voorziene werken van die aard zijn dat ze de goede plaatselijke ordening in het gedrang brengen, van zodra [2 de gemeenteraad]2 beslist heeft het bijzonder bestemmingsplan te wijzigen of een bijzonder bestemmingsplan op te maken met als gevolg dat de op de vergunningsaanvraag toepasselijke verkavelingsvergunning gewijzigd of vernietigd wordt.
§ 2. De op de voorgaande motieven gebaseerde weigering van vergunning vervalt :
1° [2 ...]2
2° [2 ...]2
3° in het geval bedoeld in 1° van het tweede lid van de eerste paragraaf, wanneer het nieuw plan niet in werking is getreden binnen de twee jaar vanaf de inwerkingtreding van het besluit van de Regering houdende beslissing tot wijziging ervan;
4° [2 in het geval bedoeld in het 2° van het tweede lid van de eerste paragraaf, wanneer het plan niet in werking is getreden binnen drie jaar na de beslissing van de gemeenteraad tot opmaak of wijziging van een bijzonder bestemmingsplan.]2
In dat geval is het oorspronkelijk verzoek, op aanvraag van de verzoeker, het voorwerp van een nieuwe beslissing die, in het geval van een weigering, niet meer op voormeld motief gegrond kan worden. (406)
----------
(1)<ORD 2009-05-14/09, art. 95, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 169, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-6db9c6b5ae3836e0926f7c10 (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545, lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 194/1.[1 § 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, § 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, § 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
§ 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-f10391c172b243652dedd857 (cited by lk-f05a9841-9a3f-4582-b02b-e2929113c545, lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, vóór de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-725393f63737a115a2e2d6b6 (context by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6)

```text
Art. 244. § 1. De Regering kan verklaren dat het van openbaar nut is een vindplaats te bezetten om tot peilingen of opgravingen over te gaan.
Zij bepaalt de omstandigheden waarin tot deze handelingen kan worden overgegaan, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen.
Van het besluit wordt kennisgegeven aan de eigenaar bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
De door het besluit bedoelde peilingen en opgravingen kunnen door het Gewest ondernomen worden binnen vijftien dagen na de kennisgeving van het besluit aan de betrokken eigenaar.
§ 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de duur van de onder § 1 bedoelde termijn te verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennis gegeven aan de eigenaar bij een ter post aangetekende brief. Binnen vijf dagen na ontvangst van de kennisgeving geeft de eigenaar hiervan kennis, per aangetekend schrijven, aan de huurder of gebruiker van het onroerend goed. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
§ 3. Bij het verstrijken van de termijn om de opgravingen en peilingen uit te voeren moet de archeologische vindplaats hersteld worden in de staat waarin zij zich bevond vóór ertoe werd overgegaan, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (538)
Afdeling III. - De opgravingen en peilingen naar aanleiding van een vergunningsaanvraag.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-94a9105c87b7c77cfb1a4db6 (cited by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 245. § 1. De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed.
§ 2. Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren.
De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is.
§ 3. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij.
§ 4. Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden. Zij kunnen op eigen initiatief prospecties uitvoeren, tijdens het onderzoek van de aanvraag om vergunning, om de onder de §§ 1 en 2 bedoelde voorwaarden te bepalen. (540)
Afdeling IV. - De archeologische vondsten.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-fb315d43a5e8faecf09c0c46 (cited by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 246.§ 1. Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning.
De archeologische goederen en hun vindplaats worden in hun toestand behouden, gevrijwaard van schade en vernielingen en toegankelijk gemaakt om het Gewest in staat te stellen de ontdekkingen te onderzoeken en over te gaan tot peilingen of opgravingen op de vindplaats gedurende een termijn die niet meer mag bedragen dan [1 éénentwintig werkdagen]1 vanaf de verklaring.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de eigenaar of van de houder van de vergunning. Het Gewest geeft kennis, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
§ 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder § 1 bedoelde termijn verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
§ 3. In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de §§ 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning.
§ 4. De archeologische vindplaats moet hersteld worden in de staat waarin zij zich bevond vóór het uitvoeren van de peilingen of opgravingen, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (542)
----------
(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>
Afdeling V. - De vergoedingen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3744a9601261d5ca980046ae (context by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 299.De goederen die behoren tot het beschermde onroerende erfgoed en die worden geschonken aan het Gewest of aan de stichtingen die het statuut hebben van instelling van openbaar nut, zoals bedoeld in de wet van 27 [1 juni]1 1921, worden vrijgesteld van rechten van successie, en van overgang bij overlijden, op voorwaarde dat ze in het Gewest zijn gelegen en volgens de criteria van artikel 5 van de bijzondere wet van 16 januari 1989 op de financiering van de Gemeenschappen en de Gewesten.
In geval van ontbinding van de instelling van openbaar nut, worden de tot het onroerende erfgoed behorende goederen die aan die instelling zijn vermaakt eigendom van het Gewest, niettegenstaande de eventuele statutaire bepalingen.
De krachtens de vorige leden vermaakte goederen zijn onvervreemdbaar en onoverdraagbaar. (652)
----------
(1)<ORD 2017-11-30/19, art. 217, 025; Inwerkingtreding : 01-09-2019>
TITEL X. - MISDRIJVEN EN STRAFBEPALINGEN.
HOOFDSTUK I. - Misdrijven.
Afdeling I. - Handelingen die als misdrijf gelden.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-e2a17a4ac5bd5316e3089bcd (cited by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 300.Volgende handelingen gelden als misdrijf :
1° [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5
2° [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;
[6 2° /1 uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1°, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd.
Deze inbreuk verjaart tien jaar na de datum van ontvangst door de betrokkene van het proces-verbaal dat jegens hem is opgesteld met toepassing van artikel 300/1;]6
3° [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;
3° /1 een bekendmaking te doen die niet overeenstemt met de bepalingen van de artikelen 280, 281 en 281/1;]6
4° de bepalingen [2 van het artikel 194/2]2 niet in acht nemen.
5° [6 wanneer een goed is ingeschreven op de bewaarlijst of beschermd is of, vanaf de dag die is bepaald overeenkomstig artikel 219 of 236, wanneer een goed het voorwerp is van een procedure tot inschrijving op de bewaarlijst of van een beschermingsprocedure :
a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;
b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;
c) de vrijwaringszone die is vastgelegd krachtens artikel 228, waarop de in artikel 237 voorziene formaliteiten van toepassing zijn, niet respecteren;
d) de verordenende voorschriften van een beheersplan voor erfgoed zoals bedoeld in hoofdstuk VIbis van titel V niet naleven;
e) zich niet houden aan de vereisten van artikel 217;
f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, § 4, 212, § 2, 223, § 2 en 229, § 2;]6
9° [2 wanneer iemand]2, zonder de erkenning bedoeld in artikel 243, § 1, of zonder de in artikel 243, § 2, bedoelde voorafgaande machtiging of met overtreding van de in deze machtiging gestelde voorwaarden, peilingen of opgravingen uitvoert;
10° [2 wanneer iemand]2 de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;
11° [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2
12° [2 wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 § 1, vierde lid en § 2, tweede lid, 245 § 3, derde lid en 246, § 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;
13° [2 het niet in acht nemen van de bepalingen van Hoofdstuk II van Titel IX betreffende de belasting op de sites die ingeschreven zijn in de inventaris van de niet-uitgebate bedrijfsruimten]2 met frauduleuze bedoelingen of met de bedoeling schade te berokkenen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-afdba3a48c441200adee0db9 (cited by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
[1 14° het feit dat op enigerlei wijze afbreuk wordt gedaan aan de artikelen 263, 264, eerste lid, [4 ...]4 en 269, § 1, eerste en derde lid, en § 2.]1 (654)
[4 15° wanneer een overtreder handelingen of werken in stand houdt na afloop van de termijn die door de rechtbank of de sanctionerende ambtenaar is toegekend om de plaats in haar vroegere staat te herstellen of een einde te maken aan het misdrijf, of wanneer hij de inrichtingswerken niet uitvoert binnen de termijn opgelegd door de rechtbank waartoe hij werd veroordeeld in toepassing van artikelen 307 of 310 of met toepassing van artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu;
16° werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;
17° de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4
[6 18° voor de vergunningaanvrager of de opsteller van de voorafgaande milieueffectbeoordeling betreffende een vergunningsaanvraag, het niet naleven van de verplichtingen inzake de voorafgaande milieueffectbeoordeling die worden opgelegd door titel IV, hoofstuk III, afdeling II, Onderafdeling I van dit Wetboek.]6
----------
(1)<ORD 2009-03-19/43, art. 18, 004; Inwerkingtreding : 17-04-2009>
(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>
(3)<ORD 2013-03-15/02, art. 15, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>
(5)<ORD 2014-05-08/48, art. 12, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-1cf8c0e021c3afb25fdd270d (cited by lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6, lk-f817d258-3f2e-4c61-96de-3c9f27a84dec, lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 300/1. [1 Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel.
Elk proces-verbaal waarin een misdrijf bedoeld in artikel 300 wordt vastgesteld, wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekende zending verstuurd naar de procureur des Konings en naar de sanctionerende ambtenaar bedoeld in artikel 313/3.
De procureur des Konings geeft de sanctionerende ambtenaar binnen vijfenveertig dagen nadat het proces-verbaal is verzonden kennis van zijn beslissing om de vermoedelijke dader van het misdrijf al dan niet te vervolgen.
De beslissing van de procureur des Konings om de overtreder te vervolgen, sluit de toepassing van een administratieve geldboete uit.
De beslissing van de procureur des Konings om de overtreder niet te vervolgen, of het ontbreken van een beslissing binnen de krachtens het derde lid toegekende termijn maakt de toepassing van een administratieve geldboete mogelijk.
De termijn bedoeld in het derde lid wordt geschorst indien de procureur des Konings zijn beslissing om een aanvullend onderzoek te bevelen binnen deze termijn aan de sanctionerende ambtenaar bekendmaakt, teneinde hem toe te staan met alle kennis van zaken te kunnen beoordelen of de overtreder moet worden vervolgd of om hem voor te stellen een einde te maken aan de strafvordering met toepassing van artikelen 216bis en 216ter van het Wetboek van Strafvordering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 11, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-bbf7f5ceecd0dc9aff7a8ae6 (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Article 1er. Pour l'application du présent arrêté, on entend par :
1° " CoBAT " : Code bruxellois de l'Aménagement du Territoire.
2° "travaux d'infrastructure : la création, la modification, la transformation et la suppression des voiries, ponts, tunnels, parkings sur le domaine public, voies ferrées, métro, ouvrages hydrauliques, égouts, canaux, ports, installations anti-bruit, ainsi que des conduites et installations de transport d'énergies, de matières premières et de télécommunications.
CHAPITRE II. - Obligation d'affichage
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-e656cd7159e9f1de6127cefb (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 2. L'avis requis par l'article 194/2, alinéa 1er, du CoBAT est conforme au modèle d'affiche figurant à l'annexe au présent arrêté.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-4bcf474ee53daf30302e1a53 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 3. L'avis mentionne le nom de la commune concernée, le type de permis délivré, la date de délivrance du permis et celle de son éventuelle prorogation ou reconduction, l'autorité délivrante, l'objet du permis, la durée prévue du chantier, le nom, l'adresse et le numéro de téléphone auquel il est possible d'atteindre l'entrepreneur ou le responsable du chantier, ainsi que les horaires du chantier.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-39a571f7a095f377980efdff (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 4. L'avis est affiché au moins huit jours avant l'ouverture du chantier ou avant de poser les actes pour lesquels le permis a été délivré.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-b200dcb18c0eac9bc6e38f6c (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 5. § 1er. L'affiche est imprimée en noir sur papier blanc de format DIN A3. Elle est disposée de façon à pouvoir être lue aisément, à la limite du bien et de la voie publique contiguë, parallèlement à celle-ci et à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet. Elle est maintenue en parfait état de visibilité et de lisibilité durant toute la durée de l'affichage.
§ 2. Lorsqu'il s'agit d'un permis d'urbanisme relatif à des travaux d'infrastructure, l'avis doit être affiché de la même manière à deux endroits au moins sur la section de l'infrastructure concernée.
Si les actes et travaux portent sur une section de plus de 100 mètres de long ou sur plusieurs sections différentes, cet affichage est requis, selon le cas, tous les 100 mètres ou sur chacune des sections.
§ 3. Lorsqu'il s'agit d'actes ou de travaux portant sur une superficie de plancher de plus de 1 000 m2, les mentions reprises dans l'annexe doivent, en outre, être reproduites en grands caractères sur un panneau d'au moins 4 m2.
CHAPITRE III. - Obligation d'avertissement
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-8b5c353ecfd2ed65b4c763b5 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 6. Dans l'avertissement visé à l'article 194/2, alinéa 3, du CoBAT, le titulaire du permis mentionne les informations suivantes :
1° les références du permis : références du dossier, adresse du bien, date de délivrance du permis, autorité ayant délivré le permis;
2° son nom ou sa raison sociale;
3° la date de commencement des actes ou travaux;
4° la date d'affichage de l'avis indiquant que le permis a été délivré;
5° le nom, l'adresse et le numéro de téléphone de l'entrepreneur ou du responsable du chantier.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-d0624c953c169a7cba4984a4 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Texte
CHAPITRE Ier. - Définitions
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c15afedcd549887df0bd8b08 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 195.De Regering bepaalt de vorm van de vergunningen, van de beslissingen tot weigering van de vergunning, van de schorsingsbeslissingen en van de vernietigingsbeslissingen van de vergunning.
[1 De Regering bepaalt tevens de termijnen waarbinnen en de modaliteiten volgens welke de vergunnende overheden :
- de bevolking en de overheden die werden geraadpleegd tijdens de behandeling van de vergunningsaanvraag moeten informeren over de goedkeuring van hun beslissingen tot verlening of weigering van vergunning;
- deze beslissingen aan hen ter beschikking moeten stellen.]1
----------
(1)<ORD 2017-11-30/19, art. 172, 025; Inwerkingtreding : 01-09-2019>
Afdeling XI.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-daf0a01577c9b094b91254ef (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2011090804
Haut de la page
Haut de la page
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-e7f0c280009a80baafd09103 (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Titre
2011031454
8 SEPTEMBRE 2011. - Arrêté du Gouvernement de la Région de Bruxelles-Capitale du 8 septembre 2011 relatif à l'affichage et à l'avertissement prescrits pour les actes et travaux autorisés en matière d'urbanisme
Source: Région de Bruxelles-Capitale
Publication: 21 septembre 2011
Numéro: 2011031454
page: 60553
Dossier numéro: 2011-09-08/04
Entrée en vigueur : 1 octobre 2011
Erratum :Publication du 27 septembre 2011, numéro 2011031473, page 61067 image de la publication officielle
Ce texte modifie le texte suivant:
1992031236
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-2e4069298e74fd5887f701db (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Table des matières
CHAPITRE Ier. - Définitions
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-619ed63b963878cc2b820e30 (context by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 300/2. [1 De ambtenaren bedoeld in artikel 301, eerste lid, zijn ook gemachtigd om bij proces-verbaal het einde van de overenkomstig artikelen 300/1 en 301 vastgestelde inbreuken vast te stellen.
Elk proces-verbaal tot vaststelling van het einde van een inbreuk wordt binnen tien dagen na de vaststelling aangetekend verzonden naar de overtreder, naar de Procureur des Konings en naar de sanctionerende ambtenaar als bedoeld in artikel 313/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 219, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-fd1f08d0b6c64ce2c064cbf9 (context by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/1.[1 Kunnen worden veroordeeld tot een administratieve geldboete van 2.500 tot 10.000 euro, de vastgoedmakelaars en de notarissen die de formaliteiten opgelegd door artikel 266, § 1, [2 ...]2 268, § 2 [2 , 280 en 281/1]2, miskennen.
De personen bedoeld in artikel 301 zijn gemachtigd om via processen-verbaal vaststellingen van deze overtredingen te doen en om hun processen-verbaal bekend te maken aan de sanctionerende ambtenaar.
Iedere akte tot vaststelling van een in het eerste lid bedoelde inbreuk wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekend schrijven opgestuurd naar de sanctionerende ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
(2)<ORD 2017-11-30/19, art. 224, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-3350181c8fb114a8f8ec1c70 (cited by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/2. [1 Kan worden bestraft met een administratieve geldboete van 250 tot 100.000 euro in functie van het aantal en de ernst van de vastgestelde inbreuken, elke persoon die één van de in artikel 300 bedoelde misdrijven heeft gepleegd en die niet aan strafrechtelijke vervolging is onderworpen.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-da5dc5849f4baf8808319601 (context by lk-f817d258-3f2e-4c61-96de-3c9f27a84dec)

```text
Art. 313/3. [1 De administratieve geldboete wordt opgelegd door de sanctionerende ambtenaar die is aangesteld door de Regering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 18, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2c5890565f28d0e208021f5d (context by lk-f917b531-6442-4c6f-a007-c8a25908ba22)

```text
Art. 247. Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, § 3, en 246, § 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, § 3, en 246, § 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed.
De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft. (544)
Afdeling VI. - Het toezicht op de roerende archeologische goederen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-005e7a01954ee91d154b0028 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-cdbf8898f370633049a6a5f7 (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 177/1.[1 § 1. Voorafgaand aan de beslissing van de gemachtigde ambtenaar, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7, mag de aanvraag niet worden gewijzigd tussen de ontvangst van het ontvangstbewijs bedoeld in artikel 176, derde lid, en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt de gemachtigde ambtenaar bij aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 178 voorziene termijn wordt opgeschort vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden te rekenen vanaf de kennisgeving aan de gemachtigde ambtenaar, worden de wijzigingen ingediend door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
§ 4 Binnen dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de gemachtigde ambtenaar na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet worden onderworpen aan onderzoekshandelingen, gelet op de voorwaarden bedoeld in § 5, en stuurt hij de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval deelt hij hem op dezelfde wijze mee dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen dertig dagen na de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving van het feit dat het dossier onvolledig is, geen enkel van de ontbrekende documenten of inlichtingen aflevert, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien er geen ontvangstbewijs of geen kennisgeving van het onvolledige karakter van het dossier wordt afgeleverd binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde schorsing opgeheven en begint de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing ter kennis moet brengen overeenkomstig artikel 178, opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde termijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126, § 11 uit de aanvraag willen schrappen, dan neemt de gemachtigde ambtenaar een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in § 2 bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier bedoeld in § 4, en de termijn waarbinnen de gemachtigde ambtenaar zijn beslissing moet betekenen overeenkomstig artikel 178, gaat opnieuw in.
§ 6. Wanneer de door de aanvrager aangebrachte wijzigingen niet beantwoorden aan de in § 5 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de gemachtigde ambtenaar zelf bepaalt.
In dat geval vervalt de in § 2 bedoelde schorsing en gaat, in afwijking van artikel 178, de termijn waarin de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas in vanaf de verzending van het ontvangstbewijs zoals bedoeld in § 4, eerste lid.]1
----------
(1)<ORD 2017-11-30/19, art. 154, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling III [1 - Bijzondere bepalingen van de verkavelingsvergunning.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-b75e7fefba4b6b17fe10bf37 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 177/2. [1 Indien de inhoud van de aanvraag om verkavelingsvergunning strijdig is met door 's mensen toedoen gevestigde erfdienstbaarheden of met bij overeenkomst vastgestelde verplichtingen met betrekking tot het grondgebruik, wordt het bestaan hiervan in de aanvraag vermeld.
In dit geval wordt de aanvraag onderworpen aan de speciale regelen van openbaarmaking bedoeld [1 in artikel 188/7]1. De eigenaars van de goederen waarop de vermelde erfdienstbaarheden of verplichtingen betrekking hebben, worden door de aanvrager per aangetekende brief op de hoogte gesteld van de indiening van de aanvraag. Deze kennisgeving geschiedt voor de indiening van het dossier. De afgiftebewijzen van de aangetekende brieven worden bij het dossier van de aanvraag gevoegd. De bezwaren worden, schriftelijk en binnen dertig dagen na de datum van de ter post aangetekende brieven, bij het college van burgemeester en schepenen, ingediend.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-8d263095d2978f15c4d85725 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/3. [1 De Regering brengt haar beslissing aan de partijen ter kennis binnen zestig dagen :
- na de kennisgeving van het advies van het Stedenbouwkundig College;
- of, indien het advies niet wordt uitgebracht binnen de toebedeelde termijn, na het verstrijken van deze termijn.
Bij ontstentenis van kennisgeving van de beslissing binnen de in het eerste lid gestelde termijn, kan elk van de partijen per aangetekende brief een herinnering sturen aan de Regering. Wanneer deze herinnering wordt verzonden door het college van burgemeester en schepenen stuurt dit er tegelijkertijd een afschrift van aan de aanvrager per aangetekende brief.
Bij ontstentenis zal de herinneringsbrief geen effect sorteren. Indien na het verstrijken van een nieuwe termijn van dertig dagen vanaf de verzending van de herinnering de Regering haar beslissing niet heeft verzonden aan de partijen, geldt het advies van het stedenbouwkundig college als beslissing. Bij ontstentenis van advies van het stedenbouwkundig college, wordt de omstreden beslissing bevestigd.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-056ea7a136ce8bfd6ff8d916 (cited by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/4. [1 § 1. Voorafgaand aan de beslissing van de Regering, kan de aanvrager zijn vergunningsaanvraag wijzigen.
Wanneer de vergunningsaanvraag echter onderworpen is aan de speciale regelen van openbaarmaking in toepassing van artikel 188/2, mag de aanvraag niet worden gewijzigd tussen de datum van instelling van het beroep en het einde van de speciale maatregelen van openbaarmaking of de vervaldag van hun realisatietermijn bedoeld in artikel 188/8 of 188/9.
§ 2. De aanvrager verwittigt de Regering per aangetekende brief van zijn voornemen om zijn vergunningsaanvraag te wijzigen. De in artikel 188/3 bedoelde termijn wordt geschorst vanaf de datum van verzending van de aangetekende brief.
§ 3. Binnen een termijn van zes maanden na de kennisgeving aan de Regering, worden de wijzigingen aangebracht door de aanvrager.
Na deze termijn vervalt de vergunningsaanvraag.
§ 4. Binnen dertig dagen na ontvangst van de gevraagde wijziging, controleert de Regering of het dossier volledig is en of de gewijzigde aanvraag met het oog op de in § 5 bedoelde voorwaarden opnieuw moet worden onderworpen aan onderzoekshandelingen. Vervolgens stuurt ze de aanvrager, per aangetekende brief, een ontvangstbewijs indien het dossier volledig is. In het andere geval brengt ze hem onder dezelfde voorwaarden ter kennis dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de Regering verstuurt het ontvangstbewijs binnen dertig dagen na ontvangst van deze documenten of inlichtingen.
Indien binnen zes maanden na de kennisgeving van de onvolledigheid van het dossier de aanvrager geen ontbrekende documenten of inlichtingen meedeelt, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Bij ontstentenis van afgifte van het ontvangstbewijs of van kennisgeving van de onvolledigheid van het dossier binnen de in het eerste lid bedoelde termijnen, wordt de in § 2 bedoelde opschorting opgeheven en begint de termijn waarbinnen de Regering haar beslissing ter kennis moet brengen overeenkomstig artikel 188/3 opnieuw te lopen op de dag volgend op de vervaldag van de in dit lid bedoelde vervaltermijn.
§ 5. Wanneer de door de aanvrager aangebrachte wijzigingen geen invloed hebben op het voorwerp van het project, bijkomstig zijn en bedoeld zijn als antwoord op de bezwaren die het oorspronkelijke project opriep of om de afwijkingen bedoeld in artikel 126, § 11 en die het oorspronkelijke project zou impliceren, uit de aanvraag te schrappen, spreekt de Regering zich over de gewijzigde aanvraag uit zonder dat die opnieuw moet worden onderworpen aan reeds gestelde onderzoekshandelingen.
De in § 2 bedoelde schorsing wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in § 4, en de termijn waarbinnen de Regering haar beslissing moet meedelen overeenkomstig artikel 188/3, begint opnieuw te lopen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-2d9353fe1a9b58a9c87db796 (context by lk-fdf0866c-436c-4682-9bdc-b639e0d7b4ef)

```text
Art. 188/5. [1 De Regering kan de vergunning verlenen, de vergunning afhankelijk stellen van voorwaarden om een goede plaatselijke aanleg te waarborgen of de vergunning weigeren.
Ze kan ook de in artikel 126, § 11 bedoelde afwijkingen toestaan.
Bovendien kan de Regering de vergunning toekennen in afwijking van de verordenende voorschriften van de in titel II bedoelde plannen, zodra beslist werd dat de beslissing om deze plannen te wijzigen werd genomen met het oog op de verwezenlijking van handelingen en werken van openbaar nut die het voorwerp zijn van de vergunningsaanvraag, voor zover de bevoegde overheid, in de beslissing tot wijziging van het plan, aangetoond heeft dat de wijziging enkel betrekking heeft op de bestemming van kleine gebieden op plaatselijk vlak en niet van dien aard is dat ze een noemenswaardige weerslag op het milieu kan hebben, rekening houdend met de in bijlage D van dit Wetboek opgesomde criteria. In dat geval is de aanvraag om vergunning onderworpen aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking.
De voorgaande leden zijn van toepassing op het advies van het Stedenbouwkundig College wanneer dat geldt als beslissing overeenkomstig artikel 188/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 161, 025; Inwerkingtreding : 01-09-2019>
```

