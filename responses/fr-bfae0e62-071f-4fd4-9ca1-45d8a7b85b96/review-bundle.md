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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f

- inputSha256: `735c9592d95e76cf4d02226a53695971d936d0f5d8f0f558677d8f837f7fb273`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-7ff963a30fc70ab59fab7c1d (context), flemish-accessibility-decree-2009/p-86f0b0050e99b656bfede429 (cited), flemish-accessibility-decree-2009/p-97773d873b07a3ac9032c856 (context), flemish-accessibility-amendment-decree-2011-02-18/p-4a891e3cde5901ec7f88917b (context), flemish-accessibility-amendment-decree-2011-02-18/p-9bdd125452110a1e7d48877e (cited), flemish-accessibility-amendment-decree-2011-02-18/p-45938b6880e000dde2527907 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f","kind":"threshold","title":"Flemish accessibility regulation, art. 24 (version from 31 March 2011): in front of and behind every access or door in scope, except doors to closed stairwells, a free and level turning space is required, sloping at most 2% in one direction for drainage (turning spaces of several doors may overlap), and the door swing area must be level; for manual doors the turning space on the pull side touches the door swing and on the push side the closed door leaf","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f0b0050e99b656bfede429","quote":"Artikel 24. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f0b0050e99b656bfede429","quote":"Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.\nHet draaivlak van een deur moet vlak zijn."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f0b0050e99b656bfede429","quote":"Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken."},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9bdd125452110a1e7d48877e","versionId":"1168335","versionStart":"2011-03-31","quote":"In artikel 24 van hetzelfde besluit wordt het eerste lid vervangen door wat volgt :"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Provide free and level turning spaces on both sides of doors and a level door swing area.","evidenceIds":["e2","e1"]},"conditions":[{"text":"Manual doors: pull-side turning space touches the door swing; push-side turning space touches the closed door leaf.","evidenceIds":["e3"]}],"exceptions":[{"text":"Accesses and doors to closed stairwells.","evidenceIds":["e2"]}],"quantities":[{"text":"Turning space slope at most 2% in one direction.","evidenceIds":["e2"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-86f0b005…, p-97773d87…, p-12237fb7…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The decree of 18 February 2011 added the exception for accesses and doors to closed stairwells.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-ffee1d46-d531-4b4d-be68-60103ecb03df; this record states only the turning spaces at doors (art. 24).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ffee1d46-d531-4b4d-be68-60103ecb03df","evidenceIds":["e2"],"note":"Atomic successor: the turning spaces at doors (art. 24)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e4","e5"],"note":"Start of the archived version of Art. 24 of the accessibility regulation of 5 June 2009. Art. 19 of the decree of 18 February 2011 replaced its first paragraph and added the exception for closed stairwells; that decree started on the tenth day after its publication (Art. 33). An earlier wording without that exception applied from 1 March 2010. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2

- inputSha256: `1edd201cffdb2d25d3530c9dcea3c8bf7e6ceb766d10792c9d3967227f4afdad`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-f06e1162a7e6fdb8df7d8e04 (context), flemish-accessibility-decree-2009/p-7ced3cdbb51348764a7e4a83 (cited), flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (context), flemish-accessibility-amendment-decree-2011-02-18/p-1f4c06dbd6b839fff5adcc24 (context), flemish-accessibility-amendment-decree-2011-02-18/p-99e80ad55e8e5882f8b41f70 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9508f0af3289a1784984b243 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2","kind":"threshold","title":"Flemish accessibility regulation, art. 29/1 (version from 31 March 2011): when publicly accessible changing rooms or fitting cubicles are worked on, at least 4% of their total after the works and at least one must meet arts. 12 and 22 to 26, with one in each women's and men's area unless the adapted one, for both, is in an area not reserved for either; if fewer than 4% are new or altered, the duty is limited to those","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ced3cdbb51348764a7e4a83","quote":"Artikel 29/1. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ced3cdbb51348764a7e4a83","quote":"Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ced3cdbb51348764a7e4a83","quote":"Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.\nAls het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes."},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-99e80ad55e8e5882f8b41f70","versionId":"1168340","versionStart":"2011-03-31","quote":"In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works on publicly accessible changing rooms or fitting cubicles within scope.","evidenceIds":["e2"]},"action":{"text":"Make the required share of changing rooms or cubicles adapted.","evidenceIds":["e2","e1"]},"conditions":[{"text":"Separate women's and men's changing rooms or cubicles: at least one adapted in each area.","evidenceIds":["e3"]}],"exceptions":[{"text":"No separate adapted unit per sex is needed if the adapted unit, for both sexes, is in a zone not reserved for either.","evidenceIds":["e3"]},{"text":"If fewer than 4% of the total are new or altered, only those must comply.","evidenceIds":["e3"]}],"quantities":[{"text":"At least 4% of the total after the works and at least one.","evidenceIds":["e2"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-7ced3cdb…, p-eb054a57…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The third subparagraph of art. 29/1 refers to 'paragraaf 1' though the article has no paragraphs; read as the first subparagraph.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-d74b5936-bea3-4b9c-a074-37391c18fbd0; this record states only the rule on changing rooms and cubicles (art. 29/1).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d74b5936-bea3-4b9c-a074-37391c18fbd0","evidenceIds":["e2"],"note":"Atomic successor: the rule on changing rooms and cubicles (art. 29/1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e4","e5"],"note":"Art. 29/1 was inserted in the accessibility regulation of 5 June 2009 by Art. 24 of the decree of 18 February 2011, which started on the tenth day after its publication (Art. 33); the Codex shows 31 March 2011. Of the articles it refers to, Arts. 12 and 22 to 25 have a version from the same day and Art. 26 is older. How changing rooms were treated before this date was not examined."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3b55890d-21e2-4d93-9178-207fb56cc615

- inputSha256: `59c14c62cbc7bdfdcadc4ff27d8a813e4ba635f84277cbff13ca553395900232`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-b0e5b2721f2481c544cd412b (context), brussels-renovation-premiums-decree-2022/p-0e29c3f7fb9eea31432ed2f8 (cited), brussels-renovation-premiums-decree-2022/p-fd5a135d2d3c7bd26bc6877e (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b55890d-21e2-4d93-9178-207fb56cc615","kind":"deadline","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 16: the competent administration makes its decision on a premium application known within ninety days of receiving it; if the application is incomplete it tells the applicant which documents or information are missing, these must be supplied within ninety days (the applicant may ask for thirty more days before that period ends), the decision period is suspended meanwhile, and otherwise the application is declared inadmissible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt."},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard."},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The competent administration (decision and notice of incompleteness); the premium applicant (completion of the file).","evidenceIds":["e5","e6","e7"]},"action":{"text":"The competent administration makes its decision known within ninety days of receipt of the application; for an incomplete application it informs the applicant of the missing documents or information, which the applicant must supply within ninety days.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The completion procedure applies when the application is incomplete.","evidenceIds":["e6"]}],"timing":[{"text":"Decision: made known (bekendgemaakt) within ninety days of receipt of the application; that initial period is suspended during the completion period, as extended.","evidenceIds":["e5","e10"]},{"text":"Completion: ninety days; before it ends the applicant may ask for an additional thirty days; if the requested documents are not all supplied within that (extended) period, the application is declared inadmissible.","evidenceIds":["e6","e7","e8"]}],"limitations":["Passages read: arts. 12, 13, 14 and 16 (p-b199b9e9b730f60da1ad9d9d, p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3, p-d7e8b69c236978988e8886e9, p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","Art. 16 states no consequence if the administration does not decide within ninety days; none is assumed. An application lacking only the income elements of art. 13, 2°, c) and 3°, d) is deemed complete (art. 13, last paragraph; see lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a). Art. 14 lets the administration ask for further elements during the procedure; art. 16 suspends the decision period only during the completion period of § 2, first paragraph. Whether 'dagen' are calendar days is not stated in the passages read. The applicant's filing conditions and twelve-month deadline (art. 12, § 1) are stated in the sibling successor lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a.","For Flie: the office could note, as information only, that the customer's premium file may be returned as incomplete with a ninety-day completion period; Flie never applies for a premium or tells a customer that works qualify; the customer and the administration decide.","LR5 improvement 2026-12-24: split from the compound record lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8, which a blind Opus initial review (claude-w25-rev-a, package lp-80dfe7eff8baf20e25d0c296) found joined the applicant's filing conditions of art. 12, § 1 and the administration's decision and completion periods of art. 16; this record states the art. 16 decision period and completion procedure; the suspension sentence of art. 16, § 2, third paragraph is now quoted (e10). Quotations re-checked against the archived Justel text.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8","evidenceIds":["e5","e6","e7","e8"],"note":"Atomic successor: art. 16 (decision period, completion of an incomplete file, suspension, inadmissibility)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e11","e12"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 16, with the periods of ninety and thirty days, shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which shows no amendment. Whether the scheme still takes applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-52699fd6-9fa2-4721-ba48-77cb25549ed6

- inputSha256: `0e14e3939b1a3defba63997c4529b9f8b38ff875e610552c6b3683cced081104`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d73d8c1abccf90ba661c9214 (context), brussels-renovation-premiums-decree-2022/p-5490fce5345c71c9d4b035cc (cited), brussels-renovation-premiums-decree-2022/p-93687573c08f9517076718b1 (cited), brussels-renovation-premiums-decree-2022/p-35ce44ffc205433413c358df (cited), brussels-renovation-premiums-decree-2022/p-aab62368f6258944dae64663 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52699fd6-9fa2-4721-ba48-77cb25549ed6","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 2 to 4: within the available budget the minister grants a premium for improving the housing environment; applicants are occupying owners or long-leaseholders, occupying incidental or voluntary co-owners, non-occupying owners or managers with a social rental agency contract of at least nine years, social rental agencies, and, for common parts, forced co-owners through their owners' association; social housing companies, the regional development company, land agencies, municipalities, public social welfare centres, collective residences and care homes, and public authorities may not apply","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-5490fce5345c71c9d4b035cc","quote":"Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"a) de eigenaar bewoner of de erfpachter bewoner;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"b) de toevallige of vrijwillige mede-eigenaars bewoners;"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeentelijke en gewestelijke grondregie"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeenten;"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de openbare centra voor maatschappelijk welzijn;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;"},{"id":"e15","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten."},{"id":"e16","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e17","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The minister grants the premium; the applicant is the customer of the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Within the available budget, a premium for renovation or façade-embellishment works may be requested by the persons listed in art. 3 and not by those listed in art. 4.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Private parts: occupying owner or long-leaseholder; occupying incidental or voluntary co-owners; non-occupying owner or manager with a lease or management mandate with a social rental agency for at least nine years after the works; a social rental agency that owns, holds a registered long lease or has a registered lease or management mandate for at least nine years after the works.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Common parts of a building owned by forced co-owners: the co-owners through their owners' association, represented by the syndic where applicable.","evidenceIds":["e7"]}],"exceptions":[{"text":"Excluded: social housing companies, the regional development company, municipal and regional land agencies, municipalities, public social welfare centres, collective residences (except those supervised by a student social rental agency), elderly and care homes and similar homes, and federal, regional, community, European, international or supranational public services.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 2, 3 and 4 (p-5490fce5345c71c9d4b035cc, p-93687573c08f9517076718b1, p-35ce44ffc205433413c358df). Some quotes stop before a U+FFFD character the extractor put in place of a degree sign or accented letter.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The premium depends on the available budget ('binnen de grenzen van de hiervoor beschikbare kredieten'); a correct file does not guarantee payment.","For Flie: A public-sector customer (municipality, public social welfare centre, social housing company) cannot apply under this decree; the office should not promise such a customer this premium. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e16","e17"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Arts. 2 to 4 on who may apply show no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which shows no amendment. Whether the scheme still takes applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2

- inputSha256: `65c5df0f60bbd192bca1efc93cecf7a7cc420bfc88a81fd792849d88c1dd50d3`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (cited), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2","kind":"definition","title":"COBRACE art. 2.1.1, 18° (current version): the 'EPB-controleur' (EPB controller) is an approved natural or legal person charged with checking technical installations","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"EPB-controleur]8\" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The EPB controller: an approved natural or legal person charged with checking technical installations.","evidenceIds":["e1"]},"action":{"text":"Defines the EPB controller as the approved person charged with checking technical installations.","evidenceIds":["e1"]},"timing":[{"text":"The term 'EPB-controleur' in point 18° carries marker 8 of the current version (ordinance of 7 March 2024, art. 10, 3°, in force 1 April 2024).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 18° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 18° with marker 7 instead of 8 (passage p-f72e9d8bb406563a4a98dd5e). The checks the controller carries out are in art. 2.2.17 (lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7).","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 18° only (EPB-controleur).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 18° (EPB controller)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e2","e3"],"note":"Start of the present wording of Art. 2.1.1, 18° of the Brussels Code of Air, Climate and Energy Management: the term \"EPB-controleur\" and the words \"of rechtspersoon\" are marked with the Ordinance of 7 March 2024, in force 1 April 2024. An earlier wording applied before. The transitional rules of the Ordinance of 7 March 2024 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-65edacfb-8bf4-4b23-800d-d01249387ce6

- inputSha256: `94115648bea4bacd332070f71f10e3f70a1616013abfd7218ac55729703dce6f`
- dependencyDigests: `{"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7": "b143c8dbd5c20e95d13a8f90bd46a2503cb3a19f1d06612a20b42fe937e58581"}`
- passages: brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65edacfb-8bf4-4b23-800d-d01249387ce6","kind":"obligation","title":"COBRACE art. 2.2.17, § 3: the EPB controller gives the users the results of the check and recommendations for a cost-efficient improvement of the energy performance of the checked system","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"§ 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gecontroleerde systeem."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The EPB controller.","evidenceIds":["e1"]},"action":{"text":"Give the users the results of the check and recommendations for a cost-efficient improvement of the energy performance of the checked system.","evidenceIds":["e1"]},"conditions":[{"text":"A check under art. 2.2.17 has been carried out.","evidenceIds":["e1"]}],"timing":[{"text":"The term 'EPB-controleur' in § 3 carries marker 4 (ordinance of 7 March 2024, art. 10, 3°, in force 1 April 2024).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.17, § 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","The form and time limit of the report are left to the government's implementing conditions (§ 4), which were not read. The checks are stated in lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1; this record holds the controller's reporting duty of art. 2.2.17, § 3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1"],"note":"Art. 2.2.17, § 3: the EPB controller's reporting duty."},{"type":"DEPENDS_ON","target":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","evidenceIds":["e1"],"note":"The results reported are those of the art. 2.2.17 check."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e2"],"note":"Start of the present wording of Art. 2.2.17 § 3 of the Brussels Code of Air, Climate and Energy Management: the term \"EPB-controleur\" is marked with the Ordinance of 7 March 2024, in force 1 April 2024. The rest of § 3 dates from 1 January 2019, so the reporting duty applied before under another name for the controller. The transitional rules of the Ordinance of 7 March 2024 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-66af3a45-2217-4cda-8790-87cf26131fa3

- inputSha256: `4fd854f8b672ba325db1fe4b09b389949412c4527f0451f2a8b80cd595ef29f8`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-dec270cc35d161f21cc24e1c (context), brussels-renovation-premiums-decree-2022/p-e7e05102350ef088b88c1ff9 (cited), brussels-renovation-premiums-decree-2022/p-7fdcfab887664b4c16f24c37 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66af3a45-2217-4cda-8790-87cf26131fa3","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 7°: for the premium, the contractor must, at the latest when the works are carried out, be registered in the Crossroads Bank for Enterprises, be liable to VAT, have a works contract with the applicant acting as building owner, and have regulated access to the profession for the eligible works; the decree applies to applications from 31 March 2022 and invoices dated 2022 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The contractor (aannemer) who carries out works for which a Brussels housing-improvement premium is requested.","evidenceIds":["e1"]},"action":{"text":"To count as a contractor for the premium, the company is registered in the Crossroads Bank for Enterprises, is liable to VAT, concludes a works contract with the applicant who acts as building owner, and has regulated access to the profession for the eligible works; the premium invoice must be drawn up by such a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All four elements must be met at the latest when the works are carried out.","evidenceIds":["e1"]}],"timing":[{"text":"The decree is in force from 31 March 2022 and applies to applications filed from then and to invoices dated 2022 or later.","evidenceIds":["e3","e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1 (definitions, p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37), arts. 12 and 13; art. 23 (p-100cea3e098f58bbbd34c650, outside the batch) read as context for the applicable period.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","'Gereglementeerde toegang tot het beroep' is not defined in the decree; which access rules apply to which works (federal establishment rules or regional rules) was not verified. Whether a subcontractor's registration counts when the main contractor invoices was not settled.","For Flie: Flie may show the office, as its own data, the company's enterprise number, VAT status and the professional-access evidence it holds, so that it can answer a customer's question; it does not certify eligibility. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e3","e4"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. The definitions of contractor and invoice in art. 1, 7° and 9°, show no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which shows no amendment. Whether the scheme still takes applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9

- inputSha256: `aaa6bc5e4aa62b24a1cef26b560e6b49166ee24067d478d3f1565fce7312472b`
- dependencyDigests: `{"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d": "b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734", "lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a": "3b9c43c3475f56286c2b5fe2e402a1a3f10d8a1457cccd51eadb5e41fa3b6788"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (context), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-874708e72f4ec2427d98fd3a (context), brussels-phytolicence-training-decree-2017-03-31/p-c69e80e0b357dccf5427faa9 (cited), brussels-phytolicence-training-decree-2017-03-31/p-88df21327b582f3c6df7a416 (context), brussels-phytolicence-training-decree-2017-03-31/p-81bd01c709688749b61ccbf2 (context), brussels-phytolicence-training-decree-2017-03-31/p-8eb81eccb9cea10ef83fe3c7 (cited), brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 14, § 2, with art. 3, § 1, 2° of the decree of 31 March 2017 (in force 19 May 2017): a person who fails the basic examination for a phytolicence can take it again after regularly following the basic training of art. 15, holding a valid basic-training certificate for the same phytolicence type","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"zij die in het bezit zijn van een geldig attest van basisopleiding voor hetzelfde type fytolicentie."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"zij die het voor de eerste maal afleggen zonder de bijhorende basisopleiding te hebben gevolgd; of"},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-8eb81eccb9cea10ef83fe3c7","quote":"Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de datum van afgifte en laat de houder toe om twee maal het basisexamen af te leggen."}],"actor":{"text":"A person who did not pass the basic examination.","evidenceIds":["e1"]},"action":{"text":"Must have followed the basic training of art. 15, and hold a valid certificate of it, before taking the basic examination again.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The basic training was followed regularly ('op regelmatige wijze').","evidenceIds":["e1"]},{"text":"The candidate holds a valid basic-training certificate for the same phytolicence type; the only other admission route is a first attempt without the training.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"The certificate is valid for 3 years from its issue and allows two attempts at the basic examination.","evidenceIds":["e6"]}],"limitations":["The ordinance does not define 'regularly'. The attendance needed for the certificate is in art. 7 of the decree of 31 March 2017 (lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a).","Reading of art. 14, § 2 together with arts. 3, § 1 and 7 of the decree: the text does not ask for new training after every failure. Someone who already followed the training and failed once can use the second attempt while the certificate is valid. How attempts are counted beyond art. 7's 'twee maal' is not stated and stays UNKNOWN.","The text permits a new attempt under a condition; it obliges nobody to retake the examination. The record keeps the kind 'obligation' because the schema has no kind for a permission.","The federal rule for a failed candidate (royal decree of 19 March 2013, art. 31) is in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): added the valid certificate for the same phytolicence type (decree, art. 3, § 1, 2°), its validity and attempts, and the note that a new attempt is a permission. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: retaking the examination (art. 14, § 2)."},{"type":"DEPENDS_ON","target":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","evidenceIds":["e1"],"note":"The training to follow is the basic training of art. 15."},{"type":"DEPENDS_ON","target":"lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a","evidenceIds":["e4","e6"],"note":"Issue, validity and attempts of the basic-training certificate (decree of 31 March 2017, art. 7)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e2","e3"],"note":"Art. 20 of the Brussels decree of 31 March 2017 brings arts. 13 to 16 of the ordinance of 20 June 2013 into force on the same day as the decree itself, which Justel gives as 19 May 2017. The quoted arts. 3 and 7 of the decree start on the same day and show no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8cd56516-3aef-4a13-a258-a199c6866487

- inputSha256: `c63c81fec5820fb4c47eccf1a68769508760d9c24edc1a1cafc4e349967ee526`
- dependencyDigests: `{"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7": "b143c8dbd5c20e95d13a8f90bd46a2503cb3a19f1d06612a20b42fe937e58581", "lk-ea2865be-9437-4fe8-b504-38ba451e1e72": "83d113560290fdde709ff5fd954f75c5666c04299c85f3307d2a5d18d35cde47"}`
- passages: brussels-air-climate-energy-code-2013/p-449bb07de393b23eb828903f (context), brussels-air-climate-energy-code-2013/p-19bb691d03dad5d8c7a61eb0 (cited), brussels-air-climate-energy-code-2013/p-91b2bbddf0c10c224debc303 (context), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context), brussels-air-climate-energy-code-2013/p-4b89a3b5bd347b5ef765b9ee (cited), brussels-air-climate-energy-code-2013/p-6d92a0a1c98e9fac889b245c (context), brussels-air-climate-energy-code-2013-fr/p-100b7d16f276ffb2d6c97618 (context), brussels-air-climate-energy-code-2013-fr/p-4ecaf2c4863bab9f1b3fd34c (cited), brussels-air-climate-energy-code-2013-fr/p-715782bbc1bdbb61535e7172 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cd56516-3aef-4a13-a258-a199c6866487","kind":"financial","title":"COBRACE art. 2.6.2: for technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997, where the document drawn up after the maintenance and check under art. 2.2.17 shows that the EPB requirements of art. 2.2.15 (other than those referred to in art. 2.6.5, g)) are not met, Brussels Environment imposes on the person who must meet those requirements for the installation, up to five years after the filing of the document, an administrative fine of 125 to 25,000 euro according to the power of the installations and the gap between the requirements and the situation found; the government may set the amount per deviation according to the requirement and the power","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"andere dan deze bedoeld in artikel 2.6.5, g),"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4b89a3b5bd347b5ef765b9ee","quote":"[2 § 4. Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld.]2"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-19bb691d03dad5d8c7a61eb0","quote":"(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-4ecaf2c4863bab9f1b3fd34c","quote":"[1 , autres que celles visées à l'article 2.6.5, g)]1"}],"actor":{"text":"The person who must meet the art. 2.2.15 EPB requirements for the technical installation concerned (the article does not say whether this is the owner, the user or the installer).","evidenceIds":["e4"]},"action":{"text":"Is fined by Brussels Environment when the document drawn up after the art. 2.2.17 maintenance and check shows that the art. 2.2.15 EPB requirements are not met.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Only technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 2.6.2 does not cover the art. 2.2.15 EPB requirements referred to in art. 2.6.5, g) (criminal provision); the French text has the same reference.","evidenceIds":["e3","e8"]}],"timing":[{"text":"Up to five years after the filing of the document; wording of the ordinance of 7 March 2024 (marker 3, in force 1 April 2024).","evidenceIds":["e4","e7"]}],"quantities":[{"text":"125 to 25,000 euro according to the power of the installations concerned and the gap between the EPB requirements and the situation found; the government may set the amount per deviation according to the requirement and the power.","evidenceIds":["e4","e5"]},{"text":"If a new failure is found within three years from the date of the document referred to in art. 2.6.2, the amount of the fine may be doubled (art. 2.6.4, § 4).","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.6.2 and art. 2.6.4, § 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text of art. 2.6.2 was compared and has the same amounts, period and 'g)' reference.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Art. 2.6.5 (criminal penalties) is numbered 1° to 24° in this copy (the numbers carry marker 5, ORD 2024-03-07/16, art. 64), so the reference 'artikel 2.6.5, g)' no longer matches a lettered point; it appears to correspond to 7° (the person who does not meet the art. 2.2.17 obligations or the art. 2.2.15 requirements that can cause danger or nuisance to the environment and human health), but that was not verified. Classified installations are covered by art. 2.6.5, 17° and 18°, not by art. 2.6.2.","Art. 2.6.4, § 1 applies listed articles of the Brussels Code of environmental inspection to the fines of this chapter; they were not read for this record. The requirements themselves are set by the government under art. 2.2.15 (lk-ea2865be-9437-4fe8-b504-38ba451e1e72) and the checks under art. 2.2.17 (lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7).","LR5 improvement 2026-12-24: split from lk-3d963930-5338-4934-a2a7-29c91344ad93 (art. 2.6.2 only); the art. 2.6.2/1 boiler fine is lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8. Added the government's power to set the amount per deviation and the art. 2.6.4, § 4 doubling.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d963930-5338-4934-a2a7-29c91344ad93","evidenceIds":["e2","e4"],"note":"The art. 2.6.2 fine for breach of the art. 2.2.15 requirements shown by the art. 2.2.17 document."},{"type":"DEPENDS_ON","target":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","evidenceIds":["e2"],"note":"The fine sanctions the EPB requirements the government sets under art. 2.2.15."},{"type":"DEPENDS_ON","target":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","evidenceIds":["e2"],"note":"The breach is shown by the document drawn up after the art. 2.2.17 maintenance and check."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e7"],"note":"Start of the present wording of Art. 2.6.2 of the Brussels Code of Air, Climate and Energy Management: the limit to installations that are not classified, the filing of the document as start of the five years and the power to set amounts are marked with the Ordinance of 7 March 2024, in force 1 April 2024. A fine under an earlier wording applied before. The doubling in Art. 2.6.4 § 4 is older (1 November 2018). The transitional rules of the Ordinance of 7 March 2024 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8

- inputSha256: `115d2fb2f5394e7f087ec216b75db4eb578e6e429ff24468313571815eaf0211`
- dependencyDigests: `{"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd": "66384a53cc38f1f8c476c8c1baf1432e77474c5e2291c4ecaac73605e9524125", "lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31": "9b1c97250c18be2ba0b9c8e2bfdd051de78980aed62f15ac7d7211279747eba7"}`
- passages: brussels-air-climate-energy-code-2013/p-19bb691d03dad5d8c7a61eb0 (context), brussels-air-climate-energy-code-2013/p-91b2bbddf0c10c224debc303 (cited), brussels-air-climate-energy-code-2013/p-bc113754bdb05b02f928567a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8","kind":"financial","title":"COBRACE art. 2.6.2/1: for technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997, where the EPB declaration, the EPB certificate or the document drawn up after the art. 2.2.17 maintenance and check shows that the art. 2.2.28 obligations are not met, Brussels Environment imposes on the person who must comply with those obligations, up to five years after that finding, an administrative fine of 3,000 to 125,000 euro per boiler placed according to its power; the government may specify the amount by a fixed band according to the nominal power of the boiler; inserted with effect from 1 April 2024","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-91b2bbddf0c10c224debc303","quote":"(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The person who must comply with the art. 2.2.28 obligations (the article does not say whether this is the owner, the user or the installer).","evidenceIds":["e3"]},"action":{"text":"Is fined by Brussels Environment when the EPB declaration, the EPB certificate or the art. 2.2.17 maintenance and check document shows that the art. 2.2.28 obligations are not met.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Only technical installations whose activities are not classified under art. 4 of the environmental permit ordinance of 5 June 1997.","evidenceIds":["e1"]}],"timing":[{"text":"Up to five years after the finding; article inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"3,000 to 125,000 euro per boiler placed, according to its power; the government may specify the amount by fixing a fixed band according to the nominal power of the boiler placed.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.6.2/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Who 'must comply' with art. 2.2.28 is not defined in this passage; whether an installer can be fined alongside the owner was not verified.","The art. 2.2.28 obligations are stated in lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd (§ 1, liquid-fuel boilers) and lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31 (§ 1/1, heating systems of new projects). Art. 2.6.4, § 4 (doubling for a repeat within three years) names arts. 2.6.1, 2.6.2 and 2.6.3 but not art. 2.6.2/1; whether it applies was not settled. Classified installations are covered by art. 2.6.5, 24° (criminal provision).","LR5 improvement 2026-12-24: split from lk-3d963930-5338-4934-a2a7-29c91344ad93 (art. 2.6.2/1 only); the art. 2.6.2 fine is lk-8cd56516-3aef-4a13-a258-a199c6866487. Added the government's power to specify the amount by a fixed band.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d963930-5338-4934-a2a7-29c91344ad93","evidenceIds":["e2","e3"],"note":"The art. 2.6.2/1 fine per boiler for breach of the art. 2.2.28 obligations."},{"type":"DEPENDS_ON","target":"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd","evidenceIds":["e2"],"note":"The fine sanctions the art. 2.2.28 obligations, including the § 1 liquid-fuel boiler conditions."},{"type":"DEPENDS_ON","target":"lk-c1c48b9f-6b09-464d-9ef8-2d842ea17e31","evidenceIds":["e2"],"note":"The fine sanctions the art. 2.2.28 obligations, including the § 1/1 heating-system conditions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5"],"note":"Art. 2.6.2/1 of the Brussels Code of Air, Climate and Energy Management was inserted by the Ordinance of 7 March 2024, in force 1 April 2024. The duties of Art. 2.2.28 that it enforces start later: 1 January 2025 for heating in new projects and after 1 June 2025 for liquid-fuel boilers."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a

- inputSha256: `40c2ba2c64defcd0fd6a62747e74b919ebebc32d1fa6388b9ca8c9947cc8c4e9`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d513a628d35a72b06873c154 (context), brussels-renovation-premiums-decree-2022/p-b199b9e9b730f60da1ad9d9d (cited), brussels-renovation-premiums-decree-2022/p-b615a1f53346bd45a10ce8a5 (context), brussels-renovation-premiums-decree-2022/p-38995dfabb56c1b9aa0070b3 (cited), brussels-renovation-premiums-decree-2022/p-d7e8b69c236978988e8886e9 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a","kind":"deadline","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 12, § 1: on pain of inadmissibility, the premium application is filed on the duly completed form of the regional online portal, with a complete file under art. 13, with the competent administration, within twelve months of the date of the invoice holding the final settlement of the eligible works carried out by the contractor","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- bij het bevoegde bestuur;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd."},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-38995dfabb56c1b9aa0070b3","quote":"ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The premium applicant (the contractor's customer).","evidenceIds":["e1"]},"action":{"text":"The applicant files the application on the duly completed form of the regional online portal, with a complete file under art. 13, with the competent administration, within twelve months of the date of the invoice holding the final settlement of the eligible works carried out by the contractor.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Each element of § 1 is required on pain of inadmissibility.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 13, last paragraph: when only the income elements of art. 13, 2°, c) and 3°, d) are missing, the application is deemed complete and the applicant is treated as belonging to income category I (art. 10, § 3, fourth paragraph).","evidenceIds":["e10"]}],"timing":[{"text":"Within twelve months of the date of the invoice holding the final settlement of the eligible works.","evidenceIds":["e4"]}],"limitations":["Passages read: arts. 12, 13, 14 and 16 (p-b199b9e9b730f60da1ad9d9d, p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3, p-d7e8b69c236978988e8886e9, p-0e29c3f7fb9eea31432ed2f8). Art. 10, § 3 (income categories) was not read.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The twelve months run from the date of the invoice with the final settlement, not from the end of the works; how an advance invoice or several partial invoices are treated was not settled. The handling of an incomplete file (art. 16, § 2: ninety days to complete, thirty more on request, otherwise inadmissible) is stated in the sibling successor lk-3b55890d-21e2-4d93-9178-207fb56cc615.","For Flie: The office could see, for a customer who said they will apply, the date of the final invoice and a reminder that the customer's twelve-month window runs from it, as information only. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","LR5 improvement 2026-12-24: split from the compound record lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8, which a blind Opus initial review (claude-w25-rev-a, package lp-80dfe7eff8baf20e25d0c296) found joined the applicant's filing conditions of art. 12, § 1 and the administration's decision and completion periods of art. 16; this record states the art. 12, § 1 filing conditions and deadline. Quotations re-checked against the archived Justel text.","Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8","evidenceIds":["e1","e2","e3","e4","e9"],"note":"Atomic successor: art. 12, § 1 (applicant's filing conditions and twelve-month deadline)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e11","e12"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 12 § 1 and the last paragraph of art. 13 show no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which shows no amendment. Whether the scheme still takes applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf

- inputSha256: `447cf8034b7d382f8b677fe7146f165281bb8687e839e0a6affac8576481aa7c`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-a5ff236877c8af4ef25ac4e4 (context), brussels-renovation-premiums-annex-1-2023/p-631839d06efe212727cee28f (cited), brussels-renovation-premiums-annex-1-2023/p-0384f160c3163b62e5988786 (cited), brussels-renovation-premiums-annex-1-2023/p-1127551080d00b8cf8c0a8c3 (cited), brussels-renovation-premiums-annex-1-2023/p-71ba1921667d3838641408db (context), brussels-renovation-premiums-annex-1-2023/p-5b10c5e73b3e44fbdb7d4f7c (context), brussels-renovation-premiums-annex-1-2023/p-8df80e29370d913567e38001 (cited), brussels-renovation-premiums-annex-1-2023/p-cf978dc7f890f115355f7493 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf","kind":"amendment","title":"Brussels ministerial decree of 19 December 2022: annex I (list of eligible works and regional contribution) of the ministerial decree implementing the Brussels renovation-premium decree of 31 March 2022 is replaced from 1 January 2023, to give more support to dwelling insulation and heat pumps instead of fossil-fuel installations; the new annex applies to applications filed from that date and to contractor final-account invoices for eligible works dated 2023 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-631839d06efe212727cee28f","quote":"Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-\ncrise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf\ndavantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie\nde pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-\ninstallations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;"},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-0384f160c3163b62e5988786","quote":"Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het\nGouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van\ntif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de\nremplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de\nbijlage I in bijlage bij dit besluit."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-1127551080d00b8cf8c0a8c3","quote":"Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.\n2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn\nson entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening\ntravaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer\nin 2023 of later."},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-8df80e29370d913567e38001","quote":"BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming"}],"actor":{"text":"Applicants for a Brussels housing-improvement (renovation) premium and the contractors whose final invoices support the application.","evidenceIds":["e3"]},"action":{"text":"The new annex I list of eligible works and regional contribution governs premium applications and final invoices within its scope; according to the recital, the update aims to give more support from 1 January 2023 to insulating dwellings and installing heat pumps instead of contributions for installations running on fossil fuels.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The decree applies to applications filed from its entry into force (1 January 2023) and to invoices containing the final account of the eligible works carried out by the contractor, dated 2023 or later (French text).","evidenceIds":["e3"]}],"timing":[{"text":"Entry into force on 1 January 2023.","evidenceIds":["e3"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","The annex itself (pages 8558-8584) is not extractable: the archived PDF yields glyph sequences, not text, so the eligible works, amounts, technical conditions and invoice requirements could not be read or quoted. Use the authentic publication or Brussels Housing (Renolution) information.","Later replacements of annex I (the Brussels premium regime has been revised since, including for 2024-2026) were not verified; this proposition only shows what the 19 December 2022 decree did. The archived Justel consolidation of the ministerial decree of 31 March 2022 (brussels-renovation-premiums-ministerial-decree-2022) confirms the change ('MB 2022-12-19/12, art. 1, 002; Inwerkingtreding : 01-01-2023') and lists no later amendment, but it does not reproduce the annex either (image not included); that side is recorded in lk-782921fa, which this proposition complements with the scope rule of art. 2. The Government decree of 31 March 2022 (brussels-renovation-premiums-decree-2022) was not read here.","The two language versions of art. 2, 2° do not read the same: the French text speaks of invoices 'datées de 2023 ou plus', the Dutch text of invoices for the final account of eligible works 'uitgevoerd door de aannemer in 2023 of later', which can also be read as works carried out in 2023 or later. The title and the condition follow the French wording. Whether the two criteria (application date, invoice date) are cumulative or alternative is not settled by the wording either.","Contractor relevance: the dating of the final invoice can decide which annex applies; this is the decree's wording, not a check of how the administration applies it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3"],"note":"Art. 2 of the Brussels ministerial decree of 19 December 2022: in force on 1 January 2023, for applications filed from that day and for final-account invoices dated 2023 or later. The decree was published only on 20 January 2023. The earlier annex I applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether annex I was replaced again later was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d4cec883-2b76-44c4-96ff-937adca08ba1

- inputSha256: `dfc8278e9f0f6decc78e8a2ba25ca6d3ca396d6f149966561acdea70889ed40c`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-95fa2b1eada15e39b9acb75e (context), brussels-renovation-premiums-decree-2022/p-90771842a33077e81a298818 (cited), brussels-renovation-premiums-decree-2022/p-745e5400088b8dabce23ebfc (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4cec883-2b76-44c4-96ff-937adca08ba1","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 19: during the examination of the file the applicant must allow a visit by a delegate of the administration, who may check the state of the works and establish on site whether the conditions are met; refusing the visit leads to refusal of the premium","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd."},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The premium applicant; a delegate of the competent administration carries out the visit.","evidenceIds":["e1"]},"action":{"text":"The applicant allows the administration's delegate to visit, check the state of the works and establish on site whether the decree's conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"The visit takes place during the examination of the file.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the applicant does not allow the visit, the application is refused.","evidenceIds":["e2"]}],"limitations":["Package rq-77a0c518def60a451818e405419284ef. Passages read: arts. 19 to 22 (p-90771842a33077e81a298818, p-745e5400088b8dabce23ebfc, p-b831b5c8586697cdca97fccc, p-bcac36058082b3e2378292b0).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The contractor has no duty under this article; the visit may compare the works with the invoice and attestation, which is why consistent job records matter. No notice period for the visit is stated.","For Flie: Photos and quantities the company recorded on the job could help the customer if the inspector asks; Flie does not take part in the visit. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-03-31","evidenceIds":["e3","e4"],"note":"Art. 23 of the Brussels Government decree of 31 March 2022: in force on 31 March 2022, although it was published on 4 May 2022. It applies to applications filed from that day and to invoices dated 2022 or later; applications filed before 1 January 2022 stay under the older rules. Art. 19 on the visit shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, which shows no amendment. Whether the scheme still takes applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ea2865be-9437-4fe8-b504-38ba451e1e72

- inputSha256: `83d113560290fdde709ff5fd954f75c5666c04299c85f3307d2a5d18d35cde47`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-031f6ebc06af6d04962d24bb (context), brussels-air-climate-energy-code-2013/p-831d838873db058fccb3e3ed (cited), brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (cited), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","kind":"reference","title":"COBRACE art. 2.2.15 (with the art. 2.2.16 derogation): the government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, setting criteria that can lead to danger or nuisance to the environment and human health, and may require that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024; a full or partial derogation may be granted by Brussels Environment where compliance is technically, functionally or economically not feasible, on a request filed before the art. 2.2.17 check or within the time limit the government sets, with appeal to the Environment College","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-831d838873db058fccb3e3ed","quote":"(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-03601477bc93960a44b94021","quote":"(3)<ORD 2024-03-07/16, art. 42, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"The Brussels Government (enabling power); persons responsible for technical installations are bound only by the requirements it sets under it.","evidenceIds":["e1"]},"action":{"text":"The government sets the EPB requirements that technical installations must meet at installation, use, replacement or modernisation, including the criteria that can lead to danger or nuisance to the environment and human health; it may distinguish by type, age, size and energy carrier and take technical, economic and functional feasibility into account.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The government may set EPB requirements so that, where technically and economically feasible, heating, air-conditioning and space ventilation systems are equipped with building automation and control systems from 31 December 2024.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 2.2.16: a full or partial derogation from the EPB requirements may be granted for technical installations where full or partial compliance is technically, functionally or economically not feasible. Requests go to Brussels Environment before the art. 2.2.17 check or at the latest within the time limit the government sets from the date of the check; Brussels Environment grants derogations, the government sets the examination procedure, criteria and thresholds, and an appeal lies to the Environment College on terms the government sets.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Wording of the second and third paragraphs as amended by the ordinance of 7 March 2024 (marker 2, in force 1 April 2024).","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), arts. 2.2.15 and 2.2.16. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Art. 2.2.15 imposes no duty on installers or users by itself; the concrete requirements are in the government's implementing decree on technical installations, which was not read. Art. 2.2.16, § 3 adds that a derogation does not release the applicant from the other obligations of the ordinance.","Fines and criminal penalties for breach of the requirements: art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487, non-classified installations) and art. 2.6.5, 7°, 17° and 18°.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1, which joined art. 2.2.15 with the art. 2.2.17 checks; this record holds the art. 2.2.15 government power, stated as a power, and adds the art. 2.2.16 derogation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.15: the government's power to set EPB requirements for technical installations."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e9"],"note":"Start of the present wording of Arts. 2.2.15 and 2.2.16 of the Brussels Code of Air, Climate and Energy Management, both changed by the Ordinance of 7 March 2024, in force 1 April 2024. The Government has the power from that day; the requirement on building automation that it may set concerns systems from 31 December 2024. An earlier wording applied before, from 1 January 2019 (note under Art. 4.4.1)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba

- inputSha256: `040ef58a15681a3923f9678bb973fbda9048b6658f9045174d1a1c987c3e12cf`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (context), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba","kind":"definition","title":"COBRACE art. 2.1.1, 10° (current version): the 'aangever' (declarant) is the natural or legal person who is bound to meet the EPB requirements and in whose name and for whose account the building works or the renovation are carried out","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" Aangever \" : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)"}],"actor":{"text":"The declarant: a natural or legal person bound to meet the EPB requirements, in whose name and for whose account the building works or the renovation are carried out.","evidenceIds":["e1"]},"action":{"text":"Defines who is the declarant for EPB purposes: the person bound to meet the EPB requirements in whose name and for whose account the works are carried out.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 10° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 10° (passage p-f72e9d8bb406563a4a98dd5e).","The contractor carrying out the works is not the declarant unless the works are done in its own name and for its own account.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 10° only (Aangever).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 10° (declarant)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e2"],"note":"Start of Art. 2.1.1 of the Brussels Code of Air, Climate and Energy Management, set at 1 January 2015 by the Government (note under Art. 4.4.1). Point 10° carries no amendment marker. The EPB requirements that the definition mentions have changed since; this record does not state them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fba24987-40dd-4704-821e-1d59767fcfcb

- inputSha256: `f842fcfd241b000765f0c0e6c7ed84e9047b8c4c7e84025080a28d3e7be03845`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (context), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (cited), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (cited), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fba24987-40dd-4704-821e-1d59767fcfcb","kind":"definition","title":"COBRACE art. 2.1.1, 39° (current version): the 'installateur HE' is the natural or legal person charged with placing systems for the use of energy produced from renewable energy sources, such as biomass boilers and stoves, photovoltaic or solar thermal systems, shallow geothermal systems, wind turbines or heat pumps","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9ee1ef4f2da877d54fb5c987","quote":"\" Installateur HE \" : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"The 'installateur HE': a natural or legal person charged with placing systems for the use of energy produced from renewable sources.","evidenceIds":["e1"]},"action":{"text":"Defines the 'installateur HE' as the person who places renewable-energy systems such as biomass boilers and stoves, photovoltaic or solar thermal systems, shallow geothermal systems, wind turbines or heat pumps.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 39° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","Whether an 'installateur HE' needs an approval or certification, and under which article, was not read for this record.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 39° only (Installateur HE).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 39° (installateur HE)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e2"],"note":"Start of the present wording of Art. 2.1.1, 39° of the Brussels Code of Air, Climate and Energy Management: the words \"natuurlijke of rechtspersoon\" are marked with the Ordinance of 23 July 2018, in force 1 November 2018. The rest of the definition applies from 1 January 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-7ff963a30fc70ab59fab7c1d (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
Artikel 23. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 18.
Inhoud
Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen.
```

### flemish-accessibility-decree-2009 p-86f0b0050e99b656bfede429 (cited by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
Artikel 24. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 19.
Inhoud
Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
Het draaivlak van een deur moet vlak zijn.
Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken.
```

### flemish-accessibility-decree-2009 p-97773d873b07a3ac9032c856 (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
Artikel 25. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 20.
Inhoud
Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4a891e3cde5901ec7f88917b (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
In artikel 23 van hetzelfde besluit worden de woorden « personen met een beperking » vervangen door de woorden « personen met een handicap ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9bdd125452110a1e7d48877e (cited by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
In artikel 24 van hetzelfde besluit wordt het eerste lid vervangen door wat volgt :
« Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-45938b6880e000dde2527907 (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f)

```text
Artikel 25 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 25. Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f, lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f, lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-0e688ef6-ea97-4c8d-a30d-885dcc4e539f, lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-f06e1162a7e6fdb8df7d8e04 (context by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
Afdeling VII. Bepalingen met betrekking tot het aangepast karakter van constructies of delen van constructies (... - ...)
```

### flemish-accessibility-decree-2009 p-7ced3cdbb51348764a7e4a83 (cited by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
Artikel 29/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
```

### flemish-accessibility-decree-2009 p-eb054a572a94415f41e95eab (context by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
Artikel 29/2. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-1f4c06dbd6b839fff5adcc24 (context by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
Artikel 29 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 29. Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.
Vanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen. »
```

### flemish-accessibility-amendment-decree-2011-02-18 p-99e80ad55e8e5882f8b41f70 (cited by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :
« Art. 29/1. Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
Art. 29/2. Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9508f0af3289a1784984b243 (context by lk-23abf704-cce0-4bd1-8255-ba3bb7d4ccd2)

```text
In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :
« g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is ».
```

### brussels-renovation-premiums-decree-2022 p-b0e5b2721f2481c544cd412b (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-0e29c3f7fb9eea31432ed2f8 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 16. � 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
� 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in � 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022 p-fd5a135d2d3c7bd26bc6877e (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### brussels-renovation-premiums-decree-2022 p-bcac36058082b3e2378292b0 (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 22. � 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1� in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2� in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3� in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
� 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
� 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022 p-100cea3e098f58bbbd34c650 (cited by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum v��r 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
```

### brussels-renovation-premiums-decree-2022 p-49d3b1b04519cce134fc817e (context by lk-3b55890d-21e2-4d93-9178-207fb56cc615, lk-52699fd6-9fa2-4721-ba48-77cb25549ed6, lk-66af3a45-2217-4cda-8790-87cf26131fa3, lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a, lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 24. De Minister bevoegd voor Stadsvernieuwing wordt belast met de uitvoering van dit besluit.
```

### brussels-renovation-premiums-decree-2022 p-d73d8c1abccf90ba661c9214 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022 p-5490fce5345c71c9d4b035cc (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe.
HOOFDSTUK II. - Hoedanigheden van de aanvrager
```

### brussels-renovation-premiums-decree-2022 p-93687573c08f9517076718b1 (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:
1� Voor werken aan de private delen:
a) de eigenaar bewoner of de erfpachter bewoner;
b) de toevallige of vrijwillige mede-eigenaars bewoners;
c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;
d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken.
2� Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd.
```

### brussels-renovation-premiums-decree-2022 p-35ce44ffc205433413c358df (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:
1� de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17� ;
2� de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;
3� de gemeentelijke en gewestelijke grondregie�n;
4� de gemeenten;
5� de openbare centra voor maatschappelijk welzijn;
6� de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;
7� de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten.
HOOFDSTUK III. - Subsidieerbare werken
```

### brussels-renovation-premiums-decree-2022 p-aab62368f6258944dae64663 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 5. Kunnen worden gesubsidieerd:
- de werken zoals bedoeld in artikel 1, 19� en 20�, uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en
- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag.
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (context by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba)

```text
Art. 2.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
```

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (cited by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
9° " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10° " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11° " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12° " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door één of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13° [7 ...]7;
14° " Aanvrager " : natuurlijke of rechtspersoon, openbaar of privé, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15° " EPB-adviseur " : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;
16° " Certificateur " : natuurlijke of rechtspersoon die erkend is om de EPB-certificaten en of EPB-certificaten openbaar gebouw uit te reiken;
17° [3 ...]3
18° "[8 EPB-controleur]8" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19° " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20° " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21° " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22° " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23° " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
```

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (cited by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42 24° [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25° " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26° " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, § 3 van onderhavig Wetboek ;]3
27° " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek]7;
28° " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29° " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-efficiëntie van de gebouwen;
30° " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31° " PLAGE-coördinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de coördinatie en de uitvoering van het PLAGE;
32° " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33° " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34° " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35° " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36° " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37° " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van één of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38° " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39° " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40° " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (cited by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41° "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42° "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43° "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44° "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45° "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46° "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
Art. 2_1.1.TOEKOMSTIG_RECHT.
In de zin van onderhavig boek, verstaat men onder :
```

### brussels-air-climate-energy-code-2013 p-d0c231e97ab1819000d6f76a (context by lk-62e9b5b5-31ee-4f97-a2d7-3ba7bdc1e7a2, lk-fba24987-40dd-4704-821e-1d59767fcfcb)

```text
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
```

### brussels-air-climate-energy-code-2013 p-03601477bc93960a44b94021 (cited by lk-65edacfb-8bf4-4b23-800d-d01249387ce6, lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.16.§ 1. Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan.
De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die zijn opgelegd door onderhavige ordonnantie.
----------
(1)<ORD 2018-07-23/10, art. 14, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 42, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-aa014181145c5c13d5b24e6c (cited by lk-65edacfb-8bf4-4b23-800d-d01249387ce6, lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.17.[1 § 1. De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van het rendement van de [2 warmtegenerator(en)]2 en van haar (hun) afmeting ten opzichte van de eisen inzake verwarming van de EPB-eenheid.
De evaluatie van de afmeting van [2 warmtegenerator(en)]2 wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het verwarmingssysteem of aan de eisen inzake verwarming die op het systeem van toepassing zijn.
§ 2. [3 De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van de energieprestaties van de koudeproductie en van haar afmeting ten opzichte van de behoeften inzake koeling van de EPB-eenheid.
De evaluatie van de afmeting wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het klimaatregelingssysteem of aan de eisen inzake afkoeling die op het systeem van toepassing zijn.
§ 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gecontroleerde systeem.
§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen.
De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle. De Regering kan de regelmaat van de controle verminderen of kan die controle lichter maken [3 wanneer een systeem voor gebouwautomatisering en -controle is geïnstalleerd en eveneens de voorwaarden te specificeren waaronder de nominale vermogens worden bepaald]3.
§ 5. De Regering kan de technische installaties onderwerpen aan onderhoud volgens de voorwaarden die zij vaststelt.]1
----------
(1)<ORD 2018-07-23/10, art. 15, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 11, 011; Inwerkingtreding : 21-01-2021>
(3)<ORD 2024-03-07/16, art. 43, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-21b3c583b5ba9447fd37390f (context by lk-65edacfb-8bf4-4b23-800d-d01249387ce6)

```text
Art. 2.2.17/1. [1 Met het oog op de controle van de naleving van de verplichtingen in de voorwaarden die zijn vastgelegd door de Regering krachtens artikel 2.2.17, § 1 van onderhavig Wetboek, wordt elk actief gasleveringspunt - die door de netbeheerder beschouwd wordt als waarschijnlijk aangesloten op een verwarmingsketel op basis van de volgende gegevens betreffende het bovenvermelde gasleveringspunt : de grootte en het adres van de teller en het verbruik.
Om dit vermoeden aan te tonen, verwerkt de netbeheerder de bovenvermelde gegevens en deelt de adressen over de gasleveringspunten die als waarschijnlijk aangesloten op een verwarmingsketel beschouwd worden jaarlijks mee aan Leefmilieu Brussel, teneinde de in het eerste lid beoogde controle mogelijk te maken. Ze worden bijgehouden gedurende een jaar na de ontvangst ervan of tot de beëindiging van de eventuele strafvervolging als een in artikel 2.6.5, g) aangeklaagde overtreding vastgesteld is.
Deze gegevens komen uit het toegangsregister van de netbeheerder.
Ze worden bezorgd aan de ambtenaren die belast zijn met het toezicht.
Voor de toepassing van onderhavige paragraaf wordt verstaan onder :
1° " actief gasleveringspunt " : een open toegangspunt op het gasdistributienet waarvoor een leveringscontract actief is ;
2° " netbeheerder " : de netbeheerder gedefinieerd in artikel 3, 5°, van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
3° " toegangsregister : het toegangsregister van de netbeheerder bedoeld in artikel 9bis van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
4° " ambtenaren belast met het toezicht " : ambtenaren van Leefmilieu Brussel, aangeduid conform artikel 5, 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.]1
----------
(1)<Ingevoegd bij ORD 2020-12-18/18, art. 12, 011; Inwerkingtreding : 21-01-2021>
Afdeling 6. - Bewaring en verwerking van de gegevens
```

### brussels-renovation-premiums-decree-2022 p-dec270cc35d161f21cc24e1c (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022 p-e7e05102350ef088b88c1ff9 (cited by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1� Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2� Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3� Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4� Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7�, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9� en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5� Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6� Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7� Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8� Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9� Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7�, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022 p-7fdcfab887664b4c16f24c37 (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10� Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11� Gezin: het gezin zoals bepaald in artikel 2, � 1, 6�, van de Brusselse Huisvestingscode;
12� Minister: de minister die bevoegd is voor Stadsvernieuwing;
13� Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16�, derde lid, van dit artikel;
13� bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14� Premie: het financi�le voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15� Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16� Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de re�le inkomsten niet blijken, op een equivalent fiscaal attest;
17� Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18� Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19� Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20� Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 13. § 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
§ 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 14. § 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
§ 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
§ 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest efficiënte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest efficiënte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-phytolicence-training-decree-2017-03-31 p-874708e72f4ec2427d98fd3a (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 2. In de uitoefening van de opdrachten waar voorliggend besluit in voorziet, wordt het Instituut vertegenwoordigd door zijn leidend ambtenaar en adjunct-leidend ambtenaar.
HOOFDSTUK II. - Het basisexamen
```

### brussels-phytolicence-training-decree-2017-03-31 p-c69e80e0b357dccf5427faa9 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 3. § 1. De volgende natuurlijke personen worden toegelaten tot het basisexamen :
1° zij die het voor de eerste maal afleggen zonder de bijhorende basisopleiding te hebben gevolgd; of
2° zij die in het bezit zijn van een geldig attest van basisopleiding voor hetzelfde type fytolicentie.
§ 2. Het Instituut richt het basisexamen voor elk type fytolicentie in als volgt :
1° het gaat door in een aangepaste voorziening;
2° het omvat een schriftelijke proef die alle stof bestrijkt die aan bod komt in de basisopleiding, evenredig met het opleidingsprogramma zoals opgenomen in artikel 5, § 2 van voorliggend besluit, door de vragen betreffende de beroepspraktijk sterker te laten doorwegen;
3° het vindt minstens een keer per jaar plaats voor elk type fytolicentie.
Binnen de 10 werkdagen na het ontvangen van de aanvraag levert het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen aan een editie van het basisexamen. De minister bevoegd voor leefmilieu bepaalt de inhoud en de vorm van dit attest.
```

### brussels-phytolicence-training-decree-2017-03-31 p-88df21327b582f3c6df7a416 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 4. Wanneer de kandidaat een resultaat van minstens 70% behaalt op het basisexamen, dan levert het Instituut een geldig attest van welslagen af voor het betreffende type fytolicentie, en dit binnen de 20 werkdagen na afloop van het examen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
HOOFDSTUK III. - Basis- en aanvullende opleidingen
Deel 1. - Het opleidingsprogramma
```

### brussels-phytolicence-training-decree-2017-03-31 p-81bd01c709688749b61ccbf2 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Het Instituut mag een basisopleiding inrichten, voor een of meerdere types fytolicenties, mits naleving van de voorwaarden waarvan sprake in de eerste paragraaf van dit artikel.
```

### brussels-phytolicence-training-decree-2017-03-31 p-8eb81eccb9cea10ef83fe3c7 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 7. Elke opleidingsinstelling met een erkende basisopleiding voor een bepaald type fytolicentie, is gemachtigd om een attest van basisopleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het attest af aan de deelnemers die aanwezig waren :
1° tijdens alle lessen indien het gaat om een basisopleiding betreffende fytolicentie P1 "Assistent professioneel gebruik" of NP "Voorlichting/Distributie niet-professionele producten";
2° tijdens minstens 80% van de theorielessen en tijdens alle praktijklessen, indien het gaat om een basisopleiding betreffende fytolicentie P2 "Professioneel gebruik" of P3 "Voorlichting/Distributie".
Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen na voltooiing van de opleiding.
Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de datum van afgifte en laat de houder toe om twee maal het basisexamen af te leggen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 3. - De aanvullende opleiding
```

### brussels-phytolicence-training-decree-2017-03-31 p-75afc7f5ea0733a8392447ae (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de volgende voorwaarden beantwoorden :
1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest en voldoet aan de voorwaarden opgenomen in artikel 16 van de ordonnantie van 20 juni 2013;
2° ze streeft naar het beperken van de risico's en de gevolgen van pesticiden op de volksgezondheid en het leefmilieu, door geïntegreerde gewasbescherming en het gebruik van alternatieve benaderingswijzen of -technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen;
3° ze heeft de vorm van een cursus, een opleiding, een uiteenzetting, een conferentie, een colloquium, een symposium of een stage. Gelden niet als activiteit : werkvergaderingen, algemene vergaderingen, gespreks- en studiegroepen, commerciële salons en beurzen;
4° ze duurt minstens 3 duur. Een activiteit die langer dan een volledige dag in beslag neemt, zoals een colloquium, een congres of een stage, moet onderzocht worden op de mogelijkheid om ze te beschouwen als een enkele activiteit dan wel als meerdere afzonderlijke activiteiten;
5° ze past binnen een of meerdere onderwerpen van de modules waarvan sprake in artikel 5, § 1 van voorliggend besluit en betreft, verdiept of vervolledigt het opleidingsprogramma opgenomen in bijlage I voor dezelfde onderwerpen;
6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de opleidingsinstellingen betreft, aan de voorwaarden opgenomen in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° ze valt onder de verantwoordelijkheid van een pedagogisch coördinator;
8° ze verloopt volgens de bepalingen opgenomen in bijlage II, deel C, die de minister bevoegd voor Leefmilieu kan actualiseren.
§ 2. Een opleidingsinstelling mag een aanvullende opleidingsactiviteit inrichten voor een of meerdere types fytolicenties, op voorwaarde dat die activiteit erkend wordt volgens de procedure beschreven in artikelen 10 tot 12 van voorliggend besluit.
Elke module van een basisopleiding kan ook erkend worden als een aanvullende opleidingsactiviteit indien aan de voorwaarden uit paragraaf 1 van dit artikel is voldaan.
Het Instituut mag aanvullende opleidingen inrichten, voor een of meerdere types fytolicenties, mits naleving van de voorwaarden waarvan sprake in paragraaf 1 van dit artikel.
```

### brussels-air-climate-energy-code-2013 p-449bb07de393b23eb828903f (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.1/1. [1 Wanneer uit het EPB-certificaat blijkt dat de EPB-eisen bedoeld in artikel 2.2.3, § 2, niet zijn nageleefd, legt Leefmilieu Brussel de houder van het EPB-certificaat en, in voorkomend geval, de vereniging van mede-eigenaars tot vijf jaar na de vervaldatum die is vastgesteld in de in artikel 2.2.3, § 2, bedoelde EPB-eis een administratieve boete op voor een bedrag van:
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-delen, zoals bepaald in punt 2.1.1 van bijlage 2.4;
2° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen zoals bepaald in punt 2.4 van bijlage 2.4;
3° 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de totale primaire energie zoals bepaald in punt 2.2 van bijlage 2.4;
4° 0,48 euro per afwijking van 1.000 Kh per m3 op het vlak van het risico op oververhitting zoals bepaald in punt 2.3 van bijlage 2.4;
5° 2,5 euro per afwijking van 1 kWh/jaar op het vlak van de nettobehoefte zoals bepaald in punt 2.5 van bijlage 2.4.
Er wordt slechts een boete opgelegd indien de totale berekende administratieve boete krachtens dit artikel ten minste 125 euro bedraagt.
Voor de EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek:
1° bij de toepassing van de bedragen vermeld in het eerste lid, 3° en 5°, mag de boete niet hoger zijn dan een bedrag berekend op basis van een verschil in primaire energieverbruik of nettobehoefte van meer dan 125 kWh/m2 per jaar;
2° het eerste lid is niet van toepassing op de naleving van de binnen tien jaar of uiterlijk in 2033 te bereiken EPB-eis als het EPB-certificaat aan de volgende voorwaarden voldoet:
a) het blijkt dat aan de EPB-eis is voldaan; en
b) het is afgegeven na 1 januari 2017; en
c) de vervaldatum is aangegeven om een reden die geen verband houdt met kwaliteitscontrole.
Leefmilieu Brussel mag de administratieve boete, berekend overeenkomstig de voorgaande leden, opleggen en daarbij een onderscheid maken tussen het deel gelijk aan of minder dan de helft van het bedrag van deze boete dat rechtstreeks wordt betaald overeenkomstig artikel 2.6.4 en het deel van de boete dat slechts zal worden betaald overeenkomstig artikel 2.6.4 indien de overtreder nalaat de overtreding geheel of gedeeltelijk in conformiteit te stellen binnen twee jaar na de kennisgeving van het besluit tot oplegging van de administratieve boete. Bij het vastleggen van het bedrag van het eventueel later deel van de boete wordt rekening gehouden met de handelingen en de werkzaamheden die reeds zijn verricht om in conformiteit te stellen. De delen van het boetebedrag worden verdeeld in percentages die bepaald worden volgens het feit of de houder van het zakelijk recht al dan niet de energiekosten van de EPB-eenheid draagt.
In het geval van administratieve boetes in verband met energiewerkzaamheden die samenhangen met het mede-eigendom zullen de mede-eigenaars die te goeder trouw handelen en die met alle rechtsmiddelen zullen aantonen dat ze alle nodige stappen hebben ondernomen om de energierenovatiewerkzaamheden te laten goedkeuren door de vereniging van mede-eigenaars die nodig zijn om het vereiste niveau van het EPB-certificaat te verkrijgen, van rechtswege worden vrijgesteld, elk voor zijn eigen deel indien van toepassing. Elke mede-eigenaar zal echter verantwoordelijk blijven voor het energiegedeelte op het niveau van het EPB-certificaat voor de energiewerkzaamheden die niet gebonden zijn aan het mede-eigendom en die uitsluitend samenhangen met zijn privégedeelte.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 60, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-19bb691d03dad5d8c7a61eb0 (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

```text
Art. 2.6.2.[3 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer]3 het document opgemaakt na afloop van het [1 ...]1 onderhoud en de controle bedoeld in artikel 2.2.17 aan het licht brengt dat de EPB-eisen bedoeld in artikel 2.2.15 [1 andere dan deze bedoeld in artikel 2.6.5, g),]1 niet zijn nageleefd, legt [2 Leefmilieu Brussel]2 de persoon die [1 deze EPB-eisen]1 voor de betrokken technische installatie in acht moet nemen [1 , tot vijf jaar na de [3 indiening]3 van het document,]1 een [3 administratieve boete]3 op van 125 tot 25.000 euro naargelang het vermogen van de betrokken installaties en van het verschil [1 tussen deze EPB-eisen]1 en de vastgestelde situatie.
[3 De Regering kan het bedrag per afwijking vaststellen naargelang de eis en het vermogen.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-91b2bbddf0c10c224debc303 (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

```text
Art. 2.6.2/1. [1 In het geval van technische installaties waarvan de activiteiten niet zijn ingedeeld onder artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen en wanneer uit de EPB-aangifte, uit het EPB-certificaat of het document opgemaakt na afloop van het onderhoud en de controle bedoeld in artikel 2.2.17, blijkt dat de in artikel 2.2.28 bedoelde verplichtingen niet zijn nageleefd, legt Leefmilieu Brussel de persoon die deze verplichtingen moet naleven, tot vijf jaar na deze vaststelling een administratieve boete op van 3.000 tot 125.000 euro per geplaatste ketel naargelang haar vermogen.
De Regering kan het bedrag van de boete specificeren door een vaste bandbreedte vast te leggen naargelang het nominale vermogen van de geplaatste ketel.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 62, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-bc113754bdb05b02f928567a (context by lk-8cd56516-3aef-4a13-a258-a199c6866487, lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8)

```text
Art. 2.6.3.[1 Wanneer uit de in artikel 2.2.23, § 4, derde lid bedoelde verslagen van het orgaan en van de PLAGE-revisor blijkt dat het orgaan]1 de doelstelling van vermindering van het energieverbruik bepaald overeenkomstig artikel 2.2.23, § 3 niet behaalt, [1 legt Leefmilieu Brussel dit orgaan, tot vijf jaar na de ontvangst van de bovenvermelde verslagen,]1 een administratieve boete op van 0,06 euro per overtollige kWh [1 in primaire energie]1. Op 1 januari van elk jaar, wordt het bedrag van de boete aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december die eraan voorafgaat.
----------
(1)<ORD 2018-07-23/10, art. 27, 007; Inwerkingtreding : 01-11-2018>
```

### brussels-air-climate-energy-code-2013 p-4b89a3b5bd347b5ef765b9ee (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.4.[2 § 1.]2 [2 Onder voorbehoud van § 2, zijn de artikelen 45, leden 1, 2, 4 en 6 ; 47, 49, 51 en 54, §§ 1, 2 en 3]2 [1 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven en milieuaansprakelijkheid]1 van toepassing op de boeten bedoeld in dit hoofdstuk.
[2 § 2.]2 In afwijking [1 van artikel 45, [2 tweede lid]2 van dat wetboek]1, [2 wordt de geldboete gestort op het rekeningnummer van]2 het Fonds inzake Energiebeleid bedoeld in artikel 2, 16° van de ordonnantie van 12 december 1991 houdende oprichting van begrotingsfondsen en [1 in afwijking van artikel 45, zesde lid van dat wetboek]1 de beslissing om een administratieve boete op te leggen wordt niet meegedeeld aan de Procureur des Konings.
[2 § 3. De betaling van de administratieve boete maakt een einde aan de mogelijkheid om een nieuwe boete op te leggen voor het gebrek aan inachtneming zoals bedoeld in het document of de vaststelling op basis waarvan de boete werd opgelegd.]2
[2 § 4. Wordt er opnieuw een geval van gebrek aan inachtneming vastgesteld binnen de drie jaar vanaf de datum van het document zoals bedoeld in de artikelen 2.6.1, 2.6.2 of 2.6.3, dan kan het bedrag van de boete worden verdubbeld.]2
[3 § 5. In het kader van de verwerking van de administratieve boetes, zoals bedoeld in dit hoofdstuk, kunnen de persoonsgegevens door Leefmilieu Brussel worden verzameld en verwerkt om de niet-naleving van de in artikelen 2.2.3 tot en met 2.2.17/1 en 2.2.28 hernomen verplichtingen te bestraffen:
1° de identiteit van de overtreder (naam, voornaam, hoofdverblijfplaats);
2° het identificatienummer van het Rijksregister van de overtreder, in het kader van een gebruiksvergunning door Leefmilieu Brussel in de zin van artikel 8 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen;
3° de kadastrale perceelsidentificatie, toegekend overeenkomstig artikel 10 van het koninklijk besluit van 30 juli 2018 betreffende het aanleggen en bijhouden van de kadastrale documentatie en tot vaststelling van de modaliteiten voor het afleveren van kadastrale uittreksels, betreffende de betrokken EPB-eenheid of het betrokken gebouw.
Deze gegevens worden bewaard tot het einde van de in de artikelen 2.6.1, 2.6.1/1 en 2.6.2 bedoelde periode van vijf jaar. In geval van niet-naleving worden deze gegevens bewaard tot het einde van de in artikel 2.6.4, § 4, bedoelde periode van drie jaar, vanaf de bovengenoemde periode van vijf jaar.]3
----------
(1)<ORD 2015-12-18/51, art. 12, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 28, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2024-03-07/16, art. 63, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-air-climate-energy-code-2013 p-6d92a0a1c98e9fac889b245c (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.5.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, hij die :
[5 1°]5 als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
[5 2°]5 als aangever nalaat de wijziging mee te delen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9, § 2;
[5 3°]5 als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
[5 4°]5 als architect [5 of EPB-deskundige]5 de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
[5 5°]5 als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 [2 , artikel 2.2.10, §§ 1 en 5 en de krachtens artikel 2.2.10, § 6 opgelegde verplichtingen]2 niet nakomt;
[5 6°]5 [5 als aangever, na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft de EPB-aangifte te bezorgen]5;
[5 7°]5 als de persoon die de plicht heeft de verplichting volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft [2 of de eisen niet in acht neemt die de Regering heeft vastgesteld krachtens artikel 2.2.15 wat aanleiding kan geven tot gevaren of hinder voor het milieu en de menselijke gezondheid]2;
[5 8°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 1° deze niet naleeft;
[5 9°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 2° deze niet naleeft;
[5 10°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.2.13]5, § 1, 3° deze niet naleeft;
[5 11°]5 zijnde onderworpen aan de verplichting opgelegd in artikel [5 2.4.11, § 1]5 deze niet naleeft;
[5 12°]5 [5 als aangever, EPB-deskundige of architect een EPB-aangifte opmaakt die niet beantwoordt aan de voorschriften van artikel 2.2.11 of die niet beantwoordt aan de werkelijkheid]5;
[5 13°]5 zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
[5 14°]5 als aangever de EPB-adviseur of het kwaliteitscontroleorgaan belet zijn recht op vrije toegang tot de werf uit te oefenen overeenkomstig respectievelijk artikelen 2.2.9, § 3 en 2.5.4;
o) [4 ...]4
[5 15° als EPB-deskundige een EPB-certificaat opmaakt die niet beantwoordt aan de werkelijkheid;]5
[5 16° als architect of EPB-deskundige na het verstrijken van de in artikel 2.2.11 bedoelde termijn in gebreke blijft het rekenbestand te bezorgen;]5
[5 17° als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deze niet naleeft;]5
[5 18° als verantwoordelijke voor de naleving van de door de Regering vastgelegde EPB-eisen krachtens artikel 2.2.15, in het geval van technische installaties waarvan de activiteiten zijn ingedeeld krachtens artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, in de vorm en binnen de termijnen die de Regering ingevolge artikel 2.2.17 heeft vastgelegd, het attest van conformiteitsstelling niet indient;]5
```

### brussels-air-climate-energy-code-2013-fr p-100b7d16f276ffb2d6c97618 (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.1/1. [1 Lorsqu'il ressort du certificat PEB valide que les exigences PEB visées à l'article 2.2.3, § 2, ne sont pas respectées, Bruxelles Environnement impose au titulaire du certificat PEB et le cas échéant à l'association des copropriétaires, jusqu'à cinq ans après la date d'échéance fixée dans l'exigence PEB visée à l'article 2.2.3, § 2, une amende administrative d'un montant de:
1° 60 euros par écart de 1 W/K dans le domaine de l'isolation thermique des éléments de construction, telle que définie au point 2.1.1 de l'annexe 2.4;
2° 4 euros par écart de 1 m3/h dans le domaine des équipements de ventilation tels que définis au point 2.4 de l'annexe 2.4;
3° 2,5 euros par écart de 1 kWh/an dans le domaine de l'énergie primaire totale telle que définie au point 2.2 de l'annexe 2.4;
4° 0,48 euros par écart de 1.000 Kh par m3 dans le domaine du risque de surchauffe tel que défini au point 2.3 de l'annexe 2.4;
5° 2,5 euros par écart de 1 kWh/an dans le domaine du besoin net tel que défini au point 2.5 de l'annexe 2.4.
Une amende ne sera imposée que si l'amende administrative totale calculée en vertu du présent article s'élève à 125 euros au moins.
Pour les unités PEB rentrant dans la catégorie de bâtiment visée à l'annexe 2.1, 5, a), du présent Code:
1° dans l'application des montants visés à l'alinéa 1er, 3° et 5°, l'amende ne peut dépasser un montant calculé sur un écart de consommation d'énergie primaire ou de besoin net supérieur à 125 kWh/m2 par an;
2° l'alinéa 1er ne s'applique pas pour le respect de l'exigence PEB à atteindre dans les dix ans ou au plus tard en 2033 lorsque le certificat PEB répond aux conditions suivantes:
a) il en ressort que l'exigence PEB est respectée; et
b) il a été établi après le 1e janvier 2017; et
c) sa fin de validité a été déclarée pour une circonstance qui n'est pas liée au contrôle de sa qualité.
Bruxelles Environnement peut infliger l'amende administrative calculée conformément aux alinéas précédents, en distinguant la partie inférieure ou égale à la moitié du montant de cette amende qui est payée directement conformément à l'article 2.6.4 et la partie de l'amende qui ne sera payée conformément à l'article 2.6.4 qu'à défaut pour le contrevenant de s'être mis en tout ou en partie en conformité dans les deux ans de la notification de la décision d'infliger l'amende administrative. La détermination du montant de la partie successive éventuelle de l'amende tient compte des actes et travaux déjà réalisés en vue de se mettre en conformité. Les parties du montant de l'amende sont distinguées en pourcentages déterminés en fonction du fait que le titulaire du droit réel supporte ou non les coûts énergétiques de l'unité PEB.
En cas d'amendes administratives, liés à des travaux énergétiques dépendant de la copropriété, seront exonérés de plein droit, et, le cas échéant, chacun pour sa part, les copropriétaires de bonne foi qui démontreront par toute voie de droit avoir mis tous les moyens en oeuvre pour faire approuver par l'association de copropriétaires les travaux de rénovation énergétiques nécessaires à l'obtention du niveau de certificat PEB imposé. Chaque copropriétaire restera toutefois responsable de la part énergétique du niveau de certificat PEB pour les travaux énergétiques non liés à la copropriété et dépendant uniquement de sa partie privative.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 60, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-4ecaf2c4863bab9f1b3fd34c (cited by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2.[3 Lorsqu'il s'agit d'installations techniques dont les activités ne sont pas classées en vertu de l'article 4 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement et lorsqu'il ressort]3 du document établi à l'issue de l'entretien ou du contrôle [1 ...]1 visés à l'article 2.2.17 que les exigences PEB visées à l'article 2.2.15 [1 , autres que celles visées à l'article 2.6.5, g)]1 n'ont pas été respectées, [2 Bruxelles Environnement]2 impose à la personne à qui il incombe de respecter [1 ces exigences PEB pour l'installation technique]1 concernée [1 , jusqu'à cinq ans après [3 l'introduction]3 du document,]1 une [3 amende administrative]3 de 125 à 25.000 euros en fonction de la puissance des installations concernées et de l'écart [1 entre ces exigences PEB]1 et la situation constatée.
[3 Le Gouvernement peut préciser le montant par écart selon l'exigence et la puissance.]3
----------
(1)<ORD 2018-07-23/10, art. 26, 007; En vigueur : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; En vigueur : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 61, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-715782bbc1bdbb61535e7172 (context by lk-8cd56516-3aef-4a13-a258-a199c6866487)

```text
Art. 2.6.2/1. [1 Lorsqu'il s'agit d'installations techniques dont les activités ne sont pas classées en vertu de l'article 4 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement et lorsqu'il ressort de la déclaration PEB, du certificat PEB ou du document établi à l'issue de l'entretien ou du contrôle visés à l'article 2.2.17, que les obligations visées à l'article 2.2.28 n'ont pas été respectées, Bruxelles Environnement impose à la personne à qui il incombe de respecter ces obligations, jusqu'à cinq ans après ce constat, une amende administrative de 3.000 euros à 125.000 euros par chaudière placée et en fonction de la puissance de celle-ci.
Le Gouvernement peut préciser le montant de l'amende en fixant une tranche fixe selon la puissance nominale de la chaudière placée.]1
----------
(1)<Inséré par ORD 2024-03-07/16, art. 62, 017; En vigueur : 01-04-2024>
```

### brussels-renovation-premiums-decree-2022 p-d513a628d35a72b06873c154 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 11. De bedragen van het inkomstenplafond vermeld in artikel 10, � 1, die voor de berekening van de premie in aanmerking worden genomen, worden vermeerderd:
1� met 15.000 EUR, hetzij indien de aanvrager deel uitmaakt van een gezin dat meerdere meerderjarigen telt, hetzij indien het gezin bestaat uit een alleenstaande persoon met personen ten laste;
2� met 5.000 EUR indien de aanvrager en zijn/haar echtgenoot/ote of de persoon met wie hij/zij doorgaans samenwoont en gewoonlijk samen zijn/haar huishoudelijke kwesties regelt, beiden jonger zijn dan vijfendertig op de datum van de indiening van de aanvraag;
3� € 5 000 voor elke persoon ten laste.
De verhoging van de plafonds van de inkomenscategorie�n die in artikel 10, � 1, worden bedoeld, wordt beperkt tot 15.000 EUR.
HOOFDSTUK V. - Indiening van de aanvraag, samenstelling van het aanvraagdossier en behandeling van de aanvraag
Afdeling 1. - Indiening van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-b199b9e9b730f60da1ad9d9d (cited by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 12. � 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
� 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
� 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
� 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
� 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
� 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022 p-b615a1f53346bd45a10ce8a5 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1� in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan ��n jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2� wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8�, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financi�n met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16� ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3� Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022 p-38995dfabb56c1b9aa0070b3 (cited by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
b) een afschrift van de basisakte;
c) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, � 3, vijfde lid, de staat van eigendom van de mede-eigenaar die de bijkomende premie aanvraagt;
d) Indien een van de mede-eigenaars een bijkomende premie aanvraagt, conform artikel 10, � 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het ministerie van Financi�n met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16� ;
e) Indien een van de mede-eigenaars een bijkomende premie aanvraagt conform artikel 10, � 3, vijfde lid, een toestemming van de mede-eigenaar die de bijkomende premie aanvraagt, aan het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
4� Wanneer de aanvraag wordt ingediend door de aanvragers, bedoeld in artikel 3, 1� :
a) de staat van eigendom zoals bepaald in artikel 1, 8� ;
b) het afschrift van het eventuele beheermandaat, bedoeld in artikel 3 , 1� ;
c) het afschrift van eventuele huurcontracten, bedoeld in artikel 3, 1�, met de verbintenis tot registratie van de eventuele huurcontracten.
Wanneer enkel de elementen, bedoeld in artikel 13, 2�, c), en 3�, d), ontbreken, wordt de aanvraag geacht volledig te zijn en wordt de aanvrager beschouwd als behorend tot de inkomenscategorie I, conform artikel 10, � 3, vierde lid, van dit besluit.
```

### brussels-renovation-premiums-decree-2022 p-d7e8b69c236978988e8886e9 (context by lk-afcdf027-ac1d-4b4c-a9c5-4ce6531af69a)

```text
Art. 14. In ieder geval kan het bestuur in de loop van de procedure bijkomende elementen vragen, zoals een aanvullend fotoverslag, zodat het met volledige kennis van zaken een uitspraak kan doen.
```

### brussels-renovation-premiums-annex-1-2023 p-a5ff236877c8af4ef25ac4e4 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 26. Le Ministre de l’Environnement est chargé de l’exécution du Art. 26. De minister van Leefmilieu is belast met de uitvoering van
présent arrêté. dit besluit.
Bruxelles, le 1er décembre 2022. Brussel, 1 december 2022.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président De Minister-President
du Gouvernement de la Région de Bruxelles-Capitale, van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT R. VERVOORT
Le Ministre de la Transition climatique, de l’Environnement, de De Minister bevoegd voor Klimaattransitie, Leefmilieu, Energie en
l’Energie et de la Démocratie participative, Participatieve Democratie,
A. MARON A. MARON
*
REGION DE BRUXELLES-CAPITALE BRUSSELS HOOFDSTEDELIJK GEWEST
[C − 2023/30167] [C − 2023/30167]
19 DECEMBRE 2022. — Arrêté ministériel modifiant l’arrêté minis- 19 DECEMBER 2022. — Ministerieel besluit tot wijziging van het
tériel portant exécution de l’arrêté du Gouvernement de la Région ministerieel besluit houdende de uitvoering van het besluit van de
de Bruxelles-Capitale du 31 mars 2022 relatif à l’octroi de primes à Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende
l’amélioration de l’habitat de toekenning van premies voor de verbetering van het woonmi-
lieu
Le Ministre-Président du Gouvernement de la Région de De Minister-President van de Brusselse Hoofdstedelijke Rege-
Bruxelles-Capitale chargé de la Rénovation urbaine, ring, bevoegd voor Stadsvernieuwing,
```

### brussels-renovation-premiums-annex-1-2023 p-631839d06efe212727cee28f (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-
crise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf
davantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie
de pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-
installations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;
Vu les articles 162, § 1er, 163, 169, 184, et 186 de l’ordonnance du Gelet op de artikelen 162, § 1, 163, 169, 184 en 186 van de ordonnantie
17 juillet 2003 portant le Code bruxellois du logement ; van 17 juli 2003 houdende de Brusselse Huisvestingscode;
Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale du Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van
31 mars 2022 relatif à l’octroi de primes à l’amélioration de l’habitat, 31 maart 2022 betreffende de toekenning van premies voor de
notamment son article 6 ; verbetering van het woonmilieu, inzonderheid op artikel 6;
Vu l’arrêté ministériel portant exécution de l’arrêté du Gouverne- Gelet op het ministerieel besluit houdende uitvoering van het besluit
ment de la Région de Bruxelles-Capitale du 31 mars 2022 relatif à van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 betref-
l’octroi de primes à l’amélioration de l’habitat ; fende de toekenning van premies voor de verbetering van het
woonmilieu;
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8557
Vu l’avis de l’Inspecteur des Finances du 30 novembre 2022 ; Gelet op het advies van de Inspecteur van Financiën van 30 novem-
ber 2022;
Vu l’accord du Ministre du Budget du 19 décembre 2022, Gelet op het akkoord van de Minister van Begroting van 19 decem-
ber 2022,
Arrête : Besluit :
```

### brussels-renovation-premiums-annex-1-2023 p-0384f160c3163b62e5988786 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het
Gouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van
tif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de
remplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de
bijlage I in bijlage bij dit besluit.
```

### brussels-renovation-premiums-annex-1-2023 p-1127551080d00b8cf8c0a8c3 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.
2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn
son entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening
travaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer
in 2023 of later.
```

### brussels-renovation-premiums-annex-1-2023 p-71ba1921667d3838641408db (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 3. Le ministre ayant la rénovation urbaine dans ses attributions Art. 3. De Minister bevoegd voor Stadsvernieuwing, wordt belast
est chargé de l’exécution du présent arrêté. met de uitvoering van dit besluit.
Bruxelles, le 19 décembre 2022. Brussel, 19 december 2022.
R. VERVOORT R. VERVOORT
8558 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
ANNEXE I : Liste des travaux subsidiables et intervention régionale
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8559
5 212 8560
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
```

### brussels-renovation-premiums-annex-1-2023 p-5b10c5e73b3e44fbdb7d4f7c (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
f

$
b
C
&
A

5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8567
5 212 8568
z 
E k$ i
C #E
```

### brussels-renovation-premiums-annex-1-2023 p-8df80e29370d913567e38001 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
Bruxelles, le 19 décembre 2022.
R. VERVOORT
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8569
8570 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8571
8572 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8573
8574
Zq5W56
```

### brussels-renovation-premiums-annex-1-2023 p-cf978dc7f890f115355f7493 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text


!"#
2&+!!

-"*,-*!'
+
"

-
+2"
+!'
"
7&3"
,!
,
"


!"+6/
```

### brussels-renovation-premiums-decree-2022 p-95fa2b1eada15e39b9acb75e (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022 p-90771842a33077e81a298818 (cited by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022 p-745e5400088b8dabce23ebfc (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 20. � 1. Wat de renovatiewerken aan private delen betreft, geldt voor de eigenaar, de erfpachter of de toevallige of vrijwillige mede-eigenaars het volgende:
1� zij dienen ingeschreven te zijn in het bevolkingsregister op het adres van de woning waarvoor een premie werd verkregen, en dit uiterlijk op het ogenblik van de aanvraag van de premie en, in het geval waarin het bedrag van de ontvangen premie hoger is dan 30.000 EUR, gedurende minstens vijf jaar, te rekenen vanaf de mededeling van de beslissing tot toekenning van de premie, of zij dienen, bij gebrek aan deze mededeling, het beheer van het goed af te staan aan een sociaal verhuurkantoor voor een periode van minstens vijf jaar, te rekenen vanaf de bekendmaking van de beslissing tot toekenning van de premie.
2� zij mogen het goed niet verkopen, uitwisselen, schenken, zakelijke of persoonlijke rechten op het goed toekennen of het in een maatschappij inbrengen gedurende de periode van vijf jaar, bedoeld onder 1�, in de veronderstelling dat het bedrag van de ontvangen premie hoger is dan 30.000 EUR.
� 2. In geval van overmacht kan de Minister de begunstigde van de premie op diens vraag ontlasten van de verplichtingen, bedoeld in 1� en 2� van � 1.
```

### brussels-air-climate-energy-code-2013 p-031f6ebc06af6d04962d24bb (context by lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.14.
<Opgeheven bij ORD 2024-03-07/16, art. 40, 017; Inwerkingtreding : 01-04-2024>
Afdeling 5. - EPB-eisen van de technische installaties
```

### brussels-air-climate-energy-code-2013 p-831d838873db058fccb3e3ed (cited by lk-ea2865be-9437-4fe8-b504-38ba451e1e72)

```text
Art. 2.2.15.De Regering bepaalt de EPB-eisen waaraan de technische installaties moeten voldoen tijdens hun installatie, hun gebruik of hun vervanging of modernisering.
[2 Wanneer ze EPB-eisen vastlegt, legt de Regering de criteria vast die kunnen leiden tot gevaren of hinder voor het milieu en de menselijke gezondheid. De Regering kan ook een onderscheid maken volgens het type, de ouderdom, de omvang van de uitrusting, de gebruikte energiedrager en kan rekening houden met de technische, economische en functionele haalbaarheid]2.
[1 De Regering kan EPB-eisen vaststellen om ervoor te zorgen dat, voor zover dat technisch en economisch haalbaar is, [2 de verwarmingssystemen, de klimaatregelingsystemen en de ruimteventilatiesystemen, vanaf 31 december 2024]2 met systemen voor gebouwautomatisering en -controle zijn uitgerust.]1
----------
(1)<ORD 2020-12-18/18, art. 10, 011; Inwerkingtreding : 21-01-2021>
(2)<ORD 2024-03-07/16, art. 41, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (context by lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba)

```text
Art. 4.3.1.§ 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, § 1 zijn niet van toepassing op de aanvragen ingediend vóór de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
§ 2. Artikel 2.2.13, § 2 is van toepassing :
1° op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2° op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
§ 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 § 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
§ 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15° en ingediend vóór de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
§ 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
§ 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, § 1, 2°, § 2, § 4, § 5, § 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1° artikelen 18, §§ 2 tem 5, 25 en 26;
2° artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, § 2 en § 4; 2.2.14, § 1 en § 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, § 3 en 2.2.14, § 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, §§ 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1°)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2°)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene coördinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-f3b3a219-e2f9-4a69-9549-fcd547a6fdba)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

