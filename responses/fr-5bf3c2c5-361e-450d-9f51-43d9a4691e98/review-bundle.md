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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-820a49f4-642a-4c98-a6ad-842f80a8a872

- inputSha256: `c8ef5448ea1b1fabfb40f4329c7e578227472d05e4fe86ff99e650d5a59c76aa`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (cited), ghent-public-domain-works-tax-2026/p-4ea15b71d2779e3f828463ab (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-820a49f4-642a-4c98-a6ad-842f80a8a872","kind":"deadline","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 7: the tax is collected by assessment roll (kohierbelasting) and must be paid within two months after the assessment notice is sent; late-payment and moratorium interest apply as for national income taxes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden\nna de verzending van het aanslagbiljet."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de\nRijksbelastingen op de inkomsten."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The taxpayer of the 2026 public-domain works occupation tax.","evidenceIds":["e1"]},"action":{"text":"Pays the tax within two months after the assessment notice is sent.","evidenceIds":["e1"]},"conditions":[{"text":"Late-payment and moratorium interest apply as for national income taxes.","evidenceIds":["e2"]}],"timing":[{"text":"Within two months after the assessment notice is sent.","evidenceIds":["e1"]},{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The 2027-2031 regulation (art. 7) keeps the roll collection and interest but its copy sets no two-month payment term; that difference was not resolved.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","This record ends with the 2026 regulation. The archived texts do not say which regulation governs the payment of a notice for a 2026 occupation that is sent after 31 December 2026; do not assume that the two-month term has lapsed for such a notice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e4"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027. The archived texts do not say which rule governs notices for 2026 occupations sent after that date."},"verifiedOn":"2026-12-24"}}
```

## lk-893616b6-6385-4a72-b7c5-30ab4510e8de

- inputSha256: `ddefb81e2673d9d64793b3f25f7a1f3381d6694c1577ec06ebfb9fd952927d7a`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (cited), ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-893616b6-6385-4a72-b7c5-30ab4510e8de","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, last paragraph (valid 1 February to 31 December 2026): occupations included and delimited in a cooperation agreement or an addendum to it are exempt from the tax, provided the agreement expressly grants the exemption as the city's share in the cooperation, against exceptional, concrete efforts or investments of the contractor or client for the MinderHinder policy or other city policy objectives","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere"},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-187f29a3b8ad3a108e64514a","quote":"beleidsdoelstellingen van Stad Gent."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"Taxpayers whose occupation is included and delimited in a cooperation agreement with the City of Ghent or an addendum to it (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"The agreement or addendum expressly provides the exemption from this tax as the city's share in the cooperation, against exceptional, concrete efforts or investments of the contractor or client for the MinderHinder policy or other policy objectives of the City of Ghent.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e3"]},{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526. This record states the cooperation-agreement exemption of the last paragraph of art. 6 only. Quotations re-checked against the archived text. The three-year limit of the second paragraph ('Deze vrijstellingen') is placed before this paragraph and is not stated as applying to it.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","The exemption does not disappear on 1 January 2027: art. 6 of the regulation for 2027 to 2031 repeats it in the same words (p-3e115363ba2848ec83d5e01b), see lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, last paragraph (cooperation-agreement exemption)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e5"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d

- inputSha256: `aba71e5436285aa4b7b157cdc5b0035944b62ee0b5eb02e4e51a77ad3ac26e0b`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (cited), ghent-public-domain-works-tax-2026/p-cf2ce98eeec874c041a78cad (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d","kind":"financial","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 3: start, end and area of the occupation are presumed, unless the contrary is proven, to match the site permit(s); where a larger area is occupied than the permit states, or the occupation takes place without a valid city permit, the area in the official report (proces-verbaal) is taken into account","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de\noppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan\nwordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het\nproces-verbaal staat vermeld."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in\naanmerking genomen die in het betreffend proces-verbaal staat vermeld."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The City of Ghent assessing the tax, and the taxpayer who may rebut the presumption (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Takes the start, end and area of the occupation to be those set in the site permit(s), unless the contrary is proven.","evidenceIds":["e1"]},"exceptions":[{"text":"Where a larger area is occupied than the permit states, the tax is computed on the area stated in the official report.","evidenceIds":["e2"]},{"text":"Where the occupation takes place without a valid city permit, the area stated in the official report concerned is taken into account.","evidenceIds":["e3"]}],"timing":[{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad. This record states the presumption from the permit and the official-report area of art. 3 only. Quotations re-checked against the archived text. The sentence on occupations without a valid city permit was added.","Art. 3 does not say how the contrary is proven or who draws up the official report; art. 4 separately doubles the rates for a site without a permit or the part not provided in the permit.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","From 1 January 2027 art. 3 of the later regulation uses the dates and area set in the permit, and for an unlicensed occupation the date or period and the area found by the city (p-03a4328289ef35358910927c). It does not repeat the words 'unless the contrary is proven'."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (presumption from the permit; official-report area)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e5"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-af587f13-cd21-415c-bd39-e9da32ec55ab

- inputSha256: `90dfd81a54a1dbc904d418d5f7eb189099f84056b9d4072cc226ce4ddc28e8ec`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (context), ghent-public-domain-works-tax-2026/p-4ea15b71d2779e3f828463ab (cited), ghent-public-domain-works-tax-2026/p-316a838c4bc822c179635d02 (context), ghent-public-domain-works-tax-2027-2031/p-f17a766d5f2122c45f9cc9f2 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (cited), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-page/p-83fbec3a13ed0cbc2926249d (context), ghent-public-domain-works-tax-page/p-cb5b24ab10a1816b8d09b812 (cited), ghent-public-domain-works-tax-page/p-09d64f48579b1791c56c8ae7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af587f13-cd21-415c-bd39-e9da32ec55ab","kind":"deadline","title":"Ghent public-domain occupation tax regulations 2026 (valid 1 February to 31 December 2026) and 2027-2031 (from 1 January 2027), art. 8, the same words in both: the taxpayer or a representative may object in writing to an assessment, tax increase or administrative fine with the college of mayor and aldermen only by post to the tax department's objections unit or through the form on the city website, within three months from the third working day after posting of the assessment notice (or its electronic sending, other notification or cash collection); the objection is signed and reasoned, a hearing must be requested in it, and a late objection is inadmissible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4ea15b71d2779e3f828463ab","quote":"De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging\nof een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van\nburgemeester en schepenen:\n• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften\n• via het formulier te vinden op de website van de stad Gent\nOp een andere manier kan geen bezwaar worden ingediend."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4ea15b71d2779e3f828463ab","quote":"Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:\n• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post\n• de elektronische verzending van het aanslagbiljet\n• de kennisgeving van de aanslag op een andere manier\n• de datum van de inning van de contantbelasting.\nEen bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4ea15b71d2779e3f828463ab","quote":"Het bezwaarschrift moet:\n• schriftelijk ingediend worden\n• ondertekend zijn door de belastingschuldige of de vertegenwoordiger\n• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de\nargumenten vermelden.\nAls de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting\nmoet dit in het bezwaarschrift worden gevraagd."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-c7b1c5e87e07e69d5bd17a1a","quote":"De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging\nof een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van\nburgemeester en schepenen:\n• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften\n• via het formulier te vinden op de website van de stad Gent\nOp een andere manier kan geen bezwaar worden ingediend."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-c7b1c5e87e07e69d5bd17a1a","quote":"Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:\n• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post\n• de elektronische verzending van het aanslagbiljet\n• de kennisgeving van de aanslag op een andere manier\n• de datum van de inning van de contantbelasting.\nEen bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-c7b1c5e87e07e69d5bd17a1a","quote":"Het bezwaarschrift moet:\n• schriftelijk ingediend worden\n• ondertekend zijn door de belastingschuldige of de vertegenwoordiger\n• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de\nargumenten vermelden.\nAls de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting\nmoet dit in het bezwaarschrift worden gevraagd."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e9","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e10","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-cb5b24ab10a1816b8d09b812","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"}],"actor":{"text":"The tax debtor or a representative.","evidenceIds":["e1","e4"]},"action":{"text":"May file a written objection against an assessment, a tax increase or an administrative fine with the college of mayor and aldermen, by post to the Dienst Belastingen - Departement Financiën - cel bezwaarschriften or through the form on the city website; no other way is allowed.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The objection is in writing, signed by the debtor or representative and reasoned (subject, facts and arguments); a wish to be heard at a hearing must be stated in the objection.","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"An objection filed after the term is inadmissible.","evidenceIds":["e2","e5"]}],"timing":[{"text":"Within three months from the third working day after the date of posting the assessment notice, from its electronic sending, from notification of the assessment in another way, or from the date of collection of a cash tax.","evidenceIds":["e2","e5"]},{"text":"The rule applies without a break: under the 2026 regulation from 1 February 2026 to 31 December 2026, and in the same words under the regulation for the assessment years 2027 to 2031 from 1 January 2027 (start date as listed on the city's page).","evidenceIds":["e7","e8","e9","e10","e1","e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.","Art. 8 has the same wording in both regulations; each applies to its own assessment years.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e8","e1"],"note":"Header of the archived 2026 regulation: valid from 1 February 2026. An earlier version applied in January 2026 and is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"The rule does not end on 31 December 2026: art. 8 of the next regulation has the same words. That regulation levies the tax for the assessment years 2027 to 2031 and gives no end date for objections."},"verifiedOn":"2026-12-24"}}
```

## lk-b1190254-123a-41c3-8971-97d0eed7b8d9

- inputSha256: `984a55d2e091926c39e12af62d8b75dec92559d9a7501736bb8aa96807cc6c0a`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b1190254-123a-41c3-8971-97d0eed7b8d9","kind":"financial","title":"Ghent public-domain works occupation tax 2026 (valid 1 February to 31 December 2026), art. 3: for computing the tax, areas in square metres are rounded up to the next square metre and lengths in running metres to the next metre","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar\nde bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar\nde bovenliggende meter."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"The City of Ghent computing the tax on occupation of the public domain for works (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Rounds areas in square metres up to the next square metre and lengths in running metres up to the next metre.","evidenceIds":["e1"]},"timing":[{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e2","e3","e4","e5"]}],"quantities":[{"text":"Rounding up to the next whole square metre or running metre.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad. This record states the rounding rule of art. 3 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","The later regulation also rounds areas up to the next square metre, but has no rounding of running metres: its parking surcharge counts whole parking places, one per started strip of 5.4 metres where the strip is not divided (art. 3, p-03a4328289ef35358910927c)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (rounding of square and running metres)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e3"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-db0f7221-43a8-4274-a64d-af8a5f5af37f

- inputSha256: `27a025dc77441701573413f57aedab824cac386fce80ea0fcd874e572bdc4513`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (cited), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), flemish-housing-codex-decree-2020-07-17/p-aa5c6e125742df4b1a68103a (context), flemish-housing-codex-decree-2020-07-17/p-c6b3de1aea68a81ae666bc24 (cited), flemish-housing-codex-decree-2020-07-17/p-8add31f4fbbfb38d57eba10e (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-db0f7221-43a8-4274-a64d-af8a5f5af37f","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, second paragraph (valid 1 February to 31 December 2026): occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover under the decree on recognised worship, and in the context of a social housing project (as defined in art. 2 by reference to art. 1.3, § 1, 70° of the Vlaamse Codex Wonen) are exempt from the tax, pro rata to gross floor area for a mixed building project, for the first three assessment years in which the site runs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet\nom te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te\nverbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-60272f386187ece97cbba5d6","quote":"Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de\ntoepassing van dit belastingreglement.\nElke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement."},{"id":"e6","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-c6b3de1aea68a81ae666bc24","versionId":"1544698","versionStart":"2026-09-08","quote":"70° woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren.\nEen woonproject is sociaal wanneer het de realisatie van sociale huurwoningen, sociale koopwoningen of sociale kavels, met inbegrip van de eventuele gemeenschappelijke voorzieningen en bescheiden huurwoningen betreft.\nEen sociaal woonproject is gemengd wanneer aan minstens één van de volgende voorwaarden is voldaan:"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e9","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e10","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."}],"actor":{"text":"Members of Groep Gent, recognised worship institutions whose deficits the City of Ghent must cover, and taxpayers whose occupation takes place in the context of a social housing project (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed building project ('gemengd bouwproject') the exemption applies pro rata to the gross floor area. In the archived copy this sentence is indented under item c (social housing project) and is read as qualifying that exemption; the text does not say so expressly, and 'gemengd bouwproject' is not defined in the regulation. The Codex provision referred to in art. 2 sets its own conditions for when a social housing project is 'gemengd' (mixed); whether that notion bears on the regulation's different term is not settled by the text.","evidenceIds":["e2","e6"]},{"text":"'Sociaal woonproject' (art. 2): a social housing project or another housing project set up to house families or single persons or to improve their housing situation, as referred to in art. 1.3, § 1, 70° of the Vlaamse Codex Wonen. That Codex provision gives these words as its definition of 'woonproject' and then says that a housing project is social when it concerns the realisation of social rental dwellings, social purchase dwellings or social plots, including any common facilities and modest rental dwellings. Whether exemption (c) covers only social housing projects in that Codex sense or every housing project within the words copied into art. 2 is not settled by the regulation's text: UNKNOWN, the company decides with its own adviser.","evidenceIds":["e3","e6"]},{"text":"Scope (art. 1): the regulation excludes from its application every occupation in connection with works in or on the public domain itself and every occupation on the waterways.","evidenceIds":["e5"]}],"timing":[{"text":"These exemptions are limited to the first three assessment years in which the site runs.","evidenceIds":["e2"]},{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]},{"text":"This regulation is valid from 1 February 2026 to 31 December 2026. From 1 January 2027 the city levies the tax under its regulation for the assessment years 2027 to 2031. An occupation that starts before 1 January 2027 and runs on falls under that regulation for the part from 1 January 2027.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split on 24 December 2026 from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526. This record states the Groep Gent, recognised worship and social housing exemption of the second paragraph of art. 6, with its three-year limit only. Quotations re-checked against the archived text. The art. 2 definition of 'sociaal woonproject' was added.","The art. 1 scope exclusions (occupations for works in or on the public domain itself, occupations on the waterways) are stated as a condition with evidence from art. 1.","Whether exemption (c) is limited to social housing projects in the sense of the Vlaamse Codex Wonen, art. 1.3, § 1, 70°, is UNKNOWN. The pro rata sentence is tied to item c as the layout shows, without stating it as settled; the Codex notion of a mixed social housing project is mentioned without being applied.","Art. 6(c) refers to 'Artikel 2.§ 5', but art. 2 is an unnumbered list of definitions; the reference is read as the art. 2 definition of 'sociaal woonproject'. The decree on recognised worship is not archived and was not read; who belongs to 'Groep Gent' is not defined in the copy. The Vlaamse Codex Wonen is archived (`flemish-housing-codex-decree-2020-07-17`) only with the version of art. 1.3 from 8 September 2026 (version 1544698); the versions in force when the regulation was adopted and earlier in 2026 were not read.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","From 1 January 2027 art. 6 of the later regulation has its own version of this exemption: also occupations carried out for Groep Gent or the worship institutions, only social housing projects, and three assessment years counted from the first occupation of the same project (p-3e115363ba2848ec83d5e01b, p-af9d22e933712b66489bba49), see lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, second paragraph (Groep Gent, worship and social housing exemption)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e8","e4"],"note":"Header of the archived copy: valid from 1 February 2026. An earlier version of the regulation applied in January 2026 and is not archived. Art. 6 itself is marked as in force on the same day. The Codex definition that explains 'woonproject' is quoted from the version of 8 September 2026; its earlier versions are not archived, but the exemption and the city's own definition do not depend on that version."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8"],"note":"Exclusive: the header gives 31 December 2026 as the last day. The regulation for the assessment years 2027 to 2031 follows; its art. 9 takes over only the part of an occupation from 1 January 2027."},"verifiedOn":"2026-12-24"}}
```

## lk-f48c9d03-4b3e-489c-b8b2-957176d15830

- inputSha256: `487c3f26602fdea3f44a9b2c47274f3af49eea2a8e3fbd3c61e848eedf34c289`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f48c9d03-4b3e-489c-b8b2-957176d15830","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, first paragraph (valid from 1 February to 31 December 2026): the first calendar day counted from the site start date in the permit, or from a later start date notified under art. 3, is exempt from the base tax and the parking-strip surcharge; a site that starts without a permit cannot benefit, even if it obtains a permit later, and for the same location the exemption applies again only when the last occupation ended at least 3 months earlier","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de\neerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de\nvergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"De werf\ndie start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog\neen vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,\nmoet de laatste inname reeds 3 maanden beëindigd zijn."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"}],"actor":{"text":"Taxpayers for occupations of the public domain for works in Ghent (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the base tax and the parking-strip surcharge for the first calendar day counted from the site start date set in the permit, or from the later start date if it was notified in accordance with art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"A site that starts without a permit cannot benefit, even if it later obtains a permit.","evidenceIds":["e2"]},{"text":"To benefit again for the same location, the last occupation must have ended at least 3 months earlier.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e3"]},{"text":"The regulation is valid from 1 February 2026 to 31 December 2026 and is marked as no longer valid from 1 January 2027. The regulation for 2027 to 2031 then applies, with its own exemption for one-day permits (lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8).","evidenceIds":["e4","e5"]}],"quantities":[{"text":"One calendar day; 3 months since the end of the last occupation at the same location.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526. This record states the one-day exemption of the first paragraph of art. 6 only. Quotations re-checked against the archived text.","The exemption covers the base tax and the parking-strip surcharge only; the text does not extend it to the traffic-flow hindrance surcharge of art. 4.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, first paragraph (one-day exemption)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e3","e4"],"note":"Art. 6 is marked as changed by the council in January 2026 and in force on 1 February 2026; the header of the regulation gives the same start. An earlier text of art. 6 is not archived."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5"],"note":"Exclusive. The header says the regulation is valid up to and including 31 December 2026 and no longer valid from 1 January 2027. Art. 1 and the rate table still name the years up to 2031, but the regulation for 2027 to 2031 takes over (see limitations)."},"verifiedOn":"2026-12-24"}}
```

## lk-1076bfd9-c6dd-4aba-b860-93046c3036b1

- inputSha256: `a25f685c393f3878b0c79ef49646e22f66548241ae06f5844f2c02f54503cda3`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2027-2031/p-af9d22e933712b66489bba49 (context), ghent-public-domain-works-tax-2027-2031/p-03a4328289ef35358910927c (cited), ghent-public-domain-works-tax-2027-2031/p-14a9c65120b4af7ac15d00fd (cited), ghent-public-domain-works-tax-2027-2031/p-012fed287ef9add4dde05425 (cited), ghent-public-domain-works-tax-2027-2031/p-6419474bafd96288b98f8676 (cited), ghent-public-domain-works-tax-2027-2031/p-3e115363ba2848ec83d5e01b (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited), ghent-public-domain-works-tax-page/p-83fbec3a13ed0cbc2926249d (context), ghent-public-domain-works-tax-page/p-cb5b24ab10a1816b8d09b812 (cited), ghent-public-domain-works-tax-page/p-09d64f48579b1791c56c8ae7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1076bfd9-c6dd-4aba-b860-93046c3036b1","kind":"financial","title":"Ghent public-space occupation tax 2027-2031, arts. 3-5: the tax per 'whole' is the sum of partial taxes per permitted or unlicensed occupation, each (days x m² x base rate x hindrance factor) + (days x parking places x parking surcharge), rounded up to the euro; for permits that start in 2027 the base rate is €0.58 per m² per day, the parking surcharge €11.00 per place per day and the minimum €52 per assessment; the hindrance factor is 1 + 0.75 x motorised impact + 0.75 x vulnerable-road-user impact (each 0, 1 or 2); unlicensed occupations pay double; the taxpayer is the person who applies for the permit, failing that the person who occupies the space, failing that the holder of the real right, all jointly liable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-03a4328289ef35358910927c","quote":"De deelbelasting wordt berekend per in de vergunning voorziene of onvergunde inname.\nDe deelbelasting wordt berekend in functie van de duur, de oppervlakte en de hinder van de\ninname zoals bepaald in de vergunning, de melding, of het proces-verbaal.\nDe deelbelastingen worden opgeteld tot één belastingaanslag per geheel."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-03a4328289ef35358910927c","quote":"De parkeertoeslag is bijkomend verschuldigd per geheel of gedeeltelijk ingenomen\nparkeerplaats. Wanneer een parkeerstrook niet in aparte parkeerplaatsen is ingedeeld, wordt 1\nparkeerplaats gerekend per begonnen strook van 5,4 meter."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-14a9c65120b4af7ac15d00fd","quote":"De deelbelasting wordt bepaald als (aantal dagen inname x oppervlakte x basistarief x\nhinderfactor) + (aantal dagen inname x aantal parkeerplaatsen x parkeertoeslag)"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-14a9c65120b4af7ac15d00fd","quote":"2027 2028 2029 2030 2031\nBasistarief (€/m²/dag) 0,58 0,59 0,60 0,62 0,63\nParkeertoeslag\n(€/plaats/dag) 11,00 11,22 11,44 11,67 11,91\nMinimumbelasting\n(€/aanslag) 52,00 53,00 54,00 55,00 56,00"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-14a9c65120b4af7ac15d00fd","quote":"De totale hinderfactor bedraagt 1 + (0,75 x gemotoriseerde impact) + (0,75 x impact zwakke\nweggebruiker)."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-14a9c65120b4af7ac15d00fd","quote":"a. De gemotoriseerde impact bedraagt 0 als er geen hinder is voor gemotoriseerd verkeer, 1\nvoor beperkte hinder, 2 voor doorstroomhinder\nb. De impact zwakke weggebruiker bedraagt 0 als er geen hinder is voor voetgangers of\nfietsers, 1 voor beperkte hinder, 2 voor doorstroomhinder"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-012fed287ef9add4dde05425","quote":"De deelbelasting voor een onvergunde inname wordt belast aan een tarief dat 100% hoger ligt\ndan bovenstaande tarieven.\nDe belasting is ineens en ondeelbaar verschuldigd voor de hele vergunning, op basis van de\ntarieven die geldig zijn op de startdatum van de vergunning."},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-6419474bafd96288b98f8676","quote":"De belastingplichtige is de natuurlijke persoon of rechtspersoon die de vergunning aanvraagt.\nAls er geen vergunning is aangevraagd, is de belastingplichtige de natuurlijke persoon of\nrechtspersoon die de openbare ruimte effectief inneemt.\nAls de personen vermeld in § 1 en § 2 niet gekend zijn, is de belastingplichtige de zakelijk\ngerechtigde van het onroerend goed waaraan de werken, levering of verhuisbeweging worden\nuitgevoerd.\nAllen zijn hoofdelijk aansprakelijk tot het betalen van de belasting."},{"id":"e9","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-14a9c65120b4af7ac15d00fd","quote":"De belasting wordt per geheel gevestigd en wordt bepaald als de som van de deelbelastingen,\nafgerond naar de bovenliggende euro."},{"id":"e10","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e11","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."},{"id":"e12","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-cb5b24ab10a1816b8d09b812","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"},{"id":"e13","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de\ntoepassing van dit belastingreglement.\nElke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement."},{"id":"e14","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-012fed287ef9add4dde05425","quote":"De oppervlakte buiten de aangevraagde inname, waarin tijdelijk niet geparkeerd mag worden,\ngeeft enkel aanleiding tot toepassing van de parkeertoeslag, niet het basistarief."}],"actor":{"text":"The natural or legal person who applies for the permit; if none, the person who actually occupies the public space; if neither is known, the holder of the real right in the property concerned; all jointly liable.","evidenceIds":["e8"]},"action":{"text":"Owes one assessment per 'whole', the sum of the partial taxes, rounded up to the next euro.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Partial tax = (days x area x base rate x hindrance factor) + (days x parking places x parking surcharge); the parking surcharge is per wholly or partly occupied parking place, one place per started 5.4 m of an undivided parking strip.","evidenceIds":["e2","e3"]},{"text":"Hindrance factor = 1 + 0.75 x motorised impact + 0.75 x vulnerable-road-user impact, each impact 0 (none), 1 (limited hindrance) or 2 (flow hindrance).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Unlicensed occupations are taxed at a rate 100% higher; the tax is due at once and indivisibly for the whole permit at the rates valid on the permit start date.","evidenceIds":["e7"]},{"text":"The regulation does not apply to occupations for works in or on the public space itself, nor to occupations on the waterways (art. 1).","evidenceIds":["e13"]},{"text":"For the area outside the requested occupation where parking is temporarily not allowed, only the parking surcharge is due, not the base rate (art. 4).","evidenceIds":["e14"]}],"quantities":[{"text":"Rates by the start date of the permit. Base rate per m² per day: €0.58 (2027), €0.59 (2028), €0.60 (2029), €0.62 (2030), €0.63 (2031). Parking surcharge per place per day: €11.00, €11.22, €11.44, €11.67, €11.91. Minimum tax per assessment: €52.00, €53.00, €54.00, €55.00, €56.00.","evidenceIds":["e4","e7"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet applicable on 24 December 2026.","Rates for 2028-2031 (base €0.59-0.63, parking €11.22-11.91, minimum €53-56) are in the same table; the tax is due at once for the whole permit at the rates on the permit start date.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e11","e12"],"note":"Future rule on 24 December 2026. Arts. 3 to 5 of the regulation. The regulation has no separate entry-into-force article: art. 1 levies the tax from assessment year 2027, art. 9 makes 1 January 2027 the first day for running occupations, and the city page (guidance) lists the regulation as valid from 1 January 2027."},"applicationUntil":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 1 levies the tax only for the assessment years 2027 up to and including 2031, read here as calendar years. The regulation names no other end date, and the city can change or replace it earlier. Assessments and objections about those years can still follow later."},"verifiedOn":"2026-12-24"}}
```

## lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8

- inputSha256: `9c52a44b803dfdb81f5756e5054e343923dc15f526ad81a74d2d9220a6f2b0f8`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2027-2031/p-6419474bafd96288b98f8676 (context), ghent-public-domain-works-tax-2027-2031/p-3e115363ba2848ec83d5e01b (cited), ghent-public-domain-works-tax-2027-2031/p-a3255702a486dc746d3bec34 (cited), ghent-public-domain-works-tax-2027-2031/p-f17a766d5f2122c45f9cc9f2 (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited), ghent-public-domain-works-tax-page/p-83fbec3a13ed0cbc2926249d (context), ghent-public-domain-works-tax-page/p-cb5b24ab10a1816b8d09b812 (cited), ghent-public-domain-works-tax-page/p-09d64f48579b1791c56c8ae7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8","kind":"exception","title":"Ghent public-space occupation tax 2027-2031, art. 6: one-day permits are exempt (consecutive permits counted together); occupations by or for Groep Gent, recognised worship and social housing projects (pro rata for mixed projects) are exempt for the first three assessment years from the project's first occupation; cooperation-agreement exemptions remain; and no tax is due if a permit that does not go ahead is cancelled with the competent administration at the latest four working days before its planned start, while notices after the permitted start give no exemption or reduction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-3e115363ba2848ec83d5e01b","quote":"Er is een vrijstelling van de belasting voor de vergunningen van één dag. Voor de toepassing\nvan deze vrijstelling worden meerdere aaneensluitende vergunningen samen genomen."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-3e115363ba2848ec83d5e01b","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door of voor leden van Groep Gent.\nb. door of voor de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen\nconform het Decreet betreffende de materiële organisatie en werking van de erkende\nerediensten.\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 9.\nWanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nd. De vrijstellingen in deze paragraaf zijn beperkt tot de eerste drie aanslagjaren, vanaf de\neerste inname van eenzelfde project."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-3e115363ba2848ec83d5e01b","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere\nbeleidsdoelstellingen van Stad Gent."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-a3255702a486dc746d3bec34","quote":"Er is een vrijstelling van de belasting indien de vergunning niet doorgaat, en dit ten laatste vier\nwerkdagen vóór de voorziene start van de vergunning wordt gemeld aan de bevoegde\nadministratie. Meldingen na de vergunde startdatum geven geen recht op vrijstelling of\nvermindering."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."},{"id":"e7","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-cb5b24ab10a1816b8d09b812","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"}],"actor":{"text":"Taxpayers under the 2027-2031 occupation tax.","evidenceIds":["e1"]},"action":{"text":"Are exempt for one-day permits, with several consecutive permits taken together.","evidenceIds":["e1"]},"exceptions":[{"text":"Exempt: occupations by or for members of Groep Gent, by or for recognised worship institutions whose deficits the city covers, and for social housing projects (pro rata gross floor area for mixed projects), limited to the first three assessment years from the first occupation of the same project; occupations defined in a cooperation agreement that expressly grants the exemption.","evidenceIds":["e2","e3"]},{"text":"Exempt if the permit does not go ahead and this is notified to the competent administration at the latest four working days before the planned start; notices after the permitted start date give no exemption or reduction.","evidenceIds":["e4"]}],"timing":[{"text":"Cancellation notice at the latest four working days (Monday to Friday except public holidays) before the permitted start.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet applicable on 24 December 2026.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6","e7"],"note":"Future rule on 24 December 2026. Art. 6 of the regulation (exemptions). The regulation has no separate entry-into-force article: art. 1 levies the tax from assessment year 2027, art. 9 makes 1 January 2027 the first day for running occupations, and the city page (guidance) lists the regulation as valid from 1 January 2027."},"applicationUntil":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e5"],"note":"Exclusive. Art. 1 levies the tax only for the assessment years 2027 up to and including 2031, read here as calendar years. The regulation names no other end date, and the city can change or replace it earlier. Assessments and objections about those years can still follow later."},"verifiedOn":"2026-12-24"}}
```

## lk-babd644e-de34-4158-8425-9bfc1ac84efc

- inputSha256: `fbcdb868a7d30fbf4661bedde821f24a809c76b8df0f727106fc040d5662e7e9`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (cited), ghent-public-domain-works-tax-2027-2031/p-af9d22e933712b66489bba49 (cited), ghent-public-domain-works-tax-2027-2031/p-03a4328289ef35358910927c (context), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited), ghent-public-domain-works-tax-page/p-83fbec3a13ed0cbc2926249d (context), ghent-public-domain-works-tax-page/p-cb5b24ab10a1816b8d09b812 (cited), ghent-public-domain-works-tax-page/p-09d64f48579b1791c56c8ae7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-babd644e-de34-4158-8425-9bfc1ac84efc","kind":"definition","title":"Ghent public-space occupation tax 2027-2031, art. 2: an 'occupation' is any occupation of public space for deliveries, moves or construction works that needs a permit or other authorisation from the city, including scaffolding, site installations, cranes, lifts, aerial platforms, fences, site huts and toilets, generators, storage, facade shoring, big bags, rubble containers, concrete mixers, silos and the zones where parking is temporarily not allowed; an 'unlicensed occupation' is one without a permit, outside the permitted period or area, or for more days than permitted; a 'whole' groups the occupations of one permit, one annual-authorisation notification or one finding; 'limited hindrance' restricts or moves normal passage and 'flow hindrance' blocks it in at least one direction; working days are Monday to Friday except Belgian and Flemish public holidays","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor\nleveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere\ntoelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,\nwerfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,\nwerfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,\nbig-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de"},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"inname tijdelijk niet geparkeerd mag worden."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die\ndoor (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen\ndoorgaan, worden als inname in de zin van deze paragraaf beschouwd."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of\noppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van\neen jaartoelating, of binnen dezelfde vaststelling van onvergunde innames\nDeelbelasting: de belasting zoals zij berekend wordt voor één inname\nBeperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.\nDoorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-b28e29a01cdc09739c343bb4","quote":"Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-af9d22e933712b66489bba49","quote":"eigendomsstatuut van die laatste."},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-af9d22e933712b66489bba49","quote":"Werkdagen: maandag tot vrijdag, met uitzondering van Belgische en Vlaamse wettelijke\nfeestdagen."},{"id":"e9","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e10","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."},{"id":"e11","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-cb5b24ab10a1816b8d09b812","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"},{"id":"e12","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de\ntoepassing van dit belastingreglement.\nElke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement."}],"actor":{"text":"Persons occupying Ghent public space for deliveries, moves or construction works under the 2027-2031 tax regulation.","evidenceIds":["e1"]},"action":{"text":"Their occupation is a taxable 'inname' when it needs a permit or other authorisation of the city; the listed site equipment, the containers used to continue displaced activities and the zones where parking is temporarily prohibited are included.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Unlicensed occupation: without a permit, outside the permitted period or area, or for more days than permitted within the permitted period. A 'whole' groups all occupations within the same permit, the same annual-authorisation notification or the same finding of unlicensed occupation; a partial tax is computed per occupation. Limited hindrance: the occupation restricts or moves normal passage; flow hindrance: it blocks passage in at least one direction.","evidenceIds":["e4","e5"]},{"text":"Public space is the public domain and public roads regardless of ownership.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The regulation does not apply to occupations for works in or on the public space itself, nor to occupations on the waterways (art. 1).","evidenceIds":["e12"]}],"quantities":[{"text":"Working days: Monday to Friday, except Belgian and Flemish public holidays.","evidenceIds":["e8"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet applicable on 24 December 2026.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9","e10","e11"],"note":"Future rule on 24 December 2026. Art. 2 of the regulation (definitions). The regulation has no separate entry-into-force article: art. 1 levies the tax from assessment year 2027, art. 9 makes 1 January 2027 the first day for running occupations, and the city page (guidance) lists the regulation as valid from 1 January 2027."},"applicationUntil":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 1 levies the tax only for the assessment years 2027 up to and including 2031, read here as calendar years. The regulation names no other end date, and the city can change or replace it earlier. Assessments and objections about those years can still follow later."},"verifiedOn":"2026-12-24"}}
```

## lk-d965db7c-0945-4d40-b518-c5db7d3d450e

- inputSha256: `f16c4d9452d876f5182b113b7d5de3b1ff5f432a1b33ab61213ff35c08e856d6`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2027-2031/p-c7b1c5e87e07e69d5bd17a1a (context), ghent-public-domain-works-tax-2027-2031/p-cf0b4544c61636e440db37e5 (cited), ghent-public-domain-works-tax-2027-2031/p-90b7bb3aae00175bf566b44e (context), ghent-public-domain-works-tax-2027-2031/p-90a18fa9a9431e5ecda22e28 (cited), ghent-public-domain-works-tax-2027-2031/p-b28e29a01cdc09739c343bb4 (context), ghent-public-domain-works-tax-page/p-cb5b24ab10a1816b8d09b812 (cited), ghent-public-domain-works-tax-page/p-09d64f48579b1791c56c8ae7 (cited), ghent-public-domain-works-tax-page/p-805f7deb41fe6e017aaa357f (context), ghent-public-domain-works-tax-page/p-83fbec3a13ed0cbc2926249d (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d965db7c-0945-4d40-b518-c5db7d3d450e","kind":"reference","title":"Ghent public-space occupation tax 2027-2031, art. 9: occupations that start before 1 January 2027 and continue after 31 December 2026 are treated, for the part from 1 January 2027, as a permit with start date 1 January 2027","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-cf0b4544c61636e440db37e5","quote":"Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2027-2031","passageId":"p-90a18fa9a9431e5ecda22e28","quote":"De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-09d64f48579b1791c56c8ae7","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 februari t.e.m. 31 december 2026)"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-page","passageId":"p-cb5b24ab10a1816b8d09b812","quote":"Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"}],"actor":{"text":"Taxpayers with an occupation of Ghent public space that runs over the turn of 2026-2027.","evidenceIds":["e1"]},"action":{"text":"For the part from 1 January 2027, the occupation is treated as a permit with start date 1 January 2027 under the 2027-2031 regulation, which levies the tax for the assessment years 2027 to 2031 on occupations for works, moves or deliveries.","evidenceIds":["e1","e2"]},"timing":[{"text":"Applies to occupations starting before 1 January 2027 and continuing after 31 December 2026.","evidenceIds":["e1"]},{"text":"The 2026 regulation is marked as no longer valid from 1 January 2027, and the city's regulation page (guidance, not law) lists it as valid from 1 February to 31 December 2026 and the 2027-2031 regulation as valid from 1 January 2027.","evidenceIds":["e5","e3","e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted here) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet applicable on 24 December 2026.","Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted here) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e1","e4"],"note":"Future rule on 24 December 2026. Art. 9 is the transitional rule for occupations that run over the turn of the year. The regulation has no separate entry-into-force article: art. 1 levies the tax from assessment year 2027, art. 9 makes 1 January 2027 the first day for running occupations, and the city page (guidance) lists the regulation as valid from 1 January 2027."},"applicationUntil":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e2"],"note":"Exclusive. Art. 1 levies the tax only for the assessment years 2027 up to and including 2031, read here as calendar years. The regulation names no other end date, and the city can change or replace it earlier. Assessments and objections about those years can still follow later."},"verifiedOn":"2026-12-24"}}
```

## lk-ed813351-ad08-463d-a170-5de3754575eb

- inputSha256: `c7dda80b3fbb7841841c9aaf8fd77beb4d9f60447b198d97a5c4633028565084`
- dependencyDigests: `{}`
- passages: road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), road-code-1975/p-df9081790d051541c42671e6 (context), road-code-1975/p-fe8aa15bc3598bc2e90e6fe5 (cited), road-code-1975/p-1dc5c4b196473c5e45820e56 (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed813351-ad08-463d-a170-5de3754575eb","kind":"obligation","title":"Road Code of 1 December 1975, art. 78.1, in the Flemish Region until 31 May 2027: whoever carries out works on the public road must signal them and remove the signs when the works end; priority, prohibition, mandatory, stopping and parking signs and temporary lane markings need prior authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd."},{"id":"e5","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :"},{"id":"e6","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;"},{"id":"e7","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°."},{"id":"e11","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>"},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e14","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden."},{"id":"e15","sourceId":"road-code-1975","passageId":"p-fe8aa15bc3598bc2e90e6fe5","quote":"Raadpleging van vroegere versies vanaf 25-09-1990 en tekstbijwerking tot 16-10-2026"},{"id":"e16","sourceId":"road-code-1975","passageId":"p-fe8aa15bc3598bc2e90e6fe5","quote":"Inwerkingtreding : 1 mei 1976"},{"id":"e17","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Signals the works at its own charge and removes the traffic signs as soon as the works have ended.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Priority signs, prohibition signs, mandatory signs, stopping and parking signs and temporary lane markings may be placed only with authorisation: from the competent minister or the delegate on motorways, from the mayor or the delegate on other public roads. The authorisation states the signs to be used.","evidenceIds":["e5","e6","e7","e14"]}],"timing":[{"text":"Road Code of 1 December 1975, art. 78; repealed in the Walloon Region from 1 January 2019.","evidenceIds":["e1","e11"]},{"text":"In the Flemish Region art. 78.1 applies until 31 May 2027. On 1 June 2027 the Flemish traffic regulation of 19 July 2024 repeals the 1975 regulation (arts. 61 and 62) and its art. 55 holds the same duty, authorisation and removal rule; see lk-07fa74d0-855f-454c-8f7d-be38f9dea8db.","evidenceIds":["e2","e4","e8","e9","e10","e12","e13","e17"]}],"limitations":["Sources: Road Code of 1 December 1975 (`road-code-1975`) and Flemish government decree of 19 July 2024 (`flemish-traffic-regulation-government-decree-2024-07-19`), Justel consolidations. The Walloon rules that replaced art. 78 there are not stated here.","The repeal in art. 61 has effect only in the Flemish Region; that reading follows from the competence of the Flemish government and is not spelled out in the quoted article.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the general duty of art. 78.1 of the Road Code to signal works on the public road, for the Flemish Region.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: the general duty to signal works on the public road."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1990-09-25","evidenceIds":["e1","e15","e16"],"note":"First day of the versions that Justel keeps. Its list of amendments shows no change of art. 78 since then, other than the repeal for the Walloon Region. The Road Code is in force since 1 May 1976, so the rule probably applied earlier, but older versions were not checked."},"applicationUntil":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e12","e13","e17"],"note":"Exclusive end: the last day is 31 May 2027. Arts. 61 and 62 of the Flemish government decree of 19 July 2024 repeal the 1975 regulation on 1 June 2027; the decree of 26 June 2026 moved that date from 1 September 2026."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2026 p-bcd879ef59488dfc4c54d3f2 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-af587f13-cd21-415c-bd39-e9da32ec55ab)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden
na de verzending van het aanslagbiljet.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2026 p-4ea15b71d2779e3f828463ab (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-af587f13-cd21-415c-bd39-e9da32ec55ab)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2027-2031 p-90b7bb3aae00175bf566b44e (context by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
Goedgekeurd in de gemeenteraad van 27 oktober 2026
Bekendgemaakt op 29 oktober 2026
```

### ghent-public-domain-works-tax-2027-2031 p-90a18fa9a9431e5ecda22e28 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de
openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
```

### ghent-public-domain-works-tax-2027-2031 p-b28e29a01cdc09739c343bb4 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Artikel 2. Definities
Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor
leveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere
toelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,
werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,
werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,
big-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de
inname tijdelijk niet geparkeerd mag worden.
Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als inname in de zin van deze paragraaf beschouwd.
Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of
oppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode.
Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van
een jaartoelating, of binnen dezelfde vaststelling van onvergunde innames
Deelbelasting: de belasting zoals zij berekend wordt voor één inname
Beperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.
Doorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting.
Bevoegde administratie: de dienst die de vergunning voor de inname heeft afgeleverd.
Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het
```

### ghent-public-domain-works-tax-2027-2031 p-c7b1c5e87e07e69d5bd17a1a (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2027-2031 p-cf0b4544c61636e440db37e5 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Artikel 9. Overgangsbepaling
Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden
voor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari
2027.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de bouwheer van de uit te voeren werken. De aanvrager van de
vergunning tot inname van het openbaar domein of andere toelating, die zichzelf als bouwheer
aanduidt, wordt onweerlegbaar als belastingplichtige aangeduid.
Als de bouwheer niet gekend is, is de belastingplichtige de zakelijk gerechtigde van het
onroerend goed waaraan de werken worden uitgevoerd.
Als de zakelijk gerechtigde een vruchtgebruiker is en de werken ten laste vallen van de naakte
eigenaar, is de belastingplichtige de naakte eigenaar.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

```text
Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]
Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de
eerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de
vergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf
die start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog
een vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,
moet de laatste inname reeds 3 maanden beëindigd zijn.
Er is een vrijstelling van de belasting voor de innames:
a. door leden van Groep Gent
b. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform
het Decreet betreffende de materiële organisatie en werking van de erkende erediensten,
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
Deze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-b1190254-123a-41c3-8971-97d0eed7b8d9, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (cited by lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-cf2ce98eeec874c041a78cad (context by lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d)

```text
Artikel 4. Tarief
De tarieven zijn als volgt:
2026 2027 2028 2029 2030 2031
BASISTARIEVEN
t/m 15m² (€/dag) 1,68 1,72 1,75 1,75 1,79 1,86
>15m²-100m² (€/m²/dag) 0,28 0,29 0,29 0,30 0,31 0,31
>100m²-300m² (€/m²/dag) 0,42 0,43 0,44 0,45 0,46 0,47
>300m² (€/m²/dag) 0,56 0,58 0,59 0,60 0,61 0,62
TOESLAGEN
Ingenomen parkeerstrook
(€/m/dag) 0,63 0,64 0,66 0,67 0,68 0,70
Doorstroomhinder (€/dag) 90,00 92,00 94,00 96,00 98,00 100,00
Minimumbelasting
(€/werf/aanslagjaar) 51,00 52,00 53,00 54,00 55,00 56,00
Maximumbelasting
(€/werf/1e aanslagjaar) 89.000 91.500 92.500 94.500 96.500 98.500
Maximumbelasting
(€/werf/2de aanslagjaar) 133.000 135.500 138.500 141.000 144.000 147.000
Maximumbelasting
(€/werf/3de en volgende
```

### ghent-public-domain-works-tax-2026 p-316a838c4bc822c179635d02 (context by lk-af587f13-cd21-415c-bd39-e9da32ec55ab)

```text
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

### ghent-public-domain-works-tax-2027-2031 p-f17a766d5f2122c45f9cc9f2 (context by lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-page p-83fbec3a13ed0cbc2926249d (context by lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Beschrijving
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
Bekijk het gemeenteraadsbesluit van 27 oktober 2026. Het reglement vind je onderaan dat besluit en hieronder bij de documenten.
```

### ghent-public-domain-works-tax-page p-cb5b24ab10a1816b8d09b812 (cited by lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Documenten
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 juli t.e.m. 31 december 2023)
```

### ghent-public-domain-works-tax-page p-09d64f48579b1791c56c8ae7 (cited by lk-af587f13-cd21-415c-bd39-e9da32ec55ab, lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8, lk-babd644e-de34-4158-8425-9bfc1ac84efc, lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Er zijn nog 8 documenten beschikbaar
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 januari 2024 t.e.m. 31 december 2025)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 februari t.e.m. 31 december 2026)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken voor de aanslagjaren 2020-2025 (geldig van 1 januari 2020 tot 31 maart 2021)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 oktober 2018 t.e.m. 31 december 2019)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 mei 2022 t.e.m. 30 juni 2023)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 april t.e.m. 31 december 2021)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 januari 2022 t.e.m. 30 april 2022)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 t.e.m. 31 januari 2026)
```

### ghent-public-domain-works-tax-2026 p-4d5a9580fdd441b95fc96f25 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Artikel 2. Definities
Inname van het openbaar domein voor het uitvoeren van werken en hierna ook omschreven
als “inname” of “werf”: elke inname van het openbaar domein voor de uitvoering van werken
waarvoor een vergunning of andere toelating van de Stad Gent vereist is. Hiermee wordt onder
meer bedoeld steigers, werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers,
werfafsluitingen, werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal,
gevelschoring, big-bags, puincontainers, betonmolens, betonbakken, silo’s en de tijdelijke
parkeerverbodsborden die ten behoeve van de werf geplaatst worden.
Ook containers die op het openbaar domein geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als een werf beschouwd.
Doorstromingshinder: hinder voor de normale doorstroming van het verkeer, veroorzaakt door
de werf, in de vorm van een omleiding voor één of meedere verkeersmodi.
Bevoegde administratie: de dienst die de vergunning voor de inname van het openbaar
domein heeft afgeleverd.
Openbaar domein: het geheel van het openbaar domein en de openbare wegen, ongeacht het
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet
om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te
verbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
```

### flemish-housing-codex-decree-2020-07-17 p-aa5c6e125742df4b1a68103a (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
59° vervangingsbouw: een gebouw of woning volledig afbreken en op hetzelfde perceel een of meer nieuwe woningen oprichten;
59°/1 verwerkingsverantwoordelijke: de persoon, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming;
60° Vlaamse besturen:
a) de Vlaamse ministeries, agentschappen en openbare instellingen;
b) de Vlaamse provincies, gemeenten en districten;
c) de Vlaamse gemeentelijke en provinciale extern verzelfstandigde agentschappen;
d) de Vlaamse verenigingen van provincies en gemeenten, vermeld in de wet van 22 december 1986 betreffende de intercommunales, en de samenwerkingsvormen, vermeld in het decreet van 6 juli 2001 houdende de intergemeentelijke samenwerking;
e) de Vlaamse openbare centra voor maatschappelijk welzijn en de verenigingen, vermeld in hoofdstuk 12 van de organieke wet van 8 juli 1976 betreffende de Openbare Centra voor Maatschappelijk Welzijn;
f) de polders, vermeld in de wet van 3 juni 1957 betreffende de polders, en de wateringen, vermeld in de wet van 5 juli 1956 betreffende de wateringen;
g) de Vlaamse kerkfabrieken en de instellingen die belast zijn met het beheer van de temporaliën van de erkende erediensten;
61° Vlaamse Codex Ruimtelijke Ordening: de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
61°/1 Vlaamse Dienstenintegrator: de Vlaamse dienstenintegrator, vermeld in artikel 3 van het decreet van 13 juli 2012 houdende oprichting en organisatie van een Vlaamse Dienstenintegrator;
62° Vlaamse semipublieke rechtspersonen: rechtspersonen die niet behoren tot de Vlaamse besturen, doch met één of meer Vlaamse besturen een bijzondere band vertonen, doordat zij voldoen aan beide hiernavolgende voorwaarden:
a) hun werkzaamheden worden in hoofdzaak gefinancierd of gesubsidieerd door één of meer Vlaamse besturen;
b) hun werking is rechtstreeks of onrechtstreeks onderworpen aan enig toezicht in hoofde van een Vlaams bestuur middels één van de hiernavolgende regimes:
1) een administratief toezicht;
2) een toezicht op de aanwending van de werkingsmiddelen;
3) de aanwijzing, door een Vlaams bestuur, van ten minste de helft van de leden van de directie, van de raad van bestuur, of van de raad van toezicht;
63° Vlabinvest apb: het Agentschap voor Woon- en Zorginfrastructuurbeleid voor Vlaams-Brabant, opgericht als het Agentschap voor Grond- en Woonbeleid voor Vlaams-Brabant bij artikel 1 van het besluit van de provincieraad van Vlaams-Brabant van 22 oktober 2013, en omgevormd tot het Agentschap voor Woon- en Zorginfrastructuurbeleid voor Vlaams-Brabant bij besluit van de provincieraad van Vlaams-Brabant;
64° welzijnsvereniging: een vereniging als vermeld in deel 3, titel 4, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur;
```

### flemish-housing-codex-decree-2020-07-17 p-c6b3de1aea68a81ae666bc24 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
65° werkdag: elke kalenderdag, behalve een zaterdag, een zondag of een wettelijke feestdag;
65° /1 werkingsgebied: een werkingsgebied als vermeld in artikel 4.37;
66° woning: elk onroerend goed of het deel ervan dat hoofdzakelijk bestemd is voor de huisvesting van een gezin of alleenstaande;
67° woonbehoeftig: verkerend in een feitelijke economische en maatschappelijke situatie waarin een behoorlijke huisvesting slechts kan worden verworven of behouden met extra of omvattende steun;
68° woongebied: de gebieden die:
a) ofwel geordend worden door een ruimtelijk uitvoeringsplan en sorteren onder de categorie van gebiedsaanduiding “wonen”;
b) ofwel geordend worden door een plan van aanleg en aangewezen zijn als woongebied in de zin van artikel 5.1.0 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen;
69° wooninspecteur: het personeelslid van de dienst die door de Vlaamse Regering belast is met het woonbeleid en die belast is met de handhaving van de woningkwaliteitsbewaking, vermeld in boek 3, deel 9, die met toepassing van artikel 1.8, § 2, tweede lid, door de Vlaamse Regering aangewezen wordt als wooninspecteur;
70° woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren.
Een woonproject is sociaal wanneer het de realisatie van sociale huurwoningen, sociale koopwoningen of sociale kavels, met inbegrip van de eventuele gemeenschappelijke voorzieningen en bescheiden huurwoningen betreft.
Een sociaal woonproject is gemengd wanneer aan minstens één van de volgende voorwaarden is voldaan:
a) het woonproject omvat of realiseert een menging van sociale huurwoningen met sociale koopwoningen en/of bescheiden huurwoningen;
b) de sociale huurwoningen en/of sociale koopwoningen worden zodanig geïntegreerd in de bestaande woonstructuur dat er een menging ontstaat met woningen van de privésector;
71° woonreservegebied: de als dusdanig op een plan van aanleg aangewezen gebieden;
72° woonuitbreidingsgebied: de gebieden, aangewezen in een plan van aanleg op grond van artikel 5.1.1 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerpgewestplannen en de gewestplannen;
73° woonwagen: een woongelegenheid, gekenmerkt door flexibiliteit en verplaatsbaarheid, bestemd voor permanente en niet-recreatieve bewoning;
74° ...;
75° zorgvoorziening: een voorziening van een door de Vlaamse Gemeenschap erkende organisatie die activiteiten uitoefent op het domein van de zorgverstrekking, de gezondheidsopvoeding, de preventieve gezondheidszorg, het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de personen met een handicap, de ouderen, de jeugdbescherming of de sociale hulpverlening aan gedetineerden met het oog op hun sociale reintegratie, vermeld in artikel 5, § 1, I en II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van organisaties die activiteiten uitoefenen op het domein van het medisch verantwoord sporten en centra voor leerlingenbegeleiding.
De Vlaamse Regering kan de betekenis van bovengenoemde begrippen nader omschrijven, met uitzondering van de punten 3°, 6°, 11°, 12°, 14°, 15°, 20°, 26°, 32°, 39°, 40°, 43°, 45°, 46°, 47°, 60°, 61°, 62°, 68°, 71°, 72°, 74° en 75°.
```

### flemish-housing-codex-decree-2020-07-17 p-8add31f4fbbfb38d57eba10e (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
§2. De Vlaamse Regering bepaalt per vorm van steunverlening de criteria voor de evaluatie van de feitelijke situatie, bedoeld in paragraaf 1, eerste lid, 67°, waarbij de inkomensgrenzen telkens worden vastgesteld in verhouding tot de gezinssamenstelling.
De Vlaamse Regering kan een bijzondere regeling treffen ten aanzien van de huurder, die niet onder de toepassing valt van boek 6 en wiens recht op wonen wordt uitgeoefend met toepassing van woonbehoeftigheidsvoorwaarden die niet werden bepaald volgens het eerste lid, wanneer de betrokken woning een sociale huurwoning wordt.
```

### ghent-public-domain-works-tax-2027-2031 p-af9d22e933712b66489bba49 (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-babd644e-de34-4158-8425-9bfc1ac84efc)

```text
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject dat wordt opgezet om te voorzien in de
huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren, zoals
bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Werkdagen: maandag tot vrijdag, met uitzondering van Belgische en Vlaamse wettelijke
feestdagen.
```

### ghent-public-domain-works-tax-2027-2031 p-03a4328289ef35358910927c (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-babd644e-de34-4158-8425-9bfc1ac84efc)

```text
Artikel 3. Berekeningsgrondslag
De deelbelasting wordt berekend per in de vergunning voorziene of onvergunde inname.
De deelbelasting wordt berekend in functie van de duur, de oppervlakte en de hinder van de
inname zoals bepaald in de vergunning, de melding, of het proces-verbaal.
De deelbelastingen worden opgeteld tot één belastingaanslag per geheel.
Wanneer de inname vergund is, wordt de belasting gevestigd op basis van de startdatum,
einddatum, en oppervlakte die in de vergunning is vastgelegd. Wanneer de vergunning een
afwijkend aantal dagen bevat bij niet-continue inname, wordt de belasting bepaald op basis
van dat afwijkend aantal dagen.
Wanneer de inname onvergund is, wordt de belasting gevestigd op basis van de datum van de
vaststelling, hetzij op basis van de periode tussen twee of meer vaststellingen, en op basis van
de oppervlakte opgenomen in de vaststelling.
Voor het berekenen van de deelbelasting wordt de oppervlakte in vierkante meter afgerond
naar de bovenliggende vierkante meter.
De parkeertoeslag is bijkomend verschuldigd per geheel of gedeeltelijk ingenomen
parkeerplaats. Wanneer een parkeerstrook niet in aparte parkeerplaatsen is ingedeeld, wordt 1
parkeerplaats gerekend per begonnen strook van 5,4 meter.
```

### ghent-public-domain-works-tax-2027-2031 p-14a9c65120b4af7ac15d00fd (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1)

```text
Artikel 4. Tarief
De belasting wordt per geheel gevestigd en wordt bepaald als de som van de deelbelastingen,
afgerond naar de bovenliggende euro.
De deelbelasting wordt bepaald als (aantal dagen inname x oppervlakte x basistarief x
hinderfactor) + (aantal dagen inname x aantal parkeerplaatsen x parkeertoeslag)
De tarieven zijn als volgt:
2027 2028 2029 2030 2031
Basistarief (€/m²/dag) 0,58 0,59 0,60 0,62 0,63
Parkeertoeslag
(€/plaats/dag) 11,00 11,22 11,44 11,67 11,91
Minimumbelasting
(€/aanslag) 52,00 53,00 54,00 55,00 56,00
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 2 van 4
De hinderfactor wordt bepaald als volgt:
a. De gemotoriseerde impact bedraagt 0 als er geen hinder is voor gemotoriseerd verkeer, 1
voor beperkte hinder, 2 voor doorstroomhinder
b. De impact zwakke weggebruiker bedraagt 0 als er geen hinder is voor voetgangers of
fietsers, 1 voor beperkte hinder, 2 voor doorstroomhinder
De totale hinderfactor bedraagt 1 + (0,75 x gemotoriseerde impact) + (0,75 x impact zwakke
weggebruiker).
```

### ghent-public-domain-works-tax-2027-2031 p-012fed287ef9add4dde05425 (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1)

```text
De oppervlakte buiten de aangevraagde inname, waarin tijdelijk niet geparkeerd mag worden,
geeft enkel aanleiding tot toepassing van de parkeertoeslag, niet het basistarief.
De deelbelasting voor een onvergunde inname wordt belast aan een tarief dat 100% hoger ligt
dan bovenstaande tarieven.
De belasting is ineens en ondeelbaar verschuldigd voor de hele vergunning, op basis van de
tarieven die geldig zijn op de startdatum van de vergunning.
```

### ghent-public-domain-works-tax-2027-2031 p-6419474bafd96288b98f8676 (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de natuurlijke persoon of rechtspersoon die de vergunning aanvraagt.
Als er geen vergunning is aangevraagd, is de belastingplichtige de natuurlijke persoon of
rechtspersoon die de openbare ruimte effectief inneemt.
Als de personen vermeld in § 1 en § 2 niet gekend zijn, is de belastingplichtige de zakelijk
gerechtigde van het onroerend goed waaraan de werken, levering of verhuisbeweging worden
uitgevoerd.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2027-2031 p-3e115363ba2848ec83d5e01b (cited by lk-1076bfd9-c6dd-4aba-b860-93046c3036b1, lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8)

```text
Artikel 6. Vrijstellingen
Er is een vrijstelling van de belasting voor de vergunningen van één dag. Voor de toepassing
van deze vrijstelling worden meerdere aaneensluitende vergunningen samen genomen.
Er is een vrijstelling van de belasting voor de innames:
a. door of voor leden van Groep Gent.
b. door of voor de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen
conform het Decreet betreffende de materiële organisatie en werking van de erkende
erediensten.
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 9.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
d. De vrijstellingen in deze paragraaf zijn beperkt tot de eerste drie aanslagjaren, vanaf de
eerste inname van eenzelfde project.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2027-2031 p-a3255702a486dc746d3bec34 (cited by lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8)

```text
Er is een vrijstelling van de belasting indien de vergunning niet doorgaat, en dit ten laatste vier
werkdagen vóór de voorziene start van de vergunning wordt gemeld aan de bevoegde
administratie. Meldingen na de vergunde startdatum geven geen recht op vrijstelling of
vermindering.
```

### ghent-public-domain-works-tax-page p-805f7deb41fe6e017aaa357f (context by lk-d965db7c-0945-4d40-b518-c5db7d3d450e)

```text
Voet
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2°; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### road-code-1975 p-df9081790d051541c42671e6 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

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
Dossiernummer : 1975120131
Naar boven
Naar boven
```

### road-code-1975 p-fe8aa15bc3598bc2e90e6fe5 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Titel
1975120109
1 DECEMBER 1975. - Koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer [en van het gebruik van de openbare weg] (WEGCODE). <KB 2003-04-04/66, art. 1, 025; Inwerkingtreding : 01-01-2004>
(NOTA: Opgeheven voor het Waalse Gewest door BESL 2025-07-17/20, art. 29; Inwerkingtreding : 01-09-2026)
(NOTA: Opgeheven voor het Brussels Hoofdstedelijk Gewest op 01-09-2026 door <BESL 2024-08-29/06, art. 25, 108; Inwerkingtreding : 13-10-2024>)
(NOTA : Raadpleging van vroegere versies vanaf 25-09-1990 en tekstbijwerking tot 16-10-2026)
Publicatie: 9 december 1975
Nummer: 1975120109
bladzijde: 15627
Dossiernummer: 1975-12-01/31
Inwerkingtreding : 1 mei 1976
Deze tekst wijzigt de volgende tekst:
2024008489
110 gearchiveerde versies
170 uitvoeringbesluiten
```

### road-code-1975 p-1dc5c4b196473c5e45820e56 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Inhoudstafel
TITEL I. - INLEIDENDE BEPALINGEN.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

