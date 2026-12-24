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
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-2d02afc8-895e-446f-8017-448de87876d9

- inputSha256: `12fe976e8b8555211d0b78124b1d4ab4862b5041fe00f33d1c0e1a953b435930`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d02afc8-895e-446f-8017-448de87876d9","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): at every category 3 work and urgent work that is not part of a wider project or development, a board at the site states the client's name, a phone number of the client, the start date and the expected end date or execution term, from the start until the (provisional) repair of the work","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de\nopdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The text does not name who places the board (it says a board at the site states the details); the details are those of the client of the category 3 or urgent work in Ghent.","evidenceIds":["e4"]},"action":{"text":"Keep a site board with the client's name, a client phone number, the start date and the expected end date or execution term.","evidenceIds":["e4","e5"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), the information duty is further regulated by that authorisation (art. 26.3); chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e6","e3"]}],"timing":[{"text":"From the start until and including the (provisional) repair of the work.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a work order photo of the site board could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4","e5"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-34213295-6ece-421d-85d7-f434d2cef4ab

- inputSha256: `3e1dc964bfe1f98bf3e5f224d6512a2feae5adc144b74b54c9c38c34c7687e3c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-e5ca61fa3cab9ad6b1f28a2b (context), ghent-infrastructure-works-regulation-2021/p-ced83d5701e6d405f71fa621 (cited), ghent-infrastructure-works-regulation-2021/p-bd63dec8d8070e34a4cbde92 (cited), ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34213295-6ece-421d-85d7-f434d2cef4ab","kind":"reference","title":"Ghent NINF regulation, art. 65, §§ 5-6 (chapter III): unless the college decides otherwise, the annual authorisation is valid from 1 January to 31 December and tacitly renewed; it is not transferable and lapses by law when the holder no longer carries out the works for which it was granted, where applicable on behalf of a utility company or public service","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ced83d5701e6d405f71fa621","quote":"§5. Tenzij anders bepaald door het college van burgemeester en schepenen, is de jaartoelating geldig\nvan 1 januari t.e.m. 31 december en wordt deze stilzwijgend verlengd."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-bd63dec8d8070e34a4cbde92","quote":"§6. De jaartoelating is niet overdraagbaar en vervalt van rechtswege wanneer de houder ervan de\nwerken waarvoor de jaartoelating verleend is, desgevallend in opdracht van een nutsmaatschappij of\nopenbare dienst, niet meer uitoefent."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"Holds an authorisation that is valid per calendar year, tacitly renewed and not transferable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The authorisation lapses by law when the holder no longer carries out the works for which it was granted, where applicable on behalf of a utility company or public service.","evidenceIds":["e2"]}],"exceptions":[{"text":"The college of mayor and aldermen may decide otherwise on the validity period and tacit renewal.","evidenceIds":["e1"]}],"timing":[{"text":"Valid from 1 January to 31 December, tacitly renewed.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: following two blind Opus initial reviews (claude-w25-rev-a and -b), the lapse by law (art. 65, § 6) is moved from the exceptions to the conditions, since it ends the authorisation rather than excepting from the validity rule; the only exception kept is the college's power to decide otherwise (§ 5). Kind changed from obligation to reference, because the paragraphs state the status of the authorisation rather than a duty. No legal content changed."]}
```

## lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26

- inputSha256: `d3c2ccf4fbe16e7ed4b523bfb2477e36276e4b47c1a54bd27be04e46af9f308b`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (cited), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26","kind":"reference","title":"Ghent NINF regulation, arts. 68-69: the regulation enters into force on 1 April 2021 except chapter III (annual authorisation for certain utility and infrastructure works and signalling), whose commencement and any transitional rules the college sets, for example in relation to the expected amendment of the GIPOD decree; permits for utility and infrastructure works granted before 1 April 2021 remain valid unless a new decision is needed; the regulation is evaluated every two years, and art. 68 repeals the regulation on utility works of 24 June 2003","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de\nuitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest\n(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit\nreglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De\nStad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds\nin uitvoering of concreet gepland zijn.\nTweejaarlijks wordt de werking van dit reglement geëvalueerd."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-447b5c75683b8eba0eaa4672","quote":"Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,\ngoedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding"}],"actor":{"text":"The City of Ghent (college of mayor and aldermen) and holders of utility and infrastructure works permits.","evidenceIds":["e1","e2"]},"action":{"text":"The regulation applies from 1 April 2021; the college sets when chapter III enters into force and may set transitional provisions.","evidenceIds":["e1"]},"exceptions":[{"text":"Permits for utility and infrastructure works granted before the entry into force remain valid unless a new decision is necessary, in which case the city aims at maximum continuity for works already in progress or concretely planned.","evidenceIds":["e2"]}],"timing":[{"text":"In force 1 April 2021 except chapter III; evaluated every two years; the 2003 utility-works regulation is repealed on entry into force.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","The college decision setting the commencement of chapter III was not found among the archived sources; it must be obtained before relying on any chapter III proposition (arts. 62-67). Follow-up 10 December 2026: still not archived (the city's regulation page lists only the 2021 regulation and the decision database was not reachable); the commencement stays unknown. This is missing information, not a conflict between legal sources, and Flie builds no rule from chapter III, so no open question is recorded.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: the title now names arts. 68-69, since it also states the art. 68 repeal. No amendment of the regulation is archived under its source ID; whether it was amended after 25 January 2021 and whether it is still in force on 24 December 2026 was not verified."]}
```

## lk-43f2f1b0-24a0-4b20-983a-9f331671229f

- inputSha256: `9806ea3658f50e16f2b30c318ad90c7b92af167b0eb9e5554b801816a5b3c08e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (cited), ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (cited), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43f2f1b0-24a0-4b20-983a-9f331671229f","kind":"reference","title":"Ghent NINF regulation, art. 66, §§ 3-4 (chapter III): the information duties of arts. 26.2 and 26.3 apply to works under an annual authorisation unless the college sets other conditions in it, and the general rules on execution of works (art. 28), working hours (art. 29) and site safety, hindrance-reduction and accessibility (art. 34) must also be strictly observed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-091a92886ab9536122b2c69e","quote":"§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van\nburgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-50ecfa17794aec7337e7f871","quote":"§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering\nvan de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en\ntoegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd\nworden."}],"actor":{"text":"The holder of an annual authorisation carrying out works under it.","evidenceIds":["e1","e2"]},"action":{"text":"Complies with the information duties of arts. 26.2 and 26.3 and strictly with arts. 28 (general execution rules), 29 (hours) and 34 (site safety, hindrance reduction and accessibility).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The college may set other information conditions when granting the authorisation.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Arts. 26, 28, 29 and 34 were not part of this batch. Art. 29 (passage p-b285d69e351670c4c9e74b50) says work takes place only on working days (art. 59) between 7:00 and 18:00, including directly or indirectly linked activities such as deliveries, transport and site set-up; departures need the City's permission, the rule does not apply to urgent works and category 3 customer connections, and category 3 customer connections may also be done on Saturday between 7:00 and 18:00; that rule is recorded in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75. Art. 26.3 (passages p-1bd6e7be8caecfab79431f39 and p-4976ed2df784129f371f56a6) is recorded in the successors of lk-5e377930-6684-40f9-baff-e1dc453e9cbb (urgent-works report, site board, residents' card and operator contact).","LR5 improvement 2026-12-24: following two blind Opus initial reviews (claude-w25-rev-a and -b), the context note on arts. 26.3 and 29 no longer relies on the legal-sources register reading; it now cites the binding art. 29 passage, including its exceptions, and points to the records that state art. 26.3."]}
```

## lk-56462e53-31b0-4239-975c-26c9e2bcf5c9

- inputSha256: `66ad0a361f81a82cc93a55f061ab9607c7a11bcbe1bbcbce776488f11576e7ee`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","kind":"obligation","title":"Ghent NINF regulation, art. 67 (chapter III): the college may amend an annual authorisation by reasoned decision when it does not fit certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or other provisions of the regulation; suspension or revocation only after a notice of default by registered letter with e-mail copy and consideration of the holder's defence, which must reach the IPR in writing or electronically at the latest 30 calendar days after the (postal) date of the notice, the holder bearing the burden of proving timely filing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester en schepenen kan een jaartoelating op basis van een\ngemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor\nbepaalde werken en/of signalisatie.\nOnverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden\nvan de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven\ntot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen.\nDe wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen ook toegepast worden in geval van\nherhaalde inbreuken op andere bepalingen van dit reglement."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt\nper aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na\n(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt\nworden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer\nna ingebrekestelling ligt bij de houder van de jaartoelating."}],"actor":{"text":"The college of mayor and aldermen, which may amend, suspend or revoke an annual authorisation, and the holder of the authorisation, which may file a defence before a suspension or revocation.","evidenceIds":["e1","e2"]},"action":{"text":"May file a defence, in writing or electronically, with the competent IPR service after a notice of default, and bears the burden of proving that it was filed in time.","evidenceIds":["e2"]},"conditions":[{"text":"The college may amend the authorisation by reasoned decision when it is not or insufficiently tailored to certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or of other provisions of the regulation.","evidenceIds":["e1"]},{"text":"Suspension or revocation only after a notice of default sent by registered letter with an e-mail copy, and after taking note of the holder's defence if filed in time.","evidenceIds":["e2"]}],"timing":[{"text":"Defence at the latest 30 calendar days after the (postal) date of the notice of default.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: following a blind Opus initial review (claude-w25-rev-a), the actor now names the college as well as the holder; the holder's defence is the record's actionable part, and the amendment for poor fit (first paragraph of art. 67) needs no breach and has no notice procedure in the text."]}
```

## lk-5e377930-6684-40f9-baff-e1dc453e9cbb

- inputSha256: `e0a51fed233c55c2d0666b39ab5d2d335a625366445e98e491797e38b5ba99f9`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): urgent works are reported immediately, before execution starts, by phone and e-mail to the City's public-space occupation section (and to the police if traffic hindrance is serious); every category 3 and urgent work has a site board with the client's name and phone number, the start date and the expected end date or execution term, from the start until (provisional) repair; at the latest on the day the work starts the contractor puts a card in the letterboxes of nearby premises with the client, a description of the work, the execution term and a contact number; operators of shops, businesses and similar are contacted at least 5 calendar days before where access or utility supply is affected; for works under an annual authorisation that authorisation governs the information duty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• de uitvoeringstermijn"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of category 3 and urgent works in Ghent and its contractor.","evidenceIds":["e2","e9"]},"action":{"text":"Report urgent works before starting, mark every category 3 and urgent work with a site board, and inform nearby residents by a letterbox card.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Urgent works are reported immediately, before execution starts, by phone and e-mail to the City's contact person (roads department, public-space occupation section); with serious traffic hindrance the police are informed immediately too.","evidenceIds":["e1"]},{"text":"The site board shows the client's name and phone number, the start date and the expected end date or execution term, from the start until (provisional) repair.","evidenceIds":["e2","e3","e8"]},{"text":"The card states the client, a description of the work, the execution term and a contact of the client (at least a phone number).","evidenceIds":["e9","e10","e11"]},{"text":"For category 3 works without an annual authorisation that affect access to shops, catering, businesses, community facilities or permitted terraces, or interrupt utility supply, operators are contacted directly at least 5 calendar days before the start.","evidenceIds":["e7","e6"]}],"exceptions":[{"text":"For category 3 and urgent works carried out under an annual authorisation (chapter III), the information duty is governed by that authorisation.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The letterbox card is delivered at the latest on the day the work starts; the board stays from the start to (provisional) repair.","evidenceIds":["e8","e9"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a work order photo of the site board and a checkbox for the card could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-24: split into lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d because the record joined four separately amendable rules of art. 26.3 (urgent-works report to the IPR and police, site board, residents' letterbox card by the contractor, operator contact 5 calendar days before), with different triggers and addressees. This record keeps its text and history; the successors state each rule from the archived text and add the qualifications the reviewers found missing."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four separately amendable rules of art. 26.3 (urgent-works report to the IPR and police, site board, residents' letterbox card by the contractor, operator contact 5 calendar days before), with different triggers and addressees; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-6b02edc5747e0e475b2bfeb9) found these must be separate records. Original meaning and history are kept unchanged.","successorIds":["lk-e55e4392-f3e3-4ac0-9da4-046a446e476c","lk-2d02afc8-895e-446f-8017-448de87876d9","lk-de8ffefa-90f8-4c80-a518-632270a82272","lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d"]}}
```

## lk-6095ba47-8604-4349-88d0-4bab55e9ce40

- inputSha256: `e496e114b00771555eb7a6c5e49eaac19850b138d80a0944bbc9edb75463c585`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","kind":"deadline","title":"Ghent NINF regulation, art. 66, §§ 1-2 (chapter III): the annual authorisation is used only for the permitted works or signalling within the holder's own activities, the holder staying directly liable for subcontractors, and is shown on site with the proof of notification; unless notification can go through GIPOD, each use is notified through the city's digital portal within the term the college sets in the authorisation, and urgent works are registered via GIPOD or the portal at the latest the day after the works; a late occupation needs the IPR's prior e-mail consent; the authorisation gives no priority, and the IPR may refuse a use for conflicts or hindrance risks and require immediate removal of placed signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader\nvan de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de\njaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks\naansprakelijk voor de naleving van dit reglement.\nDe jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding\novereenkomstig artikel 66 §2."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal\nportaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en\nschepenen bij de toekenning van de jaartoelating vaststelt. De registratie van dringende werken via\nGIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de\nnaleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de\nbevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem met het\ndigitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR)."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde\ndienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert\nmet andere innames. De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere\ninnames van publieke ruimte.\nDe bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de\njaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen."}],"actor":{"text":"The holder of an annual authorisation (directly liable for its subcontractors).","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for the permitted works/signalling within its own activities, can show it on site with the proof of notification, and notifies each use through GIPOD or the city's digital portal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the terms cannot be met, the planned occupation goes ahead only with the competent service's prior consent by e-mail; a portal failure preventing timely notification is reported to the IPR without delay.","evidenceIds":["e3"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the IPR may refuse a use at a place or date because of conflicts with other occupations or other hindrance risks and ask for immediate removal of signalling already placed.","evidenceIds":["e4"]}],"timing":[{"text":"Planned use: within the term the college sets when granting the authorisation; urgent works: registration at the latest the day after the works, without prejudice to arts. 26.2 and 26.3.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","The notification term for planned works is set in each authorisation and is not in the regulation.","LR5 improvement 2026-12-24: split into lk-7ff0d588-464f-4cf9-bed6-64443aee17bb, lk-148fdf4b-7510-4720-b31f-e4df6862da01, lk-667bf021-c292-4914-8aaa-ac74f96982d0, lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5 because the record joined separately amendable rules of art. 66, §§ 1-2 (use limits and subcontractor liability, on-site proof, notification terms with the consent and portal-failure rules, no priority and the IPR refusal power), with different actors and triggers. This record keeps its text and history; the successors state each rule from the archived text and add the qualifications the reviewers found missing."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separately amendable rules of art. 66, §§ 1-2 (use limits and subcontractor liability, on-site proof, notification terms with the consent and portal-failure rules, no priority and the IPR refusal power), with different actors and triggers; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-6b02edc5747e0e475b2bfeb9) found these must be separate records. Original meaning and history are kept unchanged.","successorIds":["lk-7ff0d588-464f-4cf9-bed6-64443aee17bb","lk-148fdf4b-7510-4720-b31f-e4df6862da01","lk-667bf021-c292-4914-8aaa-ac74f96982d0","lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5"]}}
```

## lk-65b93859-8a85-4a37-b0c0-25dec156da2b

- inputSha256: `df9db0d0cf5ce02000bdc75fc90bc5f7824a76b357b5cfb91144306878bc72f6`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","kind":"obligation","title":"Ghent NINF regulation, arts. 28 and 29 (Ghent supplementary provisions): works, including placing signalling, start outside the morning and evening peak (usually 7:00-9:00 and 16:30-18:30) unless the start causes no traffic disruption; site transport avoids school environments and major school cycle routes at school start and end times (school days 7:30-8:30 and 15:30-16:30, Wednesday 11:30-12:30) unless the City agrees with flanking safety measures; no site transport by tractor inside built-up areas, school environments and school cycle routes; site transport uses the higher road network, transport by water must be considered for large logistics, and dusty loads are covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30)."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor, for site start-up and site transport.","evidenceIds":["e1","e9"]},"action":{"text":"Start works outside peak hours and organise site transport according to the Ghent principles.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Start-up (including placing signalling) outside the reasonably expected morning and evening peak, usually 7:00-9:00 and 16:30-18:30, unless the start causes no traffic disruption at that location.","evidenceIds":["e1","e2"]},{"text":"In school environments and on major school cycle routes, site transport is avoided on school days 7:30-8:30 and 15:30-16:30 and on Wednesday 11:30-12:30.","evidenceIds":["e3"]},{"text":"No site transport by tractor inside built-up areas, in school environments and on school cycle routes; transport uses the higher road network as far as possible.","evidenceIds":["e5","e6"]},{"text":"For projects with large logistic movements, transport over water must be considered; for a water-bound site the client shows that water transport is in fact impossible.","evidenceIds":["e6","e7"]},{"text":"Site routes are kept clean, among other things by covering loads that can cause much dust.","evidenceIds":["e8"]}],"exceptions":[{"text":"The school-time rule may exceptionally be departed from with the City's agreement after prior discussion and with flanking measures for pedestrian and cyclist safety.","evidenceIds":["e4"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e10"]}],"quantities":[{"text":"Peak hours usually 7:00-9:00 and 16:30-18:30; school times 7:30-8:30, 15:30-16:30 and Wednesday 11:30-12:30.","evidenceIds":["e2","e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-24: split into lk-242db395-7219-482f-860d-5e32f7751679, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f because the record joined separately amendable rules of arts. 28 and 29 (start-up outside peak hours, school-time site transport with its own exception, tractor ban, higher road network and water transport, clean routes and covering of dusty loads), with different triggers and exceptions. This record keeps its text and history; the successors state each rule from the archived text and add the qualifications the reviewers found missing."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separately amendable rules of arts. 28 and 29 (start-up outside peak hours, school-time site transport with its own exception, tractor ban, higher road network and water transport, clean routes and covering of dusty loads), with different triggers and exceptions; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-6b02edc5747e0e475b2bfeb9) found these must be separate records. Original meaning and history are kept unchanged.","successorIds":["lk-242db395-7219-482f-860d-5e32f7751679","lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0","lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb","lk-306e2eb3-3238-4099-8f24-a636c58d4a90","lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f"]}}
```

## lk-678f460d-4a87-4236-9834-1980e42b62f7

- inputSha256: `75a7da1698c792bc1e38cafff6ba7e1608f2cac1ce3bb8f5af60547896560a66`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-678f460d-4a87-4236-9834-1980e42b62f7","kind":"prohibition","title":"Ghent NINF regulation, arts. 32 and 39.1: pneumatic borings are always prohibited for works in the public domain except in exceptional circumstances, after consultation and with the client's risk analysis; longitudinal borings need the City's permission; underground cables and pipes are laid with a cover of at least 60 cm unless legislation provides an explicit exception or the City allows one on request; around covers in unpaved or semi-paved verges a founded edge strip at least 30 cm wide is laid; the contractor takes appropriate measures to prevent damage, including to trees, greenery, sewer house connections and traffic loops","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (bouwheer/opdrachtgever) of works in the Ghent public domain and its contractor.","evidenceIds":["e3","e8"]},"action":{"text":"Do not use pneumatic borings in the public domain, and lay underground lines with the minimum cover.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Longitudinal borings can only be allowed with the City's permission.","evidenceIds":["e1"]},{"text":"Underground cables and pipes get a cover of at least 60 cm.","evidenceIds":["e4"]},{"text":"In unpaved or semi-paved verges a founded edge strip of at least 30 cm wide, supported at the outer edge and level with the verge, is laid around the cover.","evidenceIds":["e6","e7"]},{"text":"The contractor takes appropriate measures to prevent damage, paying attention among other things to trees, greenery and plantings and sewer house connections.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Pneumatic borings are possible only in exceptional circumstances, after mutual consultation and with a risk analysis by the client.","evidenceIds":["e2","e3"]},{"text":"The 60 cm cover does not apply where legislation provides an explicit exception or the City allows one at the client's request.","evidenceIds":["e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e10"]}],"quantities":[{"text":"Cover at least 60 cm; edge strip at least 30 cm wide.","evidenceIds":["e4","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-24: split into lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-fc5dd063-d789-4b5c-b158-268183d4bd48, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5 because the record joined separately amendable rules of arts. 32 and 39.1 (longitudinal-boring permission, pneumatic-boring ban with its exception, 60 cm cover with its exceptions, edge strip, contractor's damage prevention), with different actors, triggers and exceptions. This record keeps its text and history; the successors state each rule from the archived text and add the qualifications the reviewers found missing."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separately amendable rules of arts. 32 and 39.1 (longitudinal-boring permission, pneumatic-boring ban with its exception, 60 cm cover with its exceptions, edge strip, contractor's damage prevention), with different actors, triggers and exceptions; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-6b02edc5747e0e475b2bfeb9) found these must be separate records. Original meaning and history are kept unchanged.","successorIds":["lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3","lk-d95602e9-88c4-40d0-b289-8cebcf422c42","lk-08ca0413-c76e-4895-a19a-2ace8dc20689","lk-fc5dd063-d789-4b5c-b158-268183d4bd48","lk-855b1645-f8f7-405f-9fce-d3b1e94733e5"]}}
```

## lk-78b628dd-8992-4475-9c69-3af805912635

- inputSha256: `15bc583199ee317ffbbf70baf35720bfa0c89461bc35663dee0ce1d221e41f14`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (cited), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (cited), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78b628dd-8992-4475-9c69-3af805912635","kind":"deadline","title":"Ghent NINF regulation, art. 17 (works request, domain permit): before category 1 or 2 works (including connections) or specific works on public domain or municipal infrastructure, the utility company submits the works to the City; Ghent uses the bundled digital request, filed at the earliest after the ten-working-day answer period of the GIPOD synergy request, and answers within 6 weeks (2 months under the individual-request system), extendable with notice within 6 weeks where a council decision is needed; for incomplete requests the City reports this (target 2 weeks) and the term starts only when complete; without an answer in time the applicant contacts the City to agree the start date; works must start within one year of a positive answer, or an extension or new request is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"termijnen en ze meldt dit binnen de 6 weken."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of category 1, 2 or specific works; the City of Ghent answering.","evidenceIds":["e2","e4"]},"action":{"text":"Submit the works to the City before carrying them out and start them within the validity of the positive answer.","evidenceIds":["e1","e2","e12"]},"conditions":[{"text":"Ghent applies the bundled digital request system; the request is filed digitally at the earliest after the ten-working-day answer period of the GIPOD synergy request.","evidenceIds":["e6","e3"]},{"text":"If the City co-invests or needs a council decision it may extend its answer term, notifying this within 6 weeks.","evidenceIds":["e5","e9"]},{"text":"If no answer is given in time, the applicant contacts the City to agree the start date.","evidenceIds":["e8"]},{"text":"Every change from the original request is reported to the City, which may require a new request.","evidenceIds":["e14"]}],"timing":[{"text":"The City answers within 6 weeks from filing (bundled system), or within 2 months under the individual system.","evidenceIds":["e4","e7"]},{"text":"For an incomplete request the City reports this as soon as possible (target 2 weeks) and the assessment term starts only when the request is complete.","evidenceIds":["e10","e11"]},{"text":"Works start within one year of a positive answer; otherwise an extension or new request is filed within that year.","evidenceIds":["e12","e13"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"6 weeks; 2 months; 2 weeks target; one year.","evidenceIds":["e4","e7","e11","e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent also calls the answer a 'reservatievergunning' or 'domeintoelating' (art. 17 interpretative note).","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-24: split into lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25 because the record joined separately amendable rules of art. 17 (submission duty and filing moment, the City's answer term with extension and no-answer rule, incomplete requests, the one-year start term, reporting changes), with different actors and triggers. This record keeps its text and history; the successors state each rule from the archived text and add the qualifications the reviewers found missing."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separately amendable rules of art. 17 (submission duty and filing moment, the City's answer term with extension and no-answer rule, incomplete requests, the one-year start term, reporting changes), with different actors and triggers; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-6b02edc5747e0e475b2bfeb9) found these must be separate records. Original meaning and history are kept unchanged.","successorIds":["lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47","lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d","lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd","lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f","lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25"]}}
```

## lk-e55e4392-f3e3-4ac0-9da4-046a446e476c

- inputSha256: `81e2f3ce794c467cc5e476e4bcb624b230b770086127a162e4fbbbb53064940d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e55e4392-f3e3-4ac0-9da4-046a446e476c","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): urgent works that are not part of a wider project or development are reported immediately, before execution starts, by phone and e-mail to the contact person of the roads department's public-space occupation section (IPR); for urgent works with serious traffic hindrance the police are also informed immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld\nworden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte\n(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden\ngebracht."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The text does not name who reports (passive wording); the rule concerns urgent works on Ghent public domain that are not part of a wider project or development.","evidenceIds":["e4","e1"]},"action":{"text":"Report the urgent works by phone and by e-mail to the IPR contact person immediately, before execution starts, and inform the police immediately where the urgent works cause serious traffic hindrance.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), art. 26.3 says the information duty is further regulated by that authorisation; whether that sentence reaches this report to the IPR and the police is not stated. Chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e5","e3"]}],"timing":[{"text":"Immediately, before execution starts.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (context by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (context by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-e55e4392-f3e3-4ac0-9da4-046a446e476c)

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

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-2d02afc8-895e-446f-8017-448de87876d9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-e5ca61fa3cab9ad6b1f28a2b (context by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§4. De Stad Gent kan bij de aanvrager of derden alle nuttige inlichtingen inwinnen om de aanvraag
te beoordelen, en legt de aanvraag binnen een streeftermijn van 30 dagen met een advies ten gronde
ter goedkeuring of weigering voor aan het college van burgemeester en schepenen.
```

### ghent-infrastructure-works-regulation-2021 p-ced83d5701e6d405f71fa621 (cited by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§5. Tenzij anders bepaald door het college van burgemeester en schepenen, is de jaartoelating geldig
van 1 januari t.e.m. 31 december en wordt deze stilzwijgend verlengd.
```

### ghent-infrastructure-works-regulation-2021 p-bd63dec8d8070e34a4cbde92 (cited by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§6. De jaartoelating is niet overdraagbaar en vervalt van rechtswege wanneer de houder ervan de
werken waarvoor de jaartoelating verleend is, desgevallend in opdracht van een nutsmaatschappij of
openbare dienst, niet meer uitoefent.
```

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-34213295-6ece-421d-85d7-f434d2cef4ab, lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (cited by lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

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

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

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

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-50ecfa17794aec7337e7f871 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering
van de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en
toegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd
worden.
Reglement over infrastructuur- en nutswerken in Gent - pag 51 van 56
```

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (cited by lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b1791cc18234c0bde984bcc9 (cited by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Artikel 32. Boringen
Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft.
Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in
uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer.
```

### ghent-infrastructure-works-regulation-2021 p-7dc7c2dcf124da8d3150385f (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Artikel 33. Definitief buiten dienst gestelde leidingen
In het geval van werken met de Stad Gent als bouwheer of medeopdrachtgever voorziet de betrokken
kabel- en leidingbeheerder om alle bij de studiefase gekende definitief buiten dienst gestelde
leidingen, die door de werkzaamheden zichtbaar worden in een gegraven sleuf of ander grondwerk
van de geplande werken van de bouwheer of medeopdrachtgever te verwijderen. Dit geldt ook voor
Reglement over infrastructuur- en nutswerken in Gent - pag 31 van 56
loutere nutswerken met louter nutsbedrijven als opdrachtgever als door het verwijderen het
uitwijken naar de rijweg kan vermeden worden.
Het knippen en verwijderen gebeurt steeds in opdracht en op kosten van de betrokken kabel- en
leidingbeheerder.
Tijdens de uitvoering van de werken wordt nagegaan of de verwijdering effectief kan plaatsvinden.
Bijvoorbeeld: als een leiding vrijkomt omdat andere leidingen verplaatst moeten worden, dan kan
verwijdering wel. Als er echter leidingen louter en alleen verplaatst moeten worden om een definitief
buitendienst gestelde leiding te verwijderen, dan geldt deze regeling niet. Er kunnen specifieke
afspraken over gemaakt worden.
Dit geldt ook voor recent definitief buitendienst gestelde leidingen die vrij komen te liggen als er
omwille van het werk nog eens gegraven moet worden.
Ingeval van de aanwezigheid van leidingen waarvan de beheerder niet gekend is en indien deze
leidingen de werken hindert, dan nodigt de uitvoerder van de werken en de opdrachtgever van het
werk alle leidingenbeheerders die geregistreerd zijn in KLIP en KLIM in de werkzone uit om ten laatste
```

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Artikel 39. Schade
39.1. Preventie van schade
Interpretatieve nota Stad Gent
De regels van de kunst omvatten een te volgen werkwijze volgens Europese of Belgische wetgeving,
reglementering en normen, technische specificaties, technische voorlichtingen, referentiebestekken en/of
ambachtelijke gewoonten. Aannemers moeten zich regelmatig informeren omtrent de evolutie van de regels
van de kunst en de concrete verwoording ervan in referentiedocumenten.
Reglement over infrastructuur- en nutswerken in Gent - pag 38 van 56
De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht
besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,
verkeerslussen, …
Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,
tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de
opdrachtgever toestemming geeft voor uitzondering. Bij huisaansluitingen wordt er gewerkt volgens
de regels van de kunst.
In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van
minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht.
39.2. Schade aan en in het openbaar domein
Alle schade aan het openbaar domein en aan gemeentelijke installaties, groenvoorzieningen,
meubilair, ondergrondse infrastructuur, … in het openbaar domein die wordt veroorzaakt door de
```

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
uitvoering van de werken vanaf de aanvang tot de voorlopige oplevering wordt onmiddellijk gemeld.
Ze wordt onmiddellijk ter plaatse beveiligd in afwachting van een herstelling door het nutsbedrijf /
de opdrachtgever in overleg met de Stad Gent.
Tijdens de kantooruren wordt de schade onmiddellijk gemeld aan de contactpersoon van de Stad
Gent voor het betreffende werk. Buiten de kantooruren en indien de veiligheid in het gedrang komt
gebeurt deze melding onmiddellijk bij de contactpersoon van de Stad Gent (indien bereikbaar) en bij
de wachtdienst van de politie. Ten laatste op de eerstvolgende werkdag contacteert het nutsbedrijf/
de opdrachtgever de contactpersoon van de Stad Gent.
Als de schade een gevaar vormt voor de openbare veiligheid, dan beveiligt de opdrachtgever (zijn
aangestelde) het werk onmiddellijk, wordt noodzakelijke signalisatie aangebracht binnen de
termijnen zoals beschreven in art. 21 en voert de opdrachtgever (zijn aangestelde) de herstelling in
overleg zo snel mogelijk uit. In de andere gevallen (indien geen gevaar voor de openbare veiligheid)
start de opdrachtgever de herstellingen binnen de vijf werkdagen. Bij ontstentenis van genomen
maatregelen en na ingebrekestelling kan de Stad Gent van ambtswege maatregelen treffen en de
kosten (incl. administratieve en personeelskosten) verhalen op het/de in gebreke gebleven
(nuts)bedrijf/ opdrachtgever
Het herstel van door de werken veroorzaakte schade en de vervanging van alle door de werken
beschadigde materialen gebeurt op kosten van de opdrachtgever.
In het geval van schade aan beplanting en bomen in het openbaar domein ten gevolge van de werken
wordt op vraag van de Stad Gent en op kosten van de opdrachtgever een waardebepaling gedaan
```

### ghent-infrastructure-works-regulation-2021 p-a82c3bf9e1480eeaedcb3d04 (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
Artikel 17. Vraag* voor werken
Interpretatieve nota Stad Gent
De Stad Gent hanteert in het kader van de beslissing over de vraag voor werken, zoals bedoeld in de Code, ook
de termen ‘reservatievergunning’ of ’domeintoelating’. Het gaat dan over de beslissing van het college van
burgemeester en schepenen over de vraag om op het openbaar domein van de Stad Gent, in een bepaalde
periode, bepaalde nuts- of infrastructuurwerken te mogen uitvoeren. Afhankelijk van deze beslissing, kunnen de
werken vervolgens concreet ingepland worden en zal de uitvoerder de nodige
signalisatie/uitvoeringsvergunning aanvragen of eventueel gebruik maken van een jaartoelating, voor zover het
NINF-reglement dit toelaat.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Aanvullende bepaling Stad Gent
De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te
worden naar synergie en coördinatie tussen verschillende nuts- en/of infrastructuurwerken. De redenen van een
vastgesteld gebrek aan synergie en coördinatie zijn op eenvoudig verzoek te motiveren door de betrokken
partij(en).
Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent
zich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden
Reglement over infrastructuur- en nutswerken in Gent - pag 16 van 56
verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de
aangevraagde werken in een bepaalde periode worden uitgevoerd.
```

### ghent-infrastructure-works-regulation-2021 p-658c9df2648bbe28862d33cc (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke
infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:
• Categorie 1 (inclusief overkoppelingen)
• Categorie 2 (inclusief overkoppelingen)
• Specifiek werk
De inhoud van de vraag* is beschreven in art. 19.
Er bestaan 2 systemen om een vraag* in te dienen: 1) ‘gebundelde digitale vraag*’ of 2) ‘individuele
vraag*’’. Elke gemeente kiest één van beide systemen
Het systeem van de ‘gebundelde digitale vraag*’ kan ingaan voor steden en gemeenten die voor dit
systeem kiezen.
17.1. Gebundelde digitale vraag*
De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken
van de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD.
Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de
opdrachtgevers de vraag* digitaal en gebundeld in. De verschillende vragen* van elke opdrachtgever
in het synergiewerk worden in één bundel aan de Stad Gent overgemaakt.
De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
```

### ghent-infrastructure-works-regulation-2021 p-2c80f4f87d67fad0f638b61c (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
termijnen en ze meldt dit binnen de 6 weken.
De Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke
opdrachtgever die meegaat in het synergie-werk.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.2. Individuele vraag*
Elke opdrachtgever dient de vraag* digitaal (of op papier als de Stad Gent dit vraagt) in zonder te
wachten op het resultaat van de synergie-aanvraag.
De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
termijnen en ze meldt dit binnen de 6 weken.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Reglement over infrastructuur- en nutswerken in Gent - pag 17 van 56
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
```

### ghent-infrastructure-works-regulation-2021 p-64a74abaa1357db01a8d1188 (context by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
Artikel 16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan de Stad
Gent als (mede)opdrachtgever
Bij werken andere dan nutswerken met een andere instantie dan de Stad Gent als
(mede)opdrachtgever (De Lijn, Aquafin, rioolbeheerder, …) wordt een van de instanties aangesteld
als bouwheer. In regel trekt de bouwheer de coördinatie en studie. Art. 15 is van toepassing waarbij
de vermelding “de Stad Gent” moet vervangen worden door bouwheer. Tenzij anders geldende
afspraken werden gemaakt.
De nutsbedrijven worden in kennis gesteld van bepalingen in de samenwerkingsovereenkomst die
hierop zouden afwijken.
Afdeling 3. Vraag* voor werken, algemene toelating voor werken en melding van
werken
```

### ghent-infrastructure-works-regulation-2021 p-4109fff44837f8ca864f4dcd (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.3. Afspraken die gelden voor beide systemen om vragen* voor werken in te dienen
Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo
snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd
is.
In haar antwoord*** vermeldt de Stad Gent de coördinaten van haar contactpersoon en kan de Stad
Gent onder meer opnemen:
1. Een beoordeling of het werk al dan niet in een sperperiode valt en of het dus al dan niet mag
uitgevoerd worden (volgens art. 5)
2. Een tijdsvenster voor de uitvoering van de werken. Dit tijdsvenster en het tijdsvenster in de
signalisatievergunning (zodra gekend) worden op elkaar afgestemd.
3. Bijzondere voorwaarden voor de uitvoering van de werken voor zover bijzondere omstandigheden
dit vereisen.
4. Een tijdelijk verbod voor uitvoering van werken indien de uitvoering van het werk wordt gevraagd
in een periode of zone van de lijst die de Stad Gent hiervoor jaarlijks opmaakt (art. 23). Alle
antwoorden*** op de vraag* voor werken zijn onder voorbehoud van andere werken of periodes
of zones op deze lijst.
5. Afspraken rond de fasering van de werken
6. Specifieke voorwaarden inzake start van de werken
```

### ghent-infrastructure-works-regulation-2021 p-b8372c142e7e0d48167e6889 (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
7. Afspraken over het al dan niet gelijktijdig werken aan één of beide zijden (pare en onpare zijde)
van de straat
8. Voorwaarden over herstel over de volledige breedte indien dit vereist is volgens het SB 250 of in
het geval van werken in de sperperiode van 5 jaar (art 37.1).
9. Specifieke voorwaarden voor (tijdelijk) herstel als een specifieke situatie dit vereist
10. In het geval van bestaande specifieke materialen: afspraken over gespecialiseerd herstel
11. Specifieke technische bepalingen voortbouwend op het SB 250 als een specifieke situatie dit
vereist (art. 3 en art 37.1)
12. Specifieke ‘minder hinder’ voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden (art. 34.1)
13. Specifieke voorwaarden naar communicatie in overleg (zie art. 26)
14. De afspraak om uitgenodigd te worden op de werfvergaderingen van een werk
De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf
binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen.
Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent
kan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen.
```

### ghent-infrastructure-works-regulation-2021 p-95bfec469df38ba967146870 (context by lk-78b628dd-8992-4475-9c69-3af805912635)

```text
Artikel 18. Algemene toelating voor en melding van werken
Afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 18 van 56
Dit artikel is niet van toepassing in de Stad Gent. De algemene toelating voor werken en het melden van werken
wordt geregeld in Hoofdstuk III van dit reglement (Jaartoelating voor bepaalde nuts- en infrastructuurwerken
en signalisatie).
18.1. Algemene toelating voor werken ****
(…)
18.2. Melding van werken die onder de algemene toelating vallen
(…)
```

