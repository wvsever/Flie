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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at ea670df635c2721b9fe9378fe267843e42f856d1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at ea670df635c2721b9fe9378fe267843e42f856d1"
 }
]
```

## lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6

- inputSha256: `6643cdd152420e1001df66ca30f1d27156c29f769ca299ad8ee1ec0a4b40d25e`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context), ghent-parking-annual-permit-regulation-2018/p-c6097faa1dd6e359e517adcf (cited), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (cited), ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (context), ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (cited), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4: a new authorisation is applied for on the city's web form before 1 November of the preceding year or before 1 May of the same year, with an activity report proving at least 50 jobs a year (or a business plan for new or growing companies); a renewal is applied for before 1 November of the running year; each authorisation expires on 31 December; the decision is delivered within 2 weeks of the college's decision, and a timely renewal not decided before 31 December is extended by law until notice of the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de\nbevoegde dienst, via het aanvraagformulier op de website van de Stad Gent."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50\nverschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag\ngeleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen\nin groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze\ndrempel in het eerstvolgende activiteitenjaar haalbaar is."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van\nhet jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil\nmaken, of vóór 1 mei van datzelfde jaar."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b078f69a9b0a86064b2ad01e","quote":"Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar\nvan de lopende jaartoelating een verlengingsaanvraag indienen."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken\nna de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen\ndezelfde termijn in kennis gesteld van de weigeringsbeslissing."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een\ntijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege\nverlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van\ndit reglement en alle bepalingen strikt te zullen naleven."}],"actor":{"text":"A company applying for or renewing an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Submits the application to the competent service through the application form on the City of Ghent website, with all information needed to assess eligibility; by applying it declares it knows the regulation and will comply strictly.","evidenceIds":["e1","e8"]},"conditions":[{"text":"First application: proof of at least 50 different jobs a year through an activity report; new and growing companies may support the application with a business plan showing the threshold is achievable in the next activity year.","evidenceIds":["e2"]}],"timing":[{"text":"New authorisation: before 1 November of the year preceding the year of use, or before 1 May of that same year. Renewal: before 1 November of the year of the running authorisation. Each authorisation expires on 31 December unless stated otherwise.","evidenceIds":["e3","e4","e5"]},{"text":"The applicant receives the new or renewed authorisation, or notice of refusal, within 2 weeks after the college's decision; if the college has not decided on a timely renewal before 31 December, the running authorisation is extended by law until notice of the decision.","evidenceIds":["e6","e7"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The 2019 transitional application dates (1 March and 1 June 2019) and art. 8 are spent.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-1d190250-d87d-41f2-bc63-dd76a56889ab

- inputSha256: `e9a7781462447fa5776f657225a34658f6f0a9e8a7a6b3e110db2baf80cce516`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-87a61582ff0d70f3d32f8146 (cited), ghent-parking-annual-permit-regulation-2018/p-db8ea65cd61397884b8ef613 (context), ghent-parking-annual-permit-regulation-2018/p-eace0a80a4f7287264615d4e (context), ghent-parking-annual-permit-regulation-2018/p-6c0735a29dc751647be276d3 (cited), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d190250-d87d-41f2-bc63-dd76a56889ab","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 8 and art. 7, § 4: the holder takes all reasonable measures to prevent damage to the public road and public domain, reports existing damage in writing before using the authorisation, and damage caused by its use can always be recovered from the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-87a61582ff0d70f3d32f8146","quote":"§ 8. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van schade\naan de openbare weg of aan het openbaar domein en aanhorigheden. Reeds aanwezige schade\nmoet vóór het gebruik van de jaartoelating schriftelijk gemeld worden."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-6c0735a29dc751647be276d3","quote":"§ 4. Schade aan de openbare weg, het openbaar domein of aanhorigheden, ten gevolge van het\ngebruik van een jaartoelating, kan steeds verhaald worden op de houder ervan."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Takes all reasonable measures to prevent damage to the public road or the public domain and its appurtenances, and reports damage already present in writing.","evidenceIds":["e1"]},"conditions":[{"text":"Damage to the public road, public domain or appurtenances resulting from use of the authorisation can always be recovered from the holder.","evidenceIds":["e2"]}],"timing":[{"text":"Existing damage is reported before the authorisation is used.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","To whom the written report of existing damage is addressed is not stated in § 8.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-2dfcab48-a869-41a8-a859-2ad206e4be8b

- inputSha256: `26a9b650173292eb045f9b75ed5f3331e6bad7f8b442548663e752c2a0beeabc`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (cited), ghent-parking-annual-permit-regulation-2018/p-b37bdc293b80726901d7c6b1 (cited), ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (cited), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dfcab48-a869-41a8-a859-2ad206e4be8b","kind":"exception","title":"Ghent parking annual authorisation (2018), art. 4, § 3: an application may be refused if the company does not meet the conditions or made false or misleading statements; a renewal may also be refused for fewer than 50 notifications a year, fraud or other abuse, or repeated breaches of the conditions of use; after such a refusal the company or its legal successor cannot apply for the next calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de\nonderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande\nvalse of misleidende verklaringen heeft afgelegd."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende\ngevallen:\n Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit\nreglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;\n Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform"},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-387b9ebd7903c0e80a923e3c","quote":"artikel 5,§3;\n Fraude of ander misbruik bij toepassing van de jaartoelating;\n Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.\nBij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar\nrechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-ded2717da3a1b1fafbbc20d8","quote":"Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving\nvan de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals\nbedoeld in artikel 5,§3 van dit reglement."}],"actor":{"text":"The college of mayor and aldermen (on the competent service's advice) deciding on an application or renewal.","evidenceIds":["e1","e4"]},"action":{"text":"May refuse a new authorisation where the company does not meet the conditions or made false or misleading statements, and a renewal for the same reasons or where the company made fewer than 50 notifications a year, committed fraud or other abuse, or repeatedly breached the conditions of use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A renewal assessment also considers compliance in the past period, including the number of notifications under art. 5, § 3.","evidenceIds":["e4"]}],"timing":[{"text":"After refusal on one of these grounds, no new application for the next calendar year by the company or its legal successor.","evidenceIds":["e3"]}],"quantities":[{"text":"Fewer than 50 notifications a year is a refusal ground for renewal.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-820a49f4-642a-4c98-a6ad-842f80a8a872

- inputSha256: `24d1b38ba94b6b506159635502b7c588df4cf1e92524b3ae1025689816017ff9`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (cited), ghent-public-domain-works-tax-2026/p-4ea15b71d2779e3f828463ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-820a49f4-642a-4c98-a6ad-842f80a8a872","kind":"deadline","title":"Ghent public-domain works occupation tax 2026, art. 7: the tax is collected by assessment roll (kohierbelasting) and must be paid within two months after the assessment notice is sent; late-payment and moratorium interest apply as for national income taxes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden\nna de verzending van het aanslagbiljet."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de\nRijksbelastingen op de inkomsten."}],"actor":{"text":"The taxpayer of the 2026 public-domain works occupation tax.","evidenceIds":["e1"]},"action":{"text":"Pays the roll tax.","evidenceIds":["e1"]},"conditions":[{"text":"Late-payment and moratorium interest apply as for national income taxes.","evidenceIds":["e2"]}],"timing":[{"text":"Within two months after the assessment notice is sent.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The 2027-2031 regulation (art. 7) keeps the roll collection and interest but its copy sets no two-month payment term; that difference was not resolved.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-93cf6fce-dd0b-434a-b3f2-215023fbc526

- inputSha256: `81086b3817480aa27f675b73581992a02950249766e030c2c438508318d28cf6`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6 (version from 1 February 2026): the first calendar day from the permitted (or duly notified later) start is exempt from the base tax and the parking-strip surcharge, but not for a site that started without a permit, and again for the same location only after the last occupation ended 3 months earlier; occupations by Groep Gent, recognised worship and social housing projects (pro rata for mixed projects) are exempt for the first three assessment years, as are occupations covered by a cooperation agreement that expressly grants the exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de\neerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de\nvergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf\ndie start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog\neen vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,\nmoet de laatste inname reeds 3 maanden beëindigd zijn."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.\nWanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Taxpayers for occupations of the public domain for works in Ghent (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the base tax and the parking-strip surcharge for the first calendar day counted from the permitted start date, or from a later start date notified under art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"A site that starts without a permit cannot benefit, even if a permit is obtained later; for the same location the exemption applies again only if the last occupation ended at least 3 months earlier.","evidenceIds":["e1"]}],"exceptions":[{"text":"Full exemption for occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover, and for social housing projects (pro rata to gross floor area for mixed projects), limited to the first three assessment years of the site; and for occupations defined in a cooperation agreement or addendum that expressly grants this exemption as the city's share against the contractor's or client's exceptional efforts for the MinderHinder policy or other city policy objectives.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 6 marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-bea43a2e-7995-4986-a6cc-0c1c70d57702

- inputSha256: `19aba6c249ddd7a5b029c9b0aaedbaa37017941ae951900ba0e36fe496b7e3ac`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (cited), ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (cited), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bea43a2e-7995-4986-a6cc-0c1c70d57702","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, § 3: each use of the annual authorisation is notified at the latest 4 working days before the desired start through the city's digital portal; a later occupation needs the competent service's prior e-mail consent, a portal failure is reported without delay, and the authorisation gives no priority over other occupations of public space","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang\ngemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de\njaartoelating ontvangt een bevestiging van de melding."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van\nde bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem\nmet het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al\ndan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit\nten opzichte van andere innames van publieke ruimte."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-9bc0fa972af22bb19bf47fe9","quote":"§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de\njaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie\nonmiddellijk te verwijderen."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Notifies each use through the digital portal on the City of Ghent website and receives a confirmation.","evidenceIds":["e1"]},"conditions":[{"text":"If the term cannot be met for whatever reason, the occupation may only go ahead with the competent service's prior consent by e-mail; a technical problem with the portal preventing timely notification is reported to the service without delay.","evidenceIds":["e2"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the service may always refuse a use at a given place or date for mobility, safety or liveability reasons and ask for immediate removal of signs already placed.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest 4 working days before the desired start.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","'Werkdagen' is not defined in this regulation.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221

- inputSha256: `4d9aa926b99c7ba63c0abaf886a7b4a75134cc9185a1bc2a9460bbbc55569ed4`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (context), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (cited), ghent-parking-annual-permit-regulation-2018/p-d2be7ab781e3bf58f7df885b (cited), ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (cited), ghent-parking-annual-permit-regulation-2018/p-2b155fdcd5af9d1fa3bc3859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, §§ 5-6: no-parking signs and other legally required signalling are placed in full conformity with traffic rules before the occupation starts, at the latest 48 hours before, and removed immediately after; the number plates of vehicles parked between the signs at that moment are reported through the city's e-form by the same deadline; each sign's blue sub-plate carries a transparent sticker 'Jaartoelating' with the reference number, dates and hours limited to what is necessary, and the holder's name and phone number on the back","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de\naanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn\nonmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden\nom op eigen kosten bijkomende signalisatie te plaatsen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,\ntevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op\ndat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via\nhet daartoe bestemde e-formulier op de website van de Stad Gent."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een\ntransparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden\nreferentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel\n4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van\nonderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet\nlanger dan noodzakelijk onttrokken worden aan het publiek gebruik."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer\nvan de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-11224b53ca19b8f5a4ab517b","quote":"§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de\ntechnische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het\nbestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale\nbestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Places the no-parking signs and other legally required signalling fully in line with the traffic rules before the occupation starts, removes them immediately afterwards, and reports the number plates of vehicles parked between the signs through the city's e-form; may be required to place additional signalling at its own cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Each sign's blue sub-plate carries a transparent sticker reading 'Jaartoelating' with the reference number, made from the digital file and technical requirements the holder receives (the holder orders stickers itself; the file may not be distributed); third parties may use the sticker only as subcontractors of the holder; dates and hours are filled in so that parking places are not withdrawn longer than necessary; the back of each sign shows the holder's name and phone number legibly and indelibly.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Signs placed at the latest 48 hours before the start of the occupation, which is also the deadline for reporting the plates of vehicles parked between them.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-dd912544-4523-442d-9b18-113d7a7dc9ae

- inputSha256: `f1275d2826e9c7c5e3e6d49ba499e56bf7e4886381785366fea5b498e1f38d20`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-42a4f60870d79e807cc9ed67 (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (cited), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context), ghent-parking-annual-permit-regulation-2018/p-88201575c1ae0024afe49f5f (cited), ghent-parking-annual-permit-regulation-2018/p-2e1f711b40e59eed1b028c39 (cited), ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd912544-4523-442d-9b18-113d7a7dc9ae","kind":"threshold","title":"Ghent annual authorisation for temporary occupation of parking places (2018), arts. 1 and 3: companies that carry out at least 50 different jobs a year in Ghent needing temporary parking occupation for construction works or removals qualify; each different job may occupy at most 20 m of parking places for at most 5 consecutive calendar days with temporary E1 no-parking signs under a notification system instead of the regular permit; construction jobs at the same location count as different only with at least 7 calendar days between them; the regulation does not apply to Groep Gent or to utility and infrastructure works and maintenance of the city's public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-32bfbfff4557861f8d6d586f","quote":"Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om\ntijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.\nDeze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op\nregelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.\nplaatsen van bouwcontainers of verhuisliften)."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij\nhet noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit\nreglement, komen in aanmerking voor een jaartoelating."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:\n Opdrachten in het kader van bouwwerken op verschillende locaties;\n Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op\nverschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;\n Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op\nverschillende locaties of op verschillende momenten."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht\nparkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur\nvan 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-\nborden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure\nvan de Stad Gent."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-2e1f711b40e59eed1b028c39","quote":"§ 2. Dit reglement is niet van toepassing op:\na. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;\nb. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het\nopenbaar domein van de Stad Gent."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder\nvolgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen)."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw."}],"actor":{"text":"Companies that regularly deliver goods or services in Ghent in connection with construction works (building or renovating a building) or removals.","evidenceIds":["e1","e7"]},"action":{"text":"May obtain an annual authorisation to occupy non-reserved public parking places temporarily with E1 no-parking signs through a notification system that departs from the regular permit procedure.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"At least 50 different jobs a year in Ghent that need temporary parking occupation; different jobs are construction jobs at different locations, construction jobs at the same location at different moments at least 7 calendar days apart, or removals from, to or within Ghent at different locations or moments.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not applicable to annual authorisations for organisations and services of Groep Gent, nor to those for utility and infrastructure works and maintenance of the City of Ghent's public domain.","evidenceIds":["e5"]}],"quantities":[{"text":"Per different job: at most 20 metres of parking places, for at most 5 consecutive calendar days.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-f36d7316-5635-453d-9749-0356eb219ef4

- inputSha256: `14c47302e0ae5e495e3e3873c8eacd64691b2a136822ede4ce994096fe25392b`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (cited), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f36d7316-5635-453d-9749-0356eb219ef4","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, §§ 1-2: the authorisation is used only for the holder's own business, which stays directly liable for subcontractors, and is shown on site with the notification proof; it covers only parking occupations with temporary E1 signs for construction or removal deliveries that hinder traffic not or minimally, last at most 5 consecutive calendar days, take at most 20 m, change no signalling and are not used for parking vehicles; any other occupation needs a timely regular permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de\nonderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op\nonderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de\nnaleving van dit reglement."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van\nmelding overeenkomstig artikel 5,§3."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve\nvan het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,\nmiddels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname\nstrikt voldoet aan de volgende criteria:\na. Het verkeer wordt niet of minimaal belemmerd, en\nb. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en\nc. De inname neemt in de lengte niet meer dan 20 meter in beslag, en\nd. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en\ne. De inname wordt niet gebruikt voor het parkeren van voertuigen."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is\nderhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht\nparkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer\ndan 20 meter."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet\ntijdig via de reguliere vergunningsprocedure aangevraagd worden."}],"actor":{"text":"The holder of the annual authorisation (also liable for its subcontractors).","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for its own business activities and only for parking occupations with temporary E1 no-parking signs for delivering goods or services for construction works or removals, and can show the authorisation and the proof of notification on site at all times.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per different job, cumulatively: traffic is not or minimally obstructed; the occupation lasts no longer than 5 consecutive calendar days; it is at most 20 m long; it implies no change to fixed or other signalling; it is not used for parking vehicles. Splitting one job to exceed 5 days or 20 m is not allowed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Any occupation not meeting these criteria must be applied for in time through the regular permit procedure.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 5 consecutive calendar days and 20 metres per job.","evidenceIds":["e3","e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9

- inputSha256: `6dcefb446ec2527883dc6acb63cf8a8c7045314b776a6592f1a4d213d0db760c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): the contractor respects and keeps intact the infrastructure present (of utility companies, the road manager and third parties); existing sewers, utility lines, inspection pits and house connections stay intact and may be moved or adapted only with the prior permission of the owner or manager; directional stones, frames, street pots, covers and marker posts met are left in place or put back at the right level or coordinates; drainage is safeguarded at all times and gullies stay free, with particular attention when cleaning the road, storing material, dewatering and finishing the works; works follow the answer to the works request, the relevant SB 250 provisions and, in Ghent, any further conditions the City sets in the applicable permits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Keep existing infrastructure intact and drainage free during the works, and carry out the works under the conditions set.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Existing sewers, utility lines, (inspection) pits and house connections stay intact; moving or adapting them requires the prior permission of the owner or manager.","evidenceIds":["e2","e3"]},{"text":"Directional stones, frames, street pots, covers and marker posts encountered are left in place or put back at the right level or coordinates if they had to be removed temporarily.","evidenceIds":["e4","e5"]},{"text":"Drainage is safeguarded at all times and gullies kept free, with specific attention when cleaning the road, storing, dewatering, executing and finishing the works.","evidenceIds":["e8","e9"]},{"text":"All relevant provisions of the latest SB 250 apply unless agreed otherwise, and the works follow all modalities and conditions in the answer to the works request; the City may impose conditions not in the Code or deviating from it.","evidenceIds":["e6","e7","e10"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","The SB 250 standard specification is still not archived (follow-up of 10 December 2026); its relevant provisions were not read.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-parking-annual-permit-regulation-2018 p-27b1d8010dfd1a6c0b09a68f (context by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 4. Aanvraagprocedure
```

### ghent-parking-annual-permit-regulation-2018 p-c6097faa1dd6e359e517adcf (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6)

```text
§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de
bevoegde dienst, via het aanvraagformulier op de website van de Stad Gent.
De aanvraag moet alle nodige informatie bevatten om te beoordelen of de onderneming in
aanmerking komt voor een nieuwe of verlengde jaartoelating, overeenkomstig dit reglement.
Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50
verschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag
geleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen
in groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze
drempel in het eerstvolgende activiteitenjaar haalbaar is.
Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van
dit reglement en alle bepalingen strikt te zullen naleven.
Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december.
a. Nieuwe aanvraag
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 2 van 6
De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van
het jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil
maken, of vóór 1 mei van datzelfde jaar.
Voor een jaartoelating geldig in 2019 wordt de eerste aanvraagperiode afgesloten op 1
maart en de tweede op 1 juni 2019.
b. Verlenging
```

### ghent-parking-annual-permit-regulation-2018 p-b078f69a9b0a86064b2ad01e (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar
van de lopende jaartoelating een verlengingsaanvraag indienen.
```

### ghent-parking-annual-permit-regulation-2018 p-ded2717da3a1b1fafbbc20d8 (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de
uiterste indieningsdatum.
De bevoegde dienst onderzoekt of de aanvraag volledig is en overeenstemt met de
voorwaarden van het reglement, en kan daarbij alle nuttige inlichtingen inwinnen bij de
aanvrager of derden.
Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving
van de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals
bedoeld in artikel 5,§3 van dit reglement.
De bevoegde dienst legt de aanvraag met een advies ten gronde voor aan het college van
burgemeester en schepenen.
```

### ghent-parking-annual-permit-regulation-2018 p-387b9ebd7903c0e80a923e3c (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
artikel 5,§3;
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Bij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar
rechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar.
```

### ghent-parking-annual-permit-regulation-2018 p-c77c4476f52f0d834ba95b4f (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-2dfcab48-a869-41a8-a859-2ad206e4be8b, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken
na de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen
dezelfde termijn in kennis gesteld van de weigeringsbeslissing.
Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een
tijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege
verlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag.
```

### ghent-parking-annual-permit-regulation-2018 p-11224b53ca19b8f5a4ab517b (cited by lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de
technische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het
bestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale
bestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden.
```

### ghent-parking-annual-permit-regulation-2018 p-aeb6d04c65ad11b38b53632e (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 7. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van
misbruiken, ongevallen of hinder (zoals het degelijk vastmaken van verkeersborden, palen en
voeten). De geplaatste signalisatie mag geen belemmering vormen voor het veilig en vlot
verkeer op de rijweg, voet- en fietspaden. De borden worden op of tegen de parkeerstrook of
op de berm geplaatst, niet op het voet- of fietspad. Hiervan mag enkel afgeweken worden als
er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het veilig en vlot verkeer
van voetgangers en fietsers zo min mogelijk in het gedrag komt.
```

### ghent-parking-annual-permit-regulation-2018 p-87a61582ff0d70f3d32f8146 (cited by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 8. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van schade
aan de openbare weg of aan het openbaar domein en aanhorigheden. Reeds aanwezige schade
moet vóór het gebruik van de jaartoelating schriftelijk gemeld worden.
```

### ghent-parking-annual-permit-regulation-2018 p-db8ea65cd61397884b8ef613 (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 9. De Stad Gent kan op geen enkele wijze aansprakelijk gesteld worden voor het gebruik of
misbruik van jaartoelatingen die in het kader van dit reglement zijn toegekend, noch voor enige
schade die de houder van een jaartoelating of derden ten gevolge daarvan ondervinden.
```

### ghent-parking-annual-permit-regulation-2018 p-eace0a80a4f7287264615d4e (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 3. De sanctie van artikel 7,§1,d kan toegepast worden na vaststelling van
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Na intrekking van de jaartoelating kan de onderneming of haar rechtsopvolger geen nieuwe
aanvraag indienen voor het eerstvolgende kalenderjaar.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 5 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-6c0735a29dc751647be276d3 (cited by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
§ 4. Schade aan de openbare weg, het openbaar domein of aanhorigheden, ten gevolge van het
gebruik van een jaartoelating, kan steeds verhaald worden op de houder ervan.
```

### ghent-parking-annual-permit-regulation-2018 p-aaad461ff3d546b9a951de56 (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab)

```text
Artikel 8. Overgangsbepalingen
Jaartoelatingen die in 2018 zijn uitgereikt of verlengd, worden van rechtswege verlengd in 2019 tot
de datum van de kennisgeving van de beslissing over een nieuwe aanvraag onder dit reglement, op
voorwaarde dat de aanvraag ingediend is vóór het verstrijken van de eerste aanvraagperiode zoals
bepaald in artikel 4,§1,a. Zoniet vervalt de jaartoelating van rechtswege op 1 maart 2019.
```

### ghent-parking-annual-permit-regulation-2018 p-b37bdc293b80726901d7c6b1 (cited by lk-2dfcab48-a869-41a8-a859-2ad206e4be8b)

```text
§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de
onderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande
valse of misleidende verklaringen heeft afgelegd.
De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende
gevallen:
 Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit
reglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;
 Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform
```

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (context by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2026 p-bcd879ef59488dfc4c54d3f2 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden
na de verzending van het aanslagbiljet.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2026 p-4ea15b71d2779e3f828463ab (context by lk-820a49f4-642a-4c98-a6ad-842f80a8a872)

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

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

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

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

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

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve
van het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,
middels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname
strikt voldoet aan de volgende criteria:
a. Het verkeer wordt niet of minimaal belemmerd, en
b. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en
c. De inname neemt in de lengte niet meer dan 20 meter in beslag, en
d. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en
e. De inname wordt niet gebruikt voor het parkeren van voertuigen.
Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is
derhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht
parkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer
dan 20 meter.
Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet
tijdig via de reguliere vergunningsprocedure aangevraagd worden.
```

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang
gemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de
jaartoelating ontvangt een bevestiging van de melding.
Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van
de bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem
met het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst.
Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al
dan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit
ten opzichte van andere innames van publieke ruimte.
```

### ghent-parking-annual-permit-regulation-2018 p-9bc0fa972af22bb19bf47fe9 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de
jaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie
onmiddellijk te verwijderen.
```

### ghent-parking-annual-permit-regulation-2018 p-448c1c6dad2be2996dd6d4f4 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de
aanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn
onmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden
om op eigen kosten bijkomende signalisatie te plaatsen.
De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,
tevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op
dat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via
het daartoe bestemde e-formulier op de website van de Stad Gent.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 4 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-d2be7ab781e3bf58f7df885b (cited by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een
transparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden
referentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel
4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van
onderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1.
De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet
langer dan noodzakelijk onttrokken worden aan het publiek gebruik.
Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer
van de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld.
```

### ghent-parking-annual-permit-regulation-2018 p-2b155fdcd5af9d1fa3bc3859 (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. De Stad Gent is in geen geval verantwoordelijk voor vertragingen die te wijten zijn aan de
aanvrager zelf of aan derden.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 3 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-42a4f60870d79e807cc9ed67 (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 9. Inwerkingtreding ....................................................................................................................................... 6
Reglement
```

### ghent-parking-annual-permit-regulation-2018 p-32bfbfff4557861f8d6d586f (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 1. Doel
Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om
tijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.
Deze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op
regelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.
plaatsen van bouwcontainers of verhuisliften).
```

### ghent-parking-annual-permit-regulation-2018 p-e8a02fb793e424093205045d (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 2. Definities
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder
volgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen).
Verkeersreglementering: alle verkeersregels die wettelijk zijn vastgesteld, met inbegrip van de
aanvullende verkeersreglementen van de Stad Gent.
Reguliere vergunningsprocedure: de procedure voor het bekomen van een voorafgaande
schriftelijke vergunning zoals vereist door het politiereglement op de privatieve ingebruikneming
van de openbare weg van de Stad Gent.
Parkeerverbodsbord: verkeersbord van het type E1 (parkeerverbod), met een blauw onderbord dat
aanduidt tijdens welke periode het verbod geldt.
Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 1 van 6
Verhuizingen: alle activiteiten verbonden aan het verhuizen van goederen tussen verschillende
adressen, met uitzondering van de belevering van bedrijven en handelszaken.
Groep Gent: het geheel van publiekrechtelijke organisaties die specifiek actief zijn op het
grondgebied van de Stad Gent en waarvan de doelstellingen en activiteiten volledig of voor een
significant deel voortvloeien uit het Strategisch Meerjarenplan zoals goedgekeurd door de
democratisch verkozen organen van de Stad.
```

### ghent-parking-annual-permit-regulation-2018 p-48d13cf751c2d0f982799bad (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 3. Doelgroep en toepassingsgebied
```

### ghent-parking-annual-permit-regulation-2018 p-88201575c1ae0024afe49f5f (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 1. Dit reglement is bedoeld voor ondernemingen die op regelmatige basis goederen of diensten
leveren in het kader van bouwwerken of verhuizingen op het grondgebied van de Stad Gent.
Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij
het noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit
reglement, komen in aanmerking voor een jaartoelating.
Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:
 Opdrachten in het kader van bouwwerken op verschillende locaties;
 Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op
verschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;
 Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op
verschillende locaties of op verschillende momenten.
De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht
parkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur
van 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-
borden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure
van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-2e1f711b40e59eed1b028c39 (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 2. Dit reglement is niet van toepassing op:
a. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;
b. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het
openbaar domein van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 29. Uren voor uitvoering van de werken
Aanvullende bepaling Stad Gent
De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis
van een gemotiveerde aanvraag ook uitgebreid worden.
Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij
op locaties waar de opstart geen verkeershinder veroorzaakt. Hierbij moet rekening gehouden worden met de
redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30).
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag
tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na
voorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid
van voetgangers en fietsers te garanderen.
Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals
nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering
van de Stad Gent.
Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten
die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d.
Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt
algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3.
Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur.
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

