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
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-3706cf84-71bc-4398-9874-adf8414df3b9

- inputSha256: `6d46390077391ca210837d006b1ac8ecde894a11bf9fd91ed0557483d7baf565`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (context), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (cited), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3706cf84-71bc-4398-9874-adf8414df3b9","kind":"obligation","title":"Ghent NINF regulation, art. 37.3 (improved repair): the City may require the client to improve or redo any badly repaired work; its warning (with images) also counts as formal notice; the improved repair is done within ten working days after the warning unless agreed otherwise, the client may request a deviation from that term with thorough reasons (for example weather) and reports when the improved repair is done; if it is again bad or late the City may again require improved repair or repair ex officio at the client's cost under art. 37.5; for works carried out in the blocking period, art. 37.5 lets the City have bad repairs repaired ex officio from the next working day after warning (at once for acute safety reasons), while outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verbeteren of te herdoen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"de opdrachtgever. Dit geldt tevens als formele ingebrekestelling."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever afwijking van deze termijn aanvragen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"ten laste van de opdrachtgever zoals beschreven in art. 37.5."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"herstel. De kosten zijn inclusief administratieve en personeelskosten."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"veiligheidsredenen, dan kan dit onmiddellijk."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client) whose work is badly repaired; the City of Ghent warns and may repair ex officio.","evidenceIds":["e1","e3","e14"]},"action":{"text":"Carry out the improved repair within the term after the City's warning and report that it is done.","evidenceIds":["e1","e5","e9"]},"conditions":[{"text":"The City may require the client to improve or redo the repair of any badly repaired work; on finding bad repair it sends the client a warning with images, which also counts as formal notice.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The client reports that the improved repair has been done; for checking, the City may require tests under SB 250 at the client's cost.","evidenceIds":["e8","e9"]},{"text":"If the improved repair is again badly done or not done within the term the City set, the City may again require improved repair under the same procedure, or choose to repair ex officio at the client's cost under art. 37.5.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"The client may, with thorough reasons (for example weather), request a deviation from the ten-working-day term.","evidenceIds":["e6","e7"]},{"text":"Art. 37.5: the City may have any work carried out in the blocking period that is badly repaired repaired ex officio at once, at the cost (including administrative and personnel costs) of the client responsible; it may start on the next working day after warning that client, and at once for acute safety reasons. Outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor as described in art. 37.3; for works in the blocking period the ten-working-day improved-repair window is therefore not assured.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Improved repair within ten working days after the City's warning, unless agreed otherwise.","evidenceIds":["e5","e6"]},{"text":"Art. 37.5: ex officio repair may start on the next working day after the warning, and at once for acute safety reasons.","evidenceIds":["e17","e18","e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e22"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e23"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The blocking period (sperperiode) is set in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The SB 250 standard specification (some chapters are archived, for example sb250-v5-0-chapter-22-maintenance-and-repair) was not read for this record. Art. 37.5 is stated here only as it limits the improved-repair term; its invoicing rules are not claims of this record.","For Flie: a Ghent work order could carry the date of a City warning and an office-visible due date for the improved repair, and dated photos could document it.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the improved repair of art. 37.3 and adds the art. 37.5 ex officio repair for works in the blocking period (claude-w25-rev-a f2, claude-w25-rev-b f1) and the art. 59 meaning of working day. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e5"],"note":"Atomic successor: the improved repair after a City warning (art. 37.3), with the art. 37.5 limit for works in the blocking period."}]}
```

## lk-3a859c30-447f-41b4-bc85-cb7560b1c07f

- inputSha256: `e100bbfaa6599a0368706b09aa6e7a7a8281a2139f15d050538a46dbb5c68c09`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a859c30-447f-41b4-bc85-cb7560b1c07f","kind":"obligation","title":"Ghent NINF regulation, art. 66, § 1, first paragraph, first sentence (chapter III): the annual authorisation may be used only for the permitted works or signalling, within the own activities of the undertaking that holds it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader\nvan de eigen activiteiten van de onderneming die er de houder van is."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Uses the annual authorisation only for the permitted works or signalling, within its own activities.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The second sentence of the same paragraph (the holder that uses subcontractors stays directly liable towards the City) is recorded in lk-6f17797d-58d0-4de1-b5e9-549d63554e4f.","LR5 improvement 2026-12-24: split from lk-7ff0d588-464f-4cf9-bed6-64443aee17bb, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 1, first paragraph (use restriction and subcontractor liability) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff0d588-464f-4cf9-bed6-64443aee17bb","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75

- inputSha256: `cdd5afac16b7d1bee106613bcb87dadac927af4559a53e8abbdaf3e44d28bf31`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75","kind":"deadline","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works, Ghent partly derogating provision): the utility company or client gives the residents in the immediate surroundings of the works, at least 48 hours before the start, written information on the client(s), a description of the works, the place, the expected start date, the execution term, the expected hindrance, contacts of the client and of the site manager (at least a telephone number), a statement that the telephone number for questions on site signalling is on a board along the site, the phasing and, where needed, the specific arrangements with the waste-collection services","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken\ntenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"• Naam van de opdrachtgever(s)\n• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag\nalgemeen zijn) over tijdelijk en definitief herstel)\n• Plaats"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"• Vermoedelijke startdatum\n• Uitvoeringstermijn\n• Vermoedelijke hinder – standaard beschrijving mag\n• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)\n• Contact van de werfverantwoordelijke (minstens een telefoonnummer)\n• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een\nbord langs de werf\n• Fasering van de werken (standaard beschrijving mag)\n• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang\nof door de aard van de werken)"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie\naan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen\nof de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de\nstart van het werk dat de info geleverd moest worden volgens art. 24-26."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of category 1 and 2 and specific works in Ghent.","evidenceIds":["e1","e4"]},"action":{"text":"Give the residents in the immediate surroundings of the works the listed information in writing at least 48 hours before the start.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e4"]},{"text":"The written information states: the name of the client(s); a description of the works (including, where applicable, connections, and information, which may be general, on temporary and definitive repair); the place; the expected start date; the execution term; the expected hindrance (a standard description is allowed); a contact of the utility company or client and of the site manager (at least a telephone number each); a statement that the telephone number for questions on site signalling can be found on a board along the site; the phasing of the works (a standard description is allowed); and the specific arrangements with the waste-collection services, where the size or nature of the works requires them.","evidenceIds":["e2","e3"]},{"text":"Under art. 26.4, if the written information to residents was not given or not given in time, the City may postpone the start or stop the works until the necessary information is delivered plus the minimum term before the start in which it had to be given under arts. 24-26; the Ghent supplementary provision also lets the City refuse the start or stop the works if the information duty is not fulfilled.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At least 48 hours before the start of the works.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"quantities":[{"text":"48 hours before the start.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.2 also applies the principles and terms of the Ghent supplementary provision (content of the communication, 7-calendar-day residents' letter where mobility or accessibility is affected, 5-calendar-day operator contact: lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3) to these works unless the permit or prior agreements provide otherwise; that proviso is worded for those principles, and whether it also reaches this 48-hour duty is not stated.","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: an office reminder 48 hours before a Ghent work order's planned start could help the company meet this term; Flie sends no letters itself and keeps no residents' data.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the 48-hour written information to residents of art. 26.2). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-47ab3252-091d-46b8-bb12-eb59596a0fa5

- inputSha256: `0bb5d2bdd237b7820db4d4c0c8ebfd45de414b14b61f10891b368df438eb4916`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (cited), ghent-infrastructure-works-regulation-2021/p-2d969d5facbffdab07e45ea5 (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47ab3252-091d-46b8-bb12-eb59596a0fa5","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): before the start of a weekend or holiday period of at least two calendar days, all trenches and pits in the public domain are filled (even provisionally) to paving level and, inside built-up areas, the part still to be re-paved is less than 50 m of the trench length, with signalling placed by the utility company or client; the re-paving rule does not apply to urgent works, and the City's contact person and the utility company or client may agree an exception for technical reasons","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,\ngelden volgende regels:\n(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het\nniveau van de bestrating en\n(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de\nsleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de\nopdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan\nop deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij\noverkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden\ntoegestaan."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e3"]},"action":{"text":"Before a weekend or holiday period of at least two calendar days, fill all trenches and pits in the public domain to paving level and, inside built-up areas, leave less than 50 m of trench length to be re-paved, signalled.","evidenceIds":["e1"]},"conditions":[{"text":"Applies before the start of the weekend or of a holiday period of at least two calendar days.","evidenceIds":["e1"]},{"text":"All trenches and pits in the public domain are filled (even provisionally) to the level of the paving.","evidenceIds":["e1"]},{"text":"Inside built-up areas the part still to be re-paved must be less than 50 m of the trench length; the (utility) company or client places signalling at that part.","evidenceIds":["e1"]},{"text":"These rules sit among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e3"]}],"exceptions":[{"text":"The re-paving rule does not apply to urgent works.","evidenceIds":["e1"]},{"text":"In consultation between the City's contact person and the utility company or client, an exception to 'these provisions' may be allowed for technical reasons, among other things to the re-paving rule for connections (overkoppelingen) within a work. In the archived PDF this paragraph is indented under the bullet on weekends and holiday periods, so it appears to refer to these rules; the text does not say expressly whether it also covers the other measures of art. 34.1.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"quantities":[{"text":"Weekend or holiday period of at least two calendar days; under 50 m of trench length left to re-pave inside built-up areas.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces these points as measures that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; the weekend and holiday rules themselves are worded as rules that apply ('gelden volgende regels'). The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: a Friday or pre-holiday checklist item on a Ghent trench work order (trenches filled, length left to re-pave) could be offered as an office-configured option, off by default for workers.","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (the rules before a weekend or holiday period of at least two calendar days). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57

- inputSha256: `9f446a986bea87d83e0270dca2e0e25924fff68c017fe570199609d9fbea4be7`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57","kind":"obligation","title":"Ghent NINF regulation, art. 37.4 (definitive repair by the City at the client's cost): where the surface must be repaired because of works by another client, the City may itself order the repair and charge that client in the listed cases (category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City gave reasoned notice that specialised repair must be agreed beforehand; category 3 and urgent works in those two situations once GIPOD and the clients are ready; category 3 and urgent works in the guarantee period of a work with a 5-year blocking period, if workable agreements can be made and improved repair training for utility contractors proves not to work); the client sends a digital confirmation of the order at the latest before the works start; the definitive repair starts within ten working days after the trench works end, extendable with thorough reasons after consultation; only repair work actually delivered is charged, at market prices","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"rekenen aan die opdrachtgever in onderstaande gevallen:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geven en zodra GIPOD beide informatiestromen kan combineren."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"nutsaannemers niet blijkt te werken."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"per werk of per fase van een werk een afspraak maken."},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent."},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geplande heraanleg openbaar domein, …) en mits overleg worden verlengd."},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"marktconforme prijzen."},{"id":"e27","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e28","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e29","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e30","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, which may order the definitive repair; the client (utility company or other client) whose works make the repair necessary, which confirms the order and bears the cost. The start term is worded passively; art. 37.2 refers to definitive repair by the City's contractor in this case.","evidenceIds":["e2","e3","e19","e22","e27","e28"]},"action":{"text":"Where the City chooses to order the definitive repair in a listed case, the client sends a digital confirmation of the order before the works start and bears the cost of the repair actually delivered; the repair starts within the term.","evidenceIds":["e3","e19","e22","e25"]},"conditions":[{"text":"The City may itself order the repair of the surface and charge the costs to the client whose works make it necessary, in these cases: works of category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City stated with reasons, in the general authorisation for works or in the request for a work, that agreements on specialised repair must be made before the works; works of category 3 and urgent works in those two situations, once blocking periods and zones with specific materials can be entered in GIPOD, the clients are ready to enter all planned category 3 and urgent works and GIPOD can combine both information flows; and works of category 3 and urgent works in the guarantee period (art. 44) of a work with a 5-year blocking period, if workable agreements can be made between the City and the client and the improved repair training for utility contractors proves not to work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"The City may make a generally applicable agreement with clients on this, or an agreement per work or per phase of a work.","evidenceIds":["e17","e18"]},{"text":"At the latest before the works start, the utility company or client sends a digital confirmation of the order to the City or to the City's contractor; in the latter case a copy goes digitally to the City at the same time.","evidenceIds":["e19","e20","e21"]},{"text":"Only repair work actually delivered is charged, and the repair must be done at market prices.","evidenceIds":["e25","e26"]}],"exceptions":[{"text":"The ten-working-day start term can be extended with thorough reasons (among others weather or a concretely planned redesign of the public domain) and after consultation.","evidenceIds":["e23","e24"]}],"timing":[{"text":"The definitive repair starts within ten working days after the works in the trench or pit end.","evidenceIds":["e22","e23"]},{"text":"The digital confirmation is sent at the latest before the works start.","evidenceIds":["e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e29"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e30"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e22"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories, urgent works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf); the blocking period is in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The guarantee period (art. 44) was not analysed. Whether the GIPOD conditions of the third case were met on any date was not verified.","For Flie: a Ghent work order could carry an office note that the City orders the definitive repair and the date the digital confirmation was sent; Flie does not compute costs.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4, as a blind Opus review (claude-w25-rev-a f1, ATOMICITY, MAJOR) found the art. 37.4 City power with its own case list distinct from the client's repair terms; this record holds art. 37.4 and adds the client's digital confirmation and the charging of actual work at market prices. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e1"],"note":"Atomic successor: art. 37.4 definitive repair ordered by the City at the client's cost (cases, confirmation, start term, charging)."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e5","e9"],"note":"The cases refer to works of category 1, 2 and 3, specific works and urgent works, defined in art. 50, recorded in the target."}]}
```

## lk-52992ebc-e294-4b31-a252-7d25d6976a12

- inputSha256: `3d9a42a6d9d1146cb57952d9097cf6976eaaff310aca78b9f7c510013c3183b0`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52992ebc-e294-4b31-a252-7d25d6976a12","kind":"obligation","title":"Ghent NINF regulation, art. 66, § 2, second paragraph, second sentence (chapter III): if a technical problem with the City of Ghent's digital portal prevents timely notification, this is reported without delay to the competent service (IPR)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de tijdige melding verhinderd wordt door een technisch probleem met het\ndigitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR)."}],"actor":{"text":"The holder of an annual authorisation (art. 66, § 2 governs the use of the annual authorisation; the sentence is impersonal).","evidenceIds":["e1"]},"action":{"text":"Reports the technical problem with the digital portal to the competent service (IPR).","evidenceIds":["e1"]},"conditions":[{"text":"A technical problem with the digital portal prevents timely notification.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay (onverwijld).","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The notification whose timeliness is concerned is recorded in lk-2f038ede-36d4-4e02-af32-f5804280a7f0; the sentence does not say whether the report replaces the prior e-mail consent of lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, which stays unknown.","LR5 improvement 2026-12-24: split from lk-667bf021-c292-4914-8aaa-ac74f96982d0, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined four separately amendable rules of art. 66, § 2, first and second paragraphs (planned-use notification, urgent-works registration, prior e-mail consent when the terms cannot be met, report of a portal failure) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08

- inputSha256: `7822e5c2b8fe61b8c7ebda03129ff8b0f32129339d9e193ebfaf01875b3d7ed3`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08","kind":"deadline","title":"Ghent NINF regulation, art. 66, § 2, first paragraph, second sentence (chapter III): urgent works are registered via GIPOD or the City of Ghent's portal at the latest the day after the works, without prejudice to the partly derogating provision of arts. 26.2 and 26.3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De registratie van dringende werken via\nGIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de\nnaleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3."}],"actor":{"text":"The holder of an annual authorisation (art. 66, § 2 governs the use of the annual authorisation).","evidenceIds":["e1"]},"action":{"text":"Registers urgent works via GIPOD or the City's portal.","evidenceIds":["e1"]},"conditions":[{"text":"The works are urgent works.","evidenceIds":["e1"]}],"exceptions":[{"text":"Without prejudice to compliance with the partly derogating provision of arts. 26.2 and 26.3.","evidenceIds":["e1"]}],"timing":[{"text":"At the latest the day after the works.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The art. 26.3 rules referred to are recorded in the successors of lk-5e377930-6684-40f9-baff-e1dc453e9cbb; art. 66, § 3 on the information duties of arts. 26.2 and 26.3 under an annual authorisation is recorded in lk-43f2f1b0-24a0-4b20-983a-9f331671229f.","The planned-use notification of the same paragraph is recorded in lk-2f038ede-36d4-4e02-af32-f5804280a7f0.","LR5 improvement 2026-12-24: split from lk-667bf021-c292-4914-8aaa-ac74f96982d0, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined four separately amendable rules of art. 66, § 2, first and second paragraphs (planned-use notification, urgent-works registration, prior e-mail consent when the terms cannot be met, report of a portal failure) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3

- inputSha256: `81ea57d42e50eea5955f1e92c634920b9998a85fac4d7bc981a7eca48ed7bb66`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3","kind":"reference","title":"Ghent NINF regulation, art. 67, first paragraph (chapter III): the college of mayor and aldermen may amend an annual authorisation by reasoned decision when it is not or insufficiently tailored to certain works or signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester en schepenen kan een jaartoelating op basis van een\ngemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor\nbepaalde werken en/of signalisatie."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen"}],"actor":{"text":"The college of mayor and aldermen of the City of Ghent.","evidenceIds":["e1"]},"action":{"text":"May amend an annual authorisation by reasoned decision.","evidenceIds":["e1"]},"conditions":[{"text":"The annual authorisation is not or insufficiently tailored to certain works and/or signalling; the text does not require a breach by the holder for this amendment.","evidenceIds":["e1"]},{"text":"The notice of default and the holder's defence of art. 67 are required only before a suspension or revocation (see lk-3228140e-b2b6-415b-91e0-36b355e56ede); the text sets no such procedure for this amendment.","evidenceIds":["e2"]},{"text":"Chapter III enters into force on a date the college sets, possibly with transitional provisions (art. 69); that date is unknown.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen, which may also set transitional provisions; that decision is not in the copy, so whether and how chapter III applies on any given date is unknown. Later amendments of the regulation were not checked.","Research only, not legal advice. Chapter III concerns annual authorisations for network operators, utility companies, public services and their contractors; Flie builds no rule from it.","LR5 improvement 2026-12-24: split from the compound record lk-56462e53-31b0-4239-975c-26c9e2bcf5c9, which a blind Opus final review (claude-w25-rev-a, package lp-11e38e08391e7b6ed14137f7) found joined two separately amendable rules of art. 67 with different triggers (amendment for poor fit, and measures for repeated breaches with the suspension and revocation procedure); this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text (art. 67, first paragraph)."}]}
```

## lk-6f17797d-58d0-4de1-b5e9-549d63554e4f

- inputSha256: `c0a27abfb547596120fc8d41000bb990cd97fece6ae350b85196b5e4a6ef6b12`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f17797d-58d0-4de1-b5e9-549d63554e4f","kind":"reference","title":"Ghent NINF regulation, art. 66, § 1, first paragraph, second sentence (chapter III): a holder of an annual authorisation that uses subcontractors stays directly liable towards the City of Ghent for compliance with the regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"Indien de houder van de\njaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks\naansprakelijk voor de naleving van dit reglement."}],"actor":{"text":"The holder of an annual authorisation that uses subcontractors.","evidenceIds":["e1"]},"action":{"text":"Remains directly liable towards the City of Ghent for compliance with the regulation.","evidenceIds":["e1"]},"conditions":[{"text":"The holder of the annual authorisation uses subcontractors.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","Kind reference: the record states a liability rule, not a separate duty to act; the paragraph states no sanction of its own.","The first sentence of the same paragraph (use only for the permitted works or signalling within the holder's own activities) is recorded in lk-3a859c30-447f-41b4-bc85-cb7560b1c07f.","LR5 improvement 2026-12-24: split from lk-7ff0d588-464f-4cf9-bed6-64443aee17bb, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 1, first paragraph (use restriction and subcontractor liability) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff0d588-464f-4cf9-bed6-64443aee17bb","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643

- inputSha256: `1bb7065b9e0e12c358bb9953849df9ac88261df1cd0f3fde216b39d2a7c6577a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643","kind":"reference","title":"Ghent NINF regulation, art. 66, § 2, third paragraph (chapter III): the annual authorisation as such gives no priority over other occupations of public space; the holder can check via GIPOD, the City's digital portal or direct contact with the IPR whether a planned occupation conflicts with other occupations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere\ninnames van publieke ruimte."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde\ndienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert\nmet andere innames."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"The annual authorisation as such gives no priority over other occupations of public space; the holder can check via GIPOD, the City's digital portal or direct contact with the competent service (IPR) whether the planned occupation conflicts with other occupations.","evidenceIds":["e1","e2"]},"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","Kind reference: the record states the effect of the authorisation; the sentence on checking conflicts is information on the means available to the holder, not a condition or a duty.","The IPR's power to refuse a use and to request removal of signalling (fourth paragraph) is recorded in lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa.","LR5 improvement 2026-12-24: split from lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, which an Opus final review (claude-w25-rev-a, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 2, third and fourth paragraphs (the no-priority effect of the authorisation and the IPR power to refuse a use and request removal of signalling) with different actors; the other final review (claude-w25-rev-b) passed it but found the conflict check misfiled as a condition of the refusal power. This record states one of the two rules. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende
werken (indien deze dringende werken in de toekomst zouden ingegeven worden in GIPOD) in te
geven en zodra GIPOD beide informatiestromen kan combineren.
• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk
met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden
tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor
nutsaannemers niet blijkt te werken.
De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin
per werk of per fase van een werk een afspraak maken.
Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale
bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste
geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent.
De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de
sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet
geplande heraanleg openbaar domein, …) en mits overleg worden verlengd.
Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen
marktconforme prijzen.
37.5. Ambtshalve definitief herstel door de Stad Gent
De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk
ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
herstel. De kosten zijn inclusief administratieve en personeelskosten.
De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de
opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute
veiligheidsredenen, dan kan dit onmiddellijk.
De Stad Gent stuurt bewijsmateriaal (beeldmateriaal) naar de opdrachtgever van het slecht herstelde
werk.
De Stad Gent factureert de kosten (inclusief administratieve en personeelskosten) door aan de
opdrachtgever verantwoordelijk voor het slecht herstelde werk of de aannemer die herstelt richt de
factuur rechtstreeks aan die opdrachtgever.
Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor
slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven
in art. 37.3.
Reglement over infrastructuur- en nutswerken in Gent - pag 37 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9)

```text
Artikel 38. Stockage
Interpretatieve nota Stad Gent
De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens
(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de
uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair
geparkeerd worden op een andere plaats.
Stockage wordt ten laatste vijf werkdagen na het uitvoeren van het herstel van de werken beëindigd.
Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d.
mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het
geldige signalisatieplan.
De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname.
Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie.
De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders
afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd
vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van
de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en
gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent.
Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk
verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming
met de signalisatievergunning (indien van toepassing).
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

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

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (cited by lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643)

```text
§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal
portaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en
schepenen bij de toekenning van de jaartoelating vaststelt. De registratie van dringende werken via
GIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de
naleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3.
Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de
bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem met het
digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR).
Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde
dienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert
met andere innames. De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere
innames van publieke ruimte.
De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de
jaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen.
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-2d969d5facbffdab07e45ea5 (context by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
De Stad Gent kan, voor zover specifieke omstandigheden dit vereisen, specifieke voorwaarden
opleggen naar veiligheid van de werf en tijdelijke afwerking van de werf in functie van de omgeving
van het werk.
34.3. Overtreden van de afspraken inzake veiligheid en minder hinder
Bij het niet naleven van de afspraken inzake veiligheid en minder hinder uit deze code en uit de van
toepassing zijnde wetgeving, kan de Stad Gent de sancties uit de van toepassing zijnde wetgeving
toepassen op de opdrachtgever.
Bij het niet naleven van de afspraken inzake veiligheid worden sancties opgelegd zoals beschreven in
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (context by lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-50ecfa17794aec7337e7f871 (context by lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering
van de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en
toegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd
worden.
Reglement over infrastructuur- en nutswerken in Gent - pag 51 van 56
```

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (cited by lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
Artikel 67. Maatregelen en sancties
Het college van burgemeester en schepenen kan een jaartoelating op basis van een
gemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor
bepaalde werken en/of signalisatie.
Onverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden
van de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven
tot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen.
De wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen ook toegepast worden in geval van
herhaalde inbreuken op andere bepalingen van dit reglement.
Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of
opheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en
kennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt
per aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na
(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt
worden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer
na ingebrekestelling ligt bij de houder van de jaartoelating.
HOOFDSTUK IV. SLOTBEPALINGEN
```

