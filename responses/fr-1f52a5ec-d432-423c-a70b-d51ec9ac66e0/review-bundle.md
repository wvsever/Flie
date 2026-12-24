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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6

- inputSha256: `0b512b35d3e345f5b618e77e5385aeb43ce82d05e4ceb8882ef663d89638f533`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context), ghent-parking-annual-permit-regulation-2018/p-c6097faa1dd6e359e517adcf (cited), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (cited), ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (context), ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (cited), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4: a new authorisation is applied for on the city's web form before 1 November of the preceding year or before 1 May of the same year, with an activity report proving at least 50 jobs a year (or a business plan for new or growing companies); a renewal is applied for before 1 November of the running year; each authorisation expires on 31 December; the decision is delivered within 2 weeks of the college's decision, and a timely renewal not decided before 31 December is extended by law until notice of the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de\nbevoegde dienst, via het aanvraagformulier op de website van de Stad Gent."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50\nverschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag\ngeleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen\nin groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze\ndrempel in het eerstvolgende activiteitenjaar haalbaar is."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van\nhet jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil\nmaken, of vóór 1 mei van datzelfde jaar."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b078f69a9b0a86064b2ad01e","quote":"Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar\nvan de lopende jaartoelating een verlengingsaanvraag indienen."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken\nna de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen\ndezelfde termijn in kennis gesteld van de weigeringsbeslissing."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een\ntijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege\nverlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van\ndit reglement en alle bepalingen strikt te zullen naleven."}],"actor":{"text":"A company applying for or renewing an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Submits the application to the competent service through the application form on the City of Ghent website, with all information needed to assess eligibility; by applying it declares it knows the regulation and will comply strictly.","evidenceIds":["e1","e8"]},"conditions":[{"text":"First application: proof of at least 50 different jobs a year through an activity report; new and growing companies may support the application with a business plan showing the threshold is achievable in the next activity year.","evidenceIds":["e2"]}],"timing":[{"text":"New authorisation: before 1 November of the year preceding the year of use, or before 1 May of that same year. Renewal: before 1 November of the year of the running authorisation. Each authorisation expires on 31 December unless stated otherwise.","evidenceIds":["e3","e4","e5"]},{"text":"The applicant receives the new or renewed authorisation, or notice of refusal, within 2 weeks after the college's decision; if the college has not decided on a timely renewal before 31 December, the running authorisation is extended by law until notice of the decision.","evidenceIds":["e6","e7"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The 2019 transitional application dates (1 March and 1 June 2019) and art. 8 are spent.","LR5 improvement 2026-12-24: split into lk-f94e7944-3321-47e6-a512-33a32ec248c6 (application procedure and deadlines, art. 4, § 1) and lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc (delivery of the decision within 2 weeks and extension by law of a timely renewal, art. 4, § 4) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3); one review (claude-w25-rev-a) found the record compound because § 4 has another actor and trigger. The original text is kept for history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the applicant's application procedure and deadlines (Ghent parking annual authorisation regulation 2018, art. 4, § 1) with the City's 2-week delivery term and the extension by law of a timely renewal (art. 4, § 4), which have another actor and trigger; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) reviewed it and claude-w25-rev-a asked for a split. Original meaning and history are kept. Successors: lk-f94e7944-3321-47e6-a512-33a32ec248c6 (art. 4, § 1); lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc (art. 4, § 4).","successorIds":["lk-f94e7944-3321-47e6-a512-33a32ec248c6","lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc"]}}
```

## lk-1d190250-d87d-41f2-bc63-dd76a56889ab

- inputSha256: `535e1eeee3b60e2aae7c0f28ae8a4d9548a722ac346feeb5d2e0c585bacbcbaf`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-87a61582ff0d70f3d32f8146 (cited), ghent-parking-annual-permit-regulation-2018/p-db8ea65cd61397884b8ef613 (context), ghent-parking-annual-permit-regulation-2018/p-eace0a80a4f7287264615d4e (context), ghent-parking-annual-permit-regulation-2018/p-6c0735a29dc751647be276d3 (cited), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d190250-d87d-41f2-bc63-dd76a56889ab","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 8 and art. 7, § 4: the holder takes all reasonable measures to prevent damage to the public road and public domain, reports existing damage in writing before using the authorisation, and damage caused by its use can always be recovered from the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-87a61582ff0d70f3d32f8146","quote":"§ 8. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van schade\naan de openbare weg of aan het openbaar domein en aanhorigheden. Reeds aanwezige schade\nmoet vóór het gebruik van de jaartoelating schriftelijk gemeld worden."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-6c0735a29dc751647be276d3","quote":"§ 4. Schade aan de openbare weg, het openbaar domein of aanhorigheden, ten gevolge van het\ngebruik van een jaartoelating, kan steeds verhaald worden op de houder ervan."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Takes all reasonable measures to prevent damage to the public road or the public domain and its appurtenances, and reports damage already present in writing. Consequence (art. 7, § 4): damage to the public road, public domain or appurtenances resulting from use of the authorisation can always be recovered from the holder.","evidenceIds":["e1","e2"]},"timing":[{"text":"Existing damage is reported before the authorisation is used.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","To whom the written report of existing damage is addressed is not stated in § 8.","Art. 5, § 9 adds that the City of Ghent can in no way be held liable for the use or misuse of annual authorisations or for damage the holder or third parties suffer from them.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), the art. 7, § 4 recovery of damage is stated as a consequence in the action instead of as a condition of the art. 5, § 8 duty.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-2dfcab48-a869-41a8-a859-2ad206e4be8b

- inputSha256: `6a6c33cc3608ec0e36134708a1c05c90c68134c152603d2cbc37c88969aeea7a`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (cited), ghent-parking-annual-permit-regulation-2018/p-b37bdc293b80726901d7c6b1 (cited), ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (cited), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2dfcab48-a869-41a8-a859-2ad206e4be8b","kind":"exception","title":"Ghent parking annual authorisation (2018), art. 4, § 3: an application may be refused if the company does not meet the conditions or made false or misleading statements; a renewal may also be refused for fewer than 50 notifications a year, fraud or other abuse, or repeated breaches of the conditions of use; after such a refusal the company or its legal successor cannot apply for the next calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de\nonderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande\nvalse of misleidende verklaringen heeft afgelegd."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b37bdc293b80726901d7c6b1","quote":"De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende\ngevallen:\n Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit\nreglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;\n Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform"},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-387b9ebd7903c0e80a923e3c","quote":"artikel 5,§3;\n Fraude of ander misbruik bij toepassing van de jaartoelating;\n Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.\nBij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar\nrechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-ded2717da3a1b1fafbbc20d8","quote":"Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving\nvan de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals\nbedoeld in artikel 5,§3 van dit reglement."}],"actor":{"text":"The college of mayor and aldermen (on the competent service's advice) deciding on an application or renewal.","evidenceIds":["e1","e4"]},"action":{"text":"May refuse a new authorisation where the company does not meet the conditions or made false or misleading statements, and a renewal for the same reasons or where the company made fewer than 50 notifications a year, committed fraud or other abuse, or repeatedly breached the conditions of use.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A renewal assessment also considers compliance in the past period, including the number of notifications under art. 5, § 3.","evidenceIds":["e4"]}],"timing":[{"text":"After refusal on one of these grounds, no new application for the next calendar year by the company or its legal successor.","evidenceIds":["e3"]}],"quantities":[{"text":"Fewer than 50 notifications a year is a refusal ground for renewal.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The bar on a new application for the next calendar year follows the list of renewal refusal grounds ('Bij weigering in een van de hierboven beschreven gevallen'); whether it also follows refusal of a first application under the first sentence of art. 4, § 3 is not explicit in the text. Art. 7, § 3 sets the same next-year bar after revocation of the authorisation for fraud, other abuse or repeated breaches.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), added the limitation on the scope of the next-year bar and the related art. 7, § 3.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-bea43a2e-7995-4986-a6cc-0c1c70d57702

- inputSha256: `54b77efaf8d990f917d051538c303966bf874c9525c084d9ca654d10cefb3906`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (cited), ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (cited), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (context), ghent-parking-annual-permit-regulation-2018/p-9664e1f4e6159f7102f0a644 (context), ghent-parking-annual-permit-regulation-2018/p-a5e71f17c2bd4711e17ca7df (cited), ghent-parking-annual-permit-regulation-2018/p-eace0a80a4f7287264615d4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bea43a2e-7995-4986-a6cc-0c1c70d57702","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, § 3: each use of the annual authorisation is notified at the latest 4 working days before the desired start through the city's digital portal; a later occupation needs the competent service's prior e-mail consent, a portal failure is reported without delay, and the authorisation gives no priority over other occupations of public space","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang\ngemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de\njaartoelating ontvangt een bevestiging van de melding."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van\nde bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem\nmet het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al\ndan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit\nten opzichte van andere innames van publieke ruimte."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-9bc0fa972af22bb19bf47fe9","quote":"§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de\njaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie\nonmiddellijk te verwijderen."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a5e71f17c2bd4711e17ca7df","quote":"§ 2. De kosten verbonden aan de maatregel van artikel 7,§1,a en b kunnen verhaald worden op de\nhouder van de jaartoelating. De maatregel kan zelfs zonder aanmaning van de houder van de\njaartoelating toegepast worden om redenen van veiligheid of hinder, of wanneer de inname\nniet of niet tijdig aangekondigd werd overeenkomstig de procedure van artikel 5,§3."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Notifies each use through the digital portal on the City of Ghent website and receives a confirmation. Consequence of a missing or late notification (art. 7, § 2): the City's measures of art. 7, § 1, a and b (invalidating signalling ex officio by covering it or a similar measure, or moving or removing signalling or any other unpermitted occupation ex officio) may be applied even without prior notice to the holder when the occupation was not or not timely announced under art. 5, § 3, and their costs may be recovered from the holder.","evidenceIds":["e1","e5"]},"conditions":[{"text":"If the term cannot be met for whatever reason, the occupation may only go ahead with the competent service's prior consent by e-mail; a technical problem with the portal preventing timely notification is reported to the service without delay.","evidenceIds":["e2"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the service may always refuse a use at a given place or date for mobility, safety or liveability reasons and ask for immediate removal of signs already placed.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest 4 working days before the desired start.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","'Werkdagen' is not defined in this regulation.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), added the art. 7, §§ 1-2 consequence of a missing or late notification.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221

- inputSha256: `dac614b384ce7f58e83e02e43c78faedc3b125c540e0ab106adf2ed8dfb0a97b`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (context), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (cited), ghent-parking-annual-permit-regulation-2018/p-d2be7ab781e3bf58f7df885b (cited), ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (cited), ghent-parking-annual-permit-regulation-2018/p-2b155fdcd5af9d1fa3bc3859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, §§ 5-6: no-parking signs and any other legally required signalling are placed in full conformity with traffic rules before the occupation starts and removed immediately after; the no-parking signs are placed at the latest 48 hours before the start, which is also the deadline for reporting, through the city's e-form, the number plates of vehicles parked between the signs at that moment; each sign's blue sub-plate carries a transparent sticker 'Jaartoelating' with the reference number, dates and hours limited to what is necessary, and the holder's name and phone number on the back","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de\naanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn\nonmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden\nom op eigen kosten bijkomende signalisatie te plaatsen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,\ntevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op\ndat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via\nhet daartoe bestemde e-formulier op de website van de Stad Gent."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een\ntransparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden\nreferentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel\n4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van\nonderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet\nlanger dan noodzakelijk onttrokken worden aan het publiek gebruik."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer\nvan de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-11224b53ca19b8f5a4ab517b","quote":"§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de\ntechnische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het\nbestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale\nbestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Places the no-parking signs and other legally required signalling fully in line with the traffic rules before the occupation starts, removes them immediately afterwards, and reports the number plates of vehicles parked between the signs through the city's e-form; may be required to place additional signalling at its own cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Each sign's blue sub-plate carries a transparent sticker reading 'Jaartoelating' with the reference number, made from the digital file and technical requirements the holder receives (the holder orders stickers itself; the file may not be distributed); third parties may use the sticker only as subcontractors of the holder; dates and hours are filled in so that parking places are not withdrawn longer than necessary; the back of each sign shows the holder's name and phone number legibly and indelibly.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Signs placed at the latest 48 hours before the start of the occupation, which is also the deadline for reporting the plates of vehicles parked between them.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The sign-marking rules of art. 5, § 6 (with the sticker file of art. 4, § 5) are kept with the placement rules of art. 5, § 5 because they have the same actor (the holder) and govern the same no-parking signs placed under § 5; they are separate paragraphs and could be split if amended separately.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), the title states that the 48-hour term applies only to the no-parking signs; other signalling must be in place before the occupation starts. The non-split is explained.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-dd912544-4523-442d-9b18-113d7a7dc9ae

- inputSha256: `7c4ed4a9337f9649642887c32b8608631c9a3ef9d3b61ab73b5b1b5378418a86`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-42a4f60870d79e807cc9ed67 (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (cited), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context), ghent-parking-annual-permit-regulation-2018/p-88201575c1ae0024afe49f5f (cited), ghent-parking-annual-permit-regulation-2018/p-2e1f711b40e59eed1b028c39 (cited), ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd912544-4523-442d-9b18-113d7a7dc9ae","kind":"threshold","title":"Ghent annual authorisation for temporary occupation of parking places (2018), arts. 1 and 3: companies that carry out at least 50 different jobs a year in Ghent needing temporary parking occupation for construction works or removals qualify; each different job may occupy at most 20 m of parking places for at most 5 consecutive calendar days with temporary E1 no-parking signs under a notification system instead of the regular permit; construction jobs at the same location count as different only with at least 7 calendar days between them; the regulation does not apply to Groep Gent or to utility and infrastructure works and maintenance of the city's public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-32bfbfff4557861f8d6d586f","quote":"Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om\ntijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.\nDeze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op\nregelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.\nplaatsen van bouwcontainers of verhuisliften)."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij\nhet noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit\nreglement, komen in aanmerking voor een jaartoelating."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:\n Opdrachten in het kader van bouwwerken op verschillende locaties;\n Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op\nverschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;\n Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op\nverschillende locaties of op verschillende momenten."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht\nparkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur\nvan 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-\nborden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure\nvan de Stad Gent."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-2e1f711b40e59eed1b028c39","quote":"§ 2. Dit reglement is niet van toepassing op:\na. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;\nb. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het\nopenbaar domein van de Stad Gent."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder\nvolgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen)."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Verhuizingen: alle activiteiten verbonden aan het verhuizen van goederen tussen verschillende\nadressen, met uitzondering van de belevering van bedrijven en handelszaken."}],"actor":{"text":"Companies that regularly deliver goods or services in Ghent in connection with construction works (building or renovating a building) or removals (moving goods between different addresses, excluding deliveries to companies and shops).","evidenceIds":["e1","e7","e8"]},"action":{"text":"May obtain an annual authorisation to occupy non-reserved public parking places temporarily with E1 no-parking signs through a notification system that departs from the regular permit procedure.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"At least 50 different jobs a year in Ghent that need temporary parking occupation; different jobs are construction jobs at different locations, construction jobs at the same location at different moments at least 7 calendar days apart, or removals from, to or within Ghent at different locations or moments.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not applicable to annual authorisations for organisations and services of Groep Gent, nor to those for utility and infrastructure works and maintenance of the City of Ghent's public domain.","evidenceIds":["e5"]}],"quantities":[{"text":"Per different job: at most 20 metres of parking places, for at most 5 consecutive calendar days.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Art. 5, § 2 restates the 20 m and 5 consecutive calendar days per different job as binding use criteria; see lk-f36d7316-5635-453d-9749-0356eb219ef4.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), added the definition of removals (art. 2) and a cross-reference to the art. 5, § 2 use criteria.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-e19297b9-7290-4f18-b457-4e589bbb9d3d

- inputSha256: `41823f203054c97e152251d284869ef26226aba2e0870e5998ea6545901da9e6`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (cited), ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e19297b9-7290-4f18-b457-4e589bbb9d3d","kind":"deadline","title":"Ghent regulation on infrastructure and utility works, art. 21: after notice, missing or non-compliant signalling is placed or corrected within 1 hour if safety is at stake, otherwise within 24 hours; the City may act itself, at once in acute safety problems, and recover the costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen\nwerd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"of binnen 24 u in andere gevallen na de\nmelding door de Stad Gent of de politie."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Bij acute veiligheidsproblemen\nkan de Stad Gent ook onmiddellijk ambtshalve optreden."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs\nen kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de\nopdrachtgever."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"Als dit na 1 uur, respectievelijk 24 uur niet in orde werd\ngebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve\nplaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf)."}],"actor":{"text":"The person responsible for the site signalling, whom the utility company or client has shown on the board.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Places or corrects the signalling as soon as possible after notice by the City or the police.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The signalling is missing, or was not placed according to the signalling permit or the additional directions.","evidenceIds":["e1"]}],"exceptions":[{"text":"In acute safety problems the City may also act ex officio at once, without waiting for these terms.","evidenceIds":["e6"]},{"text":"Consequence: if the signalling is not in order after 1 hour or 24 hours respectively, the City or the police may place or remove the missing signalling ex officio (possibly through a specialised company); when the City acts ex officio it provides clear photographs as proof and may recover the costs (including administrative and staff costs) from the utility company or the client.","evidenceIds":["e7","e8"]}],"timing":[{"text":"At the latest within 1 hour if safety is at stake, otherwise within 24 hours after the notice.","evidenceIds":["e2","e4","e5"]}],"quantities":[{"text":"1 hour; 24 hours.","evidenceIds":["e2","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","The SB 250 provision behind the 1-hour term is not archived.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only missing or non-compliant signalling in Ghent (art. 21).","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), quantities keep only the 1-hour and 24-hour terms; the ex officio placement or removal after the term, the photographs and the cost recovery are stated as a consequence bound to the art. 21 text.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: missing or non-compliant signalling in Ghent (art. 21)."}]}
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

### ghent-parking-annual-permit-regulation-2018 p-eace0a80a4f7287264615d4e (context by lk-1d190250-d87d-41f2-bc63-dd76a56889ab, lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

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

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (context by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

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

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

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

### ghent-parking-annual-permit-regulation-2018 p-9664e1f4e6159f7102f0a644 (context by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

```text
§ 1. Onverminderd de toepassing van andere wettelijke en reglementaire bepalingen, kunnen
inbreuken op onderhavig reglement aanleiding geven tot volgende maatregelen of sancties:
a. Ambtshalve ongeldig maken van signalisatie door overplakking of gelijkaardige maatregel;
b. Ambtshalve verplaatsen of verwijderen van signalisatie of enige andere onvergunde inname;
c. Een geldboete in het kader van de gemeentelijke administratieve sancties;
d. Intrekking van de jaartoelating.
```

### ghent-parking-annual-permit-regulation-2018 p-a5e71f17c2bd4711e17ca7df (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

```text
§ 2. De kosten verbonden aan de maatregel van artikel 7,§1,a en b kunnen verhaald worden op de
houder van de jaartoelating. De maatregel kan zelfs zonder aanmaning van de houder van de
jaartoelating toegepast worden om redenen van veiligheid of hinder, of wanneer de inname
niet of niet tijdig aangekondigd werd overeenkomstig de procedure van artikel 5,§3.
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

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (cited by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-e19297b9-7290-4f18-b457-4e589bbb9d3d)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

