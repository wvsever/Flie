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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 }
]
```

## lk-1533ed81-cab7-43d6-82eb-049ba1443ba9

- inputSha256: `14ccdf3b563e915b1682e8e729aa1fa416ef7e11ea495d8ea6eb5a4b59acc610`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-9da2fa795c9dced0061bb348 (context), dimona-royal-decree-2002/p-05e73db9aed7743d13a7601d (cited), dimona-royal-decree-2002/p-64104650f21c35c487e74712 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","kind":"obligation","title":"Additional Dimona data for occasional workers in horticulture, agriculture, funeral services, agency work and hotel and catering: daily start and end times","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :"},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"1� het tijdstip van het begin van de prestatie;"},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"Een dagblok stemt overeen met prestaties van 6 uur en meer."},{"id":"e5","sourceId":"dimona-royal-decree-2002","passageId":"p-05e73db9aed7743d13a7601d","quote":"dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."}],"actor":{"text":"Employers under the joint committees for horticulture, agriculture, funeral undertakings, agency work, and hotel and catering, for occasional workers.","evidenceIds":["e1"]},"action":{"text":"Must declare per day, with the art. 4 data, the start and end times of the work; in hotel and catering, either start and end times or only the start time for a day block.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The King may extend or restrict the article to specified sectors.","evidenceIds":["e5"]}],"quantities":[{"text":"A day block corresponds to work of 6 hours or more.","evidenceIds":["e4"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Not applicable to PC 124 construction on this text; recorded because it shows Dimona's hour-level declaration model and correction deadlines (arts. 9ter, 9quinquies).","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","Split on 29 December 2026 into lk-792fda42-011d-4e36-a83b-c628c5f914b9 (the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work)); lk-7a540b78-0841-412c-868b-6131b7c4fa19 (the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user). This record keeps its original text, evidence and history and is no longer the current statement; use the successors."],"lifecycle":{"state":"SPLIT","reason":"Art. 5bis, § 2 and § 3, set different data for different employers and workers: always a start and an end time under § 2, and for the hotel sector a choice with a day block and extra data for agencies under § 3. Successors: lk-792fda42-011d-4e36-a83b-c628c5f914b9 (the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work)); lk-7a540b78-0841-412c-868b-6131b7c4fa19 (the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user).","successorIds":["lk-792fda42-011d-4e36-a83b-c628c5f914b9","lk-7a540b78-0841-412c-868b-6131b7c4fa19"]}}
```

## lk-19502389-9964-4096-aa79-87a759e5f83c

- inputSha256: `f47af85dcce4501be11d11e40ef4eafe0f90f8cd085438d212a2db938714cca7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-51a84a939bb93ef0be6dd53e (context), flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (cited), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (cited), flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (context), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19502389-9964-4096-aa79-87a759e5f83c","kind":"obligation","title":"VLAREM II art. 5.2.4.1.9 §§ 5-6: asbestos-containing building material and other suitable asbestos waste may be landfilled without tests at a landfill for non-hazardous waste if stable and non-reactive and not put in cells for biodegradable waste; the receiving landfill or isolated cell accepts only such waste containing no hazardous substances other than bonded asbestos, covers it daily and before each compaction, sprinkles it when unpacked, allows no fibre-releasing work, keeps a plan of where asbestos lies after closure and restricts later use; under § 6 bonded-asbestos building waste may also go to category 1-type landfill parts with relaxed fitting-out conditions, asbestos cement without tests, and in plastic packaging that allows its content to be checked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;\n3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);\n6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"2° ze moeten voldoen aan de relevante aanvaardingscriteria;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."}],"actor":{"text":"Operator of a landfill accepting asbestos-containing building material (subsection 5.2.4.1 on the acceptance of waste at landfills).","evidenceIds":["e1","e6"]},"action":{"text":"Accept bonded-asbestos building waste only under the listed conditions and manage the landfill or cell so that fibres do not spread.","evidenceIds":["e1","e4","e5","e9","e10"]},"conditions":[{"text":"The waste is stable, non-reactive hazardous waste with leaching behaviour equivalent to non-hazardous waste acceptance criteria, meets the relevant acceptance criteria and is not placed in cells for biodegradable non-hazardous waste.","evidenceIds":["e2","e11","e3"]},{"text":"The waste contains no hazardous substances other than bonded asbestos; the landfill or a sufficiently isolated cell accepts only asbestos building material and other suitable asbestos waste.","evidenceIds":["e4"]},{"text":"Hazardous waste meeting art. 5.2.4.1.9 may be landfilled at a category 2 landfill (subrubric 2.3.6, b), 6)) only as far as the environmental permit expressly provides, without prejudice to art. 5.2.4.1.2 § 1.","evidenceIds":["e12"]}],"exceptions":[{"text":"Under § 6, bonded-asbestos building waste may be landfilled in landfills or parts meeting category 1 provisions, with permit-relaxed fitting-out conditions; asbestos cement is acceptable without the tests of art. 5.2.4.1.7 § 3.","evidenceIds":["e6","e7"]},{"text":"By way of exception to the ban on landfilling construction plastics at inert-waste landfills, the asbestos waste may be accepted in plastic packaging that allows easy checking of the contents.","evidenceIds":["e8"]}],"timing":[{"text":"The area is covered daily and before each compaction; in the end the landfill or cell is covered completely; after closure a plan showing where asbestos waste lies is kept.","evidenceIds":["e4","e10","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These are landfill acceptance and management rules for the landfill operator; they do not themselves impose packaging or transport duties on the contractor delivering the waste, which come from other rules (asbestos removal rules, VLAREMA, ADR) not read here.","§ 6 combines category 1 landfill provisions (with fitting-out and closure conditions, including financial security, that the permit may relax, while category 3 fitting-out conditions must in any case be met) with category 3 acceptance criteria; the exact scheme should be checked in the authentic text.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines.","Split on 29 December 2026 into lk-1891e170-3cc5-4cf2-aa63-01e51e556138 (the route of § 5, to a landfill for non-hazardous waste without tests); lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec (the route of § 6, for building material with bound asbestos under relaxed category 1 conditions). This record keeps its original text, evidence and history and is no longer the current statement; use the successors."],"lifecycle":{"state":"SPLIT","reason":"Art. 5.2.4.1.9, § 5 and § 6, are two separate acceptance routes with their own landfill, their own tests and their own conditions. Successors: lk-1891e170-3cc5-4cf2-aa63-01e51e556138 (the route of § 5, to a landfill for non-hazardous waste without tests); lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec (the route of § 6, for building material with bound asbestos under relaxed category 1 conditions).","successorIds":["lk-1891e170-3cc5-4cf2-aa63-01e51e556138","lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec"]}}
```

## lk-6f01be40-3fd2-43b2-96db-1c0e479338fe

- inputSha256: `3a7431e4f48a3c1d49ae55bdd8f18605ab1e0483029ff7ba756828d1a953ca3d`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (context), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (cited), constructiv-statutes-cao-2016/p-0840674d6d8bc128d2805534 (context), constructiv-statutes-cao-2016/p-8cfaf4d326b64a8ab2249be1 (context), constructiv-statutes-cao-2016/p-ae7f7f5f33cf77491354c470 (cited), constructiv-statutes-cao-2016/p-f35ca299bec949dfb44e811c (context), constructiv-statutes-cao-2016/p-516f81b37479cb85a29547f7 (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (cited), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","kind":"deadline","title":"Constructiv board executes PC 124 directives and submits an annual report with accounts within six months after the financial year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"§ 1. De raad van bestuur is belast met de uitvoering"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"De raad van bestuur legt ten laatste zes maanden"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"na het einde van het boekjaar een jaarverslag met"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"§ 2. De raad van bestuur is bevoegd voor het"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"met uitzondering van deze die uitdrukkelijk"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"§ 4. De raad van bestuur maakt een huishoudelijk"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"§ 5. Elke bestuurder mag zich voor een vergadering"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"per post of elektronisch gegeven worden."}],"actor":{"text":"Constructiv's board of directors.","evidenceIds":["e1"]},"action":{"text":"Executes the joint committee's directives and answers to it; presents an annual report including annual accounts to the joint committee; is competent for general policy and all acts useful to Constructiv's purpose except those reserved to the joint committee; adopts internal rules approved per art. 20, § 6.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"A director may be represented at a board meeting by another director with a valid written proxy given to the chair at the latest at the start of the meeting; proxies may be sent by post or electronically.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Annual report at the latest six months after the end of the financial year.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Six months.","evidenceIds":["e2"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Governance only; no effect on Flie. The extracted article label in the index is 'Art. 18' for these paragraphs, but the text heading reads 'Artikel19 - Bevoegdheden van de raad van bestuur' (art. 19); the proxy paragraph belongs to art. 20, § 5.","No executable rule; empty collections do not imply absence.","Split on 29 December 2026 into lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2 (the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph)); lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa (the annual report with the annual accounts (art. 19, § 1, second paragraph)); lk-bdb7ad54-7818-4532-ab1c-34e6171641c1 (the powers of the board for general policy (art. 19, § 2)); lk-7652fffd-a599-469c-b382-fc7e7e444d9c (the internal rules (art. 19, § 4)); lk-8cff0119-5622-4d09-a410-c9bcf904ebf4 (the proxy between directors for a board meeting (art. 20, § 5)). This record keeps its original text, evidence and history and is no longer the current statement; use the successors."],"lifecycle":{"state":"SPLIT","reason":"Arts. 19 and 20 contain separate rules: carrying out the directives (art. 19, § 1), the annual report (art. 19, § 1), the general powers (art. 19, § 2), the internal rules (art. 19, § 4) and the proxy between directors (art. 20, § 5). Successors: lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2 (the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph)); lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa (the annual report with the annual accounts (art. 19, § 1, second paragraph)); lk-bdb7ad54-7818-4532-ab1c-34e6171641c1 (the powers of the board for general policy (art. 19, § 2)); lk-7652fffd-a599-469c-b382-fc7e7e444d9c (the internal rules (art. 19, § 4)); lk-8cff0119-5622-4d09-a410-c9bcf904ebf4 (the proxy between directors for a board meeting (art. 20, § 5)).","successorIds":["lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2","lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa","lk-bdb7ad54-7818-4532-ab1c-34e6171641c1","lk-7652fffd-a599-469c-b382-fc7e7e444d9c","lk-8cff0119-5622-4d09-a410-c9bcf904ebf4"]}}
```

## lk-808a60a3-1118-45db-b903-5757fb793623

- inputSha256: `4b12003ac91df44b15c445f0b5c2be4303350606f8b0ea6158a2ea4b94da05ab`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-808a60a3-1118-45db-b903-5757fb793623","kind":"financial","title":"Report to the King: withholding on invoices only when the co-contractor has social or tax debts, capped at the debt and at 35 % (social) or 15 % (tax); chain joint liability abandoned","actor":{"text":"Principal (commettant / opdrachtgever) or contractor paying a contractor or subcontractor co-contractant, as described in the report to the King.","evidenceIds":["e2"]},"action":{"text":"Withhold from the invoice payment only where the co-contracting contractor or subcontractor has social and/or tax debts; registration no longer determines the obligation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Joint liability is retained only for the co-contractor when withholdings were not made correctly, i.e. it contracted with a party that had debts at conclusion of the contract and did not withhold despite debts at payment of the invoices.","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Joint liability along the chain is abandoned.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Debt existence is assessed at payment of the invoices (with debts also present at contract conclusion for joint liability).","evidenceIds":["e7"]}],"quantities":[{"text":"Withholding limited to the debt amount, with a maximum of 35 % of the amount owed for social debts and 15 % for tax debts.","evidenceIds":["e3","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","The report also announces a temporary suspension of the tax withholding (see the separate proposition); current percentages, the debt-check service and the statutory text must be verified in force.","Cross-check 2026-12-08: the operative texts are archived as royal-decree-2007-12-27 (consolidated), social-security-act-1969 (art. 30bis) and, for the tax side from 1 January 2020, recovery-code-art-53 to recovery-code-art-59 and income-tax-code-art-393. Arts. 400 to 408 CIR/WIB 1992 are not archived (income-tax-code-1992 holds only the title and list of amending acts); fod-withholding-summary footnotes label arts. 402 to 404 WIB 92 as former ('oud'). They confirm the caps: art. 30bis § 4 (p-07a31f6a647d23be01194a45, 35 percent excluding VAT, limited to the debts) and recovery-code-art-55 §§ 1 to 3 (15 percent excluding VAT, limited to the debts). The consolidated texts again contain a stepped chain liability (recovery-code-art-54 § 8, p-db38d9a6a5ee242177fc6071; art. 30bis § 3/2, inserted by the Act of 29 March 2012, in force 16 April 2012), so the report's 'abandoned' describes 2007 only. Current force not certified.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), an archived copy of the FOD Financiën and RSZ online service page (not law, undated), describes 'Check Inhoudingsplicht': entering the contractor's enterprise number shows in one click whether withholding on the invoice applies and whether an amount must be paid over to FOD Financiën and/or RSZ, for works in immovable property, guarding and surveillance services and certain meat-sector activities. The page does not name the service's web address, its statuses or a start date for the RSVZ part.","Split on 29 December 2026 into lk-61ad9763-27e3-46fd-a415-61baebb743cd (what the report says on withholding on invoices); lk-2044075b-1498-41fa-9e49-218a829c8524 (what the report says on joint liability). This record keeps its original text, evidence and history and is no longer the current statement; use the successors."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"Le critère de l’enregistrement n’intervient plus dans l’appréciation de"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"retenue uniquement en cas d’existence de dettes sociales et/ou fiscales"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"retenue étant limitée au montant de la dette avec un maximum de 35 %"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales)"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"n’ont pas été effectuées correctement. La responsabilité solidaire en"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"chaîne est donc purement et simplement abandonnée."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"du contrat et pour lequel malgré les dettes au moment du paiement des"}],"lifecycle":{"state":"SPLIT","reason":"The report explains two separate matters: the withholding on payments and the joint liability. Successors: lk-61ad9763-27e3-46fd-a415-61baebb743cd (what the report says on withholding on invoices); lk-2044075b-1498-41fa-9e49-218a829c8524 (what the report says on joint liability).","successorIds":["lk-61ad9763-27e3-46fd-a415-61baebb743cd","lk-2044075b-1498-41fa-9e49-218a829c8524"]}}
```

## lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97

- inputSha256: `4ff2a7ba358c218942e4a249554908521c87d369aca33f7a1635513c4870c668`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (cited), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (cited), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","kind":"obligation","title":"Royal decree 27 December 2007 art. 5 §1: documents attached to a contractor registration application","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"op straffe van niet-"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"c) een lijst met de namen van de bestuurders, de zaakvoerders en de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"b) een bewijs van aansluiting bij een verzekeringsorganisme voor de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Met uitzondering van de stukken die gegevens bevatten"}],"actor":{"text":"Applicant for contractor registration (natural person, legal person, employer-applicant, foreign applicant under art. 2 §5, recognised social-economy enterprise, construction temporary-work agency).","evidenceIds":["e1","e6"]},"action":{"text":"Attach the listed documents to the application, including criminal-record extracts or equivalents, a list of directors and managers for legal persons, proof of employer registration and of employer accident-at-work insurance, and for foreign applicants attestations of no tax or social-contribution arrears in the state of establishment.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Documents whose data the enterprise counter confirms are already in the Crossroads Bank for Enterprises or another accessible public database need not be attached.","evidenceIds":["e7"]}],"exceptions":[{"text":"Data already held in the Crossroads Bank for Enterprises or another public database accessible to the counter.","evidenceIds":["e7"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.","Art. 5 §2 (sworn statement where a document is not issued in the state concerned) and the requirement details per category were read in the layout text but not all cited. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 5 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-81f50f6e86ef4be7f3769694); there is no current registration rule in this decree, so no proposition states one.","Split on 29 December 2026 into lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c (the documents of a natural person (art. 5, § 1, 1°)); lk-2499fdf6-827d-479a-81c1-34b121d6b260 (the documents of a legal person (art. 5, § 1, 2°)); lk-327f46a0-c219-40a8-8c84-c0351192c6f3 (the professional register of every applicant and the proofs of an employer (art. 5, § 1, 3° and 4°)); lk-b04b649a-3e7c-4406-9146-eb99191ca6db (the attestations of an applicant without a seat in Belgium (art. 5, § 1, 5° and 7°)); lk-a8b9c286-03a5-4977-850d-16c48b4952c5 (the proof of recognition of social economy enterprises and construction temporary-work agencies (art. 5, § 1, 6° and 8°)); lk-2c91089f-1947-4be3-8667-51d588b2b992 (the replacement of criminal record documents (art. 5, § 2)). This record keeps its original text, evidence and history and is no longer the current statement; use the successors."],"lifecycle":{"state":"SPLIT","reason":"Art. 5 set different documents for different applicants (§ 1, 1° to 8°) and a separate rule on replacing criminal record documents (§ 2). Successors: lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c (the documents of a natural person (art. 5, § 1, 1°)); lk-2499fdf6-827d-479a-81c1-34b121d6b260 (the documents of a legal person (art. 5, § 1, 2°)); lk-327f46a0-c219-40a8-8c84-c0351192c6f3 (the professional register of every applicant and the proofs of an employer (art. 5, § 1, 3° and 4°)); lk-b04b649a-3e7c-4406-9146-eb99191ca6db (the attestations of an applicant without a seat in Belgium (art. 5, § 1, 5° and 7°)); lk-a8b9c286-03a5-4977-850d-16c48b4952c5 (the proof of recognition of social economy enterprises and construction temporary-work agencies (art. 5, § 1, 6° and 8°)); lk-2c91089f-1947-4be3-8667-51d588b2b992 (the replacement of criminal record documents (art. 5, § 2)).","successorIds":["lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c","lk-2499fdf6-827d-479a-81c1-34b121d6b260","lk-327f46a0-c219-40a8-8c84-c0351192c6f3","lk-b04b649a-3e7c-4406-9146-eb99191ca6db","lk-a8b9c286-03a5-4977-850d-16c48b4952c5","lk-2c91089f-1947-4be3-8667-51d588b2b992"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002 p-9da2fa795c9dced0061bb348 (context by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comit� voor het bouwbedrijf de volgende gegevens mee :
1� de nummers van de kaarten, bedoeld in artikel 137, � 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2� een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002 p-05e73db9aed7743d13a7601d (cited by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 5bis.[1 � 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
� 2. De werkgever die ressorteert onder het Paritair Comit� [3 voor het tuinbouwbedrijf, het paritair comit� voor de landbouw, het paritair comit� voor de begrafenisondernemingen]3 of onder het paritair comit� voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� het tijdstip van het begin van de prestatie;
2� het tijdstip van het einde van de prestatie.
� 3. [2 De werkgever die ressorteert onder het Paritair Comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comit� voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comit� voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comit� van de gebruiker vermelden.]2 ]1
[3 � 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002 p-64104650f21c35c487e74712 (context by lk-1533ed81-cab7-43d6-82eb-049ba1443ba9)

```text
Art. 6.[1 � 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid de volgende gegevens mee :
1� de datum van aanvang van tewerkstelling bij de gebruiker;
2� de datum van het einde van de tewerkstelling bij de gebruiker;
3� het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4� het nummer van het Paritair Comit� voor de uitzendarbeid;
5� in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6� per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comit� van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1� het tijdstip van het begin van de prestaties;
2� het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 � 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comit� voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in � 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-19502389-9964-4096-aa79-87a759e5f83c)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 3. De raad van bestuur beschikt over de ruimste § 3. Le conseil d'administration est investi des
bevoegdheden in verband met het bestuur van pouvoirs les plus étendus pour la gestion de
Constructiv en de verwezenlijking van zijn doel. Constructiv et pour la réalisation de son objet.
Het betreft onder andere: Cela concerne entre autres:
1° het uitzetten van de krachtlijnen en de 1° la définition des lignes de force et les priorités
prioriteiten van het sectoraal paritair beheer; de la gestion paritaire sectorielle;
2° het uitvoeren van alle wettelijke en statutaire 2° la réalisation de toutes missions légales et
opdrachten, waaronder de goedkeuring van de statutaires, dont l'approbation des comptes
jaarrekeningen en de begroting(en); annuels et du(des) budget(s);
3° het bepalen van de strategie m.b.t.: 3° la définition de la stratégie relative à:
a) het beheer van het onroerend goed; a) la gestion des biens immobiliers;
b) het beheer van de financiële reserves; b) la gestion des réserves financières;
c) de externe communicatie, ICT en andere c) la communication externe, I'ICT et les autres
ondersteunende materies; matières de support;
d) het algemeen personeelsbeleid. d) la gestion générale du personnel.
4° het bepalen van de modaliteiten in verband met 4° la définition des modalités relatives au soutien à
het ondersteunen van andere paritaire d'autres institutions paritaires dans le cadre de
instellingen voor de realisatle van hun la réalisation de leurs objectifs.
doelstellingen.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 14/23
```

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement
reglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les
volgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6.
Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les
bevoegdheden van de bestuursorganen van compétences des organes de gestion de
Constructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le
de directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les
de interne auditor. missions de l'auditeur interne.
```

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire
van de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,
door een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au
geldige schriftelijke volmacht bezorgd worden aan président de la réunion au plus tard au début de la
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 15/23
de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être
begin van de vergadering. De volmachten mogen communiquées par courrier ou par voie
per post of elektronisch gegeven worden. électronique.
```

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

### royal-decree-2007-12-27-gazette p-49959e7566ca8f49d9bbd226 (context by lk-808a60a3-1118-45db-b903-5757fb793623)

```text
décisions soit assurée par l’entremise du site internet de la Banque- bepaald dat de bekendmaking van die beslissingen zal gebeuren via de
carrefour des Entreprises. internetsite van de Kruispuntbank van Ondernemingen.
4. Radiation de l’enregistrement. 4. Schrapping van de registratie.
- L’initiative d’une proposition de radiation peut être prise par la - Het initiatief voor een schrappingsvoorstel kan door de bevoegde
commission compétente. Les critères pour déterminer quand la CEP commissie worden opgestart. De criteria om te bepalen wanneer de
(ou la CEC) peut envisager une proposition de radiation de sa propre PRC (of CRC) een schrappingsvoorstel uit eigen beweging kunnen
initiative sont déterminés dans l’arrêté. overwegen, zijn omschreven in het besluit.
- La proposition de radiation peut aussi être initiée par les - Het schrappingsvoorstel kan echter ook worden geïnitieerd door de
organisations membres de ces commissions (ex. : les partenaires ledenorganisaties van de commissies (vb. : de sociale partners), de
sociaux), les différents services d’inspection ou les services compétents verschillende inspectiediensten of bevoegde diensten (rsz, rva, BTW).
(onss, onem, T.V.A.). La commission compétente s’occupe alors de la De bevoegde commissie handelt dan dit schrappingsvoorstel verder af.
finalisation de cette proposition de radiation.
- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een
d’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt
l’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in
proposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-
la possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde
semaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er
poursuivi. uiteraard niet verder gegaan met de schrapping.
- La commission d’enregistrement conserve dans tous les cas une - De registratiecommissie behoudt steeds een feitelijke appreciatiebe-
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (cited by lk-808a60a3-1118-45db-b903-5757fb793623)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context by lk-808a60a3-1118-45db-b903-5757fb793623)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited by lk-808a60a3-1118-45db-b903-5757fb793623)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (context by lk-808a60a3-1118-45db-b903-5757fb793623)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-af73a8d18ab29068a106cf27 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten
guichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat
qu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of
d’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van
guichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-
être jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :
1° par les personnes physiques : 1° door natuurlijke personen :
er
a) une attestation établissant que la condition fixée à l’article 2, § 1 , a) een bewijs waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1° est remplie; voorwaarde vervuld is;
b) un extrait du casier judiciaire, ou, à défaut, un document b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-
équivalent délivré par une autorité judiciaire ou administrative de waardig document afgeleverd door een gerechtelijke of overheids-
l’Etat membre de l’Espace économique européen ou de l’Etat dont les instantie van de lidstaat van de Europese Economische Ruimte of van
entreprises doivent, conformément à un accord international, être de staat waarvan de ondernemingen ingevolge een internationaal
traitées en Belgique de la même façon que les entreprises belges dans akkoord in België op dezelfde manier moeten worden behandeld als de
lequel le demandeur est établi et dont il résulte qu’il n’a pas fait l’objet Belgische ondernemingen, waar de aanvrager gevestigd is en waaruit
d’une condamnation prononcée par un jugement ayant force de chose blijkt dat hij niet, bij een in kracht van gewijsde gegaan vonnis,
jugée portant interdiction d’exercer, personnellement ou par interposi- veroordeeld is geweest tot een verbod om persoonlijk of door een
tion de personne, toute activité commerciale; tussenpersoon enig koopmansbedrijf uit te oefenen;
2° par les personnes morales : 2° door rechtspersonen :
```

### royal-decree-2007-12-27-gazette p-33c13974912b7010baa8df60 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
a) une copie de l’acte de constitution tel que celui-ci a été modifié a) een afschrift van de oprichtingsakte zoals die tot op de datum van
jusqu’à la date de la demande ou une copie des statuts coordonnés; de aanvraag is gewijzigd of een afschrift van de gecoördineerde
statuten;
b) tout document établissant que la condition fixée à l’article 2, § 1er, b) enig document waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1°, est remplie; voorwaarde vervuld is;
c) la liste nominative des administrateurs, gérants et personnes ayant c) een lijst met de namen van de bestuurders, de zaakvoerders en de
le pouvoir d’engager la personne morale; personen die bevoegd zijn om de rechtspersoon te verbinden;
d) pour chacune des personnes visées au c, un extrait du casier d) voor de ten name van de in c bedoelde personen, een uittreksel uit
judiciaire ou, à défaut, un document équivalent délivré par une autorité het strafregister of, bij ontstentenis, een gelijkwaardig document
judiciaire ou administrative de l’Etat dans lequel ces dernières sont afgeleverd door een gerechtelijke of overheidsinstantie van de Staat
établies et dont il résulte qu’elles n’ont pas fait l’objet d’une condam- waar die personen gevestigd zijn en waaruit blijkt dat zij niet, bij een in
nation prononcée par un jugement ayant force de chose jugée portant kracht van gewijsde gegaan vonnis, veroordeeld zijn geweest tot een
interdiction d’exercer, personnellement ou par interposition de per- verbod om persoonlijk of door een tussenpersoon enig koopmansbe-
sonne, toute activité commerciale; drijf uit te oefenen;
e) un extrait du casier judiciaire de la personne morale ou, à défaut, e) een uittreksel uit het strafregister van de rechtspersonen of, bij
un document équivalent délivré par une autorité judiciaire ou admi- ontstentenis, een gelijkwaardig document afgeleverd door een gerech-
nistrative de l’Etat membre de l’Espace économique européen ou de telijke of overheidsinstantie van de lidstaat van de Europese Economi-
l’Etat dont les entreprises doivent, conformément à un accord interna- sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
tional, être traitées en Belgique de la même façon que les entreprises internationaal akkoord in België op dezelfde manier moeten worden
belges dans lequel le demandeur est établi; behandeld als de Belgische ondernemingen, waar de aanvrager geves-
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
tigd is;
3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het
professionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar
il est établi; hij gevestigd is;
4° par le demandeur-employeur : 4° door de aanvrager-werkgever :
a) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde
auprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij
législation du pays où il est établi; gevestigd is;
b) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de
ces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;
travail;
5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd
par l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-
européen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een
accord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden
entreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en
redevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of
membre; sociale bijdragen verschuldigd is;
6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van
agrément par les instances compétentes; hun erkenning door de bevoegde instanties;
```

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over
numéro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-
qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de
ajoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische
l’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
même façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,
reprenant son numéro d’identification à cette taxe; waaruit blijkt dat hij de hoedanigheid van belastingplichtige inzake de
66280 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
belastingoverdetoegevoegdewaardebezitenwaaropzijninschrijvingsnum-
mer inzake die belasting voorkomt;
8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-
agrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties.
Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-
pièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele
ne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-
données de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank
van openbare diensten.
Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de
```

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (context by lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

