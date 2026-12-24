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
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-14a97316-9355-43da-8d01-170daf9fd85a

- inputSha256: `8da2e86363d7a257ea8436931cdfcb5d6ae021c74637c001d8c4e9bda7a4e869`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-6456e0ac094e7f462666a7f8 (cited), vat-rates-royal-decree-20-coordinated/p-b3a0810501b3431454e17e68 (cited), vat-rates-royal-decree-20-coordinated/p-280be7304e76c2be3e558788 (context), vat-rates-royal-decree-20-coordinated/p-44c2554b119f8ea51352cd3b (cited), vat-rates-royal-decree-20-coordinated/p-81c62db74182524f007f0545 (context), vat-rates-royal-decree-20-coordinated/p-f2c4d4ebb9d287c0237fbc08 (cited), vat-rates-royal-decree-20-coordinated/p-78fd320ddea9e926703c99f6 (context), vat-rates-royal-decree-20-coordinated/p-a67a481e82d1660d21602595 (context), vat-rates-royal-decree-20-coordinated/p-fe139117ed4674d5cbe6c622 (cited), vat-rates-royal-decree-20-coordinated/p-b772447baff0ac356b35f0f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14a97316-9355-43da-8d01-170daf9fd85a","kind":"threshold","title":"Table B rubric XI § 2: 12% VAT applies to immovable work (not cleaning) and rubric XXXI § 3, 3° to 6° operations on private dwellings and housing complexes intended after the works for social-policy housing let to listed public or social bodies; the client-builder files a declaration co-signed by the body with the VAT control office before chargeability, gives the contractor a copy and files a certified lease copy within a month of signing; the contractor states the declaration date, reference and office on the invoice and copy and sends a copy of the invoice to its control office by the last working day of the month after issue (royal decree no. 20, table B, rubric XI § 2)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"Het verlaagd tarief van 12 %. is van toepassing op het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de gelijkgestelde handelingen bedoeld in rubriek XXXI, § 3, 3° tot en met 6°, van tabel A"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"wanneer zij na de uitvoering van de werken, bestemd zijn voor de huisvesting in het kader van het sociaal beleid."},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"deze verklaring moet eveneens worden ondertekend door laatstgenoemde;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"aan de dienstverrichter een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"binnen de maand vanaf de ondertekening van het contract;"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum en het referentienummer vermelden van de verklaring en de aanduiding van het controlekantoor"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert;"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"de eigenaar of de hoofdhuurder van een privéwoning of een woningcomplex voor wie andere werken in onroerende staat dan bedoeld in de bepaling onder 1° worden verricht, is ertoe gehouden een voor eensluidend verklaard afschrift van het verhuurcontract dat in het kader van het sociaal beleid werd gesloten, te overhandigen aan de dienstverrichter;"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum vermelden van het verhuurcontract en de aanduiding van het controlekantoor"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de sociale verhuurkantoren;"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f2c4d4ebb9d287c0237fbc08","quote":"ontlast de verklaring van de verwerver, de bouwheer of de leasingnemer de vervreemder, de dienstverrichter of de leasinggever van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44c2554b119f8ea51352cd3b","quote":"XI. Huisvesting in het kader van het sociaal beleid - Privé-initiatief."},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon, voorleggen bij het controlekantoor bedoeld in de bepaling onder a)"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"in het geval bedoeld in de bepaling onder 2°, moet de dienstverrichter :"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-b3a0810501b3431454e17e68","quote":"werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert."},{"id":"e17","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de privéwoningen die worden verhuurd aan navolgende publiekrechtelijke of privaatrechtelijke rechtspersonen en die door hen worden bestemd om te worden verhuurd :"},{"id":"e18","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de provincies, de autonome provinciebedrijven en de provinciale extern verzelfstandigde agentschappen;"},{"id":"e19","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de gemeenten, de autonome gemeentebedrijven en de gemeentelijke extern verzelfstandigde agentschappen;"},{"id":"e20","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de openbare centra voor maatschappelijk welzijn;"},{"id":"e21","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de gewestelijke huisvestingsmaatschappijen en de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting;"},{"id":"e22","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"het Vlaams Woningfonds"},{"id":"e23","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"andere publiekrechtelijke en privaatrechtelijke rechtspersonen met sociaal oogmerk die door de bevoegde overheid inzake sociaal huisvestingsbeleid zijn erkend;"},{"id":"e24","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-6456e0ac094e7f462666a7f8","quote":"de woningcomplexen die worden verhuurd aan de personen bedoeld in rubriek X, § 1, A, punt d)."},{"id":"e25","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f2c4d4ebb9d287c0237fbc08","quote":"ontlast het voor eensluidend verklaard afschrift van het verhuurcontract dat hem door de eigenaar werd overhandigd, de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e26","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f2c4d4ebb9d287c0237fbc08","quote":"behalve in geval van samenspanning tussen partijen of het klaarblijkelijk niet naleven van deze rubriek"},{"id":"e27","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-fe139117ed4674d5cbe6c622","quote":"Het verlaagd tarief is in geen geval van toepassing op :"},{"id":"e28","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-fe139117ed4674d5cbe6c622","quote":"werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e29","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-fe139117ed4674d5cbe6c622","quote":"werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties."},{"id":"e30","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-44c2554b119f8ea51352cd3b","quote":"met ingang van 01.01.2022 (Art. 70, W 21.12.2022))"}],"actor":{"text":"Contractor performing immovable work on dwellings let under the social-housing policy (private initiative); the client-builder or owner.","evidenceIds":["e1","e12"]},"action":{"text":"Apply 12% only with the formalities: for construction or conversion, the client files a declaration co-signed by the social body with the VAT control office before VAT becomes chargeable, hands the contractor a copy and files a certified lease copy within a month of signing; the contractor states the declaration date, reference and control office on the invoice and copy and sends a copy of the invoice to its control office. For other works, the owner or main tenant hands the contractor a certified copy of the social lease, the invoice and its copy state the lease date and control office, and the contractor likewise sends a copy of the invoice to its control office.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e13","e14","e15","e16"]},"conditions":[{"text":"The private dwellings are let to listed bodies that let them in turn, such as provinces, municipalities, public social welfare centres, social rental agencies, regional and approved social-housing companies, housing funds and other approved social-purpose legal persons, or are housing complexes let to the persons of rubric X § 1, A, d) (§ 1).","evidenceIds":["e10","e17","e18","e19","e20","e21","e22","e23","e24"]}],"exceptions":[{"text":"Where the conditions are met, the declaration (or the certified lease copy) relieves the contractor of rate liability except collusion or manifest non-compliance (§ 5).","evidenceIds":["e11","e25","e26"]},{"text":"The reduced rate never applies to immovable work and other immovable operations that do not concern the dwelling itself, such as landscaping, gardens and fences, or to the parts of pools, saunas, mini-golf courses, tennis courts and similar installations (§ 7).","evidenceIds":["e27","e28","e29"]}],"timing":[{"text":"Invoice copy to the control office by the last working day of the month after the month of issue, in both cases (construction or conversion, and other works).","evidenceIds":["e7","e16"]},{"text":"Certified lease copy filed within one month of signing.","evidenceIds":["e5","e14"]}],"quantities":[{"text":"Rate 12%.","evidenceIds":["e1"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-b3a0810501b3431454e17e68, p-6456e0ac094e7f462666a7f8. Context: rubric heading p-44c2554b119f8ea51352cd3b and § 5 p-f2c4d4ebb9d287c0237fbc08 (outside the packages).","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Whether the control-office filing and invoice-copy duty is still applied as written, or now runs through MyMinfin forms, was not checked. Flie could remind the office to send the invoice copy by the deadline; it must not claim it was sent.","Decision review, 9 December 2026: § 7 of the rubric (p-fe139117ed4674d5cbe6c622) was read and its exclusions added as an exception. § 6 (letting period ending no earlier than 31 December of the fifteenth year after first occupation, declaration and repayment on a change) is in lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e and is not restated here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e30"],"note":"Latest start among the parts used: Table B, rubric XI, § 1, first paragraph, 1°, f) and h) of royal decree no. 20 was replaced by the Act of 21 December 2022 with retroactive effect from 1 January 2022 (published 29 December 2022). The rubric has existed since 1 January 2017 and § 2 changed on 10 July 2021, so an earlier wording applied before. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1a224089-6720-402f-91a9-4c781da4a435

- inputSha256: `0c863b0576b0078bf4be5d53168e4b59975ae0cf6835ac70cc8d99c1e88c76db`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-836fc34beeca72f146b36aa4 (context), vat-rates-royal-decree-20-coordinated/p-8befb19796c04ce194973073 (cited), vat-rates-royal-decree-20-coordinated/p-8d7d4fc28e3cf4a49919a7c5 (cited), vat-rates-royal-decree-20-coordinated/p-0630e45742ee0dbba0fff7df (context), vat-rates-royal-decree-20-coordinated/p-19f7fc600bfeb259fa4d9e92 (cited), vat-rates-royal-decree-20-coordinated/p-1ef8ab027ea0fddc98612ba8 (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a224089-6720-402f-91a9-4c781da4a435","kind":"threshold","title":"Rubric XXXVII § 3: 6% VAT applies to the sale (and real rights) of a dwelling and its land by the taxable person who demolished a building and rebuilt the dwelling on the same parcel, where VAT is chargeable from 1 July 2025 and the buyer uses it as sole and mainly own home of at most 175 m2, or lets it under § 2 (social letting) or § 4 (to a private tenant, at most 175 m2); the seller sends a declaration co-signed by the buyer before chargeability (or, for sale on plan, before the taxable event), and invoices, contracts or deeds state the justifying elements (royal decree no. 20, table A, rubric XXXVII § 3)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1° ;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"Deze verklaring, medeondertekend door de verkrijger van het gebouw"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"in geval van een verkoop op plan, vóór het tijdstip waarop het belastbare feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief."},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;"},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;"},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten"},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde."},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);"},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen;"},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;"},{"id":"e16","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht."},{"id":"e17","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"de specifieke elementen van een installatie voor centrale verwarming die werkt op fossiele brandstoffen"},{"id":"e18","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling"},{"id":"e19","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8befb19796c04ce194973073","quote":"- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;"},{"id":"e20","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-19f7fc600bfeb259fa4d9e92","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e21","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-8d7d4fc28e3cf4a49919a7c5","quote":"een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;"},{"id":"e22","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Taxable person (developer or contractor) that demolished and rebuilt a dwelling and sells it with VAT; the buyer.","evidenceIds":["e1"]},"action":{"text":"Apply 6% to the sale only with a declaration co-signed by the buyer sent to the Finance electronic address before VAT becomes chargeable (sale on plan: before the taxable event), accompanied by copies of the environmental permit, the demolition and rebuilding contract(s) and the sale agreement or deed, a copy to the co-contractors, and the justifying elements stated on invoices, copies, contracts or deeds.","evidenceIds":["e4","e5","e9","e10","e11","e12","e13","e19"]},"conditions":[{"text":"The dwelling is used at first occupation by a natural-person buyer as sole and mainly own home with immediate domicile and at most 175 m2; or let under § 2 (social letting) or § 4 (private tenant, at most 175 m2).","evidenceIds":["e2","e3","e8","e14"]},{"text":"For the sole-home test, other dwellings held by inheritance (co-ownership, bare ownership, usufruct) and another own home sold by 31 December of the year after first occupation are disregarded.","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"The part of the price for pools, saunas, mini-golf, tennis courts and similar, and for fossil-fuel heating parts, is excluded. The buyer's co-signature relieves the seller of rate liability except collusion or manifest non-compliance.","evidenceIds":["e6","e7","e17","e18"]}],"timing":[{"text":"Applies where VAT became chargeable under VAT Code art. 17 § 1 from 1 July 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum 175 m2 total habitable surface (sale), against 200 m2 for the client-builder cases of §§ 1 and 4.","evidenceIds":["e2","e8","e20","e21"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-8befb19796c04ce194973073.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","Existing propositions lk-2deaf700-c695-455a-8fe5-a8763652114b and lk-44d305de-5acf-4768-b842-05593363f33b concern the earlier transitional sale regime in the bill; the dates there (31 December 2024 moved to 30 June 2025) and the 1 July 2025 start here were not reconciled in this batch. Second-opinion note: lk-2a54079a-88ee-4434-820a-5de1c195729e (per-rubric FisconetPlus page vat-rates-table-a-xxxvii) reconciles them: from 29 July 2025 (Act of 18 July 2025, art. 53) the § 3 sale applies where VAT is chargeable from 1 July 2025 with a 175 m2 limit, replacing the earlier transitional case (permit applied for before 1 July 2023, VAT chargeable by 30 June 2025, 200 m2). That proposition overlaps this one on the scope of § 3; this one adds the conditions and formalities.","LR5 improvement 2026-12-11: further conditions of the § 3 rate in the same rubric, not restated here: § 5 (own-home use under § 3, second paragraph, 1°, a) must continue until 31 December of the fifth year after first occupation, with a declaration within three months and repayment by fifths; lk-4b0ef572-e1c6-427a-a231-72c89909e111), § 6 (letting under § 3, second paragraph, 1°, b) and c) must continue until 31 December of the fifteenth year after first occupation, with a declaration within three months and repayment by fifteenths; p-56516fef9992820a566b7c26, outside this proposition's evidence) and § 8 (the sole-home condition is assessed per buyer; lk-22d0563e-29e3-45bf-bff8-1055426a6daf).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e22"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 3, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). The text covers sales where VAT became chargeable from 1 July 2025, although the Act took effect on 29 July 2025. An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-22d0563e-29e3-45bf-bff8-1055426a6daf

- inputSha256: `d92311a9a5d332d20fff1e08783a2bb2638a8ca86c8e4f38c0319f9f5801490c`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-d916d78f32747bf92642d3da (context), vat-rates-royal-decree-20-coordinated/p-a7b3c0f4cca1db3790779f83 (cited), vat-rates-royal-decree-20-coordinated/p-317e21ca38b329df651fe1da (context), vat-rates-table-a-xxxvii/p-fbe8718b968bf79978dadcc0 (context), vat-rates-table-a-xxxvii/p-e88556ca91b989798839e4c7 (cited), vat-rates-table-a-xxxvii/p-2b490b1a53ecb10ec4cf30ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22d0563e-29e3-45bf-bff8-1055426a6daf","kind":"obligation","title":"Rubric XXXVII § 8: the sole-home condition is assessed separately for each client-builder or buyer whatever their legal relations; where this requires splitting the taxable amount between 6% and the normal rate, it is split in proportion to their ownership shares, and for demolition-reconstruction works the split follows a joint written declaration of the client-builders on their shares handed to the contractor, which relieves the contractor of liability for the split except collusion (royal decree no. 20, table A, rubric XXXVII § 8)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn."},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning."},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd."},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-a7b3c0f4cca1db3790779f83","quote":"Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen."},{"id":"e5","sourceId":"vat-rates-table-a-xxxvii","passageId":"p-e88556ca91b989798839e4c7","quote":"werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Contractor invoicing demolition-reconstruction works to several client-builders (or a seller to several buyers).","evidenceIds":["e3"]},"action":{"text":"Assess the sole-home condition per client or buyer; where some qualify and others do not, split the taxable amount between rates in proportion to ownership shares, based for works on the client-builders' joint written declaration handed to the contractor.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The joint declaration relieves the contractor of liability for the split, except collusion.","evidenceIds":["e4"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-a7b3c0f4cca1db3790779f83.","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","Rubric XXXVII heading and \"Tekst met ingang van 02.03.2026\" read in p-0630e45742ee0dbba0fff7df (outside the package). Existing propositions on the 2024 bill (chamber-55-3697-016, for example lk-98fe4203-4ba9-42c9-a202-6077e6342cbd and lk-77ac6592-0c37-4daa-b121-88714e32f0c7) describe the earlier bill text and refer to a separate archived table source (vat-rates-table-a-xxxvii); this proposition records the current coordinated royal decree text. Earlier versions were not compared here.","For Flie: invoices for co-owned dwellings may need two VAT lines split by an office-entered share; Flie should not compute eligibility.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e5"],"note":"Table A, rubric XXXVII of royal decree no. 20, including § 8, was replaced by art. 53 of the Act of 18 July 2025 with effect from 29 July 2025 (art. 55). An earlier wording of the rubric applied before. The change of 2 March 2026 only corrected the Dutch wording of § 7. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997

- inputSha256: `957bdabcdb946371bd9b63000dc6c3a9e64d17c19ce14ec4826e23c053341941`
- dependencyDigests: `{}`
- passages: vat-rates-royal-decree-20-coordinated/p-ba4aa6ec056da7afaa73c602 (context), vat-rates-royal-decree-20-coordinated/p-64928d1e4a0c64fd7c0076e1 (cited), vat-rates-royal-decree-20-coordinated/p-a99ea70bbc14ed68f07b74f9 (context), vat-rates-royal-decree-20-coordinated/p-0a0024fec2f2fb07eae3c58e (context), vat-rates-royal-decree-20-coordinated/p-78b53db80212a9973871b931 (cited), vat-rates-royal-decree-20-coordinated/p-4245f0e983fd09cb389b3348 (context), vat-rates-royal-decree-20-coordinated/p-f28ccbca03deb6c33de4c2c9 (cited), vat-rates-royal-decree-20-coordinated/p-54bd1a2150684d7730f6fc65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997","kind":"threshold","title":"Rubric XXXI: immovable work on a dwelling (conversion, renovation, rehabilitation, improvement, repair or maintenance, not cleaning) is taxed at 6% when the dwelling is used afterwards exclusively or mainly as a private home, was first occupied in a calendar year at least ten years before the first invoice, the work is supplied and invoiced to an end consumer, and the invoice and copy state the justifying elements and a fixed \"Btw-tarief\" statement; without written contest within one month the contractor is relieved of liability for the rate, except collusion; the reduced rate never applies to work not concerning the dwelling itself (such as landscaping, gardens and fences), to parts of pools, saunas, mini-golf courses, tennis courts and similar installations, and, from 29 July 2025, to supplying and attaching the specific part of a central-heating installation running on fossil fuels (royal decree no. 20, table A, rubric XXXI §§ 1 and 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;"},{"id":"e2","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;"},{"id":"e3","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;"},{"id":"e4","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;"},{"id":"e5","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:"},{"id":"e6","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"\"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken"},{"id":"e7","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten."},{"id":"e8","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-64928d1e4a0c64fd7c0076e1","quote":"Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°."},{"id":"e9","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78b53db80212a9973871b931","quote":"XXXI. Werk in onroerende staat met betrekking tot privé-woningen."},{"id":"e10","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"§ 4. Het verlaagd tarief is in geen geval van toepassing op:"},{"id":"e11","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;"},{"id":"e12","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties."},{"id":"e13","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-f28ccbca03deb6c33de4c2c9","quote":"3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel."},{"id":"e14","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78b53db80212a9973871b931","quote":"De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"},{"id":"e15","sourceId":"vat-rates-royal-decree-20-coordinated","passageId":"p-78b53db80212a9973871b931","quote":"rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025)"}],"actor":{"text":"Contractor performing immovable work on a private dwelling; the customer.","evidenceIds":["e9"]},"action":{"text":"Apply 6% VAT only when all conditions are met and the work is not excluded by § 4, and state on the invoice and the kept copy the justifying elements and the prescribed \"Btw-tarief\" statement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"]},"conditions":[{"text":"Work on a dwelling (conversion, renovation, rehabilitation, improvement, repair or maintenance, excluding cleaning); used afterwards exclusively or mainly as a private home; first occupied in a calendar year at least ten years before the first invoice; supplied and invoiced to an end consumer.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Content of the prescribed invoice statement (§ 1, first paragraph, 5°), not a separate operative rule: the statement tells the customer that, if at least one of the conditions is not met, the normal VAT rate of 21% applies and the customer is liable, as regards those conditions, for the tax, interest and fines due.","evidenceIds":["e7"]}],"exceptions":[{"text":"Except in case of collusion, the contractor is relieved of liability for the rate conditions if the customer does not contest the invoice in writing within one month.","evidenceIds":["e6","e8"]},{"text":"Never at the reduced rate (§ 4, 1°): immovable work and other immovable operations not concerning the dwelling itself, such as cultivation work, landscaping (gardens) and putting up fences.","evidenceIds":["e10","e11"]},{"text":"Never at the reduced rate (§ 4, 2°): immovable work and other immovable operations on parts of swimming pools, saunas, mini-golf courses, tennis courts and similar installations.","evidenceIds":["e10","e12"]},{"text":"Never at the reduced rate (§ 4, 3°, from 29 July 2025): operations covering both the supply and the attachment to a building of the parts of the specific part of a central-heating installation running on fossil fuels, including the burners and the regulating and control devices connected to the boiler.","evidenceIds":["e10","e13","e14"]}],"timing":[{"text":"Customer's contest period: one month from receipt of the invoice.","evidenceIds":["e6"]},{"text":"§ 4, 3° (fossil-fuel central heating) was inserted by the Act of 18 July 2025, art. 52, with effect from 29 July 2025 (art. 55), according to the coordination's note; §§ 4, 1° and 2° carry no start date in this source.","evidenceIds":["e14"]}],"quantities":[{"text":"Ten-year age of the dwelling, counted in calendar years before the first invoice.","evidenceIds":["e3"]}],"limitations":["Research package rq-5c7493a8c152dfd6d6a978070b64bd00. Passages cited: p-64928d1e4a0c64fd7c0076e1. Package rq-1617a79328003048c829e930d1a18b4d: p-78b53db80212a9973871b931 (rubric heading).","Source: royal decree no. 20 of 20 July 1970 on VAT rates, unofficial FisconetPlus coordination no. 39 (last amended by the royal decree of 14 February 2026); this is a secondary source, not the Official Gazette text, and force on 8 December 2026 was not verified. The coordination prints [historiek] links whose earlier versions were not read.","The prescribed statement is quoted only in part. § 2 (end consumers for certain collective housing) is outside the packages. For Flie: a quote or invoice template could carry the statement chosen by the office, and a work order could record the dwelling's first-occupation year and private use as office-entered facts; Flie must not determine the rate.","Second-opinion note: the history of these conditions is in propositions from the per-rubric FisconetPlus page vat-rates-table-a-xxxi: lk-a3ace574-425d-4d8e-abd1-c74b1e369985 (age condition: ten calendar years before the first invoice from 3 November 2022) and lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8 (invoice statement instead of the customer's attestation from 1 January 2022, with a conflict in the source on that start date). The passages say \"het verlaagd tarief\" without a figure; 6% follows from the rubric being in table A (see lk-c381475b-69f8-4224-baeb-a5ebe079d6c4 on art. 1) and the statement itself names 21% as the normal rate.","LR5 improvement 2026-12-11: the three exclusions of rubric XXXI § 4 (p-f28ccbca03deb6c33de4c2c9, same coordination) were added as exceptions with verbatim quotes (e10-e13), the 29 July 2025 start of § 4, 3° from the coordination's note (e14) was added to timing, and the title and action now name § 4. The same exclusions and their history are also recorded from the per-rubric page in lk-cb1a8540-6cf1-46ae-b005-24149f7a0883 (outside this package); the review binding the earlier digest was cleared.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11 (run-lr5-opus-i90): review A (AUTHORITY, MINOR): the 21% and customer-liability sentence is now worded as the content of the prescribed invoice statement of § 1, 5°, which it is in the cited passage, not as a separate condition of the rubric."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-29","evidenceIds":["e15"],"note":"Latest start among the parts used: the exclusion in Table A, rubric XXXI, § 4, 3° of royal decree no. 20 was inserted by art. 52 of the Act of 18 July 2025 with effect from 29 July 2025. The conditions of § 1 are older, so the reduced rate applied earlier without this exclusion. The source is the unofficial FisconetPlus coordination."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-738beed9-6f69-4973-aead-9f81d02d25f7

- inputSha256: `26b9868aa2cbd5d78eb9074099cf0aa2546b8a8c7690cda399a1e7011ebd3ba8`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context), rva-infoblad-t71-control-card/p-7c90f0a7251eb8a0667d7b9e (context), rva-infoblad-t71-control-card/p-147cecd417acee435f0b4966 (cited), rva-infoblad-t71-control-card/p-3db7d8eed270a7e58add3e50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-738beed9-6f69-4973-aead-9f81d02d25f7","kind":"exception","title":"Unemployment royal decree art. 71ter: the employer's personnel-register entry before work starts exempts a fully unemployed e-card user from recording the work, but not a temporarily unemployed worker","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"Een inschrijving door een werkgever in het personeelsregister, uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat, stelt de werkloze vrij van de verplichting voorzien in artikel 71, eerste lid, 4"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"rva-infoblad-t71-control-card","passageId":"p-147cecd417acee435f0b4966","quote":"!!! Duid vóór de aanvang van een tewerkstelling, die tewerkstelling altijd aan op uw kaart."}],"actor":{"text":"A temporarily unemployed worker using the mandatory electronic control card, and his employer.","evidenceIds":["e6","e2"]},"action":{"text":"The temporarily unemployed worker must himself record work in the electronic application before starting; unlike a fully unemployed person, he is not exempted by the employer's entry in the personnel register.","evidenceIds":["e1","e2","e3","e6","e7"]},"conditions":[{"text":"If he cannot record the work electronically (technical problems, or the work occurs after his monthly confirmation), he informs the unemployment office and payment institution immediately by e-mail, telephone or in person.","evidenceIds":["e4"]},{"text":"He fulfils the signature-and-submission duty by an electronic monthly confirmation.","evidenceIds":["e5"]},{"text":"RVA guidance (information sheet T71 on the electronic control card, update of 1 July 2026; not law) tells the temporarily unemployed worker always to mark an employment on the card before it starts, and mentions no exemption through the employer's register or Dimona entry. This matches the reading of § 4.","evidenceIds":["e9"]}],"timing":[{"text":"The current wording of § 4 (mandatory electronic application for the temporarily unemployed claiming under arts. 106, 107 or 108) applies from 1 January 2025.","evidenceIds":["e6","e8"]}],"limitations":["Research package rq-7b3940248240b3f545863a06bda4a58d (p-23a1eafc9d2c02dcd0e8482a). Context passages: p-87c7db0c17cf41ba5492a5b3 (art. 71), p-1fafe2f78a23b33d5b92142d (footnotes of art. 71ter).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Existing proposition lk-d5c114f0-b082-438b-b34c-d15747e36503 covers the RVA guidance on the mandatory eC3.2; the personnel-register distinction is not in it. 9 December 2026 follow-up: the reading that § 4 excludes § 2, second paragraph, for the temporarily unemployed was checked against the archived RVA information sheet T71 (source rva-infoblad-t71-control-card, guidance, not law), which says the same; the employer sheet E74 (source rva-infoblad-e74-control-card-employer) was searched and mentions no exemption either. For Flie, a Dimona or attendance record by the employer does not replace the worker's own eC3.2 entry.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e8"],"note":"The latest part used is art. 71ter of the royal decree of 25 November 1991, changed by art. 2 of the royal decree of 9 July 2024 according to the Justel footnote. The paper card could still be used in 2025 under transitional conditions. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73ea291b-f7e4-450e-b882-361e03090dac

- inputSha256: `79caab9b721b974ef73b21e6a440b6cc62cb3ea550eb243081fb561f30ade47a`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0c52d67bc1952b86a9ba1610 (context), unemployment-royal-decree-1991/p-c3738a8682aa7dff2c3f2e25 (cited), unemployment-royal-decree-1991/p-f7c9c3cd28d1d8e2fcfd8a46 (cited), unemployment-royal-decree-1991/p-dd58af1c800a99713784ece4 (context), unemployment-royal-decree-1991/p-d7eaf4da05e9ae92efb99919 (cited), unemployment-royal-decree-1991/p-82c473858e35f16dc6c103e9 (context), unemployment-royal-decree-1991/p-4d3cc8d4c7d076c12e25573c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73ea291b-f7e4-450e-b882-361e03090dac","kind":"definition","title":"Unemployment royal decree art. 27: a temporarily unemployed person is one whose employment contract is wholly or partly suspended, or who is affected by a strike or lock-out; a fully unemployed person has no employment contract","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-c3738a8682aa7dff2c3f2e25","quote":"a) de werkloze die niet verbonden is door een arbeidsovereenkomst;"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-c3738a8682aa7dff2c3f2e25","quote":"a) de werkloze die door een arbeidsovereenkomst verbonden is waarvan de uitvoering tijdelijk, geheel of gedeeltelijk, geschorst is;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-c3738a8682aa7dff2c3f2e25","quote":"b) de werknemer die aan een staking deelneemt, die getroffen wordt door een lock-out of wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-c3738a8682aa7dff2c3f2e25","quote":"de leerling, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-c3738a8682aa7dff2c3f2e25","quote":"b) de deeltijdse werknemer bedoeld in artikel 29, voor de uren waarop hij gewoonlijk niet werkt;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7eaf4da05e9ae92efb99919","quote":"Inwerkingtreding : 1 juni 1992"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7eaf4da05e9ae92efb99919","quote":"tekstbijwerking tot 14-10-2026"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-f7c9c3cd28d1d8e2fcfd8a46","quote":"(5)<KB 2014-07-01/09, art. 1, 237; Inwerkingtreding : 01-07-2015>"}],"actor":{"text":"Workers covered by the unemployment insurance, for the purposes of Title II (unemployment benefit) of the decree.","evidenceIds":["e1","e2"]},"action":{"text":"'Temporarily unemployed' means an unemployed person bound by an employment contract whose performance is temporarily, wholly or partly suspended; a worker taking part in or affected by a strike or lock-out; or an apprentice whose apprenticeship contract is suspended under a regional or community rule. 'Fully unemployed' means an unemployed person not bound by an employment contract, and a part-time worker under art. 29 for the hours he normally does not work.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"The decree entered into force on 1 June 1992; the archived consolidated text is updated to 14 October 2026.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-5f5a793b0325b657f423f7349f963c58 (p-c3738a8682aa7dff2c3f2e25, p-d7eaf4da05e9ae92efb99919).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","For Flie, a temporary-unemployment day concerns a worker who keeps his employment contract; the distinction drives which benefit rules and control-card duties apply.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-07-01","evidenceIds":["e8"],"note":"The latest part used is the wording on apprentices in art. 27 of the royal decree of 25 November 1991, from art. 1 of the royal decree of 1 July 2014 according to the Justel footnote. The other quoted parts apply since 1 June 1992, so most of the rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f

- inputSha256: `306850111dd131052467ec9f662f67ddc72f58a57659018ef4448a51d19ccb14`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context), rva-infoblad-e29-construction-bad-weather/p-abafb40a2209717c34271210 (cited), rva-infoblad-e29-construction-bad-weather/p-4fdcdf90640109a55df1fce4 (context), rva-infoblad-e29-construction-bad-weather/p-8a3d3f651e9cf1d40bd62d8a (context), rva-infoblad-e29-construction-bad-weather/p-498ce041f338fe5296ad8de3 (cited), rva-infoblad-e29-construction-bad-weather/p-c9bb41f7d2dc08ffc6be9322 (context), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f","kind":"obligation","title":"Construction (joint committee 124): to receive benefits, the worker must always meet the control-card duties of art. 71 of the unemployment royal decree, whether or not the contract is suspended, and as a temporarily unemployed claimant does so through the electronic application (eC3.2) (royal decree of 25 November 1991 arts. 71 and 71ter, section 4)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"Om uitkeringen te kunnen genieten moet de werknemer:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"In afwijking van het vorige lid moet de werknemer die tewerkgesteld wordt door een werkgever die ressorteert onder de bevoegdheid van het paritair comit"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"de in het eerste lid vermelde verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst, zoals bedoeld in"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart invullen met onuitwisbare inkt overeenkomstig de richtlijnen verstrekt door de Rijksdienst;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"kan door de [4 volledig]4 werkloze tijdelijk, voor de lopende en de volgende maand, of volledig worden herroepen"},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Sinds 01.01.2025 zijn werknemers verplicht de controlekaart tijdelijke werkloosheid (eC3.2) elektronisch in te vullen."},{"id":"e11","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-498ce041f338fe5296ad8de3","quote":"Vanaf de 1ste dag van de maand tot het einde van de maand moeten de werknemers hun papieren of elektronische controlekaart (eC3.2) invullen, ook als ze in die maand niet tijdelijk werkloos worden gesteld."},{"id":"e12","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Ze moeten onder andere, voor ze beginnen te werken, aangeven welke arbeidsprestaties ze leveren voor zichzelf of voor een derde. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven."},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-498ce041f338fe5296ad8de3","quote":"Ze moeten, voor ze beginnen te werken, de verrichte arbeidsprestaties aangeven."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-498ce041f338fe5296ad8de3","quote":"Als een werknemer niet langer in staat is de controlekaart via eC3.2 in te vullen (bv. smartphone verloren, itsme is geblokkeerd), kan die een tijdelijke herroeping aanvragen en voorlopig gebruik maken van de papieren procedure."},{"id":"e15","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-498ce041f338fe5296ad8de3","quote":"Als het RVA-kantoor de aanvraag goedkeurt, wordt de werknemer daarover geïnformeerd en ontvangt die voor de lopende en de volgende maand een papieren controlekaart C3.2A."},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Worker employed by an employer under the joint committee for construction (124) who claims or may claim temporary-unemployment benefits.","evidenceIds":["e1","e2"]},"action":{"text":"To be able to receive unemployment benefits, must always meet the applicable control-card duties of art. 71, first paragraph (fill in the card according to the RVA's instructions; before starting an activity referred to in art. 45, record it on the card; sign and transmit the card to the payment institution), whether or not the contract was actually suspended under art. 49, 50, 51 or 77/4 of the Employment Contracts Act.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"A temporarily unemployed worker claiming benefits under art. 106, 107 or 108 must meet the art. 71 duties through the electronic application (art. 71ter, section 4, first paragraph); for a user of the electronic application, art. 71, first paragraph, 1° (holding the card) and 5° (showing it on request) do not apply (art. 71, third paragraph), and art. 71ter, sections 2 and 3, apply except section 2, second paragraph, so that the employer's entry in the staff register does not replace the worker's own declaration of work.","evidenceIds":["e6","e7","e8"]},{"text":"RVA guidance (E29, not law) describing the practice: since 1 January 2025 workers must fill in the control card eC3.2 electronically; from the 1st to the last day of the month, even in a month without temporary unemployment; before starting work they declare the work performed for themselves or a third party, and also sickness days, holiday days and non-worked days covered by pay.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"RVA guidance (E29, not law): a worker who can no longer use eC3.2 (e.g. lost smartphone, blocked itsme) may request a temporary revocation through the payment institution and, if the RVA office approves, receives a paper card C3.2A for the current and next month. Art. 71ter, section 1, third paragraph, words revocation for the fully unemployed, and section 4 applies only sections 2 and 3 to the temporarily unemployed: conflict 47 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, not settled.","evidenceIds":["e14","e15","e9","e8"]}],"timing":[{"text":"Construction paragraph (art. 71, fifth paragraph) in force since 1 July 2009, with its list of suspension articles since 1 July 2015; electronic application compulsory for the temporarily unemployed and the third paragraph in their current wording since 1 January 2025 (royal decree of 9 July 2024).","evidenceIds":["e2","e6","e7"]}],"limitations":["Unemployment royal decree of 25 November 1991 (unemployment-royal-decree-1991) read in the archived Justel consolidation with text updates to 14 October 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette.","Art. 71 makes these duties conditions for receiving benefits ('Om uitkeringen te kunnen genieten'); it does not create a sanction outside the benefit rules. The paragraph number follows the consolidation: the construction derogation is the fifth paragraph (its last paragraph refers to the 'vierde en vijfde lid').","The month-end electronic confirmation is record lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae; the end of the employer's paper-card duty is record lk-883daa5c-0f92-4225-83fb-106cb0ba43e2. A related record states the construction monthly duty from the sheets E21 and E29 (lk-df01222d-dd0b-40c9-8163-5b6ec12276a2).","The control card is the worker's own official declaration; Flie's internal check-in records are separate and must not be presented as, or used to fill, the control card.","Under D-17105b00 a proposition whose subject carries an open conflict between sources (conflict 47 of Q-e694eb3e) stays PROPOSED.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: split from the compound record lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4, which two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found to combine the worker's card duty, the employer's paper-card rule, the month-end sending and an expired transition, and to state from leaflet E29 a duty that is binding text in art. 71 and art. 71ter of the unemployment royal decree. This record states the worker's duty from art. 71 (first, third and fifth paragraphs) and art. 71ter, section 4; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4","evidenceIds":["e2","e7"],"note":"Atomic successor: the construction worker's control-card duty as a benefit condition (art. 71 and art. 71ter, section 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e16","e17"],"note":"The latest parts used are arts. 71 and 71ter of the royal decree of 25 November 1991, changed by arts. 1 and 2 of the royal decree of 9 July 2024 according to the Justel footnote. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-914e81db-7aee-4955-b564-b46b9425c11c

- inputSha256: `c75a4c2a154feb171c51d47433fe47b06ff122cd560e4df6bf5ad44369c3d239`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), unemployment-royal-decree-1991/p-b5bba7cf68e41e6eaae4606b (cited), unemployment-royal-decree-1991/p-557ab57ebb49a58375857ce3 (context), rva-infosheet-e21-construction-economic-causes/p-6168bb8b8fde9df59a521ba9 (context), rva-infosheet-e21-construction-economic-causes/p-329d1fba27b19a8ac985b972 (cited), rva-infosheet-e21-construction-economic-causes/p-992e5d040aacb64d17a06d67 (context), rva-infosheet-e21-construction-economic-causes/p-6daa3fa347e1ded26f95aeea (context), rva-infosheet-e21-construction-economic-causes/p-3347caa917c69a32aec35fb3 (cited), rva-infosheet-e21-construction-economic-causes/p-fe5910d068de22fade52489a (context), rva-infosheet-e14-c4-unemployment-certificate/p-7d8f9ff9cf80fdd5e8e83e84 (context), rva-infosheet-e14-c4-unemployment-certificate/p-0b8497af63e60caaa96ba540 (cited), rva-infosheet-e14-c4-unemployment-certificate/p-a55f8e78ed0cb2ceb92fab86 (cited), rva-infosheet-e14-c4-unemployment-certificate/p-70cf6ba9538e599e5b5d76eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-914e81db-7aee-4955-b564-b46b9425c11c","kind":"obligation","title":"Unemployment royal decree art. 138bis: the employer sends the data of the art. 137 certificates electronically and immediately gives the worker an understandable copy; unemployment and work certificates are excepted","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"door middel van een elektronische techniek overmaken."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De verplichting voorzien in het eerste lid geldt evenwel niet voor :"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"het \"werkloosheidsbewijs\" bedoeld in artikel 137,"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"het \"arbeidsbewijs\" bedoeld in artikel 137,"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"Dit afschrift is in een voor de sociaal verzekerde begrijpelijke taal opgesteld."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"het loonboek bedoeld in artikel 137, "},{"id":"e11","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-329d1fba27b19a8ac985b972","quote":"U overhandigt, ter informatie, een print van de elektronische aangifte aan de arbeider."},{"id":"e12","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-3347caa917c69a32aec35fb3","quote":"of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider."},{"id":"e13","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-0b8497af63e60caaa96ba540","quote":"U vult het papieren formulier C4 in en overhandigt het aan uw werknemer."},{"id":"e14","sourceId":"rva-infosheet-e14-c4-unemployment-certificate","passageId":"p-a55f8e78ed0cb2ceb92fab86","quote":"Het formulier C4 bestaat ook in elektronische vorm. Het gaat om de aangifte sociaal risico (e-ASR) scenario 1 ‘einde van de arbeidsovereenkomst’."}],"actor":{"text":"The employer, its appointee or agent (for example a social secretariat).","evidenceIds":["e1"]},"action":{"text":"Transmits the data on the art. 137 §§ 1 and 2 documents and on the art. 163 performance statement electronically, as provided by the Act of 24 February 2003 (electronic social-security communication).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The employer, appointee or agent immediately gives the insured worker a copy of each electronic communication, in a language the worker understands.","evidenceIds":["e6","e7"]},{"text":"RVA guidance (not law) shows the copy duty in practice. Construction leaflet E21 tells the employer to hand the worker, for information, a print of the electronic declarations ASR scenario 2 (start of temporary unemployment) and ASR scenario 5 (monthly hours). Leaflet E14 confirms that the unemployment certificate at the end of the contract, which art. 138bis excepts from mandatory electronic sending, may be given either on the paper form C4 or through the electronic declaration e-ASR scenario 1.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Not for the unemployment certificate of art. 137 § 1, first paragraph, 1° (end of the contract), the work certificate of art. 137 § 2, 2°, and the wage book (loonboek) referred to in art. 137 § 1, first paragraph, 6°; a former first item was repealed from 1 January 2025.","evidenceIds":["e3","e4","e5","e10","e8"]}],"timing":[{"text":"Art. 138bis in this wording applies from 8 February 2017 (royal decree of 20 January 2017, Justel footnote 1); the references to art. 137 were updated with effect from 1 January 2025 (footnote 4).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-8d05abf8ee7a4bed7ca57548ffd43381; passages cited: p-b5bba7cf68e41e6eaae4606b.","The electronic scenarios (ASR/DRS) are set outside this decree; see the RVA guidance propositions such as lk-7e93aa8b-de37-4004-b965-2ad849022154.","9 December 2026, later saved texts: RVA leaflets E21 and E14 (guidance, not law) were read and added. Neither says anything on the language of the copy; that requirement rests on art. 138bis alone.","For Flie: Flie sends nothing to the RVA; a worker-facing copy of such a declaration would come from the company's social secretariat. The 'language the worker understands' requirement is relevant for multilingual crews.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e8"],"note":"The latest part used is art. 138bis of the royal decree of 25 November 1991 on electronic transmission, changed by art. 4 of the royal decree of 9 July 2024 according to the Justel footnote. The other quoted parts are not later; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c233a05-673e-42e4-a7f4-9d51babf465f

- inputSha256: `5634ccab7035cc2465ac3270697ac5af86f7b96926721c1bff1fcf362958ff1e`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-fc3e9e7814614fbaa1a62572 (context), unemployment-royal-decree-1991/p-5dd5ec00b109c5b20e81f3af (cited), unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c233a05-673e-42e4-a7f4-9d51babf465f","kind":"obligation","title":"Unemployment royal decree art. 69: to receive benefits a foreign or stateless unemployed person must comply with the law on foreigners and on the employment of foreign workers, and loses benefits 90 days after his work permit expires (from 1 March 2026)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"Om uitkeringen te genieten moet de vreemde of staatloze werkloze voldoen aan de wetgeving die betrekking heeft op de vreemdelingen en deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"Deze werkloze verliest het genot van de uitkeringen [1 90]1 dagen nadat de arbeidsvergunning is vervallen."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"Het voorgaande lid is niet toepasselijk op:"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-5dd5ec00b109c5b20e81f3af","quote":"(1)<W 2025-07-18/06, art. 143, 329; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"A foreign or stateless unemployed person (including a temporarily unemployed worker).","evidenceIds":["e1"]},"action":{"text":"Must comply with the legislation on foreigners and the legislation on the employment of foreign workers in order to receive benefits; he loses the benefits 90 days after his work permit has expired.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The 90-day loss does not apply to a worker whose work permit may not be refused under the legislation on the employment of foreign workers, or to a person who has refugee status under the applicable legislation.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"The period of 90 days applies from 1 March 2026: art. 143 of the Programme Act of 18 July 2025 replaced '60' by '90' in § 2, first paragraph.","evidenceIds":["e6"]}],"quantities":[{"text":"90 days after the work permit expires (60 days before 1 March 2026).","evidenceIds":["e2","e6"]}],"limitations":["Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (legislation); the passages have no recorded versionId. The extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","The Programme Act of 18 July 2025 (source programme-act-2025-07-18) was read for the amendment: its arts. 114 and 143 sit in title 5, chapter 1, section 2 (amendments to the royal decree of 25 November 1991), which art. 207, second paragraph, brings into force on 1 March 2026; its transitional arts. 208 to 212 contain no rule on arts. 43 or 69.","The Belgian legislation on foreigners and on the employment of foreign workers to which the article refers (who needs a work authorisation, when it may not be refused, refugee status) was not read for this record. For Flie, a worker's nationality, residence status and work authorisation are personal data held only where a defined purpose requires them.","Art. 69 governs continued payment; admission and the counting of lawful work are in art. 43, recorded in lk-9fb7d429-0347-47ff-a8af-601df3b3cc76.","LR5 improvement 2026-12-16: split from the compound record lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b, which two blind Opus initial reviews (run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6) found combined three independently amendable rules with different actors (arts. 43, 66 and 69 of the royal decree of 25 November 1991); quotations re-checked against the archived texts. This record: art. 69 (loss of benefits after the permit expires).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b","evidenceIds":["e2","e4","e5"],"note":"Atomic successor: loss of benefits after the work permit expires (art. 69), the original's evidence e3, e7, e8 and e9."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e6"],"note":"Start of the current wording of art. 69, § 2, of the royal decree of 25 November 1991: art. 143 of the Programme Act of 18 July 2025 changed the number 60 to 90 on this date according to the Justel footnote. The other quoted parts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cd11daf-88f5-447a-99c1-5afcb6090d56

- inputSha256: `2de0bb21ae09e9a0708e59a50723856e240509ff92419dfb0f38958ccb8dee35`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (context), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (cited), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cd11daf-88f5-447a-99c1-5afcb6090d56","kind":"obligation","title":"Unemployment royal decree art. 137, §§ 3 and 5: for an apprentice whose apprenticeship contract is suspended (art. 27, 2°, c)) the employer follows the temporary-unemployment declaration formalities that apply to a suspended employment contract, and the apprentice counts as a worker for art. 137","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"Voor de leerling bedoeld in artikel 27,"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27,"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-fa5594792b199fce636e992f","quote":"van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e7","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"in paragraaf 3 wordt het eerste lid opgeheven;"}],"actor":{"text":"The employer of an apprentice referred to in art. 27, 2°, c) (an apprentice whose apprenticeship contract is temporarily suspended under a decree or ordinance).","evidenceIds":["e1"]},"action":{"text":"Complies with the formalities for declaring temporary unemployment that apply when an employment contract is suspended.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For the preceding paragraphs of art. 137 and their implementing rules, an apprentice referred to in art. 27, 2°, c) whose contract is suspended for reasons similar to those in these provisions is treated as a worker (§ 5).","evidenceIds":["e3","e4"]}],"timing":[{"text":"These sentences of §§ 3 and 5 were inserted by the royal decree of 1 July 2014, in force 1 July 2015. The first paragraph of § 3 was repealed by art. 3, 3° of the royal decree of 9 July 2024 with effect from 1 January 2025; its former wording is not in a saved text.","evidenceIds":["e5","e6","e7"]}],"limitations":["Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (unemployment-royal-decree-1991, legislation; text updated to 14 October 2026); the passages have no recorded versionId. The extraction renders the section sign, the degree sign and some accented letters as U+FFFD; quotes keep the extracted text exactly and stop before those characters where possible. The model and content of the documents are set by the RVA management committee (art. 138).","Art. 27, 2°, c) defines the apprentice as one whose apprenticeship contract is temporarily, wholly or partly, suspended under a provision made by or under a decree or ordinance; the regional apprenticeship rules were not read.","The royal decree of 9 July 2024 (temporary-unemployment-control-card-royal-decree-2024-07-09) does not apply to the joint committee for sheltered and social workshops and 'maatwerkbedrijven' (art. 6), and its art. 7 kept the former wording of art. 137 for employers that had asked for a paper control card until 30 June 2025 (a date the Minister could move to 31 December 2025 at the latest); that transition has lapsed. Whether the Minister moved the date is not shown by a saved legal text.","LR5 improvement 2026-12-16: split from the compound record lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c, which two blind Opus initial reviews (run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6) found bundled separate employer duties of art. 137 with different triggers and timing; quotations re-checked against the archived text, and RVA guidance is kept out of the claims. The monthly temporary-unemployment certificate (§ 1, 2°, b)) is recorded in lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4 and lk-fc475247-8bca-4fc1-9851-6c55a7740ae9, and the second copy for a benefit application (§ 1, 2°, c)) in lk-7185aca2-ee13-4646-99b3-a0a22dd653ab; they are not restated here. This record: apprentices.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c","evidenceIds":["e1","e2"],"note":"Atomic successor: the apprentice formalities of art. 137, §§ 3 and 5, the original's evidence e11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-07-01","evidenceIds":["e5"],"note":"Latest change of the sentences quoted from art. 137 of the royal decree of 25 November 1991, by art. 16 of the royal decree of 1 July 2014 according to the Justel footnote. Later changes of the same article concern sentences that the record does not use. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e2d08dc-0083-46e4-940c-e20b0772ed28

- inputSha256: `1e977ba822d882843b258bd18b05777254de1ee1d0e1347aa6366bbd55366506`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0e04fae496b27b975192dd69 (context), unemployment-royal-decree-1991/p-24a64b2365912b40aca3efb1 (cited), unemployment-royal-decree-1991/p-b801e635a4d96a80223b212d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e2d08dc-0083-46e4-940c-e20b0772ed28","kind":"exception","title":"Unemployment royal decree art. 55: no benefit for working days on which work is customarily not done in the sector, region, place or undertaking while the employment contract continues","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"voor de werkdagen waarop gewoonlijk niet gewerkt wordt ingevolge de gebruiken in de sector, de streek, de plaats of de onderneming, zolang de werknemer door een arbeidsovereenkomst verbonden blijft."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"De beëindiging van de arbeidsovereenkomst komt evenwel niet in aanmerking indien zij uitsluitend betrekking heeft op de werkdagen waarop gewoonlijk niet gewerkt wordt"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"behalve indien de duur van de werkonderbreking meer dan dertig dagen bedraagt."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"Geen uitkering wordt toegekend:"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"Deze bepaling geldt niet voor de inkomensgarantie-uitkering die de deeltijdse werknemer"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-24a64b2365912b40aca3efb1","quote":"(1)<KB 2013-06-07/03, art. 2, 216; Inwerkingtreding : 01-07-2013>"}],"actor":{"text":"A worker still bound by an employment contract, for example on temporary unemployment.","evidenceIds":["e1"]},"action":{"text":"Receives no benefit for working days on which, by custom of the sector, region, place or undertaking, no work is normally done.","evidenceIds":["e6","e1"]},"conditions":[{"text":"Ending the contract only for such customary inactivity days and resuming afterwards does not change this, unless the interruption lasts more than thirty days.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The bar for customary non-working days (1°) does not apply to the income guarantee allowance a part-time worker normally receives during the period of part-time work.","evidenceIds":["e7"]}],"quantities":[{"text":"Thirty-day interruption threshold.","evidenceIds":["e3"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-24a64b2365912b40aca3efb1).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; art. 55 is read in that consolidation, which carries the amendment notes of the royal decrees of 22 November 1995, 13 December 1996 and 7 June 2013. Legislation.","9 December 2026 follow-up: the PC 124 rest-days agreement of 10 February 2022 is archived (source pc124-rest-days-cao-binding-2023-01-08); the earlier remark that these are 'usually paid rest days' was wrong and is removed. The building holiday and the days between Christmas and New Year outside the fixed rest days were not analysed. For Flie, the company's customary non-working days should not be shown as temporary-unemployment days.","9 December 2026, later saved texts: the RVA employer leaflet E14 on the form C4 (source rva-infosheet-e14-c4-unemployment-certificate; guidance, not law; last update 21 October 2025) calls the construction rest days 'paid rest days' when computing the factors Q and S (passage p-ad5fe6eb4244821b0ae9f4aa: reference person of 40 hours a week with 12 paid rest days, 'Dit is de situatie in de bouwsector'). That is a leaflet example for another purpose; it does not say how the RVA treats these days under art. 55 or art. 46.","LR5 improvement 2026-12-16 (blind Opus initial reviews run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6): the record now holds only the bar of art. 55, 1° with its own income-guarantee exception and thirty-day rule. Removed: the exception 'Deze bepaling geldt niet voor periodes van tijdelijk werkloosheid', which in the archived text closes art. 55, 5° (reduction of work by at least half to raise a child) and does not lift the 1° bar; and the Saturday bar of art. 55, 7° (Saturdays or half Saturdays the Minister assimilates to non-compensable days), a separate limb with its own ministerial implementing act. Neither is recorded as its own proposition here; both stay readable in passage p-24a64b2365912b40aca3efb1. The 1° bar applies 'zolang de werknemer door een arbeidsovereenkomst verbonden blijft', so also during temporary unemployment.","LR5 improvement 2026-12-16: the PC 124 rest-days paragraph was context, not a condition of art. 55, 1°, and is moved here; the rule itself is recorded in lk-f57c7b27-1a52-407c-95ed-b40401ed2c64. Under art. 5 § 1 of the agreement of 10 February 2022 (made generally binding by the royal decree of 8 January 2023) the rest days suspend the employment contract and give a daily flat-rate allowance equal to the unemployment benefit plus Constructiv's supplementary allowance; the earlier statement that the agreement does not say who pays was wrong: art. 5 § 2 (passage p-42f807f7a2d75532492c81a0) charges the allowance to Constructiv and has it paid by the signatory organisations and Constructiv's employer service. The agreement runs from 1 January 2023 to 31 December 2026 (art. 15). Its 2026 rest days were replaced by the agreement of 28 October 2025, made generally binding by the royal decree of 5 March 2026 (in force 1 January to 31 December 2026, art. 7), which leaves art. 5 § 1 unchanged and adds art. 5 § 5. For 2027 and 2028 the royal decree of 4 October 2026 (in force 23 October 2026, source pc124-rest-days-royal-decree-2026-10-04) fixes six rest days a year, and the PC 124 agreement of 2 July 2026 (source pc124-cao-2026-07-02-rest-days; in force 1 November 2026 to 31 December 2028, art. 19) repeats in its art. 9 § 1 that these days suspend the contract and give the same flat-rate allowance; no royal decree making that agreement generally binding is in the saved texts, so its generally binding effect is unknown. How the RVA treats these days under art. 55 or art. 46 is not stated in any saved text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e8"],"note":"Start of the current wording of art. 55 of the royal decree of 25 November 1991, amended by art. 2 of the royal decree of 7 June 2013 according to the Justel footnote. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9fb7d429-0347-47ff-a8af-601df3b3cc76

- inputSha256: `6dca53dfb03c7edf402baafd78bbdd5b8130c7acad8e12f4f9b34feab791a8c6`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (context), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (cited), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fb7d429-0347-47ff-a8af-601df3b3cc76","kind":"obligation","title":"Unemployment royal decree art. 43: a foreign or stateless worker is admitted to unemployment benefits only if he complies with the law on foreigners and on the employment of foreign workers, only lawfully performed work in Belgium counts, and after a permit gap of more than 90 days the admission conditions must be met again","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"Het voorgaande lid is niet toepasselijk op:"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"de werknemer die de toelating heeft zich met zijn gezin in Belgi"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-27b97e15f0e3639db444a94f","quote":"Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976"}],"actor":{"text":"A foreign or stateless worker applying for unemployment benefits (including temporary unemployment).","evidenceIds":["e1"]},"action":{"text":"Is admitted to the right to benefits only if he complies with the legislation on foreigners and the legislation on the employment of foreign workers; work performed in Belgium counts only if it was performed in accordance with the legislation on the employment of foreign workers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Arts. 35, 36, 37, § 2 and 38, § 2 apply to foreign workers only within the limits of an international agreement; arts. 35 and 36 also apply to nationals of the countries listed in the Act of 13 December 1976 approving the bilateral agreements on the employment in Belgium of foreign workers.","evidenceIds":["e3","e10"]},{"text":"A foreign or stateless worker whose work permit expired and who resumed work under a new permit after a period of 90 days must again meet the admission conditions of art. 30 or 33 when applying for benefits (§ 2, first paragraph).","evidenceIds":["e4"]}],"exceptions":[{"text":"§ 2, first paragraph does not apply to a worker allowed to settle in Belgium with his family, to a worker whose work permit may not be refused under the legislation on the employment of foreign workers, or to a person who has refugee status under the applicable legislation.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"§ 2, first paragraph with the 90-day period is the wording in force from 1 March 2026 (replaced by art. 114 of the Programme Act of 18 July 2025); the former wording is not in a saved text.","evidenceIds":["e9"]}],"quantities":[{"text":"90 days.","evidenceIds":["e4"]}],"limitations":["Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (legislation); the passages have no recorded versionId. The extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","The Programme Act of 18 July 2025 (source programme-act-2025-07-18) was read for the amendment: its arts. 114 and 143 sit in title 5, chapter 1, section 2 (amendments to the royal decree of 25 November 1991), which art. 207, second paragraph, brings into force on 1 March 2026; its transitional arts. 208 to 212 contain no rule on arts. 43 or 69.","The Belgian legislation on foreigners and on the employment of foreign workers to which the article refers (who needs a work authorisation, when it may not be refused, refugee status) was not read for this record. For Flie, a worker's nationality, residence status and work authorisation are personal data held only where a defined purpose requires them.","Art. 69 (benefits lost 90 days after the work permit expires) is recorded in lk-9c233a05-673e-42e4-a7f4-9d51babf465f.","LR5 improvement 2026-12-16: split from the compound record lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b, which two blind Opus initial reviews (run-lr5-opus-w15-62e8-a and -b, package lp-62e8bd39e27ef2efab1887b6) found combined three independently amendable rules with different actors (arts. 43, 66 and 69 of the royal decree of 25 November 1991); quotations re-checked against the archived texts. This record: art. 43 (admission and counting of lawful work).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c30bb3f4-64df-438b-89f8-b4f3e1f73c5b","evidenceIds":["e1","e2","e4"],"note":"Atomic successor: admission of foreign or stateless workers (art. 43), the original's evidence e1, e2, e10 and e11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e9"],"note":"Start of the current wording of art. 43 of the royal decree of 25 November 1991, changed by art. 114 of the Programme Act of 18 July 2025 according to the Justel footnote. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae

- inputSha256: `73cc351b0bb08201c31a62719686ab72780c1594d0f2c5cf7bde2318ec0eaff8`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), rva-infoblad-e29-construction-bad-weather/p-2ffb5255801e443eb5c5b9d8 (context), rva-infoblad-e29-construction-bad-weather/p-abafb40a2209717c34271210 (cited), rva-infoblad-e29-construction-bad-weather/p-4fdcdf90640109a55df1fce4 (context), rva-infoblad-e29-construction-bad-weather/p-8a3d3f651e9cf1d40bd62d8a (context), rva-infoblad-e29-construction-bad-weather/p-498ce041f338fe5296ad8de3 (cited), rva-infoblad-e29-construction-bad-weather/p-c9bb41f7d2dc08ffc6be9322 (context), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae","kind":"deadline","title":"Temporarily unemployed worker using the electronic control card meets the duty to sign and transmit the card by an electronic confirmation, at the earliest on the penultimate working day of the month (royal decree of 25 November 1991 art. 71ter, sections 2 and 4); RVA guidance: no sending in a month without temporary unemployment","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart ondertekenen en aan zijn uitbetalingsinstelling overmaken."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"vanaf de voorlaatste werkdag voorafgaand aan de datum waarop het beheerscomit"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"indien uit de door de werkloze ingevoerde gegevens blijkt dat hij geen aanspraak meer maakt op uitkeringen voor de periode van de beschouwde maand, volgend op de bevestiging."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"Om uitkeringen te kunnen genieten moet de werknemer:"},{"id":"e9","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-abafb40a2209717c34271210","quote":"Op het einde van de maand moeten de werknemers de controlekaart eC3.2 indienen bij hun uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV) en de verzending ervan bevestigen."},{"id":"e10","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-498ce041f338fe5296ad8de3","quote":"Als er in die maand geen tijdelijke werkloosheid is, hoeft de kaart niet te worden verzonden."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Temporarily unemployed worker who claims benefits under art. 106, 107 or 108 of the unemployment royal decree and uses the electronic application.","evidenceIds":["e4"]},"action":{"text":"Meets the duty of art. 71, first paragraph, 6° (sign the control card and transmit it to the payment institution) by an electronic confirmation, made at the earliest on the penultimate working day of the month concerned.","evidenceIds":["e1","e2","e3","e4","e5","e8"]},"conditions":[{"text":"RVA guidance (E29, not law): at the end of the month workers submit the eC3.2 to their payment institution and confirm the sending; if there was no temporary unemployment in that month, the card need not be sent.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Confirmation before the penultimate working day is allowed from the penultimate working day before a date on which the management committee allowed payment before the end of the month, or where the data entered show that the worker no longer claims benefits for the rest of the month after the confirmation (art. 71ter, section 2, sixth paragraph, applied by section 4).","evidenceIds":["e6","e7","e5"]}],"timing":[{"text":"At the earliest on the penultimate working day of the month for which the confirmation is made; for this purpose all weekdays except Saturdays, Sundays and public holidays are working days (art. 71ter, section 2).","evidenceIds":["e3"]}],"limitations":["Unemployment royal decree of 25 November 1991 (unemployment-royal-decree-1991) read in the archived Justel consolidation with text updates to 14 October 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette.","Art. 71ter, section 4, in its current wording applies from 1 January 2025 (royal decree of 9 July 2024, art. 2, 3°). The leaflet's 'no sending without temporary unemployment' is consistent with art. 71 framing the duties as conditions for receiving benefits, but no binding text stating it was found; it stays guidance.","The worker's card duty itself is record lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f. Flie does not send or confirm control cards.","RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, update of 16 June 2026) is administrative guidance (INSTRUCTION): it is cited only for the RVA's practice and examples, never as law; the binding texts cited lead and prevail.","LR5 improvement 2026-12-16: split from the compound record lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4, which two blind Opus initial reviews (run-lr5-opus-w14-883a-a and -b, package lp-883a22178c7de68e96c5cc05) found to combine the worker's card duty, the employer's paper-card rule, the month-end sending and an expired transition, and to state from leaflet E29 a duty that is binding text in art. 71 and art. 71ter of the unemployment royal decree. This record states the month-end electronic confirmation from art. 71ter, sections 2 and 4; quotations checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-58ca35b1-d8ef-4aee-bdc6-06310b9170c4","evidenceIds":["e3","e9"],"note":"Atomic successor: month-end electronic confirmation of the control card (art. 71ter, sections 2 and 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11"],"note":"The latest part used is art. 71ter of the royal decree of 25 November 1991, changed by art. 2 of the royal decree of 9 July 2024 according to the Justel footnote. The paper card could still be used in 2025 under transitional conditions. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4

- inputSha256: `4286f1b03c4d49fe3a8500405731bde9d424a8ce753549fe72e3e89a67392d68`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-57d9ed6000c604059b6d5265 (cited), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), unemployment-royal-decree-1991/p-b5bba7cf68e41e6eaae4606b (cited), unemployment-royal-decree-1991/p-557ab57ebb49a58375857ce3 (context), rva-infoblad-e21-construction-economic/p-a42a60bcfe9dbc152f0f14db (context), rva-infoblad-e21-construction-economic/p-c9607fbe840456fc2f8e159e (cited), rva-infoblad-e21-construction-economic/p-196dc0018b5d52c865b674d1 (context), rva-infoblad-e21-construction-economic/p-629c0ca711e62f962f1efa17 (context), rva-infoblad-e21-construction-economic/p-ed711ae820276c04beac6130 (cited), rva-infoblad-e21-construction-economic/p-22baf4f3e276a11adec8eb5f (cited), rva-infoblad-e21-construction-economic/p-63c7ca546754f59b2ac35c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4","kind":"obligation","title":"Unemployment royal decree arts. 137 § 1, 2°, b) and 138bis § 1: after each month the employer issues a temporary-unemployment certificate stating the unemployment hours for a worker suspended under arts. 49, 50, 51 or 77/4 of the Act of 3 July 1978, transmits its data electronically and gives the worker a copy (in practice ASR scenario 5, RVA E21 guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt uit eigen beweging:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28,"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"vermeldend de uren van werkloosheid, na het verstrijken van de maand;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-57d9ed6000c604059b6d5265","quote":"(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid, de gegevens, vermeld op de documenten bedoeld in"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"door middel van een elektronische techniek overmaken."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c9607fbe840456fc2f8e159e","quote":"Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;"},{"id":"e12","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ed711ae820276c04beac6130","quote":"U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn."},{"id":"e13","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-22baf4f3e276a11adec8eb5f","quote":"De ASR scenario 5 wordt automatisch verstuurd naar de uitbetalingsinstelling van de arbeider."}],"actor":{"text":"Employer of a worker whose work is temporarily reduced or suspended under arts. 26, 28, 1°, 49, 50, 51 or 77/4 of the Act of 3 July 1978 (among others a construction manual worker in economic temporary unemployment under art. 51).","evidenceIds":["e2","e3"]},"action":{"text":"Must, on its own initiative, issue to the worker a 'bewijs van tijdelijke werkloosheid' stating the hours of unemployment after the end of the month (art. 137 § 1, 2°, b)), transmit the data of that certificate by electronic means in the manner and on the conditions of the Act of 24 February 2003, and immediately give the worker a copy in a language the worker understands (art. 138bis § 1).","evidenceIds":["e1","e4","e6","e7","e8"]},"conditions":[{"text":"Guidance only (E21): the electronic declaration is the ASR scenario 5, filed monthly after the end of the month for the workers placed in unemployment; in principle one ASR per month and per worker, even with several forms of temporary unemployment in the month. The decree does not name the ASR scenario.","evidenceIds":["e11","e12"]},{"text":"Guidance only (E21, a description of the RVA system, not a condition): the ASR scenario 5 is sent automatically to the worker's payment institution.","evidenceIds":["e13"]}],"timing":[{"text":"After the end of each month (art. 137 § 1, 2°, b)). The reference to arts. 50, 51 or 77/4 carries the amendment note of the royal decree of 1 July 2014, in force 1 July 2015; art. 138bis in its current wording was inserted by the royal decree of 20 January 2017, in force 8 February 2017, and its § 1 was last amended by the royal decree of 9 July 2024, in force 1 January 2025.","evidenceIds":["e4","e5","e9","e10"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding text read: arts. 137 and 138bis of the royal decree of 25 November 1991 (unemployment-royal-decree-1991, Justel consolidated text updated to 14 October 2026). The Act of 24 February 2003 and the rules on the content and form of the electronic declaration were not read; that the ASR scenario 5 is the electronic form of this certificate is the leaflet's statement.","Related records: art. 137 §§ 1 and 2 as a whole in lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c and art. 138bis in lk-914e81db-7aee-4955-b564-b46b9425c11c; the ASR scenario 2 on a change of the factor Q or S is a separate declaration recorded in lk-0039a617-357b-4042-8062-0cc9b51403fe; agency workers are in lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67.","For Flie: monthly hours and unemployment days from approved time records could inform payroll's preparation of the declaration, but Flie must not claim the declaration was filed unless confirmed by the authoritative service.","LR5 improvement 2026-12-16: created by splitting lk-7e93aa8b-de37-4004-b965-2ad849022154 after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states the monthly certificate on the binding text.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7e93aa8b-de37-4004-b965-2ad849022154","evidenceIds":["e11","e12","e13"],"note":"Atomic successor: the monthly certificate (the original's evidence e1, e4 and e5), rebuilt on arts. 137 and 138bis."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"The latest part used is art. 138bis of the royal decree of 25 November 1991 on electronic transmission, changed by art. 4 of the royal decree of 9 July 2024 according to the Justel footnote. The other quoted parts are not later; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d314cbe7-8df9-4606-bcd1-ac80bf777835

- inputSha256: `f9e857caf200b2ff718bb155de27bdbc3af15aa0961482c2a8cdda08e9e56ce5`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context), rva-infosheet-e21-construction-economic-causes/p-bee40374eae31705453c6eef (context), rva-infosheet-e21-construction-economic-causes/p-3ea5fb3808ad512fe6d6ee5b (cited), rva-infosheet-e21-construction-economic-causes/p-69c96aa6378c10ec3c0517a3 (context), rva-infosheet-e21-construction-economic-causes/p-e1e67b290fd183d736c0c1eb (context), rva-infosheet-e21-construction-economic-causes/p-c080ddadf45495fa2db3c1dd (cited), rva-infosheet-e21-construction-economic-causes/p-150d33eee4dc47899d586650 (cited), rva-infosheet-e21-construction-economic-causes/p-f40987513daa5e9d1e776667 (context), rva-infosheet-e21-construction-economic-causes/p-dbe2804e413f498ec9b0fab9 (context), rva-infosheet-e21-construction-economic-causes/p-e48db583d18f83720dde6e1a (cited), rva-infosheet-e21-construction-economic-causes/p-12e451ef382f6607a0d0c658 (context), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d314cbe7-8df9-4606-bcd1-ac80bf777835","kind":"obligation","title":"Unemployment royal decree art. 71: a temporarily unemployed worker keeps a control card from the first unemployment day of the month and records work before starting it; PC 124 workers must always comply, even without actual suspension","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"in het bezit zijn van een controlekaart vanaf de eerste effectieve werkloosheidsdag van de maand tot de laatste dag van de maand en deze bij zich bewaren;"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart onmiddellijk voorleggen bij elke vordering door een daartoe bevoegd persoon;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart ondertekenen en aan zijn uitbetalingsinstelling overmaken."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"moet de in het eerste lid vermelde [4 toepasselijke]4 verplichtingen in ieder geval naleven vanaf de dag"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"In afwijking van het vorige lid moet de werknemer die tewerkgesteld wordt door een werkgever die ressorteert onder de bevoegdheid van het paritair comit"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(1)<KB 2009-05-31/05, art. 1, 183; Inwerkingtreding : 01-07-2009>"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn eveneens van toepassing op de leerling van wie de leerovereenkomst wordt geschorst in dezelfde gevallen en onder dezelfde voorwaarden"},{"id":"e13","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;"},{"id":"e15","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e16","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comit"},{"id":"e17","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-3ea5fb3808ad512fe6d6ee5b","quote":"Laatste update : 18.03.2025"},{"id":"e18","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-c080ddadf45495fa2db3c1dd","quote":"Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende."},{"id":"e19","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-150d33eee4dc47899d586650","quote":"kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren."},{"id":"e20","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-e48db583d18f83720dde6e1a","quote":"Vanaf de 1ste dag van de maand tot aan het einde van de maand moet de arbeider zijn controlekaart invullen conform de instructies op de kaart, zelfs als hij die maand nog niet tijdelijk werkloos werd gesteld."},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"A worker claiming unemployment benefits, in particular a worker temporarily unemployed under arts. 49, 50, 51 or 77/4 of the Employment Contracts Act, and any worker of an employer under the joint committee for construction.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Holds a control card from the first actual unemployment day of the month to the month's end, records any activity under art. 45 before starting it, shows the card on request, and signs and submits it to the payment institution.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"A temporarily unemployed worker must comply in any event from the day communicated to the RVA as the first day of actual suspension.","evidenceIds":["e5"]},{"text":"A worker of an employer under the construction joint committee must always comply, whether or not an actual suspension under arts. 49, 50, 51 or 77/4 took place.","evidenceIds":["e6","e7"]},{"text":"Temporarily unemployed workers claiming benefits under arts. 106-108 must meet the art. 71 duties through the electronic application of art. 71ter; holding and showing a paper card (1° and 5°) then does not apply.","evidenceIds":["e8","e9"]},{"text":"The temporary-unemployment rule and the construction 'always' rule also apply to an apprentice whose apprenticeship contract is suspended in the same cases and under the same conditions.","evidenceIds":["e12"]},{"text":"RVA practice for construction (employer leaflet E21, economic reasons; guidance, not law; last update 18 March 2025). For the paper card C3.2A-bouw, which the leaflet keeps only for the two exceptions (the transitional regime and the sheltered-workshop joint committee), the worker must fill in the card from the first day of the month to its end, even if not yet placed on temporary unemployment that month; this matches the 'always' rule of art. 71. For the electronic card eC3.2 the same leaflet says the worker must fill it in from the first unemployment day. The decree's 'always' rule for construction is not limited to the paper card in the passages read; the two statements are recorded side by side and none is chosen here.","evidenceIds":["e18","e20","e17"]}],"exceptions":[{"text":"The royal decree of 9 July 2024 does not apply to employers and workers under the joint committee for sheltered workshops, social workshops and 'maatwerkbedrijven' (art. 6), so the mandatory electronic application does not reach them.","evidenceIds":["e16"]}],"timing":[{"text":"PC 124 rule from 1 July 2009; electronic-application wording from 1 January 2025.","evidenceIds":["e11","e10"]},{"text":"The electronic-application wording comes from the royal decree of 9 July 2024, in force on 1 January 2025. Its art. 7 kept the earlier rules (paper control card) for temporary unemployment up to and including 30 June 2025 where the employer had filed a reasoned request with the unemployment office, or the worker had told the employer by form that he wished to use a paper card; the Minister could move that date to 31 December 2025 at the latest. Those transitional periods have ended. The RVA leaflet E21 for construction (guidance, not law; last update 18 March 2025) tells employers using the transitional regime that paper cards can be handed out until 30 June 2025 at the latest.","evidenceIds":["e13","e14","e15","e19","e17"]}],"limitations":["Research package rq-7b3940248240b3f545863a06bda4a58d (p-87c7db0c17cf41ba5492a5b3, p-23a1eafc9d2c02dcd0e8482a).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Related existing proposition lk-d5c114f0-b082-438b-b34c-d15747e36503 (RVA E21 guidance on the mandatory electronic eC3.2 from 1 January 2025) also cites p-23a1eafc9d2c02dcd0e8482a; this proposition records the decree's own text and the PC 124 'always' rule, not the guidance. For Flie, the worker's control-card entries are the worker's own duty; Flie must not fill them in or claim them.","9 December 2026, archived texts: the amending royal decree of 9 July 2024 (source temporary-unemployment-control-card-royal-decree-2024-07-09) and the ministerial decree of the same day repealing arts. 83 to 86bis of the ministerial decree of 26 November 1991 (source temporary-unemployment-control-card-ministerial-decree-2024-07-09) were read; the commencement, the ended transitional paper-card regime and the art. 6 exclusion are recorded. Whether the Minister used art. 7 § 4 to move the end date beyond 30 June 2025 is not in the saved texts; either way the latest possible date, 31 December 2025, has passed.","9 December 2026, later saved texts: the RVA employer leaflet E21 for the construction sector is archived under a second id (source rva-infosheet-e21-construction-economic-causes; guidance, not law; last update 18 March 2025) and was read in full. In March 2025 the RVA named 30 June 2025 as the last day of the transitional paper card; the leaflet predates that day, so it does not show whether the Minister later moved the date under art. 7 § 4, and the point is moot since 31 December 2025. The leaflet's wording for the electronic card (from the first unemployment day) and art. 71's rule that construction workers always comply differ on their face; this is recorded as a condition with both statements, and the decree is the legal instrument. For Flie this changes nothing: the card stays the worker's own duty.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e21","e13"],"note":"Arts. 71 and 71ter of the royal decree of 25 November 1991 were changed by arts. 1 and 2 of the royal decree of 9 July 2024; art. 7, § 1, of that decree sets this date. Under §§ 2 to 4 the paper card could still be used under conditions until 30 June 2025, or 31 December 2025 at the latest if extended."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf

- inputSha256: `3f1b67b18bf933780857f2f5e48f7bb0a231c79f8eec89ea7cf87de7dbc10b44`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-38184e3c1e59d60eb11b386a (context), unemployment-royal-decree-1991/p-630609f8f0500581af69a94f (cited), unemployment-royal-decree-1991/p-ad824186f22202cae0ad4d51 (context), unemployment-royal-decree-1991/p-91ca336f898d1309dc37b3c6 (cited), unemployment-royal-decree-1991/p-145af015f50c2b846f46d071 (cited), unemployment-royal-decree-1991/p-66a1ec8a420b5b91584dcf33 (context), unemployment-royal-decree-1991/p-a48d7b463b579f023ff88acf (cited), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-fc3a9502768c8b100693f879 (context), unemployment-royal-decree-1991/p-73df3713619ef354e1a36938 (context), unemployment-royal-decree-1991/p-4b3fd2bdf70af1226cbb3f35 (cited), unemployment-royal-decree-1991/p-b411e7b8c53a3c70aa0db990 (context), unemployment-ministerial-decree-1991/p-3654ebd1fdee8e8983b1961d (context), unemployment-ministerial-decree-1991/p-da09357910d233b4492d5997 (cited), unemployment-ministerial-decree-1991/p-8b6a0c31386ce5dd72746892 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf","kind":"definition","title":"Unemployment royal decree arts. 37, 38 and 41: working days count only if paid at least the minimum wage with social security deductions; days of temporary unemployment benefit are assimilated, except voluntary part-time (art. 108) days for full-time admission","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"de normale werkelijke arbeid en de meerprestaties zonder inhaalrust"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen inhaalrust;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-145af015f50c2b846f46d071","quote":"(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-4b3fd2bdf70af1226cbb3f35","quote":"De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"A/R x 6, waarbij\nA overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit\nR overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,\nen waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden."},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden."}],"actor":{"text":"Workers whose working days are counted for admission to unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"Normal actual work and overtime without compensatory rest count as work performances if paid at least the minimum wage binding the undertaking (set by law, regulation or collective agreement or, failing that, by custom) and subject to social security deductions including the unemployment sector.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assimilated days include compensatory rest days and days for which a temporary unemployment benefit under art. 27, 2°, a) was granted (art. 38, from 1 March 2026).","evidenceIds":["e4","e5","e9"]},{"text":"Work abroad counts only within the limits of bilateral and international treaties, and only if the worker, after the work abroad, completed periods of work as an employee under the Belgian scheme for at least three months.","evidenceIds":["e15"]},{"text":"The allowance an apprentice receives under an apprenticeship contract is not a wage that meets the minimum-wage condition (art. 37 § 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Days for which a benefit was granted under art. 108 (voluntary part-time worker's half benefits for temporary unemployment) do not count for admission as a full-time worker under art. 30.","evidenceIds":["e6","e10"]}],"timing":[{"text":"Art. 41 in this wording from 1 March 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Conversion into working days (ministerial decree of 26 November 1991, art. 7): an uninterrupted full-time employment during a full quarter counts for 78 working days; otherwise, for full-time work, days = A/R x 6 (A the days on which work was performed under art. 37, R the average weekly working time in days), with at most 78 a quarter on average; for part-time work, the hours divided by one sixth of the reference person's weekly hours, rounded up, with the same cap.","evidenceIds":["e12","e13","e14"]}],"limitations":["Research package rq-02c424b01aca8784044125388dc7007f (p-630609f8f0500581af69a94f, p-a48d7b463b579f023ff88acf). Context passages outside the package: p-91ca336f898d1309dc37b3c6 and p-145af015f50c2b846f46d071 (art. 38 and its amendment footnotes), p-4b3fd2bdf70af1226cbb3f35 (art. 108).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the conversion rule was read in the archived ministerial decree of 26 November 1991 (source unemployment-ministerial-decree-1991, art. 7; art. 8 doubles the result into half days for voluntary part-time workers) and is now recorded as a quantity. The special rules of arts. 9 to 13 of that decree were not recorded. For Flie, accurate paid-hours exports support working-day counts kept by payroll, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the three months of Belgian work must follow the work abroad."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7","e9"],"note":"Start of the current wording of arts. 38 and 41 of the royal decree of 25 November 1991, changed by arts. 108 and 111 of the Programme Act of 18 July 2025 according to the Justel footnote. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2

- inputSha256: `b694ba39048ab35dce2d3e684adb23702b06390c20035a266fb1e792068e8cee`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-305e02c08e7859900753da55 (context), unemployment-royal-decree-1991/p-03dbadce8be447883e897db5 (cited), unemployment-royal-decree-1991/p-a6693f2deeef8759c1b2279f (cited), unemployment-royal-decree-1991/p-88b90f2f5689cc6d2c018766 (context), unemployment-royal-decree-1991/p-c7806dc2c2ce4e8daa6f9909 (cited), unemployment-royal-decree-1991/p-48425f3c91e5634f2631bb8e (context), unemployment-royal-decree-1991/p-385c5f33b12d191bf8266be9 (context), unemployment-royal-decree-1991/p-338b1c5e102fd08ea4b1ea9c (cited), unemployment-royal-decree-1991/p-952ee0ac7d63fa7d6c270b7b (cited), unemployment-royal-decree-1991/p-d017be4350202e079ff8c4a5 (context), unemployment-royal-decree-1991/p-cc1579940108b1871925fa79 (context), unemployment-royal-decree-1991/p-57916093eae115780a5115b5 (context), unemployment-royal-decree-1991/p-812e7d89a3f267fa8b08755e (cited), unemployment-royal-decree-1991/p-cdc7f3fe174462c882a20fe2 (context), unemployment-royal-decree-1991/p-76a8d427dfa981d23dab5dbe (context), unemployment-royal-decree-1991/p-9d91d213d99ae2c6d64ed6fe (cited), rva-infoblad-e29-construction-bad-weather/p-3885de1362b61c73ddb90346 (context), rva-infoblad-e29-construction-bad-weather/p-245f33a0fb74531f9c007ba6 (cited), rva-infoblad-e29-construction-bad-weather/p-13bf89e0d0ddb8795ff4267a (context), rva-temporary-unemployment-wage-ceiling-t66/p-d0fca17e46a8bd6893b0ead5 (context), rva-temporary-unemployment-wage-ceiling-t66/p-a42cb8f40f594f94bb255e67 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (context), rva-temporary-unemployment-amounts/p-d75d86872dc8a23300fe5ee7 (context), rva-temporary-unemployment-amounts/p-00019d76a3ae26aff251f2b4 (cited), rva-temporary-unemployment-amounts/p-7518340920dceadfa8762f88 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (cited), rva-infosheet-e21-construction-economic-causes/p-15646291b41d4a0fc3a6de8c (context), rva-infosheet-e21-construction-economic-causes/p-59f30736457c4763b6ec06b2 (cited), rva-infosheet-e21-construction-economic-causes/p-db7d292a144e1add7e25e15b (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-66f54174e6fbd204d08b33ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2","kind":"financial","title":"Unemployment royal decree arts. 114 § 6, 115 § 4 and 118 § 3 (from 1 March 2026): daily temporary unemployment benefit is 65 % of the capped average daily wage for force majeure, 60 % for other reasons, with minimums of EUR 38.72 and 35.74 (base amounts)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"Het dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze wordt vastgesteld op:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"65 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"60 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"De in deze paragraaf bedoelde uitkering wordt vastgesteld rekening houdend met het in artikel 111 bedoelde grensbedrag C."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"grensbedrag C, gelijk aan [9 75,8270 euro]9 per dag;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-338b1c5e102fd08ea4b1ea9c","quote":"wordt het minimum dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze bedoeld in artikel 114,"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-952ee0ac7d63fa7d6c270b7b","quote":"38,72 euro indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-952ee0ac7d63fa7d6c270b7b","quote":"35,74 euro indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden.]1"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-a6693f2deeef8759c1b2279f","quote":"(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-952ee0ac7d63fa7d6c270b7b","quote":"(1)<W 2025-07-18/06, art. 171, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"In geval van tijdelijke werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de tijdelijke werkloosheid in aanmerking werd genomen behouden als berekeningsbasis voor latere periodes van tijdelijke werkloosheid."},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"Het bedrag wordt evenwel herzien indien de tijdelijk werkloze overeenkomstig artikel 133,"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-9d91d213d99ae2c6d64ed6fe","quote":"zijn gekoppeld aan de spilindex 103,14 geldend op 1 juni 1999"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"De in het tweede lid vermelde bedragen worden gekoppeld aan de spilindex 103,14"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"Voor de werknemer die de inkomensgarantie-uitkering geniet en tijdelijk werkloos wordt gesteld, is het dagbedrag van de werkloosheidsuitkering gelijk aan het bedrag van de referte-uitkering"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"stemt het dagbedrag van de werkloosheidsuitkering voor de leerling overeen met het bedrag bepaald in artikel 124, eerste lid, voor de werknemer die jonger is dan 18 jaar"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"Het voorgaande lid is evenwel niet van toepassing wanneer navermelde voorwaarden gelijktijdig vervuld zijn :"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"het loon dat voorheen als berekeningsbasis gold, is hoger dan het laatste loon;"},{"id":"e19","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-245f33a0fb74531f9c007ba6","quote":"In geval van tijdelijke werkloosheid (behalve voor tijdelijke werkloosheid wegens overmacht) krijgen de werknemers een bedrag dat gelijk is aan 60% van hun begrensd gemiddeld loon."},{"id":"e20","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"il est tenu compte de la dernière rémunération perçue durant le cycle de travail en cours. La rémunération qui est prise en considération est toutefois plafonnée : il est tenu compte d’un montant de 3571,18 € au maximum par mois (montant indexé au 01.09.2026)"},{"id":"e21","sourceId":"rva-temporary-unemployment-amounts","passageId":"p-00019d76a3ae26aff251f2b4","quote":"65% overmacht 60% andere"},{"id":"e22","sourceId":"rva-temporary-unemployment-amounts","passageId":"p-00019d76a3ae26aff251f2b4","quote":"samenwonende met gezinslast 70,14 89,06 64,74 82,33"},{"id":"e23","sourceId":"rva-temporary-unemployment-amounts","passageId":"p-00019d76a3ae26aff251f2b4","quote":"Bedragen geldig vanaf 01.09.2026"},{"id":"e24","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e25","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-59f30736457c4763b6ec06b2","quote":"In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand."},{"id":"e26","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-524144880a6043c368bc9a6a","quote":"Vanaf 01.01.2024 ontvangt u:"},{"id":"e27","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-524144880a6043c368bc9a6a","quote":"voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon."}],"actor":{"text":"The temporarily unemployed worker (benefit set by the unemployment institutions).","evidenceIds":["e1"]},"action":{"text":"Receives a daily benefit of 65 % of the average daily wage when the contract is suspended for force majeure (art. 26 Employment Contracts Act) and 60 % when it is suspended for another reason, the wage being capped at limit C.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 118 § 3: the average daily wage taken at the start of temporary unemployment remains the basis for later periods, but is revised whenever a new application is required under art. 133 § 1, 4°.","evidenceIds":["e11","e12"]},{"text":"Bad-weather temporary unemployment in construction falls under the 60 % rate: RVA information sheet E29 on bad weather in construction (guidance, not law) says workers receive 60 % of their capped average wage for temporary unemployment other than force majeure. This matches the text, which reserves 65 % for suspension for force majeure within the meaning of art. 26 of the Employment Contracts Act, while bad weather is the separate ground of art. 50.","evidenceIds":["e1","e2","e19"]}],"exceptions":[{"text":"Art. 114 § 6, last paragraph, and § 7: for a worker receiving the income-guarantee allowance the daily amount equals the reference allowance of art. 131bis § 2bis divided by 26; for an apprentice whose apprenticeship contract is suspended the amount of art. 124 for workers under 18 applies and art. 115 does not.","evidenceIds":["e15","e16"]},{"text":"Art. 118 § 3, third paragraph: the revision on a new application does not apply when, at the same time, the worker resumed work after 30 June 2000 aged at least 45, the wage previously used as basis is higher than the last wage, and the application does not follow a voluntary reduction of weekly working time.","evidenceIds":["e17","e18"]}],"timing":[{"text":"Arts. 114 and 115 in this wording were introduced by the Act of 18 July 2025 (arts. 169 and 171), in force 1 March 2026 per the Justel footnotes.","evidenceIds":["e9","e10"]},{"text":"RVA's worker leaflet T66 (guidance, not law) dates the 60 % and 65 % rates from 1 January 2024, while the Justel footnotes date the present wording of arts. 114 and 115 from 1 March 2026 (Act of 18 July 2025). The wording that applied between those dates is not in the saved consolidated text, so the two dates are recorded side by side.","evidenceIds":["e26","e27","e9","e10"]}],"quantities":[{"text":"Limit C: EUR 75.8270 per day as a base amount linked to pivot index 103.14 (1 June 1999). RVA leaflet T66 (guidance, not law) gives the indexed wage ceiling as EUR 3,571.18 a month on 1 September 2026.","evidenceIds":["e5","e14","e20"]},{"text":"Minimum daily benefit, whatever the family situation: EUR 38.72 (force majeure) or EUR 35.74 (other reason). These are base amounts: art. 115 stands in the same section (afdeling 2, the amount of the daily benefit) as art. 113, which links the benefit amounts of that section to pivot index 103.14 and indexes them from the base.","evidenceIds":["e6","e7","e8","e13"]},{"text":"Indexed gross daily amounts according to RVA's amounts table (guidance, not law), valid from 1 September 2026 and the same for the three family situations: force majeure (65 %) minimum EUR 70.14 and maximum EUR 89.06; other reasons (60 %) minimum EUR 64.74 and maximum EUR 82.33. The two minimums equal the base amounts of art. 115, § 4 multiplied by 1.02^30 (70.14 and 64.74).","evidenceIds":["e21","e22","e23"]},{"text":"Wage ceiling in two further RVA leaflets (guidance, not law). The Dutch worker leaflet T66 gives the same figure as its French version: at most EUR 3,571.18 a month, indexed on 1 September 2026. The employer leaflet E21 on economic causes in construction gives another figure, 60 % of the average wage 'capped at EUR 3,500.99 gross a month', without saying on which date that amount applies. Neither figure is chosen here.","evidenceIds":["e24","e25"]}],"limitations":["Research package rq-8f17b8c569a255f60fc2b2326ca795e0; passages cited: p-03dbadce8be447883e897db5, p-338b1c5e102fd08ea4b1ea9c, p-812e7d89a3f267fa8b08755e, p-952ee0ac7d63fa7d6c270b7b, p-9d91d213d99ae2c6d64ed6fe, p-a6693f2deeef8759c1b2279f, p-c7806dc2c2ce4e8daa6f9909; p-952ee0ac7d63fa7d6c270b7b is context.","9 December 2026, archived texts: art. 115 § 4 amounts are in context passage p-952ee0ac7d63fa7d6c270b7b. RVA's amounts table (rva-temporary-unemployment-amounts, not law) was read and gives the indexed minimums and maximums valid from 1 September 2026. Two guidance pages do not agree with each other on the ceiling, and neither reading is chosen here: leaflet T66 gives a wage ceiling of EUR 3,571.18 a month, which is EUR 137.35 a day over 26 days and would give maximums of EUR 89.28 (65 %) and EUR 82.41 (60 %); the amounts table gives maximums of EUR 89.06 and EUR 82.33. Limit C of art. 111 indexed as 75.8270 x 1.02^30 is EUR 137.35 a day (EUR 3,571.10 a month, EUR 0.08 below T66). The base, rounding or reduction RVA applies to reach its table maximums was not reproduced from a saved legal text. Earlier points settled in the first follow-up of 9 December 2026: bad weather falls under 'another reason' (60 %), and the art. 115 § 4 minimums are base amounts.","9 December 2026, later saved texts: the Dutch leaflet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, not law) and the construction leaflet E21 (rva-infosheet-e21-construction-economic-causes, not law) were read. T66 repeats the ceiling of EUR 3,571.18 a month and so does not explain why RVA's amounts table gives lower maximums (EUR 89.06 and EUR 82.33) than that ceiling implies (EUR 89.28 and EUR 82.41); that disagreement between two guidance pages stays open. E21 adds a third guidance figure, EUR 3,500.99 a month, undated; it matches neither the T66 ceiling nor that ceiling one index step earlier (3,571.18 / 1.02 = 3,501.16). No saved legal text gives an indexed ceiling, so none of the three figures is chosen.","For Flie: Flie computes no benefits; this explains why the suspension ground recorded with temporary unemployment matters to workers. Related employer supplements: lk-ac81ed72-edfd-432d-9177-a8d669016410 and lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7.","Archived consolidated Justel text of the royal decree of 25 November 1991 on unemployment regulation (legislation; Justel text updated to 14 October 2026). The passages have no recorded versionId. Later amendments, ministerial implementing rules, regional variants and the authentic Belgian Official Gazette wording were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e23","e9","e10"],"note":"The indexed amounts in the record apply from 1 September 2026 according to the RVA amounts page; they are the latest part. The rules and base amounts in the royal decree of 25 November 1991 apply since 1 March 2026 (the Programme Act of 18 July 2025, arts. 169 and 171). Before 1 September 2026 other indexed amounts applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e

- inputSha256: `f1e67171cc45e4d2ff1c3607d614d95f12c523b09fef37a0013d0c78321ba8df`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-c9faba6655ada2982482704f (context), unemployment-royal-decree-1991/p-1b00c3cf5b71c9cf9f27a4af (cited), unemployment-royal-decree-1991/p-874426532a6b1fafebd749d5 (context), unemployment-royal-decree-1991/p-61fcc159e358d4a319ffbb44 (context), unemployment-royal-decree-1991/p-c734ecdb86d005566dd7348b (cited), unemployment-royal-decree-1991/p-786cafd17b9a85fb46bc64f8 (context), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), programme-act-2025-07-18/p-30cb69966f4b709c4988641b (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (cited), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (context), programme-act-2025-07-18/p-ebe24ebf3805e4c83facc77c (context), programme-act-2025-07-18/p-e0248fbfe8e85f927a8679e2 (cited), programme-act-2025-07-18/p-13b57b28b333082b4f6a0453 (cited), programme-act-2025-07-18/p-6345d95e8a5b729bbece2fc0 (context), constitutional-court-2026-096/p-d6870d87509b4feb0a693587 (context), constitutional-court-2026-096/p-26440d515adca4511ed4ce74 (cited), constitutional-court-2026-096/p-d902262b15c8344036c03534 (context), constitutional-court-2026-096/p-40f8fb0a2029586cf8f5ce02 (context), constitutional-court-2026-096/p-61983bbc908d0494764a38ef (cited), constitutional-court-2026-096/p-199a9e9b8c47004f353761ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e","kind":"threshold","title":"Unemployment royal decree arts. 30, 33 and 42bis: from 1 March 2026 a full-time worker needs 312 working days in 36 months for benefits; temporarily unemployed full-time and voluntary part-time workers are exempt from the waiting period","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"tewerkgesteld zijn geweest in een deeltijdse arbeidsregeling die normaal gemiddeld per week ten minste 12 uren bedraagt"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"een wachttijd doorlopen hebben van evenveel halve arbeidsdagen als het aantal arbeidsdagen bepaald"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"(1)<W 2025-07-18/06, art. 101, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-3c5cee74ff3fcd54e58f86b9","quote":"In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-e0248fbfe8e85f927a8679e2","quote":"De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030."},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212"},{"id":"e17","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- vernietigt artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025,"},{"id":"e18","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op"},{"id":"e19","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit"},{"id":"e20","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- verwerpt de beroepen voor het overige."},{"id":"e21","sourceId":"constitutional-court-2026-096","passageId":"p-61983bbc908d0494764a38ef","quote":"tot 6°, van de wet van 18 juli 2025, slechts negen, acht of zes maanden. In werkelijkheid zijn"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de (maatpersoon)"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"het genot van onderbrekingsuitkeringen werd toegekend"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van voorlopige hechtenis of vrijheidsberoving"}],"actor":{"text":"Workers applying for unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"To be admitted, a full-time worker must have completed a waiting period of 312 working days in the 36 months before the benefit application; a voluntary part-time worker needs at least 12 hours a week (or one third of a full-time week) and as many half working days.","evidenceIds":["e1","e4","e5","e22"]},"conditions":[{"text":"The 36-month reference period is extended by periods of sickness or invalidity benefits, certain non-insured occupations, career-break benefits and detention.","evidenceIds":["e2","e23","e24","e25","e26"]},{"text":"Working days and assimilated days that precede an earlier admission to benefits under art. 30 or 33 are not counted again.","evidenceIds":["e10"]}],"exceptions":[{"text":"A full-time worker or voluntary part-time worker who becomes temporarily unemployed is admitted with exemption from the waiting period (art. 42bis).","evidenceIds":["e6","e7","e8"]},{"text":"An apprentice meant in art. 27, 2°, c, who is placed on temporary unemployment while in alternating or part-time training and no longer subject to compulsory education need not meet waiting-period conditions either.","evidenceIds":["e11"]}],"timing":[{"text":"Art. 30 in this wording and the amended art. 33 apply from 1 March 2026 (Act of 18 July 2025); art. 42bis in its current wording from 1 July 2022, as amended with effect from 1 March 2026.","evidenceIds":["e3","e12","e8","e9"]},{"text":"Transitional rules (Programme Act of 18 July 2025, arts. 207 to 216): the amending sections take effect on 1 March 2026. A worker admitted before 1 March 2026 under the earlier arts. 30, 32 or 33 and still admissible under the earlier art. 42 keeps the right to benefits for a limited period, at the latest until 30 June 2030 (art. 212 § 1, with durations of 6 to 24 months by situation and separate rules from age 55 or with a long career); those rules stop applying once he meets the new admission conditions on a later application as fully unemployed. Justel notes that the Constitutional Court (judgment no. 96/2026 of 10 September 2026) annulled art. 212 § 1, second paragraph, 4° to 6° in part; the scope is recorded in the next timing claim. These rules concern fully unemployed workers; the art. 42bis exemption for temporarily unemployed workers has no transitional limit in the passages read.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Constitutional Court judgment no. 96/2026 of 10 September 2026: the Court annuls art. 212 § 1, second paragraph, 4° to 6° of the Programme Act of 18 July 2025 in so far as it gives the workers it covers (those in the third compensation period, for whom the Act set nine, eight or six months) a shorter duration of the right to unemployment benefits than the twelve months that as a rule follow from the new general scheme of art. 169 of the same Act. It rejects the actions for the rest, so the 312-day admission condition, the twelve-month general limit and the other transitional rules stand.","evidenceIds":["e17","e18","e19","e21","e20"]}],"quantities":[{"text":"312 working days in 36 months (full-time); weekly part-time regime of at least 12 hours.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-5f5a793b0325b657f423f7349f963c58 (p-1b00c3cf5b71c9cf9f27a4af, p-c734ecdb86d005566dd7348b); Research package rq-02c424b01aca8784044125388dc7007f (p-7dbdcf88602cf0cecf45196f).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the transitional rules were read in the archived Programme Act of 18 July 2025 (source programme-act-2025-07-18, arts. 207 to 216) and are summarised in a timing claim; the durations per situation and the age-55 and long-career rules of art. 212 §§ 2 and 3 and art. 214 are not recorded in detail. For Flie, a temporarily unemployed construction worker does not need a qualifying period; Flie need not compute waiting periods.","9 December 2026, archived texts: Constitutional Court judgment no. 96/2026 is archived (source constitutional-court-2026-096, Dutch text) and its operative part and considerations B.53 to B.62 were read; the scope of the annulment is now a timing claim. The operative part does not maintain the effects of the annulled provision and sets no date; how the RVA applies the annulment to rights that already ended, and whether the legislature has since replaced the annulled durations, is not in the saved texts. The judgment concerns fully unemployed workers admitted before 1 March 2026; nothing in the parts read concerns the art. 42bis exemption for temporarily unemployed workers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e3","e12","e9"],"note":"Start of the current wording of the admission rules in the royal decree of 25 November 1991, arts. 30, 33 and 42bis, changed by arts. 98, 101 and 113 of the Programme Act of 18 July 2025 according to the Justel footnote. Transitional rules run until 30 June 2030 for some workers. The effect of Constitutional Court judgment 96/2026 of 10 September 2026 was not assessed for this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc475247-8bca-4fc1-9851-6c55a7740ae9

- inputSha256: `97a0cbc891ee867ac8145ec34d73f5aefc4f4682c3af4b916d29408bd0dd83bd`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), unemployment-royal-decree-1991/p-b5bba7cf68e41e6eaae4606b (cited), unemployment-royal-decree-1991/p-557ab57ebb49a58375857ce3 (context), rva-infoblad-e29-construction-bad-weather/p-ba5839325e790f008a2bc06b (context), rva-infoblad-e29-construction-bad-weather/p-ef02f57890546e6dcefb4705 (cited), rva-infoblad-e29-construction-bad-weather/p-7b8aa990b25ee391b40ffc84 (context), rva-infoblad-e29-construction-bad-weather/p-68d0583eb0d463241ceed67e (context), rva-infoblad-e29-construction-bad-weather/p-27ed32f6dd14c9cd6dd0c06f (cited), rva-infoblad-e29-construction-bad-weather/p-14a9959fb7eb3282c9fff514 (cited), rva-infoblad-e29-construction-bad-weather/p-5aafbe7c4992e3984758d13d (context), rva-infoblad-t79-construction/p-ea09e9f3f7c411ac05b9cfd2 (context), rva-infoblad-t79-construction/p-05c6a2eb389e35a2ba2bd8c2 (cited), rva-infoblad-t79-construction/p-7d35827c6b2e802af8e9836b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc475247-8bca-4fc1-9851-6c55a7740ae9","kind":"obligation","title":"Unemployment royal decree arts. 137, § 1, 2°, b), and 138bis: after the end of each month the employer provides on its own initiative a temporary-unemployment certificate stating the hours of unemployment of the worker whose performances were reduced or suspended, transmits its data electronically and immediately gives the worker a copy (leaflets E29 and T79 call this ASR scenario 5, code 5.2 for bad weather)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt uit eigen beweging:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28,"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"b) een \" bewijs van tijdelijke werkloosheid \" vermeldend de uren van werkloosheid, na het verstrijken van de maand;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"door middel van een elektronische techniek overmaken."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e8","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-ef02f57890546e6dcefb4705","quote":"Na het einde van elke maand moet u een ASR scenario 5 invoeren."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De verplichting voorzien in het eerste lid geldt evenwel niet voor :"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"Dit afschrift is in een voor de sociaal verzekerde begrijpelijke taal opgesteld."},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>"},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-27ed32f6dd14c9cd6dd0c06f","quote":"U verricht op eigen initiatief een ASR scenario 5 aan het einde van de maand."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-27ed32f6dd14c9cd6dd0c06f","quote":"U verricht in principe slechts 1 ASR per maand en per werknemer, ook als er in de loop van de maand meerdere vormen van tijdelijke werkloosheid voorkomen."},{"id":"e15","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-14a9959fb7eb3282c9fff514","quote":"In het kalenderrooster noteert u het aantal uren tijdelijke werkloosheid, voorafgegaan door de correcte code afhankelijk van de vorm van tijdelijke werkloosheid."},{"id":"e16","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-14a9959fb7eb3282c9fff514","quote":"Voor slecht weer vermeldt u in het rooster de code 5.2."},{"id":"e17","sourceId":"rva-infoblad-t79-construction","passageId":"p-05c6a2eb389e35a2ba2bd8c2","quote":"Indien u tijdelijk werkloos bent gesteld, verricht uw werkgever, na afloop van de maand, een elektronische aangifte"}],"actor":{"text":"Employer (or its appointee or agent, art. 138bis, § 1) of a worker whose performances are temporarily reduced or suspended under arts. 26, 28, 1°, 49, 50, 51 or 77/4 of the Act of 3 July 1978 (including bad-weather suspension under art. 50) or under art. 5 of the Act of 19 March 1991 on the special dismissal rules for staff representatives (art. 137, § 1, first paragraph, 2°).","evidenceIds":["e1","e2","e9","e4"]},"action":{"text":"Provides, on its own initiative and after the end of the month, a temporary-unemployment certificate stating the hours of unemployment, and transmits its data electronically under art. 138bis, § 1, in the manner set under the Act of 24 February 2003.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The employer, its appointee or mandatary immediately gives the insured person a copy of the electronic communication, drawn up in a language the insured person understands (art. 138bis, § 1, third paragraph).","evidenceIds":["e6","e11"]},{"text":"The electronic-transmission duty of art. 138bis, § 1, first paragraph, covers the documents of art. 137, §§ 1 and 2; its second paragraph excludes only the 'unemployment certificate' at the end of a contract (art. 137, § 1, first paragraph, 1°), the 'work certificate' (art. 137, § 2, 2°) and the wage book (art. 137, § 1, first paragraph, 6°). The certificate of temporary unemployment of art. 137, § 1, first paragraph, 2°, b), is not excluded.","evidenceIds":["e4","e5","e10"]},{"text":"RVA guidance E29 (not law) names this the ASR scenario 5, to be entered after the end of each month; equating the scenario with the art. 137 document is a reading.","evidenceIds":["e8"]},{"text":"RVA guidance (leaflets E29 and T79, INSTRUCTION, not law) on the channel: the employer files the ASR scenario 5 on its own initiative at the end of the month, recording in the calendar grid the hours of temporary unemployment preceded by the code for the form of unemployment (code 5.2 for bad weather); in principle only one ASR per month and per worker, even if several forms of temporary unemployment occur in the month.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"After the end of each month in which the worker's performances were suspended.","evidenceIds":["e3"]},{"text":"Art. 138bis was inserted by the royal decree of 20 January 2017 (in force 8 February 2017); its § 1 reference to art. 137, §§ 1 and 2, results from the royal decree of 9 July 2024, art. 4, in force 1 January 2025.","evidenceIds":["e12","e7"]}],"limitations":["Split in LR5 from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3; passages: p-03f9c371ff57b0670446cdde (art. 137), p-b5bba7cf68e41e6eaae4606b (art. 138bis), p-ef02f57890546e6dcefb4705 (leaflet E29, guidance).","Sources: royal decree of 25 November 1991 on unemployment rules, archived Justel consolidated text (unemployment-royal-decree-1991, updated to 14 October 2026). Passages have no version ID; amendments after the archived copy were not verified. The extraction renders the section and degree signs as U+FFFD, so quotes stop before them. RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, archive title: update of 16 June 2026) and RVA page E53 (rva-temporary-unemployment-electronic-communication, update of 20 September 2024) are administrative guidance (INSTRUCTION), not law.","Art. 138bis was inserted by the royal decree of 20 January 2017 and amended by the royal decree of 9 July 2024, art. 4, in force 1 January 2025; under art. 7 of that decree the earlier wording of arts. 137 and 138bis stayed applicable until 30 June 2025 (at the latest 31 December 2025) for employers and workers admitted to the paper control-card transition. The model and content of the documents are set by the RVA management committee (art. 138, not re-read here).","The ASR scenario 5 name and its technical content come from the RVA and social-security guidance; the binding duty is the art. 137 document and its electronic transmission under art. 138bis. Overlap: lk-a23edc8c-7d33-4079-8c80-fe53b8dba75c records art. 137, §§ 1 and 2, as a whole; lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4 states the same monthly certificate duty with leaflet E21 (economic unemployment) and is not merged here.","For Flie: recorded temporary-unemployment days and hours are input the company or its social secretariat needs for this declaration; Flie must not claim to send it or that it was accepted.","LR5 improvement 2026-12-16: split from lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3 after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4); the binding basis of the ASR scenario 5 duty, reported as not located, is art. 137, § 1, 2°, b), with art. 138bis of the unemployment royal decree (archived, read now).","The mode and conditions of the electronic transmission are those of the Act of 24 February 2003 on the modernisation of social-security management and electronic communication between undertakings and the federal authority, which is not archived in legal-sources/ and was not read; the naming of the declaration as ASR scenario 5, code 5.2 and the one-ASR-per-month practice are stated only as RVA guidance.","Also cites T79 (rva-infoblad-t79-construction, same guidance status as E29). Hours per day for the ASR may overlap with Flie's internal time records, but internal time is separate from official declarations; Flie does not file ASRs.","LR5 improvement 2026-12-16: two blind Opus final reviews (run-lr5-opus-w14-fin2-fa and -fb, package lp-279d5a49dd053c8e2c4d3930) found that lk-995285c7-8619-456b-9b7d-3b1b3dd1ce1a stated the same art. 137 and art. 138bis duty without linking to this record. Merged: this record is the survivor and carries over the duplicate's actor list (art. 5 of the Act of 19 March 1991, new quote e9 checked against passage p-03f9c371ff57b0670446cdde; the appointee or agent of art. 138bis), the art. 138bis exclusions (e10), the language of the worker's copy (e11), the 2017 insertion date (e12) and the E29/T79 ASR guidance (e13 to e17) as labelled guidance, and the note that the Act of 24 February 2003 is not archived; MERGED_FROM edge added. The merge session run-lr5-opus-w14-surv-fix re-checked e9 to e17 against their passages and added that note, which the earlier draft of this merge had left out.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-1e9523d1-4694-455c-a232-b6ab3d90b8b3","evidenceIds":["e1"],"note":"Atomic successor: the ASR scenario 5 duty (unemployment royal decree arts. 137 and 138bis)."},{"type":"MERGED_FROM","target":"lk-995285c7-8619-456b-9b7d-3b1b3dd1ce1a","evidenceIds":["e1","e3","e4"],"note":"The merged record stated the same duty of art. 137, § 1, first paragraph, 2°, b), and art. 138bis, § 1 (same quotations); its actor list, art. 138bis exclusions, language of the copy and E29/T79 ASR guidance are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7"],"note":"The latest part used is art. 138bis of the royal decree of 25 November 1991 on electronic transmission, changed by art. 4 of the royal decree of 9 July 2024 according to the Justel footnote. The other quoted parts are not later; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-rates-royal-decree-20-coordinated p-6456e0ac094e7f462666a7f8 (cited by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 1. Het verlaagd tarief van 12 %. is van toepassing op de leveringen van de nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek, en op de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek, van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid :
1° de privéwoningen die worden verhuurd aan navolgende publiekrechtelijke of privaatrechtelijke rechtspersonen en die door hen worden bestemd om te worden verhuurd :
a) de provincies, de autonome provinciebedrijven en de provinciale extern verzelfstandigde agentschappen;
b) de intercommunales en andere intergemeentelijke samenwerkingsverbanden, de gemeenten, de autonome gemeentebedrijven en de gemeentelijke extern verzelfstandigde agentschappen;
c) de intercommunale openbare centra voor maatschappelijk welzijn en de openbare centra voor maatschappelijk welzijn;
d) de gemengde holdingmaatschappijen waarin de overheid een meerderheid heeft;
e) de sociale verhuurkantoren;
f) de gewestelijke huisvestingsmaatschappijen en de door hen of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappijen voor sociale huisvesting;
g) het Vlaams Woningfonds, het "Fonds du Logement des familles nombreuses de Wallonie" en het Woningfonds van het Brusselse Hoofdstedelijk Gewest;
h) andere publiekrechtelijke en privaatrechtelijke rechtspersonen met sociaal oogmerk die door de bevoegde overheid inzake sociaal huisvestingsbeleid zijn erkend;
2° de woningcomplexen die worden verhuurd aan de personen bedoeld in rubriek X, § 1, A, punt d).
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° degene die een privéwoning, een woningcomplex of een zakelijk recht hierop verkrijgt in omstandigheden waarbij de belasting opeisbaar wordt, moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 17 van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in het eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de vervreemder een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in het eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon voorleggen bij het controlekantoor bedoeld in de bepaling onder a), binnen de maand vanaf de ondertekening van het contract;
2° de door de vervreemder uitgereikte factuur en het dubbel dat hij moet bewaren moet de datum en het referentienummer vermelden van de verklaring alsook de aanduiding van het controlekantoor bedoeld in de bepaling onder 1°, a);
3° uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, moet de vervreemder een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-b3a0810501b3431454e17e68 (cited by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 2. Het verlaagd tarief van 12 %. is van toepassing op het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de gelijkgestelde handelingen bedoeld in rubriek XXXI, § 3, 3° tot en met 6°, van tabel A, met betrekking tot de in paragraaf 1, eerste lid, bedoelde privéwoningen en woningcomplexen, wanneer zij na de uitvoering van de werken, bestemd zijn voor de huisvesting in het kader van het sociaal beleid.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° de bouwheer die een privéwoning of een woningcomplex opricht of laat oprichten of voor wie werken in onroerende staat worden verricht die tot voorwerp hebben de gehele of gedeeltelijke omvorming van een gebouw tot één of meer privéwoningen onder omstandigheden die de belasting opeisbaar maken, moet :
a) vooraleer de belasting opeisbaar wordt overeenkomstig artikel 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de dienstverrichter een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon, voorleggen bij het controlekantoor bedoeld in de bepaling onder a), binnen de maand vanaf de ondertekening van het contract;
2° de eigenaar of de hoofdhuurder van een privéwoning of een woningcomplex voor wie andere werken in onroerende staat dan bedoeld in de bepaling onder 1° worden verricht, is ertoe gehouden een voor eensluidend verklaard afschrift van het verhuurcontract dat in het kader van het sociaal beleid werd gesloten, te overhandigen aan de dienstverrichter;
3° in het geval bedoeld in de bepaling onder 1°, moet de dienstverrichter :
a) op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum en het referentienummer vermelden van de verklaring en de aanduiding van het controlekantoor, bedoeld in de bepaling onder 1°, a);
b) uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert;
4° in het geval bedoeld in de bepaling onder 2°, moet de dienstverrichter :
a) op de factuur die hij uitreikt en op het dubbel dat hij moet bewaren de datum vermelden van het verhuurcontract en de aanduiding van het controlekantoor, bedoeld in de bepaling onder 1°, a);
b) uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 %. werd uitgereikt, een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-280be7304e76c2be3e558788 (context by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 3. Het verlaagd tarief van 12 % is van toepassing op de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en op de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder paragraaf 1, eerste lid, bedoelde privéwoningen en woningcomplexen, wanneer die bestemd zijn voor de huisvesting in het kader van het sociaal beleid.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de persoon die een privéwoning of een woningcomplex in leasing of in huur neemt in omstandigheden waarbij de belasting opeisbaar wordt, moet:
a) vooraleer de belasting opeisbaar wordt, overeenkomstig artikel 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de leasinggever of de verhuurder een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract gesloten met een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon, voorleggen bij het controlekantoor bedoeld in de bepaling onder a) binnen de maand vanaf de ondertekening van het contract;
2° de door de leasinggever of de verhuurder uitgereikte factuur en het dubbel dat hij moet bewaren moet de datum en het referentienummer vermelden van de verklaring en de aanduiding van het controlekantoor bedoeld in de bepaling onder 1°, a);
3° uiterlijk de laatste werkdag van de maand die volgt op de maand waarin de factuur met toepassing van het verlaagd tarief van 12 % werd uitgereikt, moet de leasinggever of de verhuurder een kopie van deze factuur toesturen naar het controlekantoor waaronder hij ressorteert.
```

### vat-rates-royal-decree-20-coordinated p-44c2554b119f8ea51352cd3b (cited by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 2. Het verlaagd tarief van 12 pct. is in geen geval van toepassing op:
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
XI. Huisvesting in het kader van het sociaal beleid - Privé-initiatief.
(De tekst van KB nr. 20, Tabel B, rubriek XI, § 1, eerste lid, 1°, f) en h), werd vervangen (Art. 69, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) met ingang van 01.01.2022 (Art. 70, W 21.12.2022))
[historiek]
(zie ook: Btw Verklaring nr. 110/1-2019 en Btw Verklaring-Wijzigingen nr. 110/1B-2022
```

### vat-rates-royal-decree-20-coordinated p-81c62db74182524f007f0545 (context by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 4. Het verlaagd tarief van 12 %. is van toepassing op de in paragraaf 1, eerste lid, paragraaf 2, eerste lid, en paragraaf 3, eerste lid, bedoelde handelingen, met betrekking tot privéwoningen en woningcomplexen die bestemd zijn voor de huisvesting in het kader van het sociaal beleid en die worden verhuurd in het kader van een beheersmandaat toegekend aan een in paragraaf 1, eerste lid, 1°, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden :
1° de verwerver, de bouwheer of leasingnemer moet :
a) vooraleer de belasting opeisbaar wordt, overeenkomstig de artikelen 17 of 22bis van het Wetboek, bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar hij zijn woonplaats of maatschappelijke zetel heeft, een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde, dat in het kader van het sociaal beleid deze privéwoning of dit woningcomplex bestemd is om te worden verhuurd in het kader van een beheersmandaat toegekend aan een in paragraaf 1, eerste lid, bedoelde publiekrechtelijke of privaatrechtelijke rechtspersoon; deze verklaring moet eveneens worden ondertekend door laatstgenoemde;
b) aan de vervreemder, dienstverrichter of leasinggever een kopie van de verklaring bedoeld in de bepaling onder a) overhandigen;
c) een voor eensluidend verklaard afschrift van het verhuurcontract voorleggen bij het controlekantoor bedoeld in de bepaling onder a) binnen de maand vanaf de ondertekening van het contract;
2° de eigenaar voor wie andere werken in onroerende staat worden uitgevoerd dan bedoeld in paragraaf 2, tweede lid, 1°, moet een voor eensluidend verklaard afschrift van het verhuurcontract aan de dienstverrichter overhandigen;
3° al naargelang het geval moeten de voorwaarden bedoeld in paragraaf 1, tweede lid, 2° en 3°, paragraaf 2, tweede lid, 3° of 4°, of paragraaf 3, tweede lid, 2° en 3° eveneens vervuld zijn.
```

### vat-rates-royal-decree-20-coordinated p-f2c4d4ebb9d287c0237fbc08 (cited by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 5. Voor zover de voorwaarden bedoeld in paragraaf 1, tweede lid, paragraaf 2, tweede lid, 1° en 3°, paragraaf 3, tweede lid, en paragraaf 4, tweede lid, vervuld zijn, en behalve in geval van samenspanning tussen partijen of het klaarblijkelijk niet naleven van deze rubriek, ontlast de verklaring van de verwerver, de bouwheer of de leasingnemer de vervreemder, de dienstverrichter of de leasinggever van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor zover de voorwaarden bedoeld in paragraaf 2, tweede lid, 2° en 4°, vervuld zijn, en behalve in geval van samenspanning tussen partijen of het klaarblijkelijk niet naleven van deze rubriek, ontlast het voor eensluidend verklaard afschrift van het verhuurcontract dat hem door de eigenaar werd overhandigd, de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
```

### vat-rates-royal-decree-20-coordinated p-78fd320ddea9e926703c99f6 (context by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 6. Om het verlaagd tarief te kunnen genieten eindigt de voorziene verhuurtermijn ten vroegste op 31 december van het vijftiende jaar volgend op het jaar waarin de eerste ingebruikneming van de woning of het woningcomplex bedoeld in de paragrafen 1 tot 4 heeft plaats gevonden. In de gevallen bedoeld in de paragrafen 1 tot 3 wordt die minimum verhuurtermijn bij de aanvang van de verhuurovereenkomst vastgelegd en in het geval bedoeld in paragraaf 4 wordt die termijn vastgelegd bij de aanvang van het beheersmandaat.
Indien zich tijdens de voormelde termijn wijzigingen voordoen waardoor de voorwaarden bedoeld in paragraaf 1, eerste lid, paragraaf 2, eerste lid, paragraaf 3, eerste lid, of paragraaf 4, eerste lid, niet meer zijn vervuld, moet :
1° enerzijds, de verwerver, de bouwheer, de eigenaar of de leasingnemer en, anderzijds, de hoofdhuurder of, in voorkomend geval, de beheerder en de huurder bij het controlekantoor belast met de belasting over de toegevoegde waarde in het ambtsgebied waar zij hun woonplaats of maatschappelijke zetel hebben hiervan binnen de maand die volgt op deze wijziging een verklaring indienen in de vorm bepaald door de minister van Financiën of zijn gemachtigde; deze verklaring moet eveneens door de betrokken partijen worden ondertekend;
2° de verwerver, de bouwheer, de eigenaar of de leasingnemer het belastingvoordeel dat hij heeft genoten, terugstorten aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijftiende per jaar.
```

### vat-rates-royal-decree-20-coordinated p-a67a481e82d1660d21602595 (context by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 1. Het verlaagd tarief van 12 pct., is van toepassing op:
A) de leveringen van nagenoemde goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, wanneer die goederen bestemd zijn voor de huisvesting in het kader van het sociaal beleid :
a) privé-woningen die worden geleverd en gefactureerd aan de provincies, de intercommunales, de gemeenten, de intercommunale openbare centra voor maatschappelijk welzijn, de openbare centra voor maatschappelijk welzijn en de gemengde holdingmaatschappijen waarin de overheid een meerderheid heeft, en die door deze instellingen of maatschappijen worden bestemd om te worden verhuurd;
b) privé-woningen die worden geleverd en gefactureerd aan de openbare centra voor maatschappelijk welzijn en die door deze centra worden bestemd om te worden verkocht;
c) privé-woningen die worden geleverd en gefactureerd door de openbare centra voor maatschappelijk welzijn;
d) woningcomplexen bestemd om te worden gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten en die worden geleverd en gefactureerd aan publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid;
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft;
B) werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°, van tabel A met betrekking tot de onder A genoemde privé-woningen en woningcomplexen mits die worden verstrekt en gefactureerd aan de onder A genoemde publiekrechtelijke en privaatrechtelijke personen;
C) de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur, bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder A bedoelde privéwoningen en woningcomplexen wanneer de afnemer een onder A genoemde publiekrechtelijke of privaatrechtelijke persoon is.
```

### vat-rates-royal-decree-20-coordinated p-fe139117ed4674d5cbe6c622 (cited by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 7. Het verlaagd tarief is in geen geval van toepassing op :
1° werk in onroerende staat en de andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties."
[Top]
TABEL C - Goederen en diensten onderworpen aan het tarief van 0 pct.
(Tabel C, werd ingevoegd met ingang van 01.04.2019 (Art. 4, W 13.04.2019, B.S. 26.04.2019, pg. 40552)
I. Periodieke publicaties
(De tekst van KB nr. 20, Bijlage, Tabel C, rubriek I, werd ingevoegd met ingang van 01.04.2019 (Art. 4, W 13.04.2019, B.S. 26.04.2019, pg. 40552)
```

### vat-rates-royal-decree-20-coordinated p-b772447baff0ac356b35f0f8 (context by lk-14a97316-9355-43da-8d01-170daf9fd85a)

```text
§ 1. Het verlaagd tarief is van toepassing op de gedrukte periodieke publicaties die:
1° bestemd zijn voor het grote publiek, rekening houdend met de aard van de thema's en de manier waarop die worden behandeld;
2° niet uitsluitend of hoofdzakelijk bestaan uit reclamemateriaal;
3° die een coherent geheel omvatten van persartikels die:
a) auteursrechtelijk beschermd zijn;
b) werden geschreven en samengesteld onder de eindverantwoordelijkheid van een professionele redactie die hoofdzakelijk is samengesteld uit journalisten, die:
- gerechtigd zijn om de titel van beroepsjournalist te voeren bedoeld in de wet van 30 december 1963 betreffende de erkenning en de bescherming van de titel van beroepsjournalist of die gerechtigd zijn om de titel van journalist van beroep te voeren bedoeld in het koninklijk besluit van 12 april 1965 tot instelling van identificatiedocumenten en -kentekens ten behoeve van de leden van de periodieke pers voor gespecialiseerde informatie, als het Belgische periodieke publicaties betreft;
- geaccrediteerd zijn als beroepsjournalisten, als het buitenlandse periodieke publicaties betreft;
4° verschijnen:
a) zonder beperking in de duur;
b) bij regelmatige, vooraf bepaalde tussenpozen;
c) minimaal achtenveertig keer per jaar;
d) onder een gemeenschappelijke benaming;
e) met de duidelijke kenmerken van hun periodiciteit.
```

### vat-rates-royal-decree-20-coordinated p-836fc34beeca72f146b36aa4 (context by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 2. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur aan of door tussenkomst van een in het tweede lid, 1°, bedoeld organisme en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken, door de bouwheer als woning wordt verhuurd:
a) aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
b) in het kader van een door de bouwheer toegekend beheersmandaat aan een sociaal verhuurkantoor dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw evenals, het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om gedurende een periode van ten minste vijftien jaar aan of door bemiddeling van een sociaal verhuurkantoor dan wel aan of door bemiddeling van een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te verhuren als woning en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-8befb19796c04ce194973073 (cited by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 3. Het verlaagd tarief is van toepassing op de levering van woningen en het bijhorend terrein, alsook op de vestiging, overdracht of wederoverdracht van de zakelijke rechten in de zin van artikel 9, tweede lid, 2°, van het Wetboek, op een woning en het bijhorend terrein, die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld, door de belastingplichtige die de afbraak van een gebouw en de daarmee gepaard gaande heropbouw heeft uitgevoerd van een woning gelegen op hetzelfde kadastraal perceel als dat gebouw, wanneer de op die handelingen verschuldigde belasting opeisbaar is geworden overeenkomstig artikel 17, § 1, van het Wetboek vanaf 1 juli 2025.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handeling bedoeld in het eerste lid heeft betrekking op een woning die, na de levering:
a) hetzij op het tijdstip van de eerste ingebruikneming of eerste inbezitneming als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
b) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 2, tweede lid, 1° ;
c) hetzij door de verkrijger wordt verhuurd overeenkomstig paragraaf 4, tweede lid, 1°, a) en een totale bewoonbare oppervlakte heeft van niet meer dan 175 m2;
2° de leverancier:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig artikel 17, § 1, van het Wetboek, of, in geval van een verkoop op plan, vóór het tijdstip waarop het belastbare feit zich voordoet overeenkomstig artikel 16, § 1, eerste lid, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring, medeondertekend door de verkrijger van het gebouw, vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle verkopers en kopers van het heropgerichte gebouw, de respectievelijke aandelen van de kopers in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw het voorwerp uitmaakt van een handeling bedoeld in het eerste lid, bedoeld is om hetzij, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de verkrijger-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, hetzij door de verkrijger aan een sociaal verhuurkantoor, dan wel aan een door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting of andere publiekrechtelijke of privaatrechtelijke rechtspersoon met sociaal oogmerk te worden verhuurd of te worden verhuurd in het kader van een aan hen toegekend beheersmandaat, hetzij te worden verhuurd als woning aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 175 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en) met betrekking tot de afbraak van het gebouw en de heropbouw van de woning;
- het compromis of de authentieke akte met betrekking tot de in het eerste lid bedoelde handeling;
b) overhandigt een afschrift van de in de bepaling onder a) bedoelde verklaring aan zijn medecontractant(en);
3° de door de leverancier van de goederen uitgereikte facturen en de dubbels die hij bewaart alsook de overeenkomsten of de authentieke akten met betrekking tot de handelingen bedoeld in het eerste lid, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de medeondertekening van de verkrijger van de verklaring bedoeld in de bepaling onder 2°, a), de leverancier van de goederen van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de verkrijger-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij betrekt als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van ingebruikneming of inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op het gedeelte van de prijs van de levering dat betrekking heeft op:
1° zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
2° de specifieke elementen van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-8d7d4fc28e3cf4a49919a7c5 (cited by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 4. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor langdurende verhuur en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat na de uitvoering van de werken:
a) door de bouwheer als woning wordt verhuurd aan een natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als woning te verhuren aan een natuurlijk persoon die er zonder uitstel zijn domicilie zal hebben waarbij die woning een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2 en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-0630e45742ee0dbba0fff7df (context by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 2. Het verlaagd tarief van 6 pct. is in geen geval van toepassing op :
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
[Top]
XXXVII. Afbraak en heropbouw van woningen.
Tekst met ingang van 02.03.2026 [historiek]
```

### vat-rates-royal-decree-20-coordinated p-19f7fc600bfeb259fa4d9e92 (cited by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-1ef8ab027ea0fddc98612ba8 (context by lk-1a224089-6720-402f-91a9-4c781da4a435)

```text
§ 5. De voorwaarden bedoeld in paragraaf 1, tweede lid, 1° en paragraaf 3, tweede lid, 1°, a), blijven vervuld gedurende een periode die ten vroegste eindigt op:
1° wat de afbraak van een gebouw en heropbouw van een woning betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de bouwheer-natuurlijke persoon;
2° wat de levering van een woning en het bijhorend terrein en de vestiging, overdracht en wederoverdracht van zakelijke rechten op een woning en het bijhorend terrein die niet zijn vrijgesteld van de belasting overeenkomstig artikel 44, § 3, 1°, van het Wetboek, betreft, 31 december van het vijfde jaar volgend op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning door de verkrijger-natuurlijke persoon.
Indien zich tijdens de voormelde periode wijzigingen voordoen waardoor de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a), niet meer vervuld zijn:
1° maakt de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon daar melding van in een verklaring die hij toestuurt aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde, binnen de termijn van drie maanden vanaf de datum waarop de wijzigingen aanvangen;
2° stort de bouwheer-natuurlijke persoon of de verkrijger-natuurlijke persoon, binnen de termijn bedoeld in 1°, het belastingvoordeel dat hij heeft genoten terug aan de Staat voor het jaar waarin de wijziging zich voordoet en voor de nog te lopen jaren tot beloop van een vijfde per jaar.
De in het tweede lid, 2°, bedoelde terugstorting wordt niet uitgevoerd in geval van overlijden van de bouwheer-natuurlijke persoon of van de verkrijger-natuurlijke persoon of bij elk behoorlijk verantwoord geval van overmacht dat hem definitief verhindert nog te voldoen aan de voorwaarden bedoeld in respectievelijk paragraaf 1, tweede lid, 1°, en paragraaf 3, tweede lid, 1°, a).
```

### vat-rates-table-a-xxxvii p-fbe8718b968bf79978dadcc0 (context by lk-1a224089-6720-402f-91a9-4c781da4a435, lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-table-a-xxxvii p-e88556ca91b989798839e4c7 (cited by lk-1a224089-6720-402f-91a9-4c781da4a435, lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
Tabel A, Rubriek XXXVII. Afbraak en heropbouw van woningen.
(De tekst van KB nr. 20, Bijlage, Tabel A, rubriek XXXVII, werd vervangen (Art. 53, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-table-a-xxxvii p-2b490b1a53ecb10ec4cf30ed (context by lk-1a224089-6720-402f-91a9-4c781da4a435, lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
§ 1. Het verlaagd tarief is van toepassing op het werk in onroerende staat en de andere in rubriek XXXI, § 3, 3° tot 6°, opgesomde handelingen die tot voorwerp hebben de afbraak van een gebouw en de daarmee gepaard gaande heropbouw van een woning bestemd voor bewoning door de bouwheer-natuurlijke persoon en gelegen op hetzelfde kadastraal perceel als dat gebouw.
Het voordeel van het verlaagd tarief is onderworpen aan de volgende voorwaarden:
1° de handelingen hebben betrekking op een gebouw dat, na de uitvoering van de werken:
a) op het ogenblik van de eerste ingebruikneming of eerste inbezitneming, als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten wordt gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben;
b) een totale bewoonbare oppervlakte heeft van niet meer dan 200 m2;
2° de bouwheer-natuurlijke persoon:
a) verstuurt vóór het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, een verklaring aan het elektronisch adres aangeduid door de minister van Financiën of zijn gemachtigde. Deze verklaring vermeldt, naast het rijksregisternummer en het telefoonnummer van wie die verklaring indient, de identificatiegegevens van alle eigenaars van het gebouw dat hij laat afbreken en heroprichten, de respectievelijke aandelen van de eigenaars in dat gebouw, evenals het adres en de kadastrale gegevens van dat gebouw, dat dat gebouw bedoeld is om als enige woning en hoofdzakelijk als eigen woning in de zin van artikel 5/5, § 4, tweede tot en met het achtste lid, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de Gemeenschappen en de Gewesten te worden gebruikt door de bouwheer-natuurlijke persoon die er zonder uitstel zijn domicilie zal hebben en een totale bewoonbare oppervlakte zal hebben van niet meer dan 200 m2, en is vergezeld van een afschrift van:
- de omgevingsvergunning;
- het (de) aannemingscontract(en);
b) overhandigt aan de dienstverrichter(s) een afschrift van de verklaring bedoeld in de bepaling onder a);
3° het tijdstip waarop de belasting opeisbaar wordt overeenkomstig de artikelen 22 en 22bis, § 1, van het Wetboek, doet zich voor uiterlijk op 31 december van het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning;
4° de door de dienstverrichter uitgereikte facturen en de dubbels die hij bewaart, vermelden, op basis van het afschrift van de verklaring bedoeld in de bepaling onder 2°, b), het voorhanden zijn van de elementen die de toepassing van het verlaagd tarief rechtvaardigen; behalve in geval van samenspanning tussen de partijen of de klaarblijkelijke niet-naleving van onderhavige bepaling, ontlast de verklaring van de afnemer bedoeld in de bepaling onder 2°, a), de dienstverrichter van de aansprakelijkheid betreffende de vaststelling van het tarief.
Voor de toepassing van het tweede lid, 1°, a), wordt om te bepalen of de woning de enige woning is die de bouwheer-natuurlijke persoon zelf betrekt, geen rekening gehouden met:
- andere woningen waarvan hij, ingevolge erfenis, mede-eigenaar, naakte eigenaar of vruchtgebruiker is;
- een andere woning die hij bewoont als eigen woning waar hij zijn domicilie heeft gevestigd en die uiterlijk op 31 december van het jaar dat volgt op het jaar van de eerste ingebruikneming of de eerste inbezitneming van de woning bedoeld in het tweede lid, 1°, a), is verkocht.
Het verlaagd tarief is niet van toepassing op:
1° werken in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werken in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midgetgolfbanen, tennisterreinen en dergelijke installaties;
3° gehele of gedeeltelijke reiniging van een woning;
4° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
```

### vat-rates-royal-decree-20-coordinated p-d916d78f32747bf92642d3da (context by lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
§ 7. Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een eengezinswoning bepaald door de oppervlakten van alle woonvertrekken samen te tellen, gemeten vanaf en tot de binnenkant van de opgaande muren.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een appartement bepaald door de oppervlakten van alle privatieve woonvertrekken van het appartement samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van gemeenschappelijke delen of ruimten, met inbegrip van plat dak, centrale hal, trappen en de buitenzijde wordt niet in aanmerking genomen.
Voor de toepassing van deze rubriek, wordt de totale bewoonbare oppervlakte van een wooneenheid die deel uitmaakt van een geïntegreerd vastgoedproject van gemeenschappelijk wonen bepaald door de oppervlakten van alle woonvertrekken van die wooneenheid samen te tellen, gemeten vanaf en tot de binnenkant van de gemeenschappelijke muren. De oppervlakte van de woonvertrekken voor gemeenschappelijk gebruik door de bewoners van de verschillende wooneenheden van het project, wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project.
Voor de toepassing van deze paragraaf worden als woonvertrekken beschouwd, de keukens, de woonkamers, de eetkamers, de slaapkamers, de bewoonbare zolder- en kelderruimten, de bureaus en alle andere voor huisvesting bedoelde ruimtes. Worden gelijkgesteld met woonvertrekken, alle voor de uitoefening van een economische activiteit gebruikte ruimtes.
Voor de toepassing van deze paragraaf wordt de oppervlakte van de woonvertrekken bedoeld in het vierde lid maar in aanmerking genomen op voorwaarde dat die vertrekken een minimumoppervlakte hebben van 4 m2 en een minimumhoogte boven de vloer van 2 meter.
De Koning kan deze paragraaf wijzigen, aanvullen, vervangen of opheffen.
```

### vat-rates-royal-decree-20-coordinated p-a7b3c0f4cca1db3790779f83 (cited by lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
§ 8. De in de paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde voorwaarde met betrekking tot de enige woning, wordt, voor elke door die bepalingen bedoelde handeling, afzonderlijk geëvalueerd in hoofde van elke bouwheer of elke koper, ongeacht de bestaande juridische verhoudingen tussen de verschillende kopers of bouwheren die bij de handeling betrokken zijn.
Als de in het eerste lid bedoelde afzonderlijke evaluatie tot gevolg heeft dat de maatstaf van heffing van de in paragrafen 1, tweede lid, 1°, a) of 3, tweede lid, 1°, a), bedoelde handelingen voor de toepassing van het tarief moet worden uitgesplitst, gebeurt die uitsplitsing naar verhouding van de eigendomsrechten van de bouwheren of de kopers in de heropgebouwde woning.
Voor de in paragraaf 1, tweede lid, 1°, bedoelde handelingen gebeurt de in het tweede lid bedoelde uitsplitsing op grond van een gezamenlijke schriftelijke verklaring van de bouwheren over hun eigendomsaandeel in de heropgebouwde woning die aan de aannemer wordt overhandigd. Die verklaring ontlast de aannemer van zijn aansprakelijkheid met betrekking tot de uitsplitsing van de maatstaf van heffing, behoudens samenspanning tussen de partijen.
[Top]
XXXVIII. Renovatie en herstel van privéwoningen.
(De tekst van KB nr. 20, Tabel A, Rubriek XXXVIII, werd opgeheven met ingang van 03.11.2022 (Art. 25, W 16.10.2022, B.S. 24.10.2022 - Ed. 2, pg. 77534, Numac: 2022033779))
[historiek]
[Top]
XXXIX. Kleine hersteldiensten.
(KB nr. 20, Tabel A, rubriek XXXIX, werd ingevoegd met ingang van 01.07.2011 (Art. 28, W 04.07.2011, B.S. 19.07.2011))
1. De herstelling van ﬁetsen.
2. De herstelling van schoeisel en lederwaren.
3. De herstelling en het vermaken van kleding en huishoudlinnen.
[Top]
XL. Gebouwen bestemd voor onderwijs en leerlingenbegeleiding.
(De tekst van KB nr. 20, Tabel A, rubriek XL, 3°, werd gewijzigd met ingang van 10.07.2021 (Art. 25, W 27.06.2021, B.S. 30.06.2021, Ed. 3, pg. 66732))
[historiek]
Het verlaagd tarief van zes pct. is van toepassing op :
1° de leveringen van gebouwen, bestemd voor het school- of universitair onderwijs dat op grond van artikel 44, § 2, 4°, a), van het Wetboek is vrijgesteld, alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
2° de levering van gebouwen bestemd voor de psycho-medisch-sociale centra en de centra voor leerlingenbegeleiding, die op grond van artikel 44, § 2, 2°, tweede lid, zesde streepje, van het Wetboek zijn vrijgesteld alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
```

### vat-rates-royal-decree-20-coordinated p-317e21ca38b329df651fe1da (context by lk-22d0563e-29e3-45bf-bff8-1055426a6daf)

```text
3° het werk in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van de reiniging, en de andere handelingen bedoeld in rubriek XXXI, § 3, 3° tot 6°, met betrekking tot de onder 1° en 2° genoemde gebouwen;
4° de onroerende financieringshuur of onroerende leasing bedoeld in artikel 44, § 3, 2°, b), van het Wetboek en de onroerende verhuur bedoeld in artikel 44, § 3, 2°, d), van het Wetboek, die betrekking hebben op de onder 1° en 2° bedoelde gebouwen.
[Top]
TABEL B
Goederen en diensten onderworpen aan het tarief van 12 pct.
I. Restaurant- en cateringdiensten.
(De tekst van KB nr. 20, Tabel B, I, werd hersteld met ingang van 01.01.2010 (Art. 4, KB 09.12.2009, B.S. 14.12.2009, bekrachtigd bij art. 14, W 19.05.2010, B.S. 28.05.2010);
Een tijdelijke afwijking (6% pct.) was voorzien bij artikel 1ter/1 van dit KB voor de periode van 08.06.2020 t.e.m. 31.12.2020 (art. 1, KB 08.06.2020, B.S. 12.06.2020) en de periode van 08.05.2021 t.e.m. 30.09.2021 (Art. 1, KB 27.04.2021, B.S. 30.04.2021))
[historiek]
Restaurant- en cateringdiensten, met uitsluiting van het verschaffen van dranken.
[Top]
II. (opgeheven bij KB 29.12.1992)
[Top]
III. Fytofarmacie.
Opgeheven met ingang van 01.03.2026 (historiek)
[Top]
IV. Hotels, camping
Hersteld met ingang van 01.03.2026 (historiek)
1. Het verschaffen van gemeubeld logies met of zonder ontbijt.
2. De terbeschikkingstelling van plaats om te kamperen.
```

### vat-rates-royal-decree-20-coordinated p-ba4aa6ec056da7afaa73c602 (context by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
[historiek]
```

### vat-rates-royal-decree-20-coordinated p-64928d1e4a0c64fd7c0076e1 (cited by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 1. Het werk in onroerende staat en de andere handelingen bedoeld in paragraaf 3 worden onderworpen aan het verlaagd tarief, voor zover de volgende voorwaarden zijn vervuld:
1° de handelingen moeten de omvorming, renovatie, rehabilitatie, verbetering, herstelling of het onderhoud, met uitsluiting van de reiniging, geheel of ten dele van een woning tot voorwerp hebben;
2° de handelingen moeten betrekking hebben op een woning die, na de uitvoering ervan, hetzij uitsluitend, hetzij hoofdzakelijk, als privé-woning wordt gebruikt;
3° de handelingen worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in de loop van een kalenderjaar dat ten minste tien jaar voorafgaat aan de eerste factuur met betrekking tot die handelingen;
4° de handelingen moeten worden verstrekt en gefactureerd aan een eindverbruiker;
5° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning waarvan de eerste ingebruikneming heeft plaatsgevonden in een kalenderjaar dat ten minste tien jaar voorafgaat aan de datum van de eerste factuur met betrekking tot die werken, (2) de woning, na uitvoering van die werken, uitsluitend of hoofdzakelijk als privéwoning wordt gebruikt en (3) de werken worden verstrekt en gefactureerd aan een eindverbruiker. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 5°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 5°.
```

### vat-rates-royal-decree-20-coordinated p-a99ea70bbc14ed68f07b74f9 (context by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 2. Worden aangemerkt als eindverbruikers in de zin van deze bepaling, voor het werk in onroerende staat en de andere handelingen omschreven in § 3, met betrekking tot de woningen daadwerkelijk gebruikt voor de huisvesting van bejaarden, leerlingen en studenten, minderjarigen, thuislozen, personen in moeilijkheden, personen met een psychische stoornis, mentaal gehandicapten en psychiatrische patiënten, de publiekrechtelijke of privaatrechtelijke personen die beheren:
1° verblijfsinrichtingen voor bejaarden welke door de bevoegde overheid zijn erkend in het kader van de wetgeving inzake bejaardenzorg;
2° internaten die zijn toegevoegd aan scholen of universiteiten of die ervan afhangen;
3° jeugdbeschermingstehuizen en residentiële voorzieningen die op duurzame wijze, in dagverblijf, nachtverblijf of dag- en nachtverblijf, minderjarigen huisvesten en die erkend zijn door de bevoegde overheid in het kader van de wetgeving op de jeugdbescherming of de bijzondere jeugdbijstand;
4° opvangtehuizen die in dagverblijf, nachtverblijf of dag- en nachtverblijf thuislozen en personen in moeilijkheden huisvesten en die erkend zijn door de bevoegde overheid.
5° psychiatrische verzorgingstehuizen die op een duurzame wijze in dagverblijf, nachtverblijf of dag- en nachtverblijf personen met een langdurige en gestabiliseerde psychische stoornis of mentaal gehandicapten huisvesten en die door de bevoegde overheid erkend zijn;
6° gebouwen waar, ten titel van een initiatief van beschut wonen erkend door de bevoegde overheid, het op een duurzame wijze huisvesten in dagverblijf, nachtverblijf of dag- en nachtverblijf en het begeleiden van psychiatrische patiënten plaatsheeft.
```

### vat-rates-royal-decree-20-coordinated p-0a0024fec2f2fb07eae3c58e (context by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 4. De in paragraaf 2 bedoelde instellingen mogen hun activiteiten uitbreiden met de in paragraaf 1 bedoelde uitgesloten leveringen van goederen, maar deze laatste leveringen zijn dan uitgesloten van het voordeel van het in deze rubriek bedoelde verlaagd tarief en volgen hun eigen tariefregeling.
[Top]
DIENSTEN
XXIV. Landbouwdiensten.
Bebouwingswerkzaamheden, oogstwerkzaamheden en teeltwerkzaamheden, met uitzondering van:
a) diensten met betrekking tot dieren, andere dan die bedoeld in rubriek I;
b) aanleg en onderhoud van tuinen.
De goederen die ter gelegenheid van die werkzaamheden worden geleverd worden belast tegen het tarief dat erop van toepassing zou geweest zijn waren ze afzonderlijk geleverd.
[Top]
XXV. Vervoer.
Personenvervoer, alsmede vervoer van niet geregistreerde bagage en van dieren welke de reizigers vergezellen.
[Top]
XXVI. Onderhoud en herstelling.
(De tekst van KB nr. 20, Tabel A, rubriek XXVI, eerste lid, werd gewijzigd met ingang van 01.01.2018 (Art. 2, KB 10.12.2017, B.S. 22.12.2017, pg. 114228))
[historiek]
Onderhouds- en herstellingswerken aan de goederen bedoeld in de rubrieken XXII en XXIII, cijfers 2 tot en met 8 en cijfer 11.
Het tarief van 6 pct. is eveneens van toepassing op de benodigdheden, de onderdelen en het toebehoren gebruikt bij de uitvoering van die werken.
Voor onderhouds- en herstellingswerken aan automobielen verricht voor rekening van in rubriek XXII, eerste afdeling, aangewezen personen, ten behoeve van de aldaar bedoelde automobielen, is het voordeel van het verlaagd tarief afhankelijk van de uitreiking van een factuur aan de klant en van de voorlegging door deze laatste aan de dienstverrichter van een attest, opgesteld in de vorm bepaald door of vanwege de Minister van Financiën, dat het voertuig identificeert waarvoor de gunstregeling wordt ingeroepen. Daarenboven dienen de factuur en het dubbel ervan de datum en het referentienummer van het bovengenoemde attest en het controlekantoor dat dit attest heeft uitgereikt te vermelden.
[Top]
XXVII. (opgeheven bij KB 25.03.1977)
```

### vat-rates-royal-decree-20-coordinated p-78b53db80212a9973871b931 (cited by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
[Top]
XXVIII. Inrichtingen voor cultuur, sport of vermaak.
(De tekst van KB nr. 20, TABEL A, XXVIII, is van toepassing met ingang van 01.04.1998 (Art. 1, A en B, KB 25.03.1998 en art. 1, A en B, KB 30.03.1998))
[historiek]
De toekenning van het recht op toegang tot inrichtingen voor cultuur, sport of vermaak, alsmede de toekenning van het recht gebruik ervan te maken, met uitzondering van:
a) de toekenning van het recht gebruik te maken van automatische ontspanningstoestellen;
b) de terbeschikkingstelling van roerende goederen.
[Top]
XXIX. Auteursrechten; uitvoeren van concerten en voorstellingen.
(De tekst van KB nr. 20, TABEL A, XXIX, is van toepassing met ingang van 01.04.1998 (Art. 1, A en B, KB 25.03.1998 en art. 1, A en B, KB 30.03.1998))
[historiek]
1° De overdracht van auteursrechten en het verlenen van rechten op auteursrechten met uitzondering van deze die betrekking hebben op computerprogramma's.
2° De diensten die bestaan in het uitvoeren van toneelwerken, balletten, muziekstukken, circus-, variété- of cabaretvoorstellingen en soortgelijke activiteiten en die behoren tot de normale werkzaamheid van acteurs, orkestleiders, muzikanten en andere artiesten, ook indien deze diensten verstrekt worden door een rechtspersoon of een feitelijke vereniging of groepering.
Van deze rubriek worden uitgesloten de diensten die betrekking hebben op reclame.
[Top]
XXX. Hotels, camping.
Opgeheven met ingang van 01.03.2026 (historiek)
[Top]
XXXI. Werk in onroerende staat met betrekking tot privé-woningen.
(De tekst van KB nr. 20, Tabel A, rubriek XXXI, § 4, 3°, werd ingevoegd (Art. 52, W 18.07.2025, B.S. 29.07.2025, pg. 63555, Numac: 2025005578) met ingang van 29.07.2025 (Art. 55, W 18.07.2025))
```

### vat-rates-royal-decree-20-coordinated p-4245f0e983fd09cb389b3348 (context by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 3. Worden beoogd:
1° het verbouwen, het afwerken, het inrichten, het herstellen en het onderhouden, met uitsluiting van het reinigen, geheel of ten dele, van een uit zijn aard onroerend goed;
2° prestaties die erin bestaan een roerend goed te leveren en het meteen op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
3° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketel of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van al de vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of een badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
4° iedere handeling, ook indien niet beoogd in 2° hierboven, die tot voorwerp heeft zowel de levering van wandbekleding of vloerbekleding of -bedekking als de plaatsing ervan in een gebouw ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat gesneden volgens de afmetingen van de te bedekken oppervlakte;
5° het aanhechten, het plaatsen, het herstellen en het onderhouden, met uitsluiting van het reinigen, van goederen bedoeld in 3° en 4° hierboven;
6° de terbeschikkingstelling van personeel met het oog op het verrichten van de hierboven bedoelde handelingen.
```

### vat-rates-royal-decree-20-coordinated p-f28ccbca03deb6c33de4c2c9 (cited by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 4. Het verlaagd tarief is in geen geval van toepassing op:
1° werk in onroerende staat en andere onroerende handelingen die geen betrekking hebben op de eigenlijke woning, zoals bebouwingswerkzaamheden, tuinaanleg en oprichten van afsluitingen;
2° werk in onroerende staat en andere onroerende handelingen die tot voorwerp hebben de bestanddelen of een gedeelte van de bestanddelen van zwembaden, sauna's, midget-golfbanen, tennisterreinen en dergelijke installaties.
3° handelingen die tot voorwerp hebben zowel de levering als de aanhechting aan een gebouw van de bestanddelen of een gedeelte van de bestanddelen van het specifieke gedeelte van een installatie voor centrale verwarming die werkt op fossiele brandstoffen, daaronder begrepen de branders en de regel- en controletoestellen verbonden aan de ketel.
[Top]
XXXII. Privé-woningen voor gehandicapten. (*)
(De tekst van KB nr. 20, Tabel A, Rubriek XXXII, § 1, 1°, c, en 3°, werden gewijzigd (Art. 18, W 27.12.2021, B.S. 31.12.2021 - Ed. 2, pg. 127779, Numac: 2021034489. Errata, B.S. 10.02.2022, pg. 9775) met ingang van 01.01.2022 (Art. 19, W 27.12.2021). En § 1, 4° werd vervangen; § 1 werd aangevuld met een lid en de §§ 3 en 4 werden gewijzigd (Art. 24, W 27.12.2021. Errata, B.S. 10.02.2022, pg. 9775) eveneens met ingang van 01.01.2022 (Art. 27, eerste lid, W 27.12.2021) - De belastingplichtigen mogen tot 30 juni 2022, in plaats van de vermelding op de factuur, gebruik maken van de attesten bedoeld in de rubrieken XXXI, XXXII, XXXIII en XXXVIII, in hun versie van toepassing vóór 1 januari 2022 (Art. 27, tweede lid, W 27.12.2021). En § 1, eerste lid, 1°, a), werd vervangen (Art. 67, W 21.12.2022, B.S. 29.12.2022, pg. 102555, Numac: 2022043130) eveneens met ingang van 01.01.2022 (Art. 70, W 21.12.2022))
[historiek]
```

### vat-rates-royal-decree-20-coordinated p-54bd1a2150684d7730f6fc65 (context by lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997)

```text
§ 1. Mits voldaan is aan de hierna gestelde voorwaarden, is het verlaagd tarief van toepassing op de werken in onroerende staat in de zin van artikel 19, § 2, derde lid, van het Wetboek, met uitsluiting van het reinigen, en op de andere handelingen opgesomd in rubriek XXXI, § 3, 3° tot 6°:
1° de handelingen moeten worden verstrekt en gefactureerd aan hetzij :
a) een gewestelijke huisvestingsmaatschappij of een door haar of door de bevoegde overheid inzake sociaal huisvestingsbeleid erkende maatschappij voor sociale huisvesting;
b) een provincie, een intercommunale, een gemeente, een intercommunaal openbaar centrum voor maatschappelijk welzijn of een openbaar centrum voor maatschappelijk welzijn;
c) een vereniging zonder winstoogmerk, een stichting van openbaar nut of een coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen die in het kader van het huisvestingsbeleid van personen met een handicap worden erkend door de bevoegde overheid of door een door haar opgericht agentschap of fonds voor personen met een handicap;
2° de handelingen moeten worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privé-woning te worden gebruikt;
3° de handelingen moeten worden verricht aan een woning die bestemd is om te worden verhuurd, door een onder 1° bedoelde instelling, maatschappij, vereniging zonder winstoogmerk, een stichting van openbaar nut of coöperatieve vennootschap erkend als sociale onderneming overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen aan een persoon met een handicap die een tegemoetkoming geniet van een fonds of een agentschap voor personen met een handicap dat door de bevoegde overheid is erkend;
4° de door de dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, maken melding van het voorhanden zijn van de elementen die de toepassing van het verlaagde tarief rechtvaardigen en bevatten de volgende vermelding:
"Btw-tarief: Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand vanaf de ontvangst van de factuur, wordt de klant geacht te erkennen dat (1) de werken worden verricht aan een woning die, in ieder geval na de uitvoering ervan, specifiek aangepast is om door een gehandicapte als privéwoning te worden gebruikt, (2) die woning bestemd is om te worden verhuurd, door één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven en (3) die werken worden verstrekt en gefactureerd aan één van de personen bedoeld in rubriek XXXII, § 1, 1°, van tabel A van de bijlage bij het voormelde koninklijk besluit nr. 20 van 20 juli 1970. Wanneer minstens één van die voorwaarden niet is voldaan, zal het normale btw-tarief van 21 pct. van toepassing zijn en is de afnemer ten aanzien van die voorwaarden aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid, 4°, bedoelde voorwaarden betreffende de vaststelling van het tarief, wanneer de afnemer de factuur niet schriftelijk betwist overeenkomstig het eerste lid, 4°.
```

### unemployment-royal-decree-1991 p-84d1dd5a1ed0dfc0fe0f572e (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
(5)<KB 2022-07-30/10, art. 7, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-23a1eafc9d2c02dcd0e8482a (cited by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 71ter.[1 § 1. De volledig werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 100 of 103 kan de verplichtingen voorzien in artikel 71, naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan.
[2 De keuze geldt voor onbepaalde duur en kan door de [4 volledig]4 werkloze tijdelijk, voor de lopende en de volgende maand, of volledig worden herroepen via een gemotiveerde verklaring die ingediend wordt bij de uitbetalingsinstelling en die door haar ingediend wordt bij het werkloosheidsbureau. [4 ...]4]2
[2 De volledige herroeping heeft uitwerking vanaf de eerste dag van de maand volgend op de ontvangst van de verklaring door het werkloosheidsbureau.]2
§ 2. De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart.
Een inschrijving door een werkgever in het personeelsregister, uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat, stelt de werkloze vrij van de verplichting voorzien in artikel 71, eerste lid, 4°.
De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht.
De in toepassing van het vorige lid bevestigde gegevens worden gelijkgesteld met de gegevens van een controlekaart voor de toepassing van de artikelen 160, § 1, derde lid, 161, eerste lid, en de verificatieprocedure voorzien in de artikelen 164 en volgende.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om een papieren verantwoordingsstuk betreffende de beschouwde maand in te dienen, inzonderheid het aanwezigheidsattest betreffende het volgen van een opleiding, het verblijfsbewijs bedoeld in artikel 66bis en het prestatieformulier bedoeld in artikel 79.
De bevestiging vóór de voorlaatste werkdag van de maand is evenwel toegelaten:
1° vanaf de voorlaatste werkdag voorafgaand aan de datum waarop het beheerscomité overeenkomstig artikel 161, vierde lid, de betaling van uitkeringen vóór het einde van de maand heeft toegelaten;
2° indien uit de door de werkloze ingevoerde gegevens blijkt dat hij geen aanspraak meer maakt op uitkeringen voor de periode van de beschouwde maand, volgend op de bevestiging.
Voor de toepassing van deze paragraaf worden alle dagen van de week, met uitzondering van de zaterdagen, de zondagen en de feestdagen, als werkdagen beschouwd.
§ 3. In geval de werkloze in de onmogelijkheid is de verplichting bedoeld in artikel 71, eerste lid, 4°, elektronisch te vervullen, inzonderheid ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging bedoeld in § 2, stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
Indien er een andere gebeurtenis die de vergoedbaarheid verhindert, dan deze bedoeld in het vorige lid, plaats vindt na de bevestiging bedoeld in § 2, stelt de werkloze het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk hiervan in kennis door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
[2 ...]2.]1
[2 § 4. [4 De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.]4]2
----------
(1)<Ingevoegd bij KB 2014-08-23/08, art. 2, 234; Inwerkingtreding : 20-09-2014>
```

### unemployment-royal-decree-1991 p-1fafe2f78a23b33d5b92142d (cited by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
(2)<KB 2016-07-12/03, art. 2, 254; Inwerkingtreding : 01-08-2016>
(3)<KB 2022-12-11/03, art. 1, 308; Inwerkingtreding : 26-12-2022>
(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-d2f1e064e42830a43ce243e0 (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-9c233a05-673e-42e4-a7f4-9d51babf465f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 70.[1 De werkloze die geen gevolg heeft gegeven aan een oproeping van het werkloosheidsbureau of aan een uitnodiging om thuis te wachten op het bezoek van een controleur, zoals bepaald in de artikelen 140 of 141, wordt uitgesloten van het recht op uitkeringen.
De beslissing genomen in toepassing van het eerste lid heeft uitwerking vanaf de dag van de afwezigheid.
In afwachting van de beslissing bedoeld in het tweede lid, beveelt de directeur van het bevoegde werkloosheidsbureau de schorsing van de uitbetaling vanaf:
1° de in het tweede lid bedoelde dag, indien de kennisgeving aan de uitbetalingsinstelling gelegen is in de loop van de maand waarin deze dag gelegen is en vóór de derde werkdag die voorafgaat aan de theoretische betaaldatum;
2° de eerste dag van de maand die volgt op de kennisgeving aan de uitbetalingsinstelling, indien deze kennisgeving zich situeert tijdens de laatste drie werkdagen die voorafgaan aan de theoretische betaaldatum;
3° de eerste dag van de maand van de kennisgeving aan de uitbetalingsinstelling, indien deze kennisgeving gelegen is buiten de maand waarin de in het tweede lid bedoelde dag voorkwam en vóór de derde werkdag die voorafgaat aan de theoretische betaaldatum.
Voor de toepassing van dit artikel geldt het volgende:
1° de termijn van drie werkdagen omvat alle dagen behalve de zaterdagen, zondagen, feestdagen en hun vervangingsdagen;
2° de theoretische betaaldatum is de eerste kalenderdag van de maand die volgt op de maand van de kennisgeving van de beslissing. In voorkomend geval wordt deze dag vervangen door de dag waarop de vervroegde betaling is toegelaten in toepassing van artikel 161, vierde lid.
De uitsluiting houdt op de dag waarop:
1° hetzij de werkloze zich aanmeldt op het werkloosheidsbureau;
2° hetzij de werkloze een uitkeringsaanvraag indient na een onderbreking van zijn uitkeringen gedurende ten minste vier weken, ten gevolge van een werkhervatting als loontrekkende of een vergoede periode van arbeidsongeschiktheid.]1
----------
(1)<W 2025-07-18/06, art. 144, 329; Inwerkingtreding : 01-03-2026>
Afdeling 6. - Aangifte en controle van werkloosheidsperiodes.
```

### unemployment-royal-decree-1991 p-87c7db0c17cf41ba5492a5b3 (cited by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 71.Om uitkeringen te kunnen genieten moet de werknemer:
1° in het bezit zijn van een controlekaart vanaf de eerste effectieve werkloosheidsdag van de maand tot de laatste dag van de maand en deze bij zich bewaren;
2° (...) <KB 2006-03-05/36, art. 7, 145; Inwerkingtreding : 15-12-2005>
3° zijn controlekaart invullen met onuitwisbare inkt overeenkomstig de richtlijnen verstrekt door de Rijksdienst;
4° voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;
5° zijn controlekaart onmiddellijk voorleggen bij elke vordering door een daartoe bevoegd persoon;
6° zijn controlekaart ondertekenen en aan zijn uitbetalingsinstelling overmaken.
(De Minister bepaalt na advies van het beheerscomité de uitvoeringsmodaliteiten van de bepalingen van het voorgaande lid.) <KB 2006-03-05/36, art. 7, 145; Inwerkingtreding : 15-12-2005>
[4 De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.]4
[3 De werknemer die tijdelijk werkloos wordt gesteld ingevolge een schorsing van de arbeidsovereenkomst krachtens de artikelen 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet de in het eerste lid vermelde [4 toepasselijke]4 verplichtingen in ieder geval naleven vanaf de dag die overeenkomstig het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, aan de Rijksdienst werd medegedeeld als de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst en waarvan hij in toepassing van artikel 2, vierde lid, van voormeld koninklijk besluit van 14 november 2011 wordt ingelicht.]3
[1 In afwijking van het vorige lid moet de werknemer die tewerkgesteld wordt door een werkgever die ressorteert onder de bevoegdheid van het paritair comité voor het bouwbedrijf, de in het eerste lid vermelde verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst, zoals bedoeld in [2 de artikelen 49, 50, 51 of 77/4]2 van de voormelde wet van 3 juli 1978 heeft plaatsgegrepen.]1
[4 ...]4
[2 De bepalingen van het [4 vierde en vijfde]4 lid zijn eveneens van toepassing op de leerling van wie de leerovereenkomst wordt geschorst in dezelfde gevallen en onder dezelfde voorwaarden als deze bedoeld in de wetsartikelen, vermeld in het [4 vierde en vijfde]4 lid.]2
----------
(1)<KB 2009-05-31/05, art. 1, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2014-07-01/09, art. 9, 237; Inwerkingtreding : 01-07-2015>
(3)<KB 2016-07-12/03, art. 1, 254; Inwerkingtreding : 01-08-2016>
(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-f661ed3f874831db8177a53d (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 71bis.<Ingevoegd bij KB 2007-07-13/40, art. 1; Inwerkingtreding : 01-10-2007> § 1. [1 [2 Artikel 71 is niet van toepassing op de volledig werkloze die de leeftijd van 60 jaar heeft bereikt in de beschouwde maand.]2
In afwijking van het eerste lid, blijft evenwel onderworpen aan artikel 71, eerste lid, 1° en 3° tot 6°, de werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, voor zover hij deze procedure verkiest in plaats van de procedure vermeld in het eerste lid.
[5 ...]5]1
§ 2. De werkloze, die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet aan zijn uitbetalingsinstelling de uitoefening meedelen van elke activiteit bedoeld in artikel 45 [1 ...]1 . Deze mededeling moet schriftelijk gebeuren vóór de aanvang van deze activiteit. De werkloze moet een bewijs van deze aangifte bij zich houden tot op de laatste dag van de maand die volgt op de maand tijdens dewelke de activiteit is begonnen en dit bewijs onmiddellijk voorleggen bij iedere vordering door een hiertoe gemachtigd persoon, bedoeld in artikel 139, vierde lid.
De werkloze die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet zijn uitbetalingsinstelling eveneens, vóór de laatste werkdag van elke maand tijdens dewelke de gebeurtenis zich voordoet, meedelen, dat hij dagen gedekt door vakantiegeld uitput, elke periode van verblijf in het buitenland die niet is gedekt door een vrijstelling van de toepassing van artikel 66, alsook elk ander beletsel voor de vergoedbaarheid.
De aangifte voorzien in het eerste en tweede lid wordt, voor de toepassing van artikel 153, beschouwd als een verplichte aangifte in de zin van dit artikel.
```

### unemployment-royal-decree-1991 p-0d7a28815f6213382ef475ef (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7, lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 72.
<Opgeheven bij KB 2020-05-13/09, art. 1, 296; Inwerkingtreding : 01-07-2020>
Afdeling 7. - Bijzondere regelingen.
```

### rva-infoblad-t71-control-card p-7c90f0a7251eb8a0667d7b9e (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7)

```text
Het burgermandaat
Met een burgermandaat kan een burger (de mandant) een niet-professionele vertrouwenspersoon toestemming geven om bepaalde handelingen uit te voeren in de app elektronische controlekaart eC3.2 in diens naam.
Het burgermandaat moet de digitale inclusie versterken en er voor zorgen dat burgers hun administratieve zaken op een eenvoudige en veilige manier kunnen regelen.
De voornaamste kenmerken van dat systeem zijn:
Het mandaat wordt toegekend voor een bepaalde duur van maximum 12 maanden.
De mandant kan op elk moment het mandaat stopzetten.
Afhankelijk van de behoeften zijn er twee soorten mandaten mogelijk:
Mandaat type 1: om de gegevens in de kalender aan te passen
Mandaat type 2: om de gegevens in de kalender aan te passen en de kaart te valideren en te versturen
Lees voor meer informatie het artikel op de RVA-website (eC3.2-applicatie - Burgermandaat) en bekijk de uitleg over het aanvragen en beheren van mandaten via deze link: Hoe laat je je controlekaart invullen door iemand anders? (eC3.2)
```

### rva-infoblad-t71-control-card p-147cecd417acee435f0b4966 (cited by lk-738beed9-6f69-4973-aead-9f81d02d25f7)

```text
De stappen om uw kaart(en) eC3.2 in te vullen
Selecteer de werkgever voor wie u de kaart wilt invullen.
Selecteer de maand waarvoor u de kalenderweergave van uw kaart wilt invullen.
Selecteer een dag/periode in de kalenderweergave van uw kaart.
Kies de situatie die voor u van toepassing is en bewaar uw aanpassingen.
!!! Duid vóór de aanvang van een tewerkstelling, die tewerkstelling altijd aan op uw kaart.
Als u correcties aanbrengt in uw controlekaart, licht ze dan toe en bewaar uw opmerkingen.
Als u bij meerdere werkgevers tijdelijk werkloos bent gesteld, vul dan ook de kaarten voor die werkgevers in.
Stuur aan het einde van de maand uw controlekaart(en) naar uw uitbetalingsinstelling en bevestig de versturing.
```

### rva-infoblad-t71-control-card p-3db7d8eed270a7e58add3e50 (context by lk-738beed9-6f69-4973-aead-9f81d02d25f7)

```text
Uw werkgever(s) kiezen
Wanneer u uw kaart opent, wordt standaard het scherm 'Mijn werkgevers' weergegeven.
Daarop staat een lijst van de werkgevers bij wie u momenteel bent tewerkgesteld.
Uit de lijst van werkgevers bij wie u momenteel bent tewerkgesteld, moet u de werkgever kiezen voor wie u uw elektronische controlekaart wilt invullen.
```

### unemployment-royal-decree-1991 p-0c52d67bc1952b86a9ba1610 (context by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
Art. 26bis. <Ingevoegd bij KB 1999-04-30/32, art. 3; Inwerkingtreding : 01-01-1997> § 1. Voor zover de vraag om inlichtingen niet door de uitbetalingsinstelling moet beantwoord worden in toepassing van artikel 24, heeft de Rijksdienst ter uitvoering van de artikelen 3 en 4 van het Handvest en van artikel 7, § 1, derde lid, i en m, en § 2 van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, de opdracht aan de werknemer alle dienstige inlichtingen, inzonderheid deze bedoeld in artikel 24, § 1, derde lid, te verstrekken betreffende zijn rechten en plichten met betrekking tot de werkloosheidsverzekering. Indien het een schriftelijk verzoek betreft geschiedt deze informatieverstrekking binnen de 45 dagen en met vermelding van het identificatienummer voor de sociale zekerheid van de werknemer, indien de Rijksdienst hierover beschikt.
Deze opdracht bestaat voor de Rijksdienst inzonderheid indien de werknemer nog geen uitbetalingsinstelling heeft gekozen of een geschil heeft met zijn uitbetalingsinstelling of indien het antwoord een appreciatie van de directeur vereist aan wie een discretionaire beoordelingsbevoegdheid werd toegekend.
§ 2. In de werkloosheidsverzekering wordt aan de verplichting tot kennisgeving van beslissingen, opgelegd in de artikelen 7 en 13 tot 16 van het Handvest voldaan door :
1° de in artikel 24, § 1, vierde lid, bedoelde mededelingen door de uitbetalingsinstelling;
2° de in artikel 82, § 2, zesde lid, bedoelde mededeling van de beslissing door de Nationale administratieve commissie of de in artikel 88 bedoelde mededeling van de beslissing van de directeur aangaande het bij hen ingediende beroep;
3° de in artikel 146, vierde lid, bedoelde mededeling door het werkloosheidsbureau van de beslissing tot ontzegging, uitsluiting of schorsing van het recht op uitkeringen of tot vermindering van de uitkering in toepassing van artikel 130 en de in artikel 170, eerste lid, vermelde kennisgeving van het bedrag van de terugvordering;
4° de mededeling door het werkloosheidsbureau van de beslissing tot toekenning of tot weigering van een vrijstelling van toekenningsvoorwaarden;
5° de in artikel 162, vierde lid, bedoelde mededeling door de uitbetalingsinstelling ter gelegenheid van de uitbetaling;
6° de mededeling door het werkloosheidsbureau van de in artikel 167, §§ 2 en 3 bedoelde beslissingen.
De Minister kan, na advies van het beheerscomité, de toepassingsmodaliteiten van het eerste lid bepalen.
§ 3. De ambtshalve toekenning van de in artikel 27, 4° bedoelde uitkeringen wordt voor de toepassing van artikel 8 van het Handvest, beschouwd als materieel onmogelijk. De uitkeringen kunnen dus slechts toegekend worden mits indiening van een uitkeringsaanvraag en mits naleving van de vereisten van de artikelen 133 en 134.
§ 4. In uitvoering van artikel 13, tweede lid, van het Handvest worden de beslissingen bedoeld in artikel 142 inzake het recht op uitkeringen, en de beslissingen van de Rijksdienst bedoeld in artikel 164, die door of met behulp van informaticaprogramma's worden genomen, bij afwezigheid van akte, geacht intern uitdrukkelijk gemotiveerd te zijn voor zover de relevante persoonsgegevens bewaard blijven gedurende eenzelfde termijn als de langste termijn voorzien in artikel 7, § 13, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en de juistheid van de beslissing ten allen tijde en inzonderheid op vraag van de arbeidsgerechten kan aangetoond worden door manuele toepassing van de wettelijke of reglementaire bepalingen op deze persoonsgegevens.
TITEL II. - De werkloosheidsvergoeding.
HOOFDSTUK I. - Inleidende bepalingen.
```

### unemployment-royal-decree-1991 p-c3738a8682aa7dff2c3f2e25 (cited by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
Art. 27.Voor de toepassing van deze titel wordt verstaan onder:
1° volledig werkloze:
a) de werkloze die niet verbonden is door een arbeidsovereenkomst;
b) de deeltijdse werknemer bedoeld in artikel 29, voor de uren waarop hij gewoonlijk niet werkt;
[9 c) de kunstwerker die de toepassing van hoofdstuk XII geniet en die niet verbonden is door een arbeidsovereenkomst;]9
2° tijdelijk werkloze:
a) de werkloze die door een arbeidsovereenkomst verbonden is waarvan de uitvoering tijdelijk, geheel of gedeeltelijk, geschorst is;
b) de werknemer die aan een staking deelneemt, die getroffen wordt door een lock-out of wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out;
c) [5 de leerling, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst overeenkomstig een bepaling voorzien door of krachtens een decreet of een ordonnantie;]5
3° (...) <KB 2001-06-10/60, art. 57, 104; Inwerkingtreding : 01-01-2003>
4° [2 4° uitkering : de werkloosheidsuitkering, de inschakelingsuitkering, de overbruggingsuitkering, de PWA-inkomensgarantie-uitkering [9 de kunstwerkuitkering]9 en de andere uitkeringen bedoeld in hoofdstuk IV, afdeling 3;]2
5° inschrijving als werkzoekende: de inschrijving als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling;
(6° beroepsopleiding: de beroepsopleiding georganiseerd of gesubsidieerd door de gewestelijke dienst voor arbeidsbemiddeling en beroepsopleiding, alsmede de individuele beroepsopleiding in een onderneming of in een onderwijsinstelling, erkend door deze gewestelijke dienst [7 ...]7;) <KB 1992-12-21/40, art. 1, 013; Inwerkingtreding : 01-06-1992>
7° de toelaatbaarheidsvoorwaarden: de wachttijdvoorwaarden die een werkloze moet vervullen om van de werkloosheidsverzekering te kunnen genieten;
8° de toekenningsvoorwaarden: de voorwaarden die een werkloze die toelaatbaar is, moet vervullen om effectief uitkeringen te kunnen ontvangen.
(9° reïntegratieprogramma : het socio-professioneel herinschakelingsprogramma, georganiseerd, gesubsidieerd of erkend door de gewestelijke dienst voor arbeidsbemiddeling en aanvaard door de directeur van het werkloosheidsbureau, in de mate dat het voldoet aan de voorwaarden vastgesteld door het beheerscomité inzake globale duurtijd, duurtijd per week en inzet die van de werkloze gevraagd wordt.) <KB 1994-08-12/31, art. 1, 036; Inwerkingtreding : 01-09-1994>
10° [10 artistieke activiteit: de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.]10
(11° [11 ...]11
(12° hoofdverblijfplaats : de verblijfplaats in de zin van artikel 3 van de wet van 19 juli 1991 betreffende de bevolkingsregisters en de identiteitskaarten en tot wijziging van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen.) <KB 2003-02-06/37, art. 1, 122; Inwerkingtreding : 01-04-2003>
[1 13° [11 ...]11]1
```

### unemployment-royal-decree-1991 p-f7c9c3cd28d1d8e2fcfd8a46 (cited by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
14° [6 individueel actieplan : het actieplan op maat van de werkloze in functie van zijn profiel, zijn behoeften en deze van de arbeidsmarkt, dat aan de werkloze wordt voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling met als doel hem een nieuwe start aan te bieden onder de vorm van een individuele beroepskeuzebegeleiding, een begeleiding bij het zoeken naar werk, een opleiding of elke andere maatregel die zijn beschikbaarheid of inzetbaarheid op de arbeidsmarkt verhoogt, onder de voorwaarden en binnen de termijnen bepaald door het federaal normatief kader dat vastgelegd werd in toepassing van artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instelling;]6
[5 14° leerling : de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 genomen tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
15° [6 leerovereenkomst : de overeenkomst door dewelke de leerling, bedoeld in 17°, is verbonden;]6
16° alternerende opleiding : de opleiding bedoeld in artikel 1bis van voornoemd koninklijk besluit van 28 november 1969, die het voorwerp vormt van de leerovereenkomst bedoeld in 15°.]5
[6 17° leerling : de leerling bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 genomen tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
18° onderbrekingsuitkeringen : de uitkeringen die door de Rijksdienst worden toegekend in toepassing van artikel 7, § 1, derde lid, l, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsmede de uitkeringen die door de bevoegde gewest- of gemeenschapsinstellingen worden toegekend in het kader van een regeling die ingevolge artikel 65 van de bijzondere wet van 6 januari 2014 met betrekking tot de Zesde Staatshervorming in de plaats treedt van de regeling bedoeld in het voormelde artikel 7, § 1, derde lid,l;]6
[8 19° niet-toeleidbare werkzoekende: de werkzoekende die de bevoegde dienst voor arbeidsbemiddeling identificeert aan de hand van de internationaal erkende screeningstool ICF - International Classification of Functioning, Disability and Health - en erkent als iemand die te maken krijgt met een combinatie van psychologische, medische en sociale factoren die zijn gezondheid en/of zijn sociale of professionele integratie ernstig aantasten, waardoor hij niet in het normale economische circuit of in het kader van al dan niet bezoldigd aangepast of omkaderd werk kan werken. Het statuut van niet-toeleidbare werkzoekende wordt toegekend voor een periode van twee jaar en is hernieuwbaar met een nieuwe evaluatie door de screeningstool ICF.
De hierboven vermelde screeningstool ICF betreft de tool, die door de bevoegde gewestelijke diensten van arbeidsbemiddeling wordt gebruikt, en die er toe strekt de niet-toeleidbare werkzoekenden te identificeren;
20° beschermingsuitkering: de uitkering die wordt toegekend aan de niet-toeleidbare werkzoekende bedoeld in 19° nadat zijn recht op inschakelingsuitkeringen is vervallen.
Voor de toepassing van dit besluit wordt de beschermingsuitkering gelijkgesteld met een uitkering voor volledige werkloosheid;]8
[9 21° kunstwerker: werknemer die door de Kunstwerkcommissie als dusdanig is erkend en die beschikt over een geldig individueel kunstwerkattest;]9
[9 22° kunstwerkcommissie: de commissie bedoeld in de wet tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;]9
[9 23° individueel kunstwerkattest: het kunstwerkattest "plus" en het kunstwerkattest "starter" die door de kunstwerkcommissie afgeleverd worden;]9
[9 24° kunstwerkuitkering: de uitkering die wordt toegekend aan de werknemer bedoeld in 21° en die voldoet aan de voorwaarden bedoeld in hoofdstuk XII.]9
----------
(1)<KB 2010-02-03/08, art. 11, 188; Inwerkingtreding : 01-01-2010>
(2)<KB 2011-12-28/29, art. 1, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2014-02-07/08, art. 1, 224; Inwerkingtreding : 01-04-2014>
(5)<KB 2014-07-01/09, art. 1, 237; Inwerkingtreding : 01-07-2015>
(6)<KB 2015-07-17/06, art. 1, 242; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-dd58af1c800a99713784ece4 (context by lk-73ea291b-f7e4-450e-b882-361e03090dac)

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
Dossiernummer : 1991112550
Naar boven
Naar boven
```

### unemployment-royal-decree-1991 p-d7eaf4da05e9ae92efb99919 (cited by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
Titel
1991013192
25 NOVEMBER 1991. - Koninklijk besluit houdende de werkloosheidsreglementering. (NOTA : Raadpleging van vroegere versies vanaf 10-06-1992 en tekstbijwerking tot 14-10-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 31 december 1991
Nummer: 1991013192
bladzijde: 29888
Dossiernummer: 1991-11-25/50
Inwerkingtreding : 1 juni 1992
Erratum :Publicatie van 13 maart 1992, nummer 1992012137, bladzijde 5356, Errata
Deze tekst heeft de volgende teksten gewijzigd:
1984012515 1984012516 1986012529 1989012036 1989012186 1963122002 1991013192
334 gearchiveerde versies
469 uitvoeringbesluiten
```

### unemployment-royal-decree-1991 p-82c473858e35f16dc6c103e9 (context by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
Inhoudstafel
TITEL I. - Organisatie en werking van de Rijksdienst voor Arbeidsvoorziening en de uitbetalingsinstellingen.
HOOFDSTUK I. - De Rijksdienst voor Arbeidsvoorziening.
Afdeling 1. - Begripsomschrijvingen.
```

### unemployment-royal-decree-1991 p-4d3cc8d4c7d076c12e25573c (context by lk-73ea291b-f7e4-450e-b882-361e03090dac)

```text
(7)<KB 2017-10-08/07, art. 1, 270; Inwerkingtreding : 16-11-2017>
(8)<KB 2019-05-06/04, art. 1, 286; Inwerkingtreding : 01-07-2019>
(9)<KB 2022-07-30/10, art. 1, 305; Inwerkingtreding : 01-10-2022>
(10)<KB 2024-06-20/02, art. 1, 321; Inwerkingtreding : 01-10-2022>
(11)<W 2025-07-18/06, art. 95, 329; Inwerkingtreding : 01-03-2026>
```

### rva-infoblad-e29-construction-bad-weather p-2ffb5255801e443eb5c5b9d8 (context by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
Onjuiste mededeling
Als u zich vergist hebt en onterecht een mededeling van de eerste effectieve werkloosheidsdag hebt verstuurd, dan moet u de mededeling aan de RVA (in principe via elektronische weg) zo snel mogelijk annuleren.
Stelt u de werknemers later in de maand effectief tijdelijk werkloos, dan moet u een nieuwe mededeling van de eerste effectieve werkloosheidsdag aan de RVA versturen.
```

### rva-infoblad-e29-construction-bad-weather p-abafb40a2209717c34271210 (cited by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
Controlekaart tijdelijke werkloosheid
Principe
Sinds 01.01.2025 zijn werknemers verplicht de controlekaart tijdelijke werkloosheid (eC3.2) elektronisch in te vullen.
Dat betekent dat ze de papieren controlekaart C3.2A niet meer mogen gebruiken en dat u die ook niet meer mag afleveren.
Ook wanneer er geen sprake is van tijdelijke werkloosheid, moeten de werknemers maandelijks de elektronische controlekaart eC3.2 invullen volgens de instructies in de legende.
Ze moeten onder andere, voor ze beginnen te werken, aangeven welke arbeidsprestaties ze leveren voor zichzelf of voor een derde. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Op het einde van de maand moeten de werknemers de controlekaart eC3.2 indienen bij hun uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV) en de verzending ervan bevestigen.
Lees voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2 het infoblad T71 ('De elektronische controlekaart eC3.2').
```

### rva-infoblad-e29-construction-bad-weather p-4fdcdf90640109a55df1fce4 (context by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### rva-infoblad-e29-construction-bad-weather p-8a3d3f651e9cf1d40bd62d8a (context by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
Uitkeringsaanvraag
De werknemer bewaart, ter informatie, een kopie van de ASR die u hebt overhandigd en contact op met diens uitbetalingsinstelling (HVW, SYNOVA, ACV of ABVV) om het formulier C3.2-WERKNEMER (aanvraag uitkeringen tijdelijke werkloosheid) in te vullen.
Het RVA-kantoor moet de uitkeringsaanvraag ten laatste ontvangen op het einde van de 2de maand na de maand waarin de werknemer tijdelijk werkloos wordt gesteld.
Voorbeelden
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 16.06. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 31.08 ontvangen.
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 01.07. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 30.09 ontvangen.
Een werknemer wordt voor het eerst tijdelijk werkloos gesteld op 31.07. Het RVA-kantoor moet de uitkeringsaanvraag ten laatste op 30.09 ontvangen.
```

### rva-infoblad-e29-construction-bad-weather p-498ce041f338fe5296ad8de3 (cited by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
Controlekaart tijdelijke werkloosheid
Vanaf de 1ste dag van de maand tot het einde van de maand moeten de werknemers hun papieren of elektronische controlekaart (eC3.2) invullen, ook als ze in die maand niet tijdelijk werkloos worden gesteld.
Ze moeten, voor ze beginnen te werken, de verrichte arbeidsprestaties aangeven. Ook ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door een bezoldiging moeten worden aangegeven.
Als een werknemer tijdelijk werkloos werd gesteld tijdens de maand, dan moet die op het einde van de maand de controlekaart eC3.2 elektronisch verzenden naar de uitbetalingsinstelling.
Als er in die maand geen tijdelijke werkloosheid is, hoeft de kaart niet te worden verzonden.
Lees het infoblad T71 ('De elektronische controlekaart eC3.2') voor meer informatie over de elektronische controlekaart tijdelijke werkloosheid eC3.2.
Tijdelijke terugkeer naar de papieren procedure
Als een werknemer niet langer in staat is de controlekaart via eC3.2 in te vullen (bv. smartphone verloren, itsme is geblokkeerd), kan die een tijdelijke herroeping aanvragen en voorlopig gebruik maken van de papieren procedure.
Daarvoor moet de werknemer via de uitbetalingsinstelling een formulier C3E‑Herroeping indienen bij het RVA-kantoor en de daarin de reden vermelden waarom die tijdelijk niet in staat is om de elektronische controlekaart te gebruiken.
Als het RVA-kantoor de aanvraag goedkeurt, wordt de werknemer daarover geïnformeerd en ontvangt die voor de lopende en de volgende maand een papieren controlekaart C3.2A.
```

### rva-infoblad-e29-construction-bad-weather p-c9bb41f7d2dc08ffc6be9322 (context by lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f, lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae)

```text
Inschrijving als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling vanaf 01.03.2026
Volgens de huidige reglementering zijn werknemers vrijgesteld van de inschrijving als werkzoekende.
Vanaf 01.03.2026 moeten ze zich na 3 maanden tijdelijke werkloosheid inschrijven als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling (VDAB, Actiris, Forem of ADG)
Een periode van volledige werkhervatting tijdens 2 opeenvolgende weken doet een nieuwe periode van 3 maanden starten.
```

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-914e81db-7aee-4955-b564-b46b9425c11c, lk-9cd11daf-88f5-447a-99c1-5afcb6090d56, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### unemployment-royal-decree-1991 p-b5bba7cf68e41e6eaae4606b (cited by lk-914e81db-7aee-4955-b564-b46b9425c11c, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Art. 138bis.[1 § 1. De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid, de gegevens, vermeld op de documenten bedoeld in [4 artikel 137, § § 1 en 2]4, en op de prestatiestaat bedoeld in artikel 163, derde lid, door middel van een elektronische techniek overmaken.
De verplichting voorzien in het eerste lid geldt evenwel niet voor :
1° [4 ...]4
2° het "werkloosheidsbewijs" bedoeld in artikel 137, § 1, eerste lid, 1°;
3° het "arbeidsbewijs" bedoeld in artikel 137, § 2, 2°;
[3 4° het loonboek bedoeld in artikel 137, § 1, eerste lid, 6°.]3
In toepassing van artikel 4, § 2, vierde lid, van de voormelde wet van 24 februari 2003 bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen. Dit afschrift is in een voor de sociaal verzekerde begrijpelijke taal opgesteld.
§ 2. De werkloze kan, op de wijze en binnen de voorwaarden bepaald door de in § 1 vermelde wet van 24 februari 2003 en door artikel 138, eerste lid, 4°, de stukken bedoeld in artikel 138, eerste lid, 1° en 2°, en die uitsluitend een persoonlijke verklaring van de werkloze bevatten, door middel van een elektronische techniek overmaken.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om bijkomende papieren verantwoordingsstukken in te dienen.]1
----------
(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>
(2)<KB 2017-10-22/06, art. 3, 271; Inwerkingtreding : 18-04-2017>
(3)<KB 2019-05-02/16, art. 3, 285; Inwerkingtreding : 01-05-2018>
(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>
Afdeling 2. - Toezicht.
```

### unemployment-royal-decree-1991 p-557ab57ebb49a58375857ce3 (context by lk-914e81db-7aee-4955-b564-b46b9425c11c, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Art. 139.Het werkloosheidsbureau kan alle verklaringen en stukken, door de werkloze ingediend, nazien.
Het kan alle nodige onderzoekingen en navorsingen doen, inzonderheid bij de gemeentebesturen en bij de werkgevers.
Het kan ook op elk ogenblik nagaan of de werknemer voldoet aan alle vereisten om op uitkering aanspraak te maken.
[1 De onderzoekingen die aanleiding geven tot het uitoefenen van de bevoegdheden voorzien door het Sociaal Strafwetboek kunnen alleen worden verricht door de ambtenaren aangewezen krachtens het koninklijk besluit van 9 juli 1990 tot aanwijzing van de ambtenaren belast met het toezicht op de naleving van de wetgeving betreffende de toekenning van werkloosheidsuitkeringen en de daarmee gelijkgestelde uitkeringen en overeenkomstig de bepalingen van het Sociaal Strafwetboek.]1
----------
(1)<W 2025-07-18/06, art. 184, 329; Inwerkingtreding : 01-03-2026>
```

### rva-infosheet-e21-construction-economic-causes p-6168bb8b8fde9df59a521ba9 (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
De elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid of schorsing bedienden’
```

### rva-infosheet-e21-construction-economic-causes p-329d1fba27b19a8ac985b972 (cited by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Wanneer moet u een ASR scenario 2 verrichten?
Wanneer de arbeider een uitkeringsaanvraag moet indienen, d.w.z.:
bij de eerste tijdelijke werkloosheid van de arbeider in uw onderneming;
indien hij opnieuw tijdelijk werkloos wordt gesteld na een onderbreking van de uitkeringen tijdelijke werkloosheid van minstens 36 maanden;
indien hij opnieuw tijdelijk werkloos wordt gesteld na een wijziging van zijn contractuele arbeidsregeling (de factor Q of S) (bv. indien hij deeltijds gaat werken of in loopbaanonderbreking of tijdskrediet gaat).
bij de eerste tijdelijke werkloosheid na 30/09 (in functie van de eventuele jaarlijkse herziening van het bedrag van de uitkering).
U moet bij de aanvang van de werkloosheid én op uw eigen initiatief, een ASR scenario 2 verrichten via de portaalsite van de sociale zekerheid (www.socialsecurity.be > Onderneming > Sociale risico’s > ASR > Werkloosheid > Scenario 2 ‘Aangifte vaststellen recht tijdelijke werkloosheid of schorsing bedienden’) of via batch.
U overhandigt, ter informatie, een print van de elektronische aangifte aan de arbeider.
Voor meer informatie over de factoren Q en S en het theoretisch gemiddeld brutoloon, lees het infoblad Werkgevers ‘Het formulier C4 – werkloosheidsbewijs’ nr. E14.
Aan de hand van de ASR scenario 2 berekent de RVA het bedrag van de uitkeringen waarop de arbeider recht heeft.
```

### rva-infosheet-e21-construction-economic-causes p-992e5d040aacb64d17a06d67 (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Wie verricht de ASR scenario 2 voor uitzendarbeiders?
Wanneer het gaat om uitzendarbeiders, moet de ASR altijd verricht worden door het uitzendkantoor, met vermelding van het KBO-nummer.
```

### rva-infosheet-e21-construction-economic-causes p-6daa3fa347e1ded26f95aeea (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Wie verricht de ASR scenario 5 voor werknemers uitzendkrachten?
Wanneer het gaat om uitzendkrachten, moet de ASR altijd verricht worden worden door het uitzendkantoor, met vermelding van uw KBO-nummer.
```

### rva-infosheet-e21-construction-economic-causes p-3347caa917c69a32aec35fb3 (cited by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infosheet-e21-construction-economic-causes p-fe5910d068de22fade52489a (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infosheet-e14-c4-unemployment-certificate p-7d8f9ff9cf80fdd5e8e83e84 (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Hoe moet u een formulier C4 afleveren?
U kunt kiezen tussen twee communicatiekanalen.
```

### rva-infosheet-e14-c4-unemployment-certificate p-0b8497af63e60caaa96ba540 (cited by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Via het papieren formulier
U vult het papieren formulier C4 in en overhandigt het aan uw werknemer.
```

### rva-infosheet-e14-c4-unemployment-certificate p-a55f8e78ed0cb2ceb92fab86 (cited by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Via het elektronische formulier: de e-ASR scenario 1
Het formulier C4 bestaat ook in elektronische vorm. Het gaat om de aangifte sociaal risico (e-ASR) scenario 1 ‘einde van de arbeidsovereenkomst’.
U hebt de keuze tussen de webtoepassing of een verzending via gestructureerde boodschappen (batch).
```

### rva-infosheet-e14-c4-unemployment-certificate p-70cf6ba9538e599e5b5d76eb (context by lk-914e81db-7aee-4955-b564-b46b9425c11c)

```text
Via de webtoepassing
De webtoepassing is gratis beschikbaar op de portaalsite van de sociale zekerheid www.socialsecurity.be.
Om ze te kunnen gebruiken, moet u zich registreren als werkgever op de portaalsite van de sociale zekerheid.
Die toepassing is aangewezen als u een beperkt aantal elektronische formulieren (e-ASR) moet invullen.
```

### unemployment-royal-decree-1991 p-fc3e9e7814614fbaa1a62572 (context by lk-9c233a05-673e-42e4-a7f4-9d51babf465f)

```text
Art. 68.<KB 1992-06-03/30, art. 1, 003; Inwerkingtreding : 01-06-1992> (De werkloze kan geen uitkering genieten gedurende de periode tijdens dewelke hij in België studies met volledig leerplan volgt georganiseerd, ingericht of erkend door een Gemeenschap of gedurende dewelke hij in het buitenland een daarmee vergelijkbare studie volgt, behalve indien de lessen hoofdzakelijk op zaterdag of na 17 uur worden gegeven of indien hij een vrijstelling heeft bekomen in toepassing van artikel 93.) <KB 1995-11-22/31, art. 13, 051; Inwerkingtreding : 01-01-1996>
De werkloze kan evenmin van uitkeringen genieten gedurende de periode tijdens dewelke hij een opleiding volgt in de zin van artikel 92, behalve indien hij vrijstelling geniet van de verplichting beschikbaar te zijn voor de arbeidsmarkt en ingeschreven te zijn als werkzoekende of indien deze opleiding hoofdzakelijk op zaterdag of na 17 uur wordt gegeven.
[1 In afwijking van de vorige leden, kan de werkloze geen volledige werkloosheidsuitkeringen genieten gedurende de periode tijdens dewelke hij verbonden is door een leerovereenkomst bedoeld in artikel 27, 15°, behalve indien hij een vrijstelling heeft gekregen in toepassing van artikel 94, § 6.]1
----------
(1)<KB 2014-07-01/09, art. 8, 237; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-5dd5ec00b109c5b20e81f3af (cited by lk-9c233a05-673e-42e4-a7f4-9d51babf465f)

```text
Art. 69.§ 1. Om uitkeringen te genieten moet de vreemde of staatloze werkloze voldoen aan de wetgeving die betrekking heeft op de vreemdelingen en deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
§ 2. Deze werkloze verliest het genot van de uitkeringen [1 90]1 dagen nadat de arbeidsvergunning is vervallen.
Het voorgaande lid is niet toepasselijk op:
1° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
2° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 143, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (cited by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (cited by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-57d9ed6000c604059b6d5265 (cited by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56, lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Voor de toepassing van het vorige lid wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.]8
----------
(1)<KB 2009-05-31/05, art. 2, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2013-06-07/03, art. 12, 216; Inwerkingtreding : 01-07-2013>
(3)<KB 2014-07-01/09, art. 16, 237; Inwerkingtreding : 01-07-2015>
(4)<KB 2015-07-17/06, art. 9, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 2, 244; Inwerkingtreding : 01-01-2016>
(6)<KB 2014-08-31/13, art. 3, 244; Inwerkingtreding : 01-01-2016>
(7)<KB 2016-07-12/03, art. 3, 254; Inwerkingtreding : 01-08-2016>
(8)<KB 2017-06-14/11, art. 3, 263; Inwerkingtreding : 01-01-2018>
(9)<KB 2017-10-22/06, art. 2, 271; Inwerkingtreding : 18-04-2017>
(10)<KB 2022-12-11/03, art. 2, 308; Inwerkingtreding : 26-12-2022>
(11)<KB 2024-07-09/07, art. 3, 326; Inwerkingtreding : 01-01-2025>
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (context by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (cited by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-88dc21c9f1afd68c8a069119 (context by lk-9cd11daf-88f5-447a-99c1-5afcb6090d56)

```text
Art. 4. In artikel 138bis, § 1, van het hetzelfde besluit, vervangen bij het besluit van 20 januari 2017 en gewijzigd bij de koninklijke besluiten van 22 oktober 2017 en 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "artikel 137, § § 1, 2 en 4" vervangen door de woorden "artikel 137, § § 1 en 2";
2° in het tweede lid wordt de bepaling onder 1° opgeheven.
```

### unemployment-royal-decree-1991 p-0e04fae496b27b975192dd69 (context by lk-9e2d08dc-0083-46e4-940c-e20b0772ed28)

```text
Art. 54.[1 Onverminderd de toepassing van artikel 51 tot 53bis, wordt geen uitkering toegekend gedurende vier weken te rekenen vanaf de verandering van dienstbetrekking aan de werknemer die, zonder uitkeringen aan te vragen, een passende dienstbetrekking heeft verlaten om een andere uit te oefenen, tenzij hij in de loop van deze vier weken tijdelijk werkloos wordt gesteld of zijn nieuwe dienstbetrekking verliest ten gevolge van overmacht.]1
De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting.
----------
(1)<KB 2018-01-18/19, art. 4, 276; Inwerkingtreding : 19-02-2018>
```

### unemployment-royal-decree-1991 p-24a64b2365912b40aca3efb1 (cited by lk-9e2d08dc-0083-46e4-940c-e20b0772ed28)

```text
Art. 55.Geen uitkering wordt toegekend:
1° voor de werkdagen waarop gewoonlijk niet gewerkt wordt ingevolge de gebruiken in de sector, de streek, de plaats of de onderneming, zolang de werknemer door een arbeidsovereenkomst verbonden blijft. De beëindiging van de arbeidsovereenkomst komt evenwel niet in aanmerking indien zij uitsluitend betrekking heeft op de werkdagen waarop gewoonlijk niet gewerkt wordt, wanneer de werknemer na die dagen zijn arbeid normaal hervat, behalve indien de duur van de werkonderbreking meer dan dertig dagen bedraagt. (Deze bepaling geldt niet voor de inkomensgarantie-uitkering die de deeltijdse werknemer [1 ...]1 normaal geniet tijdens de periode van deeltijdse activiteit;) <KB 1995-11-22/31, art. 11, 051; Inwerkingtreding : 01-01-1996>
2° in geval van verlating van de betrekking in loondienst om een beroep uit te oefenen waardoor de werknemer niet valt onder de sociale zekerheid, sector werkloosheid, gedurende de periode van de uitoefening van dit beroep, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de werkverlating;
3° gedurende de tijdelijke onderbreking van de uitoefening van een beroep waardoor de werknemer niet valt onder de sociale zekerheid, sector werkloosheid;
4° in geval van verlating van de betrekking in loondienst om zijn kind op te voeden, gedurende de duur van de onbeschikbaarheid, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de werkverlating;
5° in geval van vermindering met ten minste de helft van de betrekking in loondienst om zijn kind op te voeden, gedurende de duur van de onbeschikbaarheid, en in ieder geval ten minste gedurende zes maanden te rekenen vanaf de vermindering van de prestaties. Deze bepaling geldt niet voor periodes van tijdelijk werkloosheid;
6° gedurende de periode waarvoor de werknemer onderbrekingsuitkeringen geniet ingevolge de onderbrekking van zijn beroepsloopbaan;
7° (voor de zaterdagen of halve zaterdagen, die door de Minister, na advies van het beheerscomité, gelijkgesteld worden met niet-vergoedbare dagen of halve dagen.) <KB 1996-12-13/33, art. 3, 056; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2013-06-07/03, art. 2, 216; Inwerkingtreding : 01-07-2013>
Afdeling 2. - Beschikbaarheid voor de arbeidsmarkt.
```

### unemployment-royal-decree-1991 p-b801e635a4d96a80223b212d (context by lk-9e2d08dc-0083-46e4-940c-e20b0772ed28)

```text
Art. 56.§ 1. Om uitkeringen te genieten moet de volledig werkloze beschikbaar zijn voor de arbeidsmarkt. Onder arbeidsmarkt wordt verstaan het geheel van betrekkingen, die, rekening houdend met de criteria van de passende dienstbetrekking vastgesteld krachtens artikel 51, voor de werknemer passend zijn.
De werkloze die niet bereid is elke passende dienstbetrekking te aanvaarden aangezien hij voor zijn wedertewerkstelling voorwaarden stelt die, rekening houdend met de criteria van de passende dienstbetrekking, niet gerechtvaardigd zijn, wordt geacht niet beschikbaar te zijn voor de arbeidsmarkt.
§ 2. [3 De beslissing tot uitsluiting op grond van § 1, tweede lid, genomen door de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, heeft uitwerking vanaf de eerste dag van de vierde week volgend op de week waarin de gewestinstelling de beslissing meedeelt aan de werkloze en aan de Rijksdienst.
De uitsluiting geldt vanaf de uitwerking van de beslissing, voor zover de werkloze niet vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt,
1° voor de periode van de onbeschikbaarheid, gesitueerd vanaf de dag van uitwerking;
2° voor een periode die overeenstemt met de duur van de onbeschikbaarheid voorafgaand aan de dag waarop de beslissing wordt genomen; deze periode kan samenvallen met de in 1° vermelde periode.]3]1
§ 3. [6 ...]6
§ 4. [6 ...]6
[5 § 5. [6 ...]6]5
----------
(1)<KB 2012-09-06/02, art. 2, 207; Inwerkingtreding : 01-11-2012>
(2)<KB 2015-06-19/09, art. 1, 240; Inwerkingtreding : 01-01-2015>
(3)<KB 2015-07-17/06, art. 5, 242; Inwerkingtreding : 01-08-2015>
(4)<KB 2015-12-14/05, art. 1, 247; Inwerkingtreding : 01-01-2016>
(5)<KB 2015-12-14/05, art. 2, 247; Inwerkingtreding : 01-09-2016>
(6)<W 2025-07-18/06, art. 120, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-7dbdcf88602cf0cecf45196f (cited by lk-9fb7d429-0347-47ff-a8af-601df3b3cc76, lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 42bis.[1 In afwijking [2 van artikel 30]2 wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd. In afwijking van artikel 33 wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd.
Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld en alternerend onderwijs of onderwijs met beperkt leerplan of een erkende deeltijdse opleiding of een alternerende opleiding volgt zonder nog onderworpen te zijn aan de leerplicht.]1
----------
(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>
(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>
Afdeling 3. - Vreemde en staatloze werknemers.
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (cited by lk-9fb7d429-0347-47ff-a8af-601df3b3cc76, lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (context by lk-9fb7d429-0347-47ff-a8af-601df3b3cc76)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-0b9ae8025705010d443c2273 (context by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4, lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Art. 136.De werkloze dateert en ondertekent zijn verklaringen onder de vermelding: "Ik bevestig op mijn eer dat deze aangifte echt en volledig is".
Indien hij niet kan tekenen, worden zijn verklaringen opgetekend door de gemachtigde van zijn uitbetalingsinstelling die de stukken samen met een getuige ondertekent. De werkloze zet een kruisje in de plaats van zijn handtekening.
[2 Ter uitvoering van artikel 9, tweede lid, van het Handvest bezorgt de uitbetalingsinstelling aan de werkloze die, ofwel zich persoonlijk aanmeldt voor de indiening van een uitkeringsaanvraag of voor de aangifte van een wijzigende gebeurtenis, ofwel in toepassing van artikel 138bis, § 2, stukken overmaakt door middel van een elektronische techniek, een ontvangstbewijs, in de vorm van een papieren formulier of van een elektronisch bericht, waarvan de inhoud door de Rijksdienst wordt goedgekeurd. Dit ontvangstbewijs vermeldt :
1° de stukken die hij heeft ingediend of die hij ter plaatse heeft ondertekend;
2° de toepasselijke indieningsprocedure en -termijnen;
3° de termijn waarbinnen de controlekaart en de verantwoordingsstukken ingediend moeten worden of waarbinnen de elektronische bevestiging bedoeld in artikel 71ter, § 2, moet gebeuren, ten einde de uitkering voor een beschouwde maand te bekomen.]2
De uitbetalingsinstelling moet evenwel geen ontvangstbewijs afgeven indien de aangifte geschiedt op een formulier waarvan de werkloze een dubbel ontvangt.) <KB 1999-04-30/32, art. 6, 083; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2014-08-23/08, art. 3, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2017-01-20/13, art. 1, 258; Inwerkingtreding : 08-02-2017>
```

### rva-infoblad-e21-construction-economic p-a42a60bcfe9dbc152f0f14db (context by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Wat moet de arbeider doen ?
De werknemer houdt ter informatie de afdruk bij van de elektronische aangifte die u hebt overhandigd en contacteert zo snel mogelijk zijn uitbetalingsinstelling (ABVV, SYNOVA, ACV, HVW) om een kaart C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen.
De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
Voorbeelden:
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 16 juni. De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen ten laatste op 31 augustus.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 1 september. De uitkeringsaanvraag moet ten laatste op 30 november toekomen op het werkloosheidsbureau.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 31 september. De uitkeringsaanvraag moet ook ten laatste op 30 november toekomen op het werkloosheidsbureau.
```

### rva-infoblad-e21-construction-economic p-c9607fbe840456fc2f8e159e (cited by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Welke formaliteiten moet u vervullen TIJDENS de periode van tijdelijke werkloosheid?
Voor zover nog van toepassing is, overhandig een nieuwe controlekaart aan de arbeiders voor het begin van elke maand (zie hierboven 'Maandelijkse afgifte van een controlekaart C3.2A-bouw aan de arbeiders');
Deel aan de RVA de eerste effectieve werkloosheidsdag mee van elke maand voor elke arbeider (zie hierboven 'Mededeling van de eerste effectieve werkloosheidsdag aan de RVA') ;
Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;
Als de contractuele arbeidsduur wijzigt (de factor Q of S), verricht u een ASR scenario 2 (zie hierboven Elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid en schorsing bedienden’).
Indien u een arbeider aanwerft wanneer er al een regeling van tijdelijke werkloosheid lopende is, moet u de arbeider op tijd informeren en, desgevallend, op tijd een nieuwe mededeling sturen naar de RVA;
In geval van stijging van het aantal werkloosheidsdagen of overgang van een regeling van gedeeltelijke arbeid naar volledige schorsing, moet u een nieuwe kennisgeving / mededeling doen aan alle partijen (behalve aan de ondernemingsraad);
Indien u een lopende regeling wil stopzetten, informeert u de arbeiders en het werkloosheidsbureau van de RVA daarvan en voert u gedurende minstens 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden opnieuw de volledige arbeidsregeling in.
De formaliteiten die nog niet werden uitgelegd worden hieronder nader besproken.
```

### rva-infoblad-e21-construction-economic p-196dc0018b5d52c865b674d1 (context by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Maandelijkse elektronische aangifte - ASR scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden'
```

### rva-infoblad-e21-construction-economic p-629c0ca711e62f962f1efa17 (context by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Welke dagen mag u niet opgeven als dagen tijdelijke werkloosheid?
U mag de arbeiders niet tijdelijk werkloos stellen op de volgende dagen:
wettelijke feestdagen (of de vervangingsdagen ervan) die gelegen zijn in een periode van tijdelijke werkloosheid. U moet loon betalen voor die dagen. Voor een aantal feestdagen (afhankelijk van het aantal dagen tijdelijke werkloosheid tijdens het betrokken kalenderjaar), geniet u een vermindering van sociale bijdragen;
dagen waarvoor u loon (bv. 7 dagen loon in geval van laattijdige mededeling zonder regularisatie) of gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten) moet betalen;
dagen waarop de arbeider normaal niet werkt (bv. zaterdag als dat de normale inactiviteitsdag is);
volledig verworven inhaalrustdagen waarop de arbeider recht heeft ingevolge arbeid op een zondag, een feestdag of het presteren van overuren. De arbeider moet eerst die dagen inhaalrust uitputten alvorens hij tijdelijk werkloos kan worden gesteld wegens economische oorzaken (artikel 51 bis van de wet op de arbeidsovereenkomsten). Dat geldt ook voor volledige inhaalrustdagen verworven ingevolge overschrijdingen van de arbeidsduur in het kader van de invoering van flexibele arbeidsregelingen.
De volgende inhaalrustdagen moeten niet eerst worden uitgeput:
inhaalrust die niet ten minste een volledige dag bedraagt;
inhaalrust – individueel of collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opgelet: u kan de arbeider slechts tijdelijk werkloos stellen voor een volledige arbeidsdag, d.w.z. voor het totaal aantal uren waarop hij normaal die dag zou hebben gewerkt. Zo is het bijvoorbeeld niet mogelijk een arbeider, die normaal 8 uur per dag werkt, voor 4 uur tijdelijk werkloos te stellen.
```

### rva-infoblad-e21-construction-economic p-ed711ae820276c04beac6130 (cited by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Hoeveel ASR scenario's 5 moet u verrichten?
U levert in principe slechts één formulier af of doet slechts één ASR per maand en per arbeider, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
```

### rva-infoblad-e21-construction-economic p-22baf4f3e276a11adec8eb5f (cited by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Wat moet de arbeider doen?
De arbeider houdt, ter informatie, de kopie bij van de ASR die u hem hebt overhandigd.
De arbeider moet enkel zijn controlekaart C3.2A-bouw indienen bij zijn uitbetalingsinstelling na het einde van de maand. De ASR scenario 5 wordt automatisch verstuurd naar de uitbetalingsinstelling van de arbeider.
```

### rva-infoblad-e21-construction-economic p-63c7ca546754f59b2ac35c1c (context by lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4)

```text
Wat moet u doen als er arbeiders worden aangeworven tijdens een lopende regeling van tijdelijke werkloosheid?
Als de voorafgaandelijke mededeling aan de RVA nominatief was, moet u de arbeider op tijd informeren en tijdig een nieuwe mededeling aan de RVA versturen.
Indien de mededeling niet nominatief was, dan geldt deze ook voor de nieuwe arbeiders in de afdeling waarvoor een regeling van tijdelijke werkloosheid lopende is en moet u geen nieuwe mededeling aan de RVA versturen. De arbeider moet evenwel binnen de vereiste termijn worden verwittigd (zie hierboven 'De kennisgeving van de voorziene werkloosheid aan de arbeiders').
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### rva-infosheet-e21-construction-economic-causes p-bee40374eae31705453c6eef (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Tijdelijke werkloosheid – bouwsector - werkgebrek op grond van economische oorzaken voor arbeiders
```

### rva-infosheet-e21-construction-economic-causes p-3ea5fb3808ad512fe6d6ee5b (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Inhoud van deze pagina
E21
Laatste update : 18.03.2025
Snelle toegang
```

### rva-infosheet-e21-construction-economic-causes p-69c96aa6378c10ec3c0517a3 (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Waarom dit infoblad?
Om u te informeren over de te volgen procedure indien u een regeling wil invoeren van tijdelijke werkloosheid wegens werkgebrek om economische redenen voor uw arbeiders in de bouwsector.
De uitgelegde procedure is in het bijzonder gebaseerd op:
het koninklijk besluit van 30.07.2010 tot vaststelling, voor de ondernemingen die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren, van de voorwaarden waaronder het gebrek aan werk wegens economische oorzaken de uitvoering van de arbeidsovereenkomst voor werklieden schorst;
```

### rva-infosheet-e21-construction-economic-causes p-e1e67b290fd183d736c0c1eb (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Controlekaart tijdelijke werkloosheid
```

### rva-infosheet-e21-construction-economic-causes p-c080ddadf45495fa2db3c1dd (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### rva-infosheet-e21-construction-economic-causes p-150d33eee4dc47899d586650 (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### rva-infosheet-e21-construction-economic-causes p-f40987513daa5e9d1e776667 (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)
```

### rva-infosheet-e21-construction-economic-causes p-dbe2804e413f498ec9b0fab9 (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Hoeveel controlekaarten C3.2A-bouw?
U mag per maand en per arbeider slechts ééncontrolekaart C3.2A-bouw afleveren, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
Indien een arbeider deeltijds voor u werkt en ook voor een andere werkgever in de bouwsector, dan zal hij ook een controlekaart C3.2A-bouw ontvangen van die andere werkgever.
```

### rva-infosheet-e21-construction-economic-causes p-e48db583d18f83720dde6e1a (cited by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Wat moet de arbeider doen met de controlekaart C3.2A-bouw?
De arbeider moet altijd in het bezit zijn van de controlekaart gedurende de hele maand en moet ze voorleggen aan een sociaal inspecteur wanneer deze erom verzoekt.
Vanaf de 1ste dag van de maand tot aan het einde van de maand moet de arbeider zijn controlekaart invullen conform de instructies op de kaart, zelfs als hij die maand nog niet tijdelijk werkloos werd gesteld. Zo moet hij alle arbeidsprestaties aanduiden (vóór de aanvang van het werk), ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door loon.
Aan het einde van de maand, indien de arbeider tijdelijk werkloos is gesteld, moet hij zijn controlekaart indienen bij zijn uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV). Is hij niet tijdelijk werkloos gesteld, dan mag hij de kaart weggooien.
```

### rva-infosheet-e21-construction-economic-causes p-12e451ef382f6607a0d0c658 (context by lk-d314cbe7-8df9-4606-bcd1-ac80bf777835)

```text
Wat als de arbeider zijn controlekaart C3.2A-bouw verliest?
In geval van verlies of diefstal van de kaart, moet u zelf aan de arbeider een niet-nominatieve kaart afleveren, geldend als duplicaat, na de RVA te hebben geïnformeerd. U vermeldt de datum van afgifte van de kaart, kruist vakje B aan, vermeldt de identiteit van de arbeider en de maand en faxt of verstuurt per e-mail een fotokopie van die ingevulde kaart naar het werkloosheidsbureau van de RVA, bevoegd voor de plaats van de exploitatiezetel, vooraleer u ze aflevert aan de arbeider. U kan die gegevens ook per fax, per e-mail of aangetekende brief aan de RVA mededelen. Duplicaten zijn slechts vergoedbaar indien de directeur van het werkloosheidsbureau daartoe toestemming verleent.
```

### unemployment-royal-decree-1991 p-38184e3c1e59d60eb11b386a (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 36sexies.[1 De werkzoekende van wie het recht op inschakelingsuitkeringen in toepassing van artikel 63 is vervallen, krijgt recht op beschermingsuitkeringen als hij ten laatste op het moment waarop het recht op inschakelingsuitkeringen vervalt, voldoet aan de volgende voorwaarden :
1° hij heeft een specifiek of aangepast begeleidingstraject gevolgd zoals vermeld in artikel 58, § 1, derde lid, 1° of 2°, met minstens een functionele balans, evenals acties, indien nodig intensieve acties, gericht op het verminderen van de impact van de factoren die de integratie op de arbeidsmarkt belemmeren of op het bevorderen van de socioprofessionele inschakeling;
2° hij werd in de loop of na afloop van het traject bedoeld in 1°, geïdentificeerd en erkend als niet-toeleidbare werkzoekende in de zin van artikel 27, 19°;
3° hij werkt op een positieve manier mee aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.
In afwijking van artikel 42, kan de werkzoekende bedoeld in het eerste lid na een onderbreking van de vergoeding opnieuw recht hebben op beschermingsuitkeringen als op het moment van de uitkeringsaanvraag de volgende voorwaarden zijn vervuld :
1° hij heeft in de periode van drie jaar vóór zijn uitkeringsaanvraag minstens één beschermingsuitkering gekregen;
2° hij voldoet opnieuw aan de voorwaarden in het eerste lid, 1° tot 3°;
3° hij werd niet eerder uitgesloten van het recht op beschermingsuitkeringen in toepassing van artikel 63bis, tweede lid, 2°.]1
----------
(1)<KB 2019-05-06/04, art. 2, 286; Inwerkingtreding : 01-07-2019>
Art. 36sexies_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 56, 273; Inwerkingtreding : 01-01-2018>
Art. 36sexies_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 28, 268; Inwerkingtreding : 01-07-2017>
Art. 36sexies_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2016-04-25/10, art. 34,1°, 252; Inwerkingtreding : 01-07-2016>
Art. 36sexies_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2018>
Onderafdeling 3. - Arbeids- en gelijkgestelde dagen.
```

### unemployment-royal-decree-1991 p-630609f8f0500581af69a94f (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 37.§ 1. (Voor de toepassing van [7 dit besluit]7 worden als arbeidsprestaties in aanmerking genomen de normale werkelijke arbeid en de meerprestaties zonder inhaalrust verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming waarvoor gelijktijdig :
) <KB 2001-06-10/60, art. 62, 097; Inwerkingtreding : 01-01-2003>
1° een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;
2° op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht.
[1 Als de loon- en arbeidstijdgegevens op globale wijze per kwartaal worden meegedeeld aan de dienst bevoegd voor de inning van de bijdragen voor sociale zekerheid, en als de ligging van de arbeidsprestaties en het ermee overeenstemmend loon binnen een kwartaal niet kan worden vastgesteld, worden de arbeidsprestaties en het ermee overeenstemmend loon die gelegen zijn in het kwartaal waarin een referteperiode aanvangt en/of waarin de referteperiode eindigt, geacht gelegen te zijn in de referteperiode.]1
[6 ...]6
Na advies van het beheerscomité bepaalt de Minister:
1° volgens welke regelen de arbeidsprestaties in arbeidsdagen worden omgezet;
2° onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon wordt geregulariseerd;
3° (onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon niet kan worden geregulariseerd ingevolge het in gebreke blijven van de gewezen werkgever;) <KB 2007-03-01/31, art. 1, 161; Inwerkingtreding : 01-01-2006>
4° onder welke voorwaarden de inhoudingen voor de sociale zekerheid geacht worden te zijn verricht;
5° onder welke voorwaarden de regularisaties van bijdragen voor de sociale zekerheid, die nodig zijn wegens der ontoereikendheid of het ontbreken van de verschuldigde bijdragen, in aanmerking kunnen worden genomen.
§ 2. [4 De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[5 § 2/1. [7 ...]7]5
§ 3. [3 Voor de toepassing van de vorige paragrafen wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan § 1, 1°.]3
§ 4. In afwijking van § 1 komen de arbeidsprestaties van een diamantbewerker niet in aanmerking indien zij verricht werden in een werkplaats die niet is aangenomen overeenkomstig het koninklijk besluit van 17 april 1970 betreffende de aanneming van de werkplaatsen van de diamantnijverheid.
----------
(1)<KB 2012-07-23/01, art. 2, 206; Inwerkingtreding : 01-11-2012>
(2)<KB 2014-02-07/08, art. 2, 224; Inwerkingtreding : 01-04-2014>
(3)<KB 2014-07-01/09, art. 4, 237; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-ad824186f22202cae0ad4d51 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(4)<KB 2016-09-11/03, art. 2, 255; Inwerkingtreding : 01-10-2016>
(5)<KB 2018-12-12/04, art. 1, 282; Inwerkingtreding : 01-01-2019>
(6)<KB 2022-07-30/10, art. 2, 305; Inwerkingtreding : 01-10-2022>
(7)<W 2025-07-18/06, art. 107, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-91ca336f898d1309dc37b3c6 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38.§ 1. [7 Voor de toepassing van dit besluit worden met arbeidsdagen gelijkgesteld:
1° de dagen wettelijke vakantie en de dagen vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, indien ze aanleiding hebben gegeven tot betaling van vakantiegeld, alsook de dagen gedekt door vakantiegeld gelegen in een periode van volledige werkloosheid;
2° de feest- of vervangingsdagen waarvoor door de werkgever een loon werd betaald;
3° de dagen van arbeidsongeschiktheid met gewaarborgd loon tweede week en de dagen van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomsten nr. 12bis of nr. 13bis;
4° de dagen inhaalrust;
5° de niet gepresteerde dagen gelegen in een arbeidsovereenkomst en waarvoor een loon werd uitbetaald dat in toepassing van artikel 37, § 1, ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik en waarop de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht;
6° de dagen waarvoor de werknemer een moederschapsuitkering geniet, de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de arbeidswet van 16 maart 1971 of de dagen in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
7° de dagen staking, de dagen lock-out en de dagen tijdelijke werkloosheid ingevolge staking of lock-out;
8° de dagen van uitoefening van de functie van rechter in sociale zaken;
9° de dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen;
10° de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), werd toegekend.
De met arbeidsdagen gelijkgestelde dagen worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.]7
§ 2. [4 De dagen waarop de werknemer niet in staat is geweest zijn arbeid in het buitenland te verrichten ten gevolge van een situatie bedoeld in § 1, komen slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[6 § 2/1. [7 ...]7]6
[3 § 3. [7 ...]7]3
----------
(1)<KB 2010-08-18/17, art. 1, 193; Inwerkingtreding : 08-05-2007>
(2)<KB 2012-10-24/03, art. 1, 208; Inwerkingtreding : 01-11-2012>
(3)<KB 2014-07-08/13, art. 2, 233; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-09-11/03, art. 3, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-145af015f50c2b846f46d071 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(5)<KB 2017-10-08/07, art. 3, 270; Inwerkingtreding : 16-11-2017>
(6)<KB 2018-12-12/04, art. 2, 282; Inwerkingtreding : 01-01-2019>
(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-66a1ec8a420b5b91584dcf33 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 40.
<Opgeheven bij W 2025-07-18/06, art. 110, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-a48d7b463b579f023ff88acf (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 41.[1 In afwijking van artikel 38, komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>
Afdeling 2. - Vrijstelling van wachttijd.
```

### unemployment-royal-decree-1991 p-a1ce8706e68be2c9c2d54e9d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf, lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 42.[1 De werknemer die opnieuw uitkeringen aanvraagt als volledig werkloze, is vrijgesteld van de wachttijd en kan opnieuw toegelaten worden tot het stelsel waarin hij laatst werd vergoed, indien hij een uitkeringsaanvraag verricht tijdens de periode waarin hij recht op uitkeringen heeft in toepassing van artikel 63, § 2, of artikel 114, in voorkomend geval verlengd in toepassing van artikel 63, § 3, of artikel 116, §§ 1 en 2.]1
----------
(1)<W 2025-07-18/06, art. 112, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-fc3a9502768c8b100693f879 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38bis.
<Opgeheven bij W 2025-07-18/06, art. 109, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Overgang naar een andere uitkering.
```

### unemployment-royal-decree-1991 p-73df3713619ef354e1a36938 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 107. (De deeltijdse werknemer met behoud van rechten, niet bedoeld in artikel 106, kan in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid.) <KB 1995-11-22/31, art. 35, 051; Inwerkingtreding : 01-01-1996>
Het aantal uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 6) / S
Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,25 zonder 0,75 te bereiken, wordt het resultaat naar 0,50 afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,75, wordt het resultaat naar de hogere eenheid afgerond.
```

### unemployment-royal-decree-1991 p-4b3fd2bdf70af1226cbb3f35 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108. De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid.
Het aantal halve uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 12) / S
De decimale breuk van het bekomen resultaat wordt hetzij naar de hogere, hetzij naar de lagere eenheid afgerond, naargelang zij al dan niet 0,50 bereikt.
```

### unemployment-royal-decree-1991 p-b411e7b8c53a3c70aa0db990 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108bis.
<Opgeheven bij W 2025-07-18/06, art. 166, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Bijzondere bepalingen.
```

### unemployment-ministerial-decree-1991 p-3654ebd1fdee8e8983b1961d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 6.[1 De lijst van diploma's en getuigschriften en attesten bedoeld in [2 artikel 36, § 1, eerste lid, 2°, c)]2 van het koninklijk besluit, is opgenomen als bijlage bij dit besluit.]1
----------
(1)<MB 2015-09-23/06, art. 1, 107; Inwerkingtreding : 01-09-2015>
(2)<W 2025-07-18/06, art. 193, 134; Inwerkingtreding : 01-03-2026>
HOOFDSTUK V. - Bepalingen ter uitvoering van artikel 37 van het koninklijk besluit, betreffende de toelaatbaaheidsvoorwaarden.
Afdeling I. - Berekening van arbeidsdagen en gelijkgestelde dagen.
Onderafdeling I. - Algemene regelen.
```

### unemployment-ministerial-decree-1991 p-da09357910d233b4492d5997 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 7. (Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht.
In de gevallen niet bedoeld in het eerste lid wordt voor een voltijdse tewerkstelling het aantal arbeidsdagen bekomen door toepassing van de volgende formule :
A/R x 6, waarbij
A overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit
R overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,
en waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden.
Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon. Het bekomen quotiënt wordt afgerond naar de hogere eenheid. Het aldus bekomen aantal dagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Wordt toepassing gemaakt van de bepaling van artikel 37, § 1, tweede lid, van het koninklijk besluit, dan mag het aantal dagen dat in rekening wordt gebracht voor het kwartaal waarin de referteperiode aanvangt, niet meer bedragen dan het aantal dagen berekend vanaf de dag waarop de referteperiode aanvangt tot de laatste dag van het betreffende kwartaal, met uitsluiting van de zondagen.) <MB 2003-01-10/34, art. 1, 061; Inwerkingtreding : 01-07-2006>
Voor de toepassing van dit artikel wordt onder arbeidsuren verstaan de uren waarmee rekening werd gehouden voor de berekening van de bijdragen voor de sociale zekerheid, sector werkloosheid.
(Lid 4 opgeheven) <MB 2001-06-14/34, art. 1, 053; Inwerkingtreding : 01-01-2001>
```

### unemployment-ministerial-decree-1991 p-8b6a0c31386ce5dd72746892 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 8. <MB 2003-01-10/34, art. 2, 061; Inwerkingtreding : 01-07-2006> Voor de vrijwillig deeltijdse werknemer wordt het aantal halve arbeidsdagen bekomen door het aantal dagen berekend overeenkomstig deze afdeling te vermenigvuldigen met twee. Het aldus bekomen aantal halve arbeidsdagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Onderafdeling II. - Bijzondere regelen.
```

### unemployment-royal-decree-1991 p-305e02c08e7859900753da55 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 114.[1 § 1. De volledig werkloze die in toepassing van artikel 30 of 33 wordt toegelaten tot het recht op uitkeringen, verwerft dit recht voor een periode van twaalf maanden, te rekenen van datum tot datum, vanaf de datum van de uitkeringsaanvraag. Deze periode van twaalf maanden wordt de eerste vergoedingsperiode genoemd.
Het recht op uitkeringen gedurende twaalf maanden wordt uitgebreid met één maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of, indien het gaat om een toelating in toepassing van artikel 33, 104 halve arbeidsdagen of gelijkgestelde dagen. Er wordt enkel rekening gehouden met het beroepsverleden dat verworven is op het ogenblik dat de werkloze wordt toegelaten tot het recht op uitkeringen in toepassing van artikel 30 of 33. De uitbreiding wordt bovendien beperkt tot maximaal twaalf maanden. De periode waarin het recht op uitkeringen met maximaal twaalf maanden wordt uitgebreid, wordt de tweede vergoedingsperiode genoemd.
Voor de uitbreiding van het recht op uitkeringen zoals bedoeld in het tweede lid, wordt bij het bepalen van het beroepsverleden geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen:
1° die in aanmerking werden genomen als de vereiste 312 arbeidsdagen of gelijkgestelde dagen voor een toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33;
2° die bij een eerdere toelating tot het recht op uitkeringen in toepassing van de artikelen 30 of 33 al in aanmerking werden genomen voor een uitbreiding van de periode van twaalf maanden. Er wordt meer bepaald geen rekening meer gehouden met een schijf van 104 volle of halve dagen beroepsverleden van zodra de werkloze tijdens de maand waarin het recht op uitbreiding op basis van die schijf van 104 dagen werd toegekend, minstens voor één dag uitkeringen heeft genoten of er tijdens die maand een gebeurtenis plaatsvond die niet in aanmerking kan worden genomen voor de toepassing van artikel 116, § 1;
3° die voor de toepassing van paragraaf 2 zoals van toepassing vóór de inwerkingtreding van deze bepaling, in aanmerking werden genomen als beroepsverleden dat aanleiding heeft gegeven tot een verlenging van de tweede vergoedingsperiode die effectief heeft geleid tot de toekenning van een voordeel;
4° die in aanmerking werden genomen als beroepsverleden dat werd gebruikt om de duur van de periode te bepalen bedoeld in artikel 212, § 1, tweede lid, van de programmawet van 18 juli 2025, die effectief heeft geleid tot de toekenning van een voordeel.
§ 2. In afwijking van paragraaf 1, wordt het recht op uitkeringen voor de volgende werknemers niet in de tijd beperkt:
1° de werknemer bedoeld in artikel 28, § 3;
2° de werknemer die, op het ogenblik van de uitkeringsaanvraag, waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden bewijst;
3° de werknemer die uitkeringen geniet in toepassing van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag;
4° de werknemer die in toepassing van artikel 4, tweede lid, van het koninklijk besluit van 21 september 2004 tot wijziging van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector en houdende diverse bepalingen, de uitkering geniet bedoeld in artikel 78, zoals van toepassing tot 30 juni 2004;
5° de werknemer aan wie het recht op de beschermingsuitkering als bedoeld in artikel 27, 20°, werd toegekend, binnen de voorwaarden voor het behoud van deze uitkering;
6° de werknemer die werd toegelaten tot het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, binnen de voorwaarden voor het behoud van deze uitkering;
7° de werknemer van wie het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, is afgelopen en die in toepassing van artikel 114bis aanspraak kan maken op een forfaitaire uitkering.
Voor de toepassing van het eerste lid, 2°, wordt de werknemer geacht een voldoende beroepsverleden te bewijzen wanneer hij minstens 31 jaar beroepsverleden bewijst, berekend overeenkomstig artikel 119, 3°.
Het vereiste aantal jaren beroepsverleden bedoeld in het eerste lid, 2°, en het tweede lid, wordt verhoogd tot:
1° 32 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2027;
2° 33 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2028;
3° 34 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2029;
```

### unemployment-royal-decree-1991 p-03dbadce8be447883e897db5 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
4° 35 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld vanaf 2030.
Eens vastgesteld dat het recht van de werknemer in toepassing van het eerste lid, 2°, niet in de tijd werd beperkt, blijft dat recht onbeperkt in de tijd toegekend, wanneer zijn toelaatbaarheid op een later tijdstip opnieuw zou worden vastgesteld, zelfs indien hij op dat latere tijdstip, in toepassing van het derde lid, niet meer aan de voorwaarden inzake het vereiste beroepsverleden zou voldoen.
§ 2/1. De werknemer die bij het verstrijken van de periode waarvoor het recht in toepassing van paragraaf 1, eventueel verlengd in toepassing van artikel 116, §§ 1, 2 en 3, werd toegekend, een opleiding volgt in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, waarvoor door de gewestelijke dienst voor arbeidsbemiddeling een vrijstelling wordt toegekend, behoudt het recht op uitkeringen voor de ononderbroken duur van deze opleiding, beperkt tot een periode die eindigt een jaar na afloop van de normale totale minimale duur van de opleiding en in ieder geval tot uiterlijk vijf jaar te rekenen vanaf het ogenblik waarop de opleiding werd aangevat. Dit voordeel kan slechts eenmalig worden toegekend gedurende de volledige beroepsloopbaan.
De vakantieperiodes vormen geen onderbreking voor de toepassing van het eerste lid.
De in het eerste lid bedoelde opleidingen worden vastgesteld door de minister, op voorstel van de bevoegde gewestelijke diensten voor arbeidsbemiddeling.
De maatregel ingevoerd door deze paragraaf zal worden geëvalueerd vóór 1 januari 2028.
§ 3. Gedurende de eerste vergoedingsperiode bedoeld in paragraaf 1, eerste lid, wordt het dagbedrag van de werkloosheidsuitkering van de volledig werkloze vastgesteld in functie van een percentage van het gemiddeld dagloon, de gezinscategorie waartoe de werkloze behoort, bedoeld in artikel 110, het toepasselijke grensbedrag, bedoeld in artikel 111, en de werkloosheidsduur.
Gedurende de eerste drie maanden van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 65 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A1.
Gedurende de maanden vier tot zes van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A2.
Gedurende de maanden zeven tot twaalf van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens B.
§ 4. Gedurende de tweede vergoedingsperiode, bedoeld in paragraaf 1, tweede lid, wordt het dagbedrag van de uitkering bepaald:
1° voor de werknemer die op het ogenblik van de uitkeringsaanvraag waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, een voldoende beroepsverleden bewijst in de zin van paragraaf 2, tweede en derde lid, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d);
2° voor de werknemer niet bedoeld in de bepaling onder 1°, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, e).
§ 5. In afwijking van de voorgaande paragrafen, bedraagt het dagbedrag van de werkloosheidsuitkering van de werknemer die geniet van de vrijstelling voorzien in artikel 90 [2 16,48 euro ]2.
§ 6. Het dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze wordt vastgesteld op:
1° 65 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2° 60 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden.
De in deze paragraaf bedoelde uitkering wordt vastgesteld rekening houdend met het in artikel 111 bedoelde grensbedrag C.
Voor de werknemer die de inkomensgarantie-uitkering geniet en tijdelijk werkloos wordt gesteld, is het dagbedrag van de werkloosheidsuitkering gelijk aan het bedrag van de referte-uitkering vastgesteld krachtens artikel 131bis, § 2bis, vijfde lid, gedeeld door 26.
§ 7. In afwijking van de vorige paragrafen, stemt het dagbedrag van de werkloosheidsuitkering voor de leerling overeen met het bedrag bepaald in artikel 124, eerste lid, voor de werknemer die jonger is dan 18 jaar, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst. Artikel 115 is niet van toepassing op deze bedragen.
```

### unemployment-royal-decree-1991 p-a6693f2deeef8759c1b2279f (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
§ 8. In afwijking van de paragrafen 3 en 4 wordt het dagbedrag van de werkloosheidsuitkering van de werknemer bedoeld in artikel 28, § 3, ongeacht de duur van de werkloosheid of de gezinscategorie waartoe de werknemer behoort, vastgesteld op 60 % van het gemiddeld dagloon, begrensd tot de in artikel 111 bepaalde loongrens C.
§ 9. De beslissing waarbij, in toepassing van paragraaf 1, het recht op werkloosheidsuitkeringen voor een in de tijd beperkte periode wordt toegekend, wordt voor de toepassing van artikel 146, vierde lid, 1°, niet beschouwd als een beslissing tot ontzegging, uitsluiting of schorsing van het recht op uitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>
(2)<W 2026-03-22/02, art. 9, 332; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-88b90f2f5689cc6d2c018766 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
(§ 5. De Minister bepaalt, na advies van het beheerscomité, wat verstaan wordt onder samenwonen, beroepsinkomen, vervangingsinkomen en pleegouders, en welke voorwaarden vervuld moeten zijn om als financieel ten laste te worden beschouwd.) <KB 1996-08-04/58, art. 4, 054; Inwerkingtreding : 01-09-1996>
De Minister kan, na advies van het beheerscomité, onder de voorwaarden en de modaliteiten die hij vaststelt, de bepaling van § 1, eerste lid, 6°, toepasselijk verklaren op de werknemer die recht heeft op een aanvullende vergoeding op grond van een collectieve arbeidsovereenkomst die, met betrekking tot de procedure en de aanvullende vergoeding, gelijkwaardige bepalingen voorziet als deze opgenomen in de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990.
[1 De Minister bepaalt na advies van het beheerscomité, hoe het dagbedrag van de werkloosheidsuitkering van de werknemer met gezinslast bedoeld in § 1, eerste lid, 1°, die niet langer vergoed wordt overeenkomstig de eerste vergoedingsperiode, wordt bepaald, indien de partner waarmee de werkloze samenwoont een inkomen geniet uit arbeid in loondienst en slechts na verloop van elke maand kan worden vastgesteld of het bedrag van dit inkomen het door de Minister vastgestelde grensbedrag al of niet overschrijdt.]1
----------
(1)<KB 2012-07-23/01, art. 17, 206; Inwerkingtreding : 01-11-2012>
```

### unemployment-royal-decree-1991 p-c7806dc2c2ce4e8daa6f9909 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 111.(Voor de toepassing van deze afdeling wordt onder gemiddeld dagloon begrepen, het gemiddeld dagloon zoals bedoeld in het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip " gemiddeld dagloon " wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht. Er wordt enkel rekening gehouden met bedragen of voordelen waarop inhoudingen voor de sociale zekerheid, sector werkloosheid, verschuldigd zijn.) <KB 2001-06-10/62, art. 1, 099; Inwerkingtreding : 01-01-2003>
[5 Het gemiddeld dagloon van de werknemer wordt in aanmerking genomen ten belope van één van de navermelde grensbedragen :
1° [10 grensbedrag A1, gelijk aan 92,3956 euro per dag;]10
[10 1° /1 grensbedrag A2, gelijk aan 86,8727 euro per dag;]10
2° grensbedrag B, gelijk aan [9 70,6721 euro]9 per dag;
3° grensbedrag C, gelijk aan [9 75,8270 euro]9 per dag;
4° grensbedrag AX, gelijk aan [9 65,2262 euro]9 per dag; dit grensbedrag geldt voor de berekening van de uitkering van de werknemer die jeugd- of seniorvakantie geniet;
5° [10 ...]10
6° grensbedrag AZ, gelijk aan [9 63,5679 euro]9 per dag; dit grensbedrag geldt voor de berekening van de uitkering van de werkloze die het stelsel van werkloosheid met bedrijfstoeslag of de aanvullende vergoeding van ontslagen bejaarde grensarbeiders geniet.]5
[2 De in het tweede lid vermelde bedragen worden gekoppeld aan de spilindex 103,14 geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113. Het vijfde cijfer na de komma wordt weggelaten en leidt tot een verhoging met één eenheid van het vorige cijfer indien het minstens 5 bereikt.]2
[3 ...]3
[1 Vijfde lid opgeheven.]1
----------
(1)<KB 2011-03-23/04, art. 1, 199; Inwerkingtreding : 01-03-2011. Overgangsbepaling : art. 7>
(2)<KB 2012-07-23/01, art. 18, 206; Inwerkingtreding : 01-11-2012>
(3)<KB 2013-01-22/02, art. 3, 212; Inwerkingtreding : 01-11-2012>
(4)<KB 2015-07-20/04, art. 1, 241; Inwerkingtreding : 01-07-2015>
(5)<KB 2017-09-03/06, art. 1, 265; Inwerkingtreding : 01-09-2017>
(6)<KB 2019-06-02/03, art. 1,1°-1,3°; 1,5°-1,6°, 290; Inwerkingtreding : 01-09-2019>
(7)<KB 2019-06-02/03, art. 1,4°, 290; Inwerkingtreding : 01-01-2020>
```

### unemployment-royal-decree-1991 p-48425f3c91e5634f2631bb8e (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
(8)<KB 2021-07-14/11, art. 1, 299; Inwerkingtreding : 01-07-2021>
(9)<KB 2023-01-29/02, art. 1, 313; Inwerkingtreding : 01-07-2023>
(10)<W 2025-07-18/06, art. 167, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-385c5f33b12d191bf8266be9 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Artikel 116 is niet van toepassing op de werknemer die de forfaitaire uitkering bedoeld in het eerste lid geniet.]1
----------
(1)<Ingevoegd bij KB 2022-07-30/10, art. 9, 305; Inwerkingtreding : 01-10-2022>
(2)<W 2025-07-18/06, art. 170, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-338b1c5e102fd08ea4b1ea9c (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 115.[1 § 1. Het minimum dagbedrag van de werkloosheidsuitkering wordt vastgesteld:
1° voor de werknemer met gezinslast:
a) gedurende de eerste zes maanden van de eerste vergoedingsperiode, op 43,11 euro;
b) gedurende de daaropvolgende maanden, op 39,19 euro;
2° voor de alleenwonende werknemer:
a) gedurende de eerste zes maanden van de eerste vergoedingsperiode, op 34,94 euro;
b) gedurende de daaropvolgende maanden, op 31,76 euro;
3° voor de samenwonende werknemer:
a) gedurende de eerste drie maanden van de eerste vergoedingsperiode, op 33,63 euro;
b) gedurende de maanden vier tot zes van de eerste vergoedingsperiode, op 31,04 euro;
c) gedurende de maanden zeven tot twaalf van de eerste vergoedingsperiode, op 28,22 euro;
d) gedurende de tweede vergoedingsperiode, op 23,39 euro, indien hij voldoet aan de voorwaarden van artikel 114, § 4, 1° ;
e) gedurende de tweede vergoedingsperiode, op 16,48 euro, indien hij niet voldoet aan de voorwaarden van artikel 114, § 4, 1°.
Wanneer twee samenwonende echtgenoten in de loop van een kalendermaand slechts beschikken over de in het eerste lid, 3°, e), bedoelde minimumuitkering, wordt het bedrag van deze minimumuitkering voor de bedoelde maand verhoogd met 3,12 euro.
§ 2. Het minimum dagbedrag van de werkloosheidsuitkering voor de werknemer die het stelsel van werkloosheid met bedrijfstoeslag of de aanvullende vergoeding van ontslagen bejaarde grensarbeiders geniet, wordt vastgesteld op:
1° 37,89 euro voor de werknemer met gezinslast;
2° 30,71 euro voor de alleenwonende werknemer;
3° 27,29 euro voor de samenwonende werknemer.
§ 3. Het minimum dagbedrag van de werkloosheidsuitkering van de volledig werkloze bedoeld in artikel 28, § 3, wordt, ongeacht zijn gezinssituatie, vastgesteld op het bedrag bedoeld in paragraaf 1, eerste lid, 1°, b).
§ 4. In afwijking van de vorige paragrafen, wordt het minimum dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze bedoeld in artikel 114, § 6, ongeacht zijn gezinssituatie, vastgesteld op:
```

### unemployment-royal-decree-1991 p-952ee0ac7d63fa7d6c270b7b (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
1° 38,72 euro indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2° 35,74 euro indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden.]1
----------
(1)<W 2025-07-18/06, art. 171, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-d017be4350202e079ff8c4a5 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 116.[1 § 1. De vergoedingsperiode bedoeld in artikel 114, § 1, loopt niet tijdens de duur van de volgende gebeurtenissen:
1° een werkhervatting als voltijdse werknemer;
2° een werkhervatting als deeltijdse werknemer met behoud van rechten waarvoor de inkomensgarantie-uitkering niet is toegekend;
3° een werkhervatting als vrijwillig deeltijdse werknemer die beantwoordt aan de voorwaarden van artikel 33, 1°, voor zover de werknemer tijdens deze tewerkstelling geen uitkeringen werden toegekend;
4° de arbeidsdagen bedoeld in artikel 37 die niet gelegen zijn in een onder 1°, 2° en 3° bedoelde tewerkstelling en waarvoor geen aanvullende uitkering werd toegekend;
5° de periode waarin de werknemer een moederschapsuitkering geniet en de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de arbeidswet van 16 maart 1971 of de periode in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
6° voor zover de ononderbroken duur van de gebeurtenis ten minste drie maanden bedraagt en voor zover voor die periode geen uitkeringen werden toegekend: de uitoefening van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt.
Voor de toepassing van het eerste lid, 1°, 2° en 3°, wordt evenwel geen rekening gehouden met de in deze periode gelegen dagen die niet als gelijkgestelde dagen in aanmerking kunnen worden genomen.
§ 2. De duur van het recht op uitkeringen, bedoeld in artikel 114, § 1, wordt verlengd met de periodes waarvoor de werknemer een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten of krachtens een andere regeling inzake sociale zekerheid een prestatie wegens een arbeidsongeschiktheid of een invaliditeit heeft genoten.
Voor de toepassing van het eerste lid wordt evenwel geen rekening gehouden met:
1° de periodes bedoeld in paragraaf 1, eerste lid, 5° ;
2° de periodes waarin de werknemer tegelijkertijd een werkloosheidsuitkering heeft genoten.
Het voordeel dat toegekend werd gedurende de in het eerste lid bedoelde periodes heeft geen invloed op de vaststelling van de toepasselijke vergoedingsperiodes en fases, die doorlopen tijdens die in het eerste lid bedoelde periodes.
§ 3. De werknemer, die bij het verstrijken van de periode van het recht op werkloosheidsuitkeringen, bedoeld in artikel 114, § 1, in voorkomend geval verlengd in toepassing van de paragrafen 1 en 2, een inkomensgarantie-uitkering geniet als deeltijdse werknemer met behoud van rechten, waarbij de referte-uitkering bedoeld in artikel 131bis, § 2bis, een werkloosheidsuitkering betreft, kan het recht op uitkeringen behouden tot aan het einde van de ononderbroken periode van deeltijdse tewerkstelling met behoud van rechten op voorwaarde dat de deeltijdse arbeidsregeling gedurende de volledige ononderbroken periode van de tewerkstelling normaal gemiddeld per week ten minste 19 uur bedraagt of ten minste de helft bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de maatpersoon.
Indien deze werknemer geen recht op een uitbreiding van zijn recht heeft in toepassing van artikel 114, § 1, tweede lid, wordt zijn inkomensgarantie-uitkering berekend op basis van de referte-uitkering bedoeld in artikel 131bis, § 2bis, die wordt vastgesteld op het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, e).
De paragrafen 1 en 2 zijn niet van toepassing tijdens de periode waarin de werknemer overeenkomstig het eerste lid het recht op de inkomensgarantie-uitkering behoudt.
Het aantal arbeids- en gelijkgestelde dagen dat in aanmerking wordt genomen als gevolg van een deeltijdse tewerkstelling waarvoor de werknemer zijn recht op de inkomensgarantie-uitkering behoudt in toepassing van het eerste lid, wordt geacht bereikt te zijn de dag volgend op het einde van deze tewerkstelling.
Indien deze werknemer het werk hervat als deeltijdse werknemer in dezelfde onderneming of in de groep waartoe de onderneming behoort, binnen een periode van 12 maanden te rekenen vanaf het einde van de vorige tewerkstelling, wordt zijn inkomensgarantie-uitkering berekend op basis van de referte-uitkering bedoeld in artikel 131bis, § 2bis, die wordt vastgesteld op het bedrag bedoeld in artikel 114, § 4.
§ 4. In geval de werknemer, na een onderbreking van het recht op uitkeringen als bedoeld in artikel 138, eerste lid, 3°, bij een uitkeringsaanvraag als volledig werkloze voor alle dagen van de week voldoet aan de toelaatbaarheidsvoorwaarden van artikel 30 of 33, wordt geen toepassing gemaakt van de paragrafen 1 en 2 en wordt de werknemer opnieuw tot het recht op uitkeringen toegelaten voor een periode als bepaald in artikel 114, §§ 1 en 2.
Het eerste lid is niet van toepassing wanneer de werknemer het werk hervat als deeltijdse werknemer in dezelfde onderneming of in de groep waartoe de onderneming behoort, indien de werkhervatting plaats vindt binnen een periode van 12 maanden te rekenen vanaf de datum waarop hij opnieuw aan de toelaatbaarheidsvoorwaarden van artikel 30 of 33 zou hebben voldaan. In dat geval blijft paragraaf 1 van toepassing.]1
```

### unemployment-royal-decree-1991 p-cc1579940108b1871925fa79 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 114bis.[1 De werknemer van wie het recht op de toepassing van hoofdstuk XII afgelopen is op grond van artikel 184, § 1, eerste lid, 1° tot 3°, heeft recht op een forfaitaire werkloosheidsuitkering als hij voldoet aan de volgende, cumulatieve voorwaarden:
1° hij heeft ten minste één kunstwerkuitkering ontvangen in de laatste toepassingsperiode;
2° hij dient bij een uitbetalingsinstelling een uitkeringsaanvraag conform artikel 133 in waarin hij uitdrukkelijk vraagt om die forfaitaire werkloosheidsuitkering te ontvangen;
3° de aanvraag bedoeld in 2° moet aankomen bij het werkloosheidsbureau binnen een termijn van 12 maanden die ingaat op de dag volgend op de dag waarop het recht op de toepassing van hoofdstuk XII is afgelopen op grond van artikel 184, § 1, eerste lid, 1° tot 3°.
De voormelde termijn van 12 maanden wordt verlengd met het aantal dagen dat begrepen is in de periode van:
1° arbeidsongeschiktheid die aanleiding heeft gegeven tot de betaling van een vergoeding in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, of van een vergoeding van de schade die voortvloeit uit arbeidsongevallen, ongevallen op de weg van en naar het werk en beroepsziekten, als de ononderbroken duur ervan ten minste drie maanden bedraagt;
2° dekking door moederschapsuitkeringen en uitkeringen toegekend in het kader van het adoptie- en vaderschapsverlof.
Het bedrag van de forfaitaire uitkering bedoeld in het eerste lid stemt overeen met dat van de uitkering bedoeld in [2 artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, e)]2.
De forfaitaire uitkering bedoeld in het eerste lid wordt voor de toepassing van [2 artikel]2 97 niet gelijkgesteld met werkloosheidsuitkeringen.".
```

### unemployment-royal-decree-1991 p-57916093eae115780a5115b5 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 117.
<Opgeheven bij W 2025-07-18/06, art. 173, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-812e7d89a3f267fa8b08755e (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 118.§ 1. [3 In geval van volledige werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen, behouden als berekeningsbasis voor de werkloosheidsuitkering gedurende de gehele duur van de in artikel 114, §§ 1 en 2, voorziene periode waarvoor het recht op uitkeringen wordt verworven.
Deze berekeningsbasis wordt evenwel herzien wanneer de werknemer bij een nieuwe uitkeringsaanvraag in toepassing van artikel 138, eerste lid, 3°, opnieuw tot het recht op uitkeringen wordt toegelaten in toepassing van artikel 30 of 33.]3
Het voorgaande lid is evenwel niet van toepassing wanneer de werknemer een nieuwe uitkeringsaanvraag indient na een periode van onderbreking van de werkloosheid:
1° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
2° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
3° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
(4° tijdens dewelke hij de hoedanigheid had van deeltijdse werknemer met behoud van rechten.) <KB 1993-05-25/30, art. 14, 021; Inwerkingtreding : 01-03-1993>
(5° indien het een werknemer betreft die het werk heeft hervat na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, en voor zover het loon dat voorheen als berekeningsbasis gold, hoger is dan het laatste loon.) <KB 2000-07-09/32, art. 3, 090; Inwerkingtreding : 01-07-2000>
6° [3 ...]3
§ 2. In afwijking van § 1 wordt de berekeningsbasis bovendien herzien:
1° (voor de werknemer bedoeld in artikel 28, § 3, bij elke wijziging van de conventionele loonschaal die op hem van toepassing is en telkens hij onder de toepassing van een andere loonschaal valt;) <KB 2009-01-11/36, art. 5, 178; Inwerkingtreding : 01-01-2009>
2° voor de werknemer waarvoor de bijdragen voor de sociale zekerheid, sector werkloosheid, ingehouden worden op een forfaitair dagloon, ter gelegenheid van elke uitkeringsaanvraag volgend op een werkhervatting gedurende ten minste vier weken.
§ 3. (In geval van tijdelijke werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de tijdelijke werkloosheid in aanmerking werd genomen behouden als berekeningsbasis voor latere periodes van tijdelijke werkloosheid.
[2 Het bedrag wordt evenwel herzien indien de tijdelijk werkloze overeenkomstig artikel 133, § 1, 4°, een uitkeringsaanvraag moet indienen.]2
Het voorgaande lid is evenwel niet van toepassing wanneer navermelde voorwaarden gelijktijdig vervuld zijn :
1° het betreft een werknemer die het werk heeft hervat na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting;
2° het loon dat voorheen als berekeningsbasis gold, is hoger dan het laatste loon;
3° het betreft geen uitkeringsaanvraag volgend op een vrijwillige vermindering van de wekelijkse arbeidsduur.) <KB 2006-09-24/46, art. 1, 157; Inwerkingtreding : 01-10-2006>
----------
(1)<KB 2016-09-11/03, art. 7, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-cdc7f3fe174462c882a20fe2 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
(2)<KB 2017-06-14/11, art. 1, 263; Inwerkingtreding : 01-01-2018>
(3)<W 2025-07-18/06, art. 174, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-76a8d427dfa981d23dab5dbe (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 112. Voor de toepassing van deze afdeling worden de maanden van datum tot datum berekend.
```

### unemployment-royal-decree-1991 p-9d91d213d99ae2c6d64ed6fe (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Art. 113.(§ 1. [1 De bedragen van de uitkeringen vermeld in de onderhavige afdeling en de bedragen bedoeld in [3 de artikelen 131bis, § 2bis, 131ter en 131septies/1 en in hoofdstuk XII]3 zijn gekoppeld aan de spilindex 103,14 geldend op 1 juni 1999 (basis 1996 = 100).]1 Deze bedragen worden verhoogd of verminderd overeenkomstig artikel 4 van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen,aan het indexcijfer van de consumptieprijzen worden gekoppeld. De verhoging of de vermindering wordt toegepast vanaf de dag bepaald in artikel 6, 3°, van voornoemde wet.
Het nieuwe bedrag wordt bekomen door het basisbedrag te vermenigvuldigen met een multiplicator gelijk aan 1,0200n, waarbij n overeenstemt met de rang van de bereikte spilindex, zonder dat een intermediaire afronding geschiedt. De spilindex volgend op deze vermeld in het eerste lid wordt als rang 1 beschouwd. De multiplicator wordt uitgerukt in eenheden, gevolgd door 4 cijfers. Het vijfde cijfer na de komma wordt weggelaten en leidt tot een verhoging met één eenheid van het vorige cijfer indien het minstens 5 bereikt.
§ 2. Wanneer het overeenkomstig § 1 berekende dagbedrag van de uitkering of halve uitkering, een gedeelte van een cent bevat, wordt het tot de hogere of lagere cent afgerond naargelang het gedeelte al dan niet 0,5 bereikt.) <KB 2000-07-20/65, art. 13, 094; Inwerkingtreding : 01-01-2002>
----------
(1)<KB 2010-04-19/04, art. 1, 190; Inwerkingtreding : 01-05-2010>
(2)<KB 2022-07-30/10, art. 8, 305; Inwerkingtreding : 01-10-2022>
(3)<W 2025-07-18/06, art. 168, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 2. - Bedrag van de werkloosheidsuitkering.
```

### rva-infoblad-e29-construction-bad-weather p-3885de1362b61c73ddb90346 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Recht op uitkeringen als tijdelijk werkloze
Werknemers die tijdelijk werkloos worden gesteld, zijn vrijgesteld van wachttijd. Dat betekent dat ze onmiddellijk recht hebben op uitkeringen zonder dat ze een bepaald aantal arbeidsdagen in loondienst of daarmee gelijkgestelde dagen hoeven te bewijzen. De gewone vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o.a. arbeidsgeschiktheid en de voorwaarden om een nevenactiviteit uit te oefenen).
```

### rva-infoblad-e29-construction-bad-weather p-245f33a0fb74531f9c007ba6 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Bedrag van de uitkering
In geval van tijdelijke werkloosheid (behalve voor tijdelijke werkloosheid wegens overmacht) krijgen de werknemers een bedrag dat gelijk is aan 60% van hun begrensd gemiddeld loon.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Leerlingen bedoeld in artikel 1bis van het KB van 28.11.1969 ontvangen een forfaitair bedrag.
Meer informatie over het bedrag van de uitkering tijdelijke werkloosheid en het recht op een supplement vindt u in infoblad T66.
```

### rva-infoblad-e29-construction-bad-weather p-13bf89e0d0ddb8795ff4267a (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Geen geldige schorsing
Bij een ongeldige schorsing bent u verplicht het normale loon te betalen voor de dagen waarop de arbeidsovereenkomst niet geldig is geschorst.
U moet in dat geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Die werkwijze is van toepassing op de ten onrechte betaalde uitkeringen voor de periode sinds 01.07.2022.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-d0fca17e46a8bd6893b0ead5 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Contenu de cette page
T66
Dernière mise à jour : 1.09.2026
```

### rva-temporary-unemployment-wage-ceiling-t66 p-a42cb8f40f594f94bb255e67 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Sur la base de quelle rémunération votre allocation est-elle calculée ?
Si vous êtes travailleur à temps plein, travailleur à temps partiel assimilé à un temps plein ou travailleur à temps partiel volontaire, il est tenu compte de la dernière rémunération perçue durant le cycle de travail en cours. La rémunération qui est prise en considération est toutefois plafonnée : il est tenu compte d’un montant de 3571,18 € au maximum par mois (montant indexé au 01.09.2026).
Si vous gagnez plus, votre allocation sera calculée sur la base de cette rémunération plafonnée.
Si, au moment de la reprise de travail, vous étiez âgé de 45 ans au moins, vous pouvez choisir l'allocation la plus avantageuse (calculée sur la base de la rémunération du cycle de travail en cours ou sur la base de la dernière rémunération à temps plein perçue).
Si vous êtes travailleur à temps partiel avec maintien des droits (avec ou sans allocation complémentaire), il est tenu compte de la dernière rémunération à temps plein que vous perceviez avant de commencer à travailler à temps partiel.
Aussi longtemps que vous restez occupé auprès du même employeur, le montant de votre allocation reste en principe maintenu.
Le montant de votre allocation est toutefois revu si vous :
changez d'employeur;
êtes à nouveau en chômage temporaire et que vous n'avez pas été mis en chômage temporaire plus de 36 mois;
êtes à nouveau chômeur temporaire après un changement de votre durée de travail contractuelle (p.ex. si vous travaillez moins d’heures ou si vous prenez une interruption de carrière ou un crédit-temps);
souhaitez percevoir une allocation plus élevée parce que vous avez obtenu une augmentation salariale chez votre employeur actuel.
Si vous vous trouvez dans les 2 premières situations, vous devez introduire une nouvelle demande d’allocations (pour plus d’informations, lisez la feuille info « Avez-vous droit aux allocations de chômage temporaire ? » n° T32).
Si vous vous trouvez dans les 2 dernières situations, la demande d’allocation est alors introduite d’office par votre organisme de paiement (le syndicat ou la Caisse auxiliaire de paiement des allocations de chômage) et vous ne devez pas vous-même introduire de demande d’allocations.
Dans la dernière situation, votre organisme de paiement vérifiera d’office si vous pouvez prétendre à une allocation plus élevée le premier jour de chômage temporaire qui survient entre le 1er octobre d’une année et le 30 septembre de l’année suivante.
Si vous êtes un apprenti visé à l’article 1bis de l’AR du 28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs (notamment, un apprenti avec un contrat d’alternance en Communauté française et un contrat de formation en alternance en Communauté flamande), le montant de votre allocation est forfaitaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### rva-temporary-unemployment-amounts p-d75d86872dc8a23300fe5ee7 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Tijdelijke werkloosheid (brutobedragen)
```

### rva-temporary-unemployment-amounts p-00019d76a3ae26aff251f2b4 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Online diensten
Interactieve statistieken RVA Belgisch Staatsblad Bestelling van brochures
65% overmacht 60% andere
dag dag
MIN MAX MIN MAX
samenwonende met gezinslast 70,14 89,06 64,74 82,33
alleenwonende 70,14 89,06 64,74 82,33
samenwonende 70,14 89,06 64,74 82,33
Bedragen geldig vanaf 01.09.2026
De RVA
Over de RVA
De RVA en de maatschappij
Partners
Overheidsopdrachten
Pers
International
Woordenlijst
Klokkenluiders
Snelle toegang
Hervorming van de werkloosheidsreglementering
```

### rva-temporary-unemployment-amounts p-7518340920dceadfa8762f88 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
BreakAtWork
RVATech
Online diensten
Interactieve statistieken
Jaarverslag RVA
Opgelet voor phishing!
FSO
Het Fonds werd opgericht binnen de RVA, die het Fonds voorziet van diensten, personeel, materieel en faciliteiten.
Ga naar de website van het FSO
Voorwaarden voor het hergebruik
Toegankelijkheidsverklaring
Cookiebeleid
Privacyverklaring
© 2026 RVA
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-infosheet-e21-construction-economic-causes p-15646291b41d4a0fc3a6de8c (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### rva-infosheet-e21-construction-economic-causes p-59f30736457c4763b6ec06b2 (cited by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infosheet-e21-construction-economic-causes p-db7d292a144e1add7e25e15b (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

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

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-66f54174e6fbd204d08b33ed (context by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2)

```text
Heeft u recht op een supplement bovenop uw uitkering?
Een supplement voorzien in artikel 51, §8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, voor de arbeiders;
een supplement voorzien in artikel 77/4, §7 van de wet van 03juli 1978 betreffende de arbeidsovereenkomsten, voor de bedienden.
Als u arbeider bent en tijdelijk werkloos wordt gesteld wegens technische stoornis, slecht weer of werkgebrek wegens economische oorzaken, heeft u recht op een supplement bovenop uw werkloosheidsuitkering voor elke dag van tijdelijke werkloosheid.
​Het minimumbedrag van het supplement bedraagt € 2 per werkloosheidsdag.
Als u bediende bent en tijdelijk werkloos wordt gesteld om economische redenen, heeft u recht op een supplement bovenop uw werkloosheidsuitkeringen voor elke dag van tijdelijke werkloosheid.
Het bedrag van het supplement wordt in de cao vastgelegd of in het ondernemingsplan dat een invoering van een stelsel van tijdelijke werkloosheid wegens werkgebrek om economische redenen voorziet voor bedienden.
Het minimumbedrag van het supplement bedraagt € 5 per werkloosheidsdag.
De Commissie ondernemingsplannen kan een afwijking toestaan op het minimumbedrag van € 5, maar dat kan niet minder bedragen dan € 2 per dag.
Uw werkgever moet dat supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een fonds voor bestaanszekerheid.
Daarnaast voorziet artikel 29 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten dat u vanaf 1 januari 2024 (*) recht heeft op een bijkomende toeslag van 5 euro per dag (niet-geïndexeerd bedrag) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering (bovenop het wettelijk supplement voorzien in artikel 51, §8 en artikel 77/4, §4 van de wet betreffende de arbeidsovereenkomsten).
Die toeslag compenseert het feit dat het bedrag van de tijdelijke werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) vanaf 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
Het basisbedrag van € 5 is gekoppeld aan de spilindex van kracht op 1 januari 2024.
U heeft recht op deze toeslag voor alle vormen van tijdelijke werkloosheid, behalve tijdelijke werkloosheid wegens overmacht.
Indien uw bruto maandloon niet hoger is dan 4.000 euro niet-geïndexeerd basisbedrag), heeft u recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;
Indien uw bruto maandloon hoger is dan 4.000 euro niet-geïndexeerd basisbedrag), heeft u recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Uw werkgever moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
(*) Uitzondering: uw werkgever moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor u een supplement ontvangt dat ten minste gelijk is aan de bijkomende toeslag.
Meer informatie over de geïndexeerde bedragen vindt u op de website van de FOD WASO.
```

### unemployment-royal-decree-1991 p-c9faba6655ada2982482704f (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
2° de werknemer die de integratieuitkering geniet bedoeld in artikel 131quater en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij, op het tijdstip van de indiensttreding, uitkeringen geniet als vrijwillig deeltijdse werknemer;
3° de werknemer die de herinschakelingsuitkering geniet bedoeld in artikel 131quinquies en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij op het tijdstip van de indiensttreding uitkeringen geniet als vrijwillig deeltijdse werknemer;
4° (opgeheven) <KB 2001-12-19/39, art. 19, 104; Inwerkingtreding : 01-01-2002, met beperkingen>
§ 4. (Wordt geacht een vrijwillig deeltijdse werknemer te zijn de werknemer die geen voltijdse werknemer is in de zin van artikel 28 en niet voldoet aan de voorwaarden van de (§§ 2 of 2bis) van onderhavig artikel. <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
§ 5. (De werknemer die in toepassing van § 2 of § 2bis de hoedanigheid heeft bekomen van deeltijdse werknemer met behoud van rechten wordt voor de toepassing van artikel 42 geacht een uitkering te hebben genoten de dag dat hij in deze deeltijdse arbeidsregeling getreden is.) <KB 1995-04-07/75, art. 1, 050; Inwerkingtreding : 18-05-1995>
----------
(1)<KB 2014-07-08/13, art. 1, 233; Inwerkingtreding : 01-01-2015>
(2)<W 2025-07-18/06, art. 97, 329; Inwerkingtreding : 01-03-2026>
(3)<W 2026-05-18/10, art. 6, 333; Inwerkingtreding : 01-03-2026>
HOOFDSTUK II. - Toelaatbaarheidsvoorwaarden.
Afdeling 1. - Wachttijd.
Onderafdeling 1. - Arbeid in loondienst.
```

### unemployment-royal-decree-1991 p-1b00c3cf5b71c9cf9f27a4af (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 30.[1 Om toegelaten te worden tot het recht op werkloosheidsuitkeringen moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat.
Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan.
De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:
1° waarvoor de werknemer een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten of krachtens een andere regeling inzake sociale zekerheid, een prestatie wegens een arbeidsongeschiktheid of een invaliditeit heeft genoten. De dagen bedoeld in artikel 38, § 1, eerste lid, 6°, verlengen de referteperiode evenwel niet;
2° van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt, voor zover voor die periode geen uitkeringen werden toegekend en voor zover de in deze periode gelegen dagen niet als arbeidsdagen of gelijkgestelde dagen in aanmerking kunnen worden genomen. Die verlenging mag niet meer dan vijftien jaar bedragen;
3° waarvoor aan de werknemer die zijn beroepsloopbaan onderbreekt of zijn arbeidsprestaties vermindert het genot van onderbrekingsuitkeringen werd toegekend;
4° van voorlopige hechtenis of vrijheidsberoving tijdens een periode van tewerkstelling of tijdens een periode van volledige werkloosheid.]1
----------
(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-874426532a6b1fafebd749d5 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 31.
<Opgeheven bij W 2025-07-18/06, art. 99, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-61fcc159e358d4a319ffbb44 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 32.
<Opgeheven bij W 2025-07-18/06, art. 100, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-c734ecdb86d005566dd7348b (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 33.<KB 1995-11-22/31, art. 4, 051; Inwerkingtreding : 01-01-1996> Om toegelaten te worden tot het recht op werkloosheidsuitkeringen moet de vrijwillig deeltijdse werknemer aan de volgende voorwaarden voldoen :
1° tewerkgesteld zijn geweest in een deeltijdse arbeidsregeling die normaal gemiddeld per week ten minste 12 uren bedraagt of ten minste één derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de (maatpersoon). Voor de vaststelling van de wekelijkse arbeidsduur wordt rekening gehouden met de recentste periode van ten minste vier weken tijdens dewelke de werknemer in dienst was bij eenzelfde werkgever als vrijwillig deeltijdse werknemer; de wekelijkse arbeidsduur wordt berekend op grond van het aantal uren gelegen in de hele periode van deze tewerkstelling, zonder evenwel rekening te houden met de periode voorafgaand aan de laatste twaalf maanden; <KB 20014-06-10/60, art. 60, 097; Inwerkingtreding : 01-01-2003>
2° een wachttijd doorlopen hebben van evenveel halve arbeidsdagen als het aantal arbeidsdagen bepaald [1 in artikel 30]1 [1 ...]1.
[1 Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan.]1
----------
(1)<W 2025-07-18/06, art. 101, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-786cafd17b9a85fb46bc64f8 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 34. (opgeheven) <KB 2003-04-08/47, art. 4, 128; Inwerkingtreding : 01-04-2003>
Onderafdeling 2. - (Studies, leertijd, opleiding en jeugd- en seniorvakantie) <KB 2007-01-24/32, art. 1, 160; Inwerkingtreding : 01-01-2007>
```

### programme-act-2025-07-18 p-30cb69966f4b709c4988641b (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 206. In artikel 92, § 2, van hetzelfde ministerieel besluit, laatstelijk gewijzigd bij ministerieel besluit van 20 juni 2024, wordt het vierde lid opgeheven.
Afdeling 4. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### programme-act-2025-07-18 p-ebe24ebf3805e4c83facc77c (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 211. De werknemer die vrijgesteld is in toepassing van artikel 89, 89/1 of 94bis van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze vrijstelling, binnen de perken van de artikelen 209, 210 en 212.
```

### programme-act-2025-07-18 p-e0248fbfe8e85f927a8679e2 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e; excerpt; retrieve the complete passage with source.passages)

```text
Art. 212.§ 1. De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030.
De duur van het recht op uitkeringen voor de werknemers bedoeld in het eerste lid, wordt in functie van de vergoedingsperiode bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, beperkt tot:
1° 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode en bovendien minstens vijf jaar beroepsverleden heeft;
2° 12 maanden, verhoogd met een maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of 104 halve arbeidsdagen of gelijkgestelde dagen indien het gaat om een toelating in toepassing van artikel 33 van het voormelde koninklijk besluit van 25 november 1991, met een maximum van in totaal 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode, maar geen vijf jaar beroepsverleden heeft;
3° 12 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de tweede vergoedingsperiode;
4° 9 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minder dan 2.496 volle of halve uitkeringen heeft ontvangen in toepassing van artikel 100 of 103 van het voormelde koninklijk besluit van 25 november 1991;
5° 8 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minstens 2.496, maar minder dan 6.240 volle of halve uitkeringen he
[... 4075 characters after]
```

### programme-act-2025-07-18 p-13b57b28b333082b4f6a0453 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
§ 2. In afwijking van paragraaf 1, behoudt de werknemer die op 30 juni 2025 de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden heeft, bepaald overeenkomstig artikel 214, het recht op uitkeringen, zonder dat de beperking in de tijd bedoeld in artikel 114, § 1, van het voormelde koninklijk besluit van 25 november 1991 vanaf 1 maart 2026 van toepassing is.
Voor de toepassing van het eerste lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit.
De werknemer bedoeld in deze paragraaf heeft recht op het volgende dagbedrag:
1° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de eerste vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende de rest van die periode, zoals bepaald op basis van de artikelen 114 en 116, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, het bedrag in functie van de fase van de eerste vergoedingsperiode waarin de werknemer zich bevindt;
b) daarna, gedurende een periode gelijk aan het verschil tussen 24 maanden en het gedeelte van de eerste vergoedingsperiode dat gelegen is na 30 juni 2025 of, indien van toepassing, na de datum bedoeld in het tweede lid, het bedrag dat overeenstemt met de eerste fase van de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
c) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
2° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende 12 maanden, het bedrag dat overeenstemt met de fase van de tweede vergoedingsperiode waarin de werknemer zich bevindt op 30 juni 2025;
b) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
3° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de derde vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) tot 28 februari 2026: het bedrag bedoeld in artikel 114, § 3, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
b) vanaf 1 maart 2026: het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026.
Voor de toepassing van het derde lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit van 25 november 1991.
Tijdens de periode waarvoor de werknemer bedoeld in deze paragraaf het recht op uitkeringen behouden, wordt het bedrag van de uitkering verder bepaald in toepassing van artikel 114, §§ 1, 2, 3, 4, 5, 5bis en 7, artikel 116, §§ 2 en 4, en artikel 118, §§ 1 en 2, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
§ 3. De bepalingen van paragraaf 2 zijn van toepassing op de werknemer die een voldoende beroepsverleden bewijst, zonder de leeftijd van 55 jaar te hebben bereikt.
Zijn recht op uitkeringen wordt evenwel beperkt in toepassing van paragraaf 1.
§ 4. De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult.
(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025, in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit uit de nieuwe algemene regeling waarin artikel 169 van dezelfde wet voorziet vernietigd)
```

### programme-act-2025-07-18 p-6345d95e8a5b729bbece2fc0 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 213. De werknemer die de anciënniteitstoeslag geniet bedoeld in artikel 126 het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze toeslag nog tot uiterlijk 30 juni 2026, doch in ieder geval beperkt tot de periode bedoeld in artikel 212.
In afwijking van het eerste lid, behoudt de werknemer de toeslag zonder beperking indien hij een beroepsverleden van 30 jaar bewijst, berekend volgens de regels voorzien in artikel 214.
```

### constitutional-court-2026-096 p-d6870d87509b4feb0a693587 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
opleiding die zij vóór 1 januari 2026 zijn begonnen.
B.76. Artikel 216, § 1, van de wet van 18 juli 2025 bepaalt dat de werknemers die, op de
datum waarop hun recht op uitkeringen wordt beëindigd, een opleiding volgen ter
voorbereiding op de uitoefening van een knelpuntberoep die werd aangevat vóór 1 januari 2026
ECLI:BE:GHCC:2026:ARR.096
55
en waarvoor zij een vrijstelling hebben verkregen, hun recht op uitkeringen behouden tijdens
de volledige duur van die opleiding, maar tot ten laatste 30 juni 2030.
Zodoende behandelt het voormelde artikel 216, § 1, de werknemers die, op 1 januari 2026,
een opleiding volgen ter voorbereiding op een knelpuntberoep en de werknemers die, op
dezelfde datum, een opleiding volgen ter voorbereiding op een beroep dat niet als
knelpuntberoep wordt beschouwd, op een verschillende manier.
B.77. Dat verschil in behandeling berust op de identificatie « als knelpuntberoep » van het
beroep waarop de door de werknemers gevolgde opleiding hen voorbereidt. Dat criterium van
onderscheid is objectief.
B.78. Met het verschil in behandeling wordt een legitiem doel nagestreefd, namelijk de
werkgelegenheidsgraad verhogen, door de gerechtigden op uitkeringen aan te sporen tot het
volgen van een opleiding in een knelpuntberoep.
B.79. Zoals de verzoekende partijen opmerken, draagt het volgen van een opleiding,
ongeacht of zij al dan niet voorbereidt op een knelpuntberoep, weliswaar bij tot het verhogen
```

### constitutional-court-2026-096 p-26440d515adca4511ed4ce74 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
van de kansen van de gerechtigden om opnieuw toe te treden tot de arbeidsmarkt. Het is echter
niet onredelijk om te oordelen dat een opleiding in een knelpuntberoep de kansen van de
gerechtigden om opnieuw toe te treden tot de arbeidsmarkt in hogere mate doet stijgen,
aangezien knelpuntsectoren per definitie meer tewerkstellingskansen bieden. De wetgever
vermocht redelijkerwijs te oordelen dat het aangewezen was om de gerechtigden op
werkloosheidsuitkeringen ertoe aan te zetten een opleiding te beginnen die leidt tot een
knelpuntberoep teneinde hun kansen om opnieuw toe te treden tot de arbeidsmarkt te verhogen
en arbeidskrachten ter beschikking te stellen in de knelpuntsectoren.
B.80. Het tweede onderdeel in de zaak nr. 8577 van het tweede middel is niet gegrond.
ECLI:BE:GHCC:2026:ARR.096
56
Om die redenen,
het Hof
- vernietigt artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025,
in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op
werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit
uit de nieuwe algemene regeling waarin artikel 169 van dezelfde wet voorziet;
- verwerpt de beroepen voor het overige.
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 10 september 2026.
```

### constitutional-court-2026-096 p-d902262b15c8344036c03534 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
De griffier, De voorzitter,
Nicolas Dupont Pierre Nihoul
ECLI:BE:GHCC:2026:ARR.096
```

### constitutional-court-2026-096 p-40f8fb0a2029586cf8f5ce02 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
§ 1, van de wet van 18 juli 2025 op discriminerende wijze afbreuk doet aan het recht op arbeid
en aan het recht op sociale zekerheid van de werknemers die vóór 1 maart 2026 tot het recht op
werkloosheidsuitkeringen werden toegelaten, doordat die bepaling in de eerste plaats de
werknemers treft die het langst werkloos zijn.
B.54. De wet van 18 juli 2025 maakt allereerst een onderscheid tussen werknemers die
vóór 1 maart 2026 tot het recht op werkloosheidsuitkeringen werden toegelaten en werknemers
die vanaf 1 maart 2026 tot het recht op werkloosheidsuitkeringen werden of zullen worden
toegelaten.
Voor die laatste categorie geldt de nieuwe algemene regeling die, zoals vermeld is in B.19,
het recht op werkloosheidsuitkeringen in beginsel beperkt tot twaalf maanden. Het Hof heeft
de middelen die zijn gericht tegen die algemene regeling, zoals bepaald in het voormelde
```

### constitutional-court-2026-096 p-61983bbc908d0494764a38ef (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
artikel 169, verworpen.
B.55. Voor de werknemers die vóór 1 maart 2026 tot het recht op
werkloosheidsuitkeringen werden toegelaten, geldt een andere regeling, die de wetgever als
« overgangsregeling » aanmerkt, maar die in wezen voor een categorie van de betrokken
werknemers een afwijkende regeling inhoudt. Dat is met name het geval voor de werknemers
die op 30 juni 2025 werden vergoed volgens de derde vergoedingsperiode, zoals bedoeld in
B.13.2, en dus het langst werkloos zijn.
Terwijl de « overgangsregeling » voor de overige betrokken werknemers, wat de duur van
het recht op werkloosheidsuitkeringen betreft, minimaal voorziet in twaalf maanden, is die duur
voor de werknemers in de derde vergoedingsperiode, bedoeld in artikel 212, § 1, tweede lid, 4°
tot 6°, van de wet van 18 juli 2025, slechts negen, acht of zes maanden. In werkelijkheid zijn
die periodes nog korter, aangezien zij reeds vóór de bekendmaking van de wet van 18 juli 2025
zijn aangevangen, zoals is vermeld in B.52.2.
ECLI:BE:GHCC:2026:ARR.096
48
B.56. Zoals in B.26.2 is vermeld, is de wetgever, rekening houdend met de budgettaire
context en de begeleidende maatregelen die hij heeft genomen, binnen de grenzen van zijn
beoordelingsvrijheid gebleven door het recht op werkloosheidsuitkeringen in beginsel tot
twaalf maanden te beperken.
Het Hof dient evenwel na te gaan of dat eveneens het geval is wat de « overgangsregeling »
```

### constitutional-court-2026-096 p-199a9e9b8c47004f353761ea (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
betreft, in zoverre zij geldt voor de werknemers in de derde vergoedingsperiode, bedoeld in
```

### rva-infoblad-e29-construction-bad-weather p-ba5839325e790f008a2bc06b (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Formaliteiten
```

### rva-infoblad-e29-construction-bad-weather p-ef02f57890546e6dcefb4705 (cited by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Welke formaliteiten moet u vervullen?
Vanaf het begin van de werkloosheid moet voor elke werknemer maandelijks de eerste effectieve dag van werkloosheid door slecht weer worden meegedeeld.
Als de werknemer een uitkeringsaanvraag moet indienen, moet u een ASR scenario 2 invoeren.
Na het einde van elke maand moet u een ASR scenario 5 invoeren.
```

### rva-infoblad-e29-construction-bad-weather p-7b8aa990b25ee391b40ffc84 (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Wie voert de formaliteiten uit?
U of uw sociaal secretariaat (als uw mandataris).
Als u uitzendkrachten tewerkstelt, worden bepaalde formaliteiten altijd uitgevoerd door het uitzendkantoor, namelijk:
de mededelingen van de eerste effectieve werkloosheidsdag aan de RVA. Daarin moet staan dat ze worden verstuurd voor uitzendkrachten-arbeiders en ze moeten de naam en het KBO-nummer van uw onderneming bevatten;
de aangiften sociaal risico, scenario's 2 en 5. Ook daarin moet het KBO-nummer van uw onderneming staan.
Indien nodig levert u of het uitzendkantoor ook de papieren controlekaart C3.2A af.
Hieronder vindt u meer uitleg over de verschillende formaliteiten:
```

### rva-infoblad-e29-construction-bad-weather p-68d0583eb0d463241ceed67e (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
ASR 5 – Maandelijkse aangifte uren tijdelijke werkloosheid
```

### rva-infoblad-e29-construction-bad-weather p-27ed32f6dd14c9cd6dd0c06f (cited by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Wanneer?
U verricht op eigen initiatief een ASR scenario 5 aan het einde van de maand.
U verricht in principe slechts 1 ASR per maand en per werknemer, ook als er in de loop van de maand meerdere vormen van tijdelijke werkloosheid voorkomen.
```

### rva-infoblad-e29-construction-bad-weather p-14a9959fb7eb3282c9fff514 (cited by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Hoe?
U doet de elektronische aangifte via de portaalsite van de sociale zekerheid (ASR Werkloosheid scenario 5 – Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden) of via batch (Onderneming > Technische informatie > Gestructureerde berichten van de portaalsite van de sociale zekerheid) en u bezorgt een kopie van de elektronische aangifte aan de werknemer.
Meer informatie over het invullen van de factoren Q en S en het theoretisch gemiddeld brutoloon vindt u in het infoblad E14.
In het kalenderrooster noteert u het aantal uren tijdelijke werkloosheid, voorafgegaan door de correcte code afhankelijk van de vorm van tijdelijke werkloosheid.
Voor slecht weer vermeldt u in het rooster de code 5.2.
U overhandigt een kopie van de elektronische aangifte aan de werknemer ter informatie.
De ASR scenario 5 wordt automatisch verstuurd naar de uitbetalingsinstelling van de werknemer.
Op basis van de controlekaart C3.2A en de ASR scenario 5 kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de werknemer recht heeft.
```

### rva-infoblad-e29-construction-bad-weather p-5aafbe7c4992e3984758d13d (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Welke dagen mogen niet worden aangegeven?
De dagen waarvoor u loon moet storten (bv. loon voor 7 dagen in geval van laattijdige mededeling zonder regularisatie) of een gewaarborgd dagloon (in toepassing van artikel 27 van de wet op de arbeidsovereenkomsten).
Wettelijke feestdagen (of hun vervangingsdagen) die vallen binnen een periode van tijdelijke werkloosheid. U bent voor die dagen loon verschuldigd. U kunt wel een vermindering van sociale bijdragen krijgen voor een aantal feestdagen, afhankelijk van het aantal dagen tijdelijke werkloosheid dat in de loop van het jaar al werd ingevoerd.
De dagen waarop de werknemer normaal niet werkt (bv. op zaterdag als dat de gebruikelijke inactiviteitsdag is).
De volledig verworven inhaalrustdagen waarop de werknemer recht heeft na arbeid op een zondag of een feestdag of na het presteren van overuren. De werknemer moet eerst die dagen inhaalrust uitputten vooraleer die tijdelijk werkloos gesteld kan worden wegens slecht weer (artikel 51 bis van de wet op de arbeidsovereenkomsten).
Dat geldt ook voor volledige dagen inhaalrust die worden toegekend omdat de arbeidsduur werd overschreden bij flexibele werkregelingen.
De volgende dagen inhaalrust hoeven niet eerst te worden uitgeput:
inhaalrust die niet minstens een volledige dag bedraagt;
inhaalrust – al dan niet collectief vastgelegd – toegekend in het kader van arbeidsduurvermindering.
Opmerking
U kunt uw werknemer enkel voor een volledige arbeidsdag tijdelijk werkloos stellen, dus voor het totaal aantal uren waarop de werknemer die dag normaal zou hebben gewerkt.
U kunt een werknemer dus niet tijdelijk werkloos zetten voor de resterende uren van de dag als die het werk tijdens de dag heeft moeten stoppen door slecht weer.
```

### rva-infoblad-t79-construction p-ea09e9f3f7c411ac05b9cfd2 (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Online diensten
Uw dossier online ABVV Uw dossier online ACV Uw dossier online HVW Uw dossier online SYNOVA
T79
Laatste update : 16.06.2026
```

### rva-infoblad-t79-construction p-05c6a2eb389e35a2ba2bd8c2 (cited by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
Welke controlekaart wordt gebruikt in de bouwsector?
U moet altijd, vanaf de eerste dag van de maand, een controlekaart tijdelijke werkloosheid invullen.
Sinds 01.01.2025 moet de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch worden ingevuld, via de portaalsite van de sociale zekerheid of via de app eC3.2 die beschikbaar is in de appstore van uw smartphone.
Hieruit volgt dat u geen gebruik meer kan maken van de papieren controlekaarten C3.2A-BOUW en dat uw werkgever u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste dag van de maand moet u de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende, zelfs indien u niet tijdelijk werkloos wordt gesteld.
Belangrijk is dat u elke arbeid op uw controlekaart aanduidt, en dit vóór de aanvang van de arbeid. De de dagen waarop u tijdelijk werkloos bent, laat u blanco.
Meer uitleg over het invullen van de elektronische controlekaart, vindt u in het infoblad T71.
Speciale situatie in geval van tijdelijke werklooshed wegens slecht weer: u moet de arbeid niet aanduiden wanneer u naar de werf vertrekt. Stelt u bij uw aankomst op de werf vast dat u niet kan beginnen werken wegens slecht weer, dan mag u die dag op de eC3.2 blanco laten. U hebt dan geen recht op gewaarborgd loon en uw werkgever kan u die dag nog tijdelijk werkloos stellen. De mobiliteitsvergoeding mag u cumuleren met uw uitkering.
Indien u tijdelijk werkloos bent gesteld, moet u, op het einde van de maand, de elektronische eC3.2 verzenden naar uw uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA).
Indien u niet tijdelijk werkloos bent gesteld, moet u de kaart niet verzenden.
Indien u tijdelijk werkloos bent gesteld, verricht uw werkgever, na afloop van de maand, een elektronische aangifte (via www.socialsecurity.be, ASR scenario 5 ‘Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden’ of via batch ) met vermelding van het aantal uren dat u tijdelijk werkloos bent gesteld. Hij overhandigt u, ter informatie, een print van de elektronische aangifte die u kunt bewaren.
Aan de hand van de verzonden elektronische controlekaart eC3.2 en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop u recht heeft.
```

### rva-infoblad-t79-construction p-7d35827c6b2e802af8e9836b (context by lk-fc475247-8bca-4fc1-9851-6c55a7740ae9)

```text
En de elektronische aangifte – ASR scenario 2 “Aangifte vaststellen recht op tijdelijke werkloosheid of schorsing bedienden”?
Uw werkgever verricht een ASR scenario 2 via de portaalsite van de sociale zekerheid (www.socialsecurity.be) of per batch:
bij uw eerste tijdelijke werkloosheid in uw onderneming;
indien u opnieuw tijdelijk werkloos wordt gesteld na een onderbreking van uw uitkeringen tijdelijke werkloosheid van minstens 36 maanden;
indien u opnieuw tijdelijk werkloos wordt gesteld na een wijziging van uw contractuele arbeidsduur (bijv. indien u deeltijds gaat werken of in loopbaanonderbreking of tijdskrediet gaat);
bij de eerste tijdelijke werkloosheid na 30/09 (in functie van de eventuele jaarlijkse herziening van het bedrag van de uitkering).
Deze ASR doet dienst als uitkeringsaanvraag en laat toe het dagbedrag van uw uitkering te berekenen.
In geval van staking of lock-out, doet de werkgever de ASR op uw vraag.
De werkgever bezorgt u, ter informatie, een kopie van de elektronische aangifte.
U moet vervolgens zo snel mogelijk contact opnemen met uw uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA) om een formulier C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen. Deze aanvraag kan eventueel ook elektronisch gebeuren. De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen uiterlijk op het einde van de tweede maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld.
In geval van staking of lock-out moet de uitkeringsaanvraag op het werkloosheidsbureau toekomen ten laatste op het einde van de zesde maand die volgt op de maand tijdens welke u tijdelijk werkloos werd gesteld.
Indien de aanvraag wordt ingediend door uw uitbetalingsinstelling (bij een facultatieve codeherziening of bij een wijziging van uw tewerkstellingsbreuk), moet de aanvraag toekomen op het werkloosheidsbureau op het einde van de 36ste maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld.
```

