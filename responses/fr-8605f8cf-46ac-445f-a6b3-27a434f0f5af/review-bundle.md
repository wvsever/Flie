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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 }
]
```

## lk-2f038ede-36d4-4e02-af32-f5804280a7f0

- inputSha256: `a8003d017fa6a20aecd770c11e3f8a1233209f7fe3fe9582ac13d6e0e353409c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f038ede-36d4-4e02-af32-f5804280a7f0","kind":"deadline","title":"Ghent NINF regulation, art. 66, § 2, first paragraph, first sentence (chapter III): unless notification can go through GIPOD, each use of the annual authorisation is notified through the City of Ghent's digital portal within the term the college of mayor and aldermen sets when granting the authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal\nportaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en\nschepenen bij de toekenning van de jaartoelating vaststelt."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Notifies each use of the annual authorisation through the City's digital portal, or through GIPOD where notification can go through GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Notification goes through the City's digital portal unless it can go through GIPOD.","evidenceIds":["e1"]}],"timing":[{"text":"Within the term the college of mayor and aldermen sets when granting the authorisation.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The notification term is set in each authorisation and is not in the regulation.","The registration of urgent works, the prior e-mail consent when the terms cannot be met and the report of a portal failure, from the same paragraphs, are recorded in lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8 and lk-52992ebc-e294-4b31-a252-7d25d6976a12.","LR5 improvement 2026-12-24: split from lk-667bf021-c292-4914-8aaa-ac74f96982d0, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined four separately amendable rules of art. 66, § 2, first and second paragraphs (planned-use notification, urgent-works registration, prior e-mail consent when the terms cannot be met, report of a portal failure) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-3a859c30-447f-41b4-bc85-cb7560b1c07f

- inputSha256: `e100bbfaa6599a0368706b09aa6e7a7a8281a2139f15d050538a46dbb5c68c09`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a859c30-447f-41b4-bc85-cb7560b1c07f","kind":"obligation","title":"Ghent NINF regulation, art. 66, § 1, first paragraph, first sentence (chapter III): the annual authorisation may be used only for the permitted works or signalling, within the own activities of the undertaking that holds it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader\nvan de eigen activiteiten van de onderneming die er de houder van is."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Uses the annual authorisation only for the permitted works or signalling, within its own activities.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The second sentence of the same paragraph (the holder that uses subcontractors stays directly liable towards the City) is recorded in lk-6f17797d-58d0-4de1-b5e9-549d63554e4f.","LR5 improvement 2026-12-24: split from lk-7ff0d588-464f-4cf9-bed6-64443aee17bb, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 1, first paragraph (use restriction and subcontractor liability) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff0d588-464f-4cf9-bed6-64443aee17bb","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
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

## lk-ad28743a-bd60-4ce7-b726-547b8dbb1920

- inputSha256: `44e0fbacf58c532ad37143bd89998024a23b3216b41b8e4694062bb4cc584b0e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad28743a-bd60-4ce7-b726-547b8dbb1920","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site transport uses the higher road network as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Het werftransport maakt zoveel mogelijk gebruik\nvan het hoger wegennet."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Route site transport over the higher road network as far as possible.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The water-transport principles of the same provision are recorded in lk-eff50574-7e9a-459e-aaac-defb1baf0ce1 and lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-eff50574-7e9a-459e-aaac-defb1baf0ce1

- inputSha256: `053a631283cc38cd0def5a1970544c037ea412ed96dd208587f62e29caa9bb80`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eff50574-7e9a-459e-aaac-defb1baf0ce1","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for projects requiring large logistic movements, the possibility of transport over water must always be considered","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid\nvan transport over water overwogen worden."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Consider the possibility of transport over water.","evidenceIds":["e1"]},"conditions":[{"text":"The project requires large logistic movements.","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'large logistic movements' (grote logistieke bewegingen) only in this provision and does not define it; it does not say who must consider water transport or how the consideration is shown; that stays unknown. The client's proof for a water-bound site is recorded in lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f438df9f-53d0-40df-a12a-7260e61dddcb

- inputSha256: `c2e1c42e08ebb297f164d63d2ad94734417847402a0af41c9d962f6561aebceb`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f438df9f-53d0-40df-a12a-7260e61dddcb","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for a water-bound site, the client (opdrachtgever) shows the factual impossibility of water transport (or site set-up)","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Als het om een watergebonden werf gaat, toont de opdrachtgever\nde feitelijke onmogelijkheid van watertransport (of werfinrichting) aan."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of the works; art. 28 states the site-transport principles, of which this is one.","evidenceIds":["e1","e2"]},"action":{"text":"Show the factual impossibility of water transport (or site set-up).","evidenceIds":["e1"]},"conditions":[{"text":"The site is a water-bound site (watergebonden werf).","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'water-bound site' (watergebonden werf) only in this provision and does not define it, nor does it say to whom, when or in what form the impossibility is shown; that stays unknown.","For Flie: a planner could see the company's own note of this Ghent proof requirement on a site; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8

- inputSha256: `7e6639c24936e26c251b9885795f21fb6ab261e5d138e6670548dbba381fd367`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8","kind":"prohibition","title":"Ghent NINF regulation, art. 66, § 2, second paragraph, first sentence (chapter III): if the holder of the annual authorisation cannot meet the aforementioned terms for any reason, the planned occupation may go ahead only with the competent service's prior consent by e-mail","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de\nbevoegde dienst."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Does not let the planned occupation go ahead without the competent service's prior consent by e-mail.","evidenceIds":["e1"]},"conditions":[{"text":"The holder cannot meet the aforementioned terms, for whatever reason.","evidenceIds":["e1"]}],"timing":[{"text":"The consent must be given before the occupation (voorafgaande toestemming).","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","'The aforementioned terms' (voormelde termijnen) refers to the terms of the first paragraph of art. 66, § 2, recorded in lk-2f038ede-36d4-4e02-af32-f5804280a7f0 and lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08; which of them a given case concerns was not analysed further.","LR5 improvement 2026-12-24: split from lk-667bf021-c292-4914-8aaa-ac74f96982d0, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined four separately amendable rules of art. 66, § 2, first and second paragraphs (planned-use notification, urgent-works registration, prior e-mail consent when the terms cannot be met, report of a portal failure) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa

- inputSha256: `10e2aac5a301c2e079aa0f9c8e3fd96dd54bee72b2fff484b38a06d0202ac596`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa","kind":"reference","title":"Ghent NINF regulation, art. 66, § 2, fourth paragraph (chapter III): the competent service (IPR) may always refuse the use of the annual authorisation at a given place and/or date because of a conflict with other occupations or other hindrance risks, and ask the holder to remove signalling already placed immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de\njaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen."}],"actor":{"text":"The competent service (IPR) of the City of Ghent; the request to remove signalling is addressed to the holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"May refuse the use of the annual authorisation at a given place and/or date, and may ask the holder to remove signalling already placed immediately.","evidenceIds":["e1"]},"conditions":[{"text":"The refusal is based on a conflict with other occupations or other hindrance risks, at a given place and/or date.","evidenceIds":["e1"]}],"timing":[{"text":"The IPR may refuse at any time (steeds); removal of signalling already placed is requested immediately (onmiddellijk).","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","Kind reference: the record states a power of the authority; the text says the IPR may request removal and states no separate sanction in this paragraph.","The no-priority effect of the authorisation (third paragraph) is recorded in lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643.","LR5 improvement 2026-12-24: split from lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, which an Opus final review (claude-w25-rev-a, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 2, third and fourth paragraphs (the no-priority effect of the authorisation and the IPR power to refuse a use and request removal of signalling) with different actors; the other final review (claude-w25-rev-b) passed it but found the conflict check misfiled as a condition of the refusal power. This record states one of the two rules. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (cited by lk-2f038ede-36d4-4e02-af32-f5804280a7f0, lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643, lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-2f038ede-36d4-4e02-af32-f5804280a7f0, lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643, lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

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

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (context by lk-2f038ede-36d4-4e02-af32-f5804280a7f0, lk-52992ebc-e294-4b31-a252-7d25d6976a12, lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08, lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643, lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-3a859c30-447f-41b4-bc85-cb7560b1c07f, lk-6f17797d-58d0-4de1-b5e9-549d63554e4f)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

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

