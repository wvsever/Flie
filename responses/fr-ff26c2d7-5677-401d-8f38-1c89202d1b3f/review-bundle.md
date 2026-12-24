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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c

- inputSha256: `e6fde5c71c29fc71a03186095e8c82f26fee51343dee58e97e1f630761dac700`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-336cf8f431dbee8313cf83ad (context), flemish-housing-code-government-decree-2021/p-210e18fce3106f990e9e4b33 (cited), flemish-housing-code-government-decree-2021/p-3936393b4dec9452a70c30a2 (cited), flemish-housing-code-government-decree-2021/p-337ca84f75aa468b8a3d124f (cited), flemish-housing-code-government-decree-2021/p-1128f5caa89dc491b9e83c8f (cited), flemish-housing-code-government-decree-2021/p-d075629dcac31b8d93356341 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c","kind":"financial","title":"Besluit Vlaamse Codex Wonen art. 5.135/1 §§ 2-5 (version from 3 December 2022): with a social loan for buying a non-energy-efficient house or flat by authentic deed after 31 December 2020 and before 1 January 2025, the lender may grant a 0% energy renovation loan of at most 30,000, 45,000 or 60,000 euro if the borrower renovates within five years of the purchase to at least label C/B (house/flat), B/A or A and submits a new EPC within five years of the deed; otherwise interest at the reference rate plus two points is due and the benefit is recovered, in part where a lower label was reached","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-210e18fce3106f990e9e4b33","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 2. De kredietgever is er toe gemachtigd om binnen de beschikbare begrotingskredieten een energetische renovatielening toe te kennen samen met de lening, vermeld in punt 1°, aan natuurlijke personen die voldoen aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-210e18fce3106f990e9e4b33","versionId":"1458432","versionStart":"2022-12-03","quote":"1° ze verwerven met een lening, vermeld in artikel 5.117, eerste lid, 4°, de volle eigendom van een niet-energiezuinige eengezinswoning of een niet-energiezuinig appartement waarvoor de authentieke akte is verleden na 31 december 2020 maar vóór 1 januari 2025;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 3. De energetische renovatielening heeft een rentevoet van 0% als de ontlener de voorwaarden, vermeld in deze paragraaf, naleeft."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 30.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van de energetische renovatielening met een bedrag van maximaal 45.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 60.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel A."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Met behoud van de toepassing van de termijn van drie jaar, vermeld in artikel 5.130, tweede lid, legt de ontlener binnen vijf jaar na de datum van de authentieke akte van verwerving van de niet-energiezuinige eengezinswoning of het niet-energiezuinige appartement een nieuw energieprestatiecertificaat voor aan de kredietgever."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 4. Als de ontlener de voorwaarden, vermeld in paragraaf 3, niet naleeft, is hij op de energetische renovatielening een intrest verschuldigd die gelijk is aan de referentierentevoet bij het aangaan van de lening, vermeld in artikel 5.117, eerste lid, 4°, verhoogd met twee procentpunten."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"1° 25% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel B heeft behaald, of als de ontlener zich ertoe heeft verbonden energielabel B te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald;\n2° 50% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"De kredietgever vordert het genoten voordeel niet terug bij een vervroegde terugbetaling van de lening als gevolg van het overlijden van de ontlener of als gevolg van overmacht."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1128f5caa89dc491b9e83c8f","versionId":"1458432","versionStart":"2022-12-03","quote":"In afwijking van artikel 5.127 bedraagt de duur van de energetische renovatielening ten hoogste driehonderd maanden."}],"actor":{"text":"Lender of social loans (kredietgever) and the natural person who borrows (ontlener); the renovation contractor is not addressed.","evidenceIds":["e1","e8"]},"action":{"text":"The lender may grant an interest-free energy renovation loan alongside the social purchase loan; the borrower commits to a deep energy renovation to a given energy label within five years and to submitting a new EPC.","evidenceIds":["e1","e3","e4","e7"]},"conditions":[{"text":"Only for full ownership of a non-energy-efficient single-family house or flat bought with a social loan by authentic deed after 31 December 2020 and before 1 January 2025.","evidenceIds":["e2"]},{"text":"Loan ceiling and label commitment: up to 30,000 euro for label C (house) or B (flat); up to 45,000 euro for label B (house) or A (flat); up to 60,000 euro for label A (house only).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"The benefit is not recovered on early repayment because of the borrower's death or force majeure.","evidenceIds":["e10"]},{"text":"Partial recovery only: 25% where label B was reached instead of A, or C instead of B; 50% where label C was reached instead of A.","evidenceIds":["e9"]}],"timing":[{"text":"Renovation within five years of the purchase; new EPC within five years of the authentic deed, without prejudice to the three-year term of art. 5.130.","evidenceIds":["e4","e7"]}],"quantities":[{"text":"0% interest while the conditions are met; on breach, the reference rate plus two percentage points.","evidenceIds":["e3","e8"]},{"text":"Loan duration at most 300 months.","evidenceIds":["e11"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.135/1 is shown in its version from 3 December 2022 (version ID 1458432). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The deed window (after 31 December 2020 and before 1 January 2025) has closed for new purchases; whether loans can still be granted for deeds in that window was not verified. Arts. 5.117, 5.127 and 5.130 were not read in full.","Relevant to a contractor only as context for a customer's financing; Flie must not tell a customer which label a job will reach or that a loan condition is met. The EPC itself is drawn up by an energy expert under the Energiebesluit, not checked here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-584104d7-bb6b-473a-92f4-d55c04729799

- inputSha256: `27953a21a8660f6c934fbad3f8ad893ff93158483d9d0340011a78b264ac3fd2`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-b6ccfdc752996e6e4dccc946 (context), flemish-housing-code-government-decree-2021/p-36a969a9d0d51b1050f922bf (cited), flemish-housing-code-government-decree-2021/p-9d637a185824b0143cf0c75f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-584104d7-bb6b-473a-92f4-d55c04729799","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.51 § 1 (version from 10 October 2026): for dismantling (ontmanteling) or deep energy renovation the VMSW grants a social housing company EUR 15,000 per closed-type single-family dwelling, EUR 20,000 per semi-detached or detached one and EUR 10,000 per apartment (75% of these for rebuilding); for a deep energy renovation only, increased by EUR 200 per dwelling for an airtightness test showing v50 of at most 3 m³/hm², by EUR 3,000 to 6,400 per dwelling for a heat pump newly installed by a contractor, by EUR 900 to 1,500 for projects of 20 or more dwellings, and by EUR 6,000 (single-family) or EUR 4,500 (apartment) when label A is reached from a starting EPC label E or F (D, E or F for apartments)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;"},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;"},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;\n12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-36a969a9d0d51b1050f922bf","versionId":"1550866","versionStart":"2026-10-10","quote":"9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;"}],"actor":{"text":"The VMSW, granting the premium to a social housing company.","evidenceIds":["e1"]},"action":{"text":"Grant a lump-sum premium per dwelling unit for dismantling, deep energy renovation or rebuilding; for a deep energy renovation, add the listed increases.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e12"]},"conditions":[{"text":"The increases of the second paragraph apply only to a deep energy renovation (ingrijpende energetische renovatie), not to dismantling or rebuilding.","evidenceIds":["e12"]},{"text":"Airtightness increase: a test showing v50 of at most 3 m³/hm², measured under the airtightness quality framework of annex 6 to the ministerial decree of 28 December 2018.","evidenceIds":["e2"]},{"text":"Heat-pump increases: the heat pump is newly installed by a contractor (aannemer).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Label A increase: a valid EPC issued from 1 January 2019 shows label E or F (single-family) or D, E or F (apartment) before the works, and a new valid EPC or EPC-bouw is held within one year after the works.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Costs for jointly managed parts of an apartment building that received no § 1 premium may qualify for the § 2 premiums instead.","evidenceIds":["e11"]}],"timing":[{"text":"New EPC or EPC-bouw within one year after the end of the works.","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 15,000 / 20,000 / 10,000 per unit; 75% for rebuilding; +EUR 200 airtightness; +EUR 4,000 (collective geothermal), 6,400 (individual geothermal), 3,000 (collective air-water), 4,800 (individual air-water) per unit; +EUR 900 (20-29 dwellings), 1,200 (30-44), 1,500 (45 or more) per single-family unit; +EUR 6,000 / 4,500 for label A.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e13"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish government decree of 16 July 2021), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.51 § 1 is quoted in its version from 10 October 2026 (version ID 1550866). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","Terms such as 'ingrijpende energetische renovatie', 'ontmanteling', 'herbouw' and 'basiskot' are defined elsewhere (art. 1.2 of this decree or the Energiebesluit of 19 November 2010) and were not verified for this proposition.","Items 6° and 7° of the second paragraph are repealed ('...').","Art. 5.51 § 4 (version from 10 October 2026, not an assigned passage, read as context) states that the § 1 and § 2 amounts cannot be cumulated with each other, may be cumulated with other energy-performance aid up to the total invoiced cost excluding VAT, and require the remaining investment to be financed with a market-conform loan of at least twice the premiums.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0

- inputSha256: `b2201591bd15f2b1f9aff869d644ad6854701454f5d22d6046272495dcbc4fdc`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-eaa14a3f4a6c7ac98fb2a050 (context), flemish-housing-code-government-decree-2021/p-8766af3aa769387cdb5a193f (cited), flemish-housing-code-government-decree-2021/p-4059d463074fcf7abe516f16 (context), flemish-housing-code-government-decree-2021/p-be05a0ba324973c518970bd0 (context), flemish-housing-code-government-decree-2021/p-21d00fb02717166c79faaa29 (cited), flemish-housing-code-government-decree-2021/p-5222f89cc173a4b940c73992 (context), flemish-housing-code-government-decree-2021/p-5bcf9fe1b16efe9d9485009b (cited), flemish-housing-code-government-decree-2021/p-725a7450bb705e8d4032ede0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.203 (aanpassingspremie for occupants aged 65 or over, version from 1 January 2021): the premium is 50% of the cost including VAT of the eligible adaptation works, rounded up to the next ten euros, at most €1,250 per category of works and only where at least €1,200 including VAT is invested per category; it is calculated on invoices for works by a contractor invoicing in the applicant's name under VAT royal decree no. 1 (or by a recognised local service-economy service), or for materials the applicant placed himself, dated before the application date and at most two years old on that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8766af3aa769387cdb5a193f","versionId":"1412792","versionStart":"2021-01-01","quote":"Binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, en onder de voorwaarden, vermeld in dit hoofdstuk, wordt aan de aanvrager die daarvoor een aanvraag indient, een tegemoetkoming verleend in de kosten voor de aanpassing van de premiewoning aan de lichamelijke gesteldheid van de 65-plusser."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-21d00fb02717166c79faaa29","versionId":"1412795","versionStart":"2021-01-01","quote":"De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:\n1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;\n2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5bcf9fe1b16efe9d9485009b","versionId":"1412798","versionStart":"2021-01-01","quote":"De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5bcf9fe1b16efe9d9485009b","versionId":"1412798","versionStart":"2021-01-01","quote":"De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:\n1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;\n2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;\n3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn."}],"actor":{"text":"The applicant for the adaptation premium (the occupant or the landlord of the premium dwelling); the contractor that carried out the works issues the invoices on which the premium is calculated.","evidenceIds":["e1","e4"]},"action":{"text":"The premium is calculated as 50% of the cost including VAT of the eligible adaptation works shown on the submitted invoices.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The works adapt the premium dwelling in the Flemish Region to the physical condition of the occupant aged 65 or over, in one or both categories: technical or sanitary equipment, and construction elements of the dwelling.","evidenceIds":["e1","e2"]},{"text":"Invoices count if they concern works by a contractor that invoices in the applicant's name under VAT royal decree no. 1 of 29 December 1992 (or by a service recognised for the local service economy), or materials and equipment the applicant processed or placed himself that fit the eligible works.","evidenceIds":["e4"]}],"timing":[{"text":"Invoices are dated before the application date and are at most two years old on the application date.","evidenceIds":["e4"]}],"quantities":[{"text":"50% of the cost including VAT, rounded up to the next ten euros, at most €1,250 per category of adaptation works; at least €1,200 including VAT invested per category.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); arts. 5.197, 5.200 and 5.203 are shown in versions from 1 January 2021 with no end date. Whether the aanpassingspremie is still open to applications on 9 December 2026, and how it relates to Mijn VerbouwPremie (title 3, chapter 1, arts. 5.186 onwards), was not verified.","The works that qualify are set by the minister (art. 5.200, second subparagraph, and art. 5.197); that ministerial list is not in this source; it is saved separately as `adaptation-premium-ministerial-decree-2019` (art. 5, version from 25 July 2022; other articles of that decree are covered by lk-34697d72 and lk-dd025dbd) and is not quoted here. The income limits of art. 5.198 and the ownership condition of art. 5.199 were read but are client-side conditions and are not part of this proposition.","Flie cannot verify the client's eligibility or a premium decision; an invoice layout that follows these conditions would be a convenience for the client, never a confirmation that the premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8751857c-1324-44b2-ab4f-0d3d19aea378

- inputSha256: `60b314655ee56df97493a35df6df6ab41086fcda7de399ab68d77f10d78b1f34`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-3aa2cbd231975e303c7fdc98 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7b0c95757707b118b55623ef (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-691ce4e670ac16b0c322dd9a (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-cd29037bd9872a7456e34f8e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-85aa32abeb9eed0bf289e596 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8751857c-1324-44b2-ab4f-0d3d19aea378","kind":"obligation","title":"Ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 2, 1° to 5° (historical, for applications before 1 July 2025): roof or attic-floor, cavity-wall, exterior-wall (outside and inside) and floor or basement-ceiling insulation had the same technical rules and contractor-attestation contents as in the 2025 decree, including the 50 mm cavity, lambda at most 0.065 W/m.K, STS compliance, exclusion of shared walls, and for interior wall insulation the architect or certified-contractor declaration; the agency may issue guidelines (art. 4) and the decree entered into force on 1 July 2022 (art. 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-1b6870d6ae7d8452326ccb70","quote":"Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1"}],"actor":{"text":"Premium applicants and insulation contractors signing the attestation, for applications under the 2022 decree.","evidenceIds":["e2"]},"action":{"text":"Insulation works met the technical rules and the file contained the contractor's attestation data.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The agency may issue guidelines on the technical requirements (art. 4).","evidenceIds":["e7"]},{"text":"Cavity at least 50 mm, fully filled, lambda at most 0.065 W/m.K; materials, techniques and installers fully meet the STS.","evidenceIds":["e3","e9"]},{"text":"Interior wall insulation: architect supervision or certified-contractor declaration.","evidenceIds":["e5"]},{"text":"Premium area limited to newly purchased insulation.","evidenceIds":["e1","e6"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings excluded.","evidenceIds":["e4"]}],"timing":[{"text":"In force 1 July 2022.","evidenceIds":["e8"]}],"quantities":[{"text":"50 mm; 0.065 W/m.K.","evidenceIds":["e3"]}],"limitations":["Archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022 (SHA-256 bcfc65fa…); its amendments of 29 June 2022 and 15 April 2024 are not reflected. The decree is repealed by art. 6 of the ministerial decree of 26 June 2025 and, under art. 7 of that decree, only still applies to premium applications filed before 1 July 2025 (see the 2025 propositions of batch P1-106). Historical rule for older files only.","Compared by reading: the 2022 and 2025 wording of art. 2, 1° to 5° is substantially the same; see the 2025 propositions for the full lists. Article references to the Energy Decree differ (art. 6.4.1/1, tenth subparagraph, in 2022).","Art. 4 (agency guidelines) is quoted as a condition.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c

- inputSha256: `0636d63b42be0ff29d35f5055e0387d1a9b7868ee368fc956eab465fcebf8057`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0cbd2f9ada39bae404b3a39 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 5° (floor insulation on solid ground or insulation of the ceiling of a basement or ventilated space under a heated room): existing insulation and finishing layers do not count, lambda values follow NBN B 62-002, an ETA or CE marking and DoP, the premium area cannot exceed the purchased insulation, only (in)directly heated spaces qualify, and the contractor's signed attestation and evidence state at least the date, material, cost, m², thickness, Rd value and the listed declarations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;"}],"actor":{"text":"Premium applicant and the contractor who signs the attestation.","evidenceIds":["e5"]},"action":{"text":"Floor or basement-ceiling insulation meets the technical rules and the file contains the listed data.","evidenceIds":["e1","e2","e3","e4","e5","e6","e9"]},"conditions":[{"text":"Rd without existing layers; premium area limited to newly purchased insulation; only (in)directly heated spaces.","evidenceIds":["e2","e3","e4","e8"]},{"text":"Lambda values follow NBN B 62-002, an ETA, or the CE marking and DoP of the product.","evidenceIds":["e7"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b9b3730c-564c-44cb-9e4b-50804032b2ec

- inputSha256: `06cc63b980d48569535bb900561faf050e7df9943732c70958d7a5921251faba`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-ddc9049ae83ece9391952850 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-9026892c7ab7b863b08ff1df (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-85aa32abeb9eed0bf289e596 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9b3730c-564c-44cb-9e4b-50804032b2ec","kind":"obligation","title":"Ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 3, 2° and annex 1 (historical, heat pumps, for applications before 1 July 2025): air-to-water heat pump as the only central heating, active cooling irreversibly disabled unless (final invoice from 1 July 2022) a PV installation registered with Fluvius exists on the premium-application date and the heat pump is the only central heating, minimum product label A++ geothermal and A+ air-to-water and air-to-air in premium dwellings, emission at most 55 °C, a certified validator and the listed attestation data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"b) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"een fotovolta"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"sche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele ge"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"1. Geothermisch A++\n2. Lucht/water A+\n3. Lucht/lucht A+"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"d) als de warmtepomp wordt geplaatst in een premiewoning of nieuwe premiewoning, moet de warmtepomp beschikken over een minimaal Europees productlabel, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"a) de lucht-waterwarmtepomp inclusief eventuele ge"},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"ntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;\nb)"},{"id":"e10","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-9026892c7ab7b863b08ff1df","quote":"g) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6"}],"actor":{"text":"Premium applicant and heat-pump installer under the 2022 decree.","evidenceIds":["e5"]},"action":{"text":"The heat pump met the technical rules and the file contained the listed data.","evidenceIds":["e1","e4","e5","e7"]},"conditions":[{"text":"Active cooling irreversibly disabled.","evidenceIds":["e1"]},{"text":"Minimum product labels in premium dwellings: geothermal A++, air-to-water A+, air-to-air A+.","evidenceIds":["e6","e7"]},{"text":"Maximum emission temperature 55 °C.","evidenceIds":["e4"]},{"text":"An air-to-water heat pump (with any integrated legionella resistance heating) is the only central heating of the building.","evidenceIds":["e8","e9"]},{"text":"The person validating the installation holds a certificate of competence under Energy Decree art. 8.5.1, § 1 (6° or 7°; the numbers are partly garbled in the extraction).","evidenceIds":["e10"]}],"exceptions":[{"text":"Cooling allowed for final invoices from 1 July 2022 if a PV installation is registered with Fluvius and the heat pump is the only central heating.","evidenceIds":["e2","e3"]}],"limitations":["Archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022 (SHA-256 bcfc65fa…); its amendments of 29 June 2022 and 15 April 2024 are not reflected. The decree is repealed by art. 6 of the ministerial decree of 26 June 2025 and, under art. 7 of that decree, only still applies to premium applications filed before 1 July 2025 (see the 2025 propositions of batch P1-106). Historical rule for older files only.","Difference with 2025, as far as the original 2022 publication shows: the 2022 cooling exception required a PV installation registered with Fluvius, which the 2025 text no longer mentions, and the original 2022 text has no hybrid heat-pump category. The amendments of 29 June 2022 and 15 April 2024 are not archived, so the 2022 rules as they stood on 30 June 2025 may differ on both points.","Several quotes are cut around garbled characters (ï, °) in the extraction.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-da520783-986a-4c9d-a01f-651c527ac2cd

- inputSha256: `c0b3809f1973d5eaf5f71e2810e14b40eba66bdb9039f8efb21fd2646899c2ff`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da520783-986a-4c9d-a01f-651c527ac2cd","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 1° (roof or attic-floor insulation): existing insulation and finishing layers do not count for the Rd minimum; lambda values follow NBN B 62-002, an ETA or the CE marking and DoP; the premium area cannot exceed the purchased insulation; only (in)directly heated spaces, roof or attic floor but not both in one protected volume, attic floor only for an unheated attic, a vapour barrier for pitched roofs; and the application, the contractor's signed attestation, invoices and evidence together state at least the date, material type, brand and type, cost, m², thickness, Rd value, location and the listed declarations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;\ne) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;\nf) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;\ng) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;\n13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"}],"actor":{"text":"Premium applicant and the contractor who fills in and signs the attestation.","evidenceIds":["e5"]},"action":{"text":"Roof or attic-floor insulation meets the technical rules, and the application file contains the listed data and declarations.","evidenceIds":["e1","e4","e5","e6","e7"]},"conditions":[{"text":"Rd calculated without existing insulation and finishing layers, with lambda values from NBN B 62-002, an ETA or CE marking and DoP.","evidenceIds":["e1","e2"]},{"text":"Premium area limited to the area insulated with newly purchased material and never more than the m² purchased.","evidenceIds":["e3","e8"]},{"text":"Only (in)directly heated spaces; roof or attic floor, not both, in one protected volume; attic floor only for an unheated attic; vapour barrier on the inside for pitched roofs.","evidenceIds":["e4"]},{"text":"For buildings other than (new) premium dwellings or residential buildings, a floor plan marking the insulated areas.","evidenceIds":["e7"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","The quoted part (c) is cut before a garbled character in the extraction; its continuation, that the premium can never exceed the number of m² of insulation purchased, is quoted separately (e8).","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f6614c23-766b-4afd-8833-aba406a52c4d

- inputSha256: `98e8e93ee70d295e007e7a58edb7a9c753c955f53be95defb3005c6d2a943f96`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-efa8fc3f740963e37855b6c7 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-ddc9049ae83ece9391952850 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-9026892c7ab7b863b08ff1df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6614c23-766b-4afd-8833-aba406a52c4d","kind":"obligation","title":"Ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 3, 1° (historical, thermal solar collector systems, for applications before 1 July 2025): the collector has a system test under EN 12976 or EN/TS 12977 or a Solar KeyMark, factory-made systems are marked under EN 12976-1, the aperture area follows NEN-EN 12975, electric-only back-up heating is accepted only where an electric boiler already produced all domestic hot water, the validator holds a certificate of competence under Energy Decree art. 8.5.1, § 1, 2° or 3°, in dwellings the storage is at least 40 l/m² aperture for flat-plate and 55 l/m² for tube collectors, and the contractor's attestation states the listed data including a dated photo of the collectors showing the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;\nb) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;\nc) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;\n2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;\n3) het merk en het type van het thermisch zonnecollectorsysteem;\n4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;\n5) het aantal liter van het opslagvat;"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;"}],"actor":{"text":"Premium applicant, the solar-thermal installer signing the attestation, and the certified validator.","evidenceIds":["e3","e5"]},"action":{"text":"The solar collector system met the technical rules and the file contained the listed data and a dated photo.","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"System test or Solar KeyMark; aperture under NEN-EN 12975.","evidenceIds":["e1"]},{"text":"Storage volume 40 l/m² (flat plate) or 55 l/m² (tubes) in dwellings and residential buildings.","evidenceIds":["e4"]}],"exceptions":[{"text":"Electric-only back-up allowed only where an electric boiler already produced all domestic hot water.","evidenceIds":["e2"]}],"quantities":[{"text":"40 l/m²; 55 l/m².","evidenceIds":["e4"]}],"limitations":["Archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022 (SHA-256 bcfc65fa…); its amendments of 29 June 2022 and 15 April 2024 are not reflected. The decree is repealed by art. 6 of the ministerial decree of 26 June 2025 and, under art. 7 of that decree, only still applies to premium applications filed before 1 July 2025 (see the 2025 propositions of batch P1-106). Historical rule for older files only.","The 2025 decree contains no solar-collector requirements in its assigned text; whether a solar-thermal premium still exists after 1 July 2025 was not verified.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f7d95e47-5737-4ba9-84c0-aff9529283ad

- inputSha256: `874b94dd626368a38d54e914cebee505e052e39b42a0006ca3b013c248612ac3`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ace72fba864192dc52b19ca2 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7d95e47-5737-4ba9-84c0-aff9529283ad","kind":"amendment","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, arts. 5-8: the decree enters into force on 1 July 2025 and repeals the ministerial decree of 20 May 2022, whose rules continue to apply to premium applications filed before 1 July 2025; the Flemish Energy and Climate Agency may issue guidelines on interpreting the technical requirements for works, products, installations and installers; the decree is itself repealed from 1 March 2026 by the ministerial decree of 25 February 2026, which keeps it for premium applications made before 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d69db01ba6b96239a6a25c2f","quote":"Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"Premium applicants, contractors and installers; the Flemish Energy and Climate Agency.","evidenceIds":["e1","e4"]},"action":{"text":"Apply the 2025 technical rules to applications made from 1 July 2025 to 28 February 2026, the 2022 rules to earlier applications and the 2026 decree to later ones.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The agency may issue interpretation guidelines that works, products, installations or installers must meet.","evidenceIds":["e4"]}],"timing":[{"text":"In force 1 July 2025; applications filed before that date keep the 2022 rules.","evidenceIds":["e1","e3"]},{"text":"Repealed from 1 March 2026 by the ministerial decree of 25 February 2026 (arts. 7 and 8), but still applied to premium applications made before 1 March 2026.","evidenceIds":["e5","e6"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The repeal of the 2022 decree is art. 6 (e2). The agency's guidelines were not acquired. The 2026 decree (mvp-technical-ministerial-decree-2026, Codex consolidation, in force 1 March 2026 under its art. 9) was read only for its repeal and transitional articles; its technical rules were not compared with the 2025 rules.","A contractor's attestation should follow the version that applies to the application date, which the client, not Flie, determines.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f856a210-f75c-48d5-909f-4ce7b12d538d

- inputSha256: `b81f89b80848ba9f1865617e374d6627013226f0cf83f4437a98221d9cbe82be`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d745bfdae347ea85bedc3c90 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-4a8be6dfb13e8b591321e4e4 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-7adb0045d6fd0fea99bb4fd1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f856a210-f75c-48d5-909f-4ce7b12d538d","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 3, 1° (heat pumps): an air-to-water heat pump (with any integrated legionella resistance heating) is the only central heating, a hybrid is a new electric air-to-water heat pump with a new or existing gas condensing boiler on one emitter system under one controller, active cooling must be irreversibly disabled unless (for final invoices from 1 July 2022) the new heat pump is the only central heating, the pump meets the annex 1 or annex 2 efficiency minimums, heat is emitted at no more than 55 °C, the person validating the installation holds a certificate of competence under Energy Decree art. 8.5.1, § 1, 6° or 7°, and the contractor's attestation and evidence state at least the date, cost, type, brand and model, thermal and compressor or gas power and the listed declarations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag de nieuw geplaatste warmtepomp inclusief eventuele ge"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1,"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"1) de datum waarop de warmtepomp werd geplaatst;\n2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;\n3) de soort, het merk en het type van de geplaatste warmtepomp;\n4) het thermisch vermogen van de geplaatste warmtepomp;\n5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;\n6) in geval van gaswarmtepompen: het ge"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-4a8be6dfb13e8b591321e4e4","quote":"10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert"},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"a) de lucht-waterwarmtepomp inclusief eventuele ge"},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"ntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;"},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-effici"},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"ntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"ntie eisen, zoals bepaald in bijlage 2 bij dit besluit;"}],"actor":{"text":"Premium applicant; the heat-pump installer signing the attestation; the certified person validating the installation.","evidenceIds":["e5","e6"]},"action":{"text":"The heat pump meets the technical rules and the file contains the listed data, including the validator's certification number.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8"]},"conditions":[{"text":"An air-to-water heat pump is the only central heating of the building.","evidenceIds":["e9","e10"]},{"text":"Hybrid: new electric air-to-water heat pump plus a new or existing gas condensing boiler on one emitter system and one controller.","evidenceIds":["e1"]},{"text":"Active cooling irreversibly disabled by product design, not by software or temporary limitation.","evidenceIds":["e2"]},{"text":"Maximum emission temperature 55 °C.","evidenceIds":["e4"]},{"text":"In premium dwellings and residential buildings the heat pump meets the efficiency minimums of annex 1; in other buildings those of annex 2.","evidenceIds":["e11","e12","e13"]}],"exceptions":[{"text":"For final invoices from 1 July 2022, active cooling is allowed if the new heat pump is the only central heating of the building on the date of the premium application.","evidenceIds":["e3"]}],"quantities":[{"text":"55 °C maximum emission temperature.","evidenceIds":["e4"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","Several quoted fragments are cut before garbled characters (°, ï) in the extraction; the efficiency minimums are in annex 1 and 2 (see the separate annex 1 proposition).","The certificate of competence categories (Energy Decree art. 8.5.1, § 1, 6° and 7°) were not checked.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-336cf8f431dbee8313cf83ad (context by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 1. In dit artikel wordt verstaan onder:
1° appartement: een zelfstandige woning in een gebouw waarin zich minimaal twee zelfstandige woningen in verschillende bouwlagen boven elkaar bevinden;
2° energielabel: het label dat de energieprestatie van een woning aangeeft en dat blijkt uit een energieprestatiecertificaat;
3° energieprestatiecertificaat: het energieprestatiecertificaat, vermeld in artikel 9.2.1 van het Energiebesluit van 19 november 2010;
4° niet-energiezuinige eengezinswoning of appartement: een eengezinswoning met een energielabel E of F die in het Vlaamse Gewest ligt en een appartement met een energielabel D, E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019.
```

### flemish-housing-code-government-decree-2021 p-210e18fce3106f990e9e4b33 (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 2. De kredietgever is er toe gemachtigd om binnen de beschikbare begrotingskredieten een energetische renovatielening toe te kennen samen met de lening, vermeld in punt 1°, aan natuurlijke personen die voldoen aan de volgende voorwaarden:
1° ze verwerven met een lening, vermeld in artikel 5.117, eerste lid, 4°, de volle eigendom van een niet-energiezuinige eengezinswoning of een niet-energiezuinig appartement waarvoor de authentieke akte is verleden na 31 december 2020 maar vóór 1 januari 2025;
2° ze verbinden zich tot de grondige energetische renovatie van de eengezinswoning of het appartement, vermeld in punt 1°.
```

### flemish-housing-code-government-decree-2021 p-3936393b4dec9452a70c30a2 (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 3. De energetische renovatielening heeft een rentevoet van 0% als de ontlener de voorwaarden, vermeld in deze paragraaf, naleeft.
De ontlener realiseert de grondige energetische renovatie van de niet-energiezuinige eengezinswoning of het niet-energiezuinig appartement.
Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 30.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B.
Tegenover de toekenning van de energetische renovatielening met een bedrag van maximaal 45.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A.
Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 60.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel A.
Met behoud van de toepassing van de termijn van drie jaar, vermeld in artikel 5.130, tweede lid, legt de ontlener binnen vijf jaar na de datum van de authentieke akte van verwerving van de niet-energiezuinige eengezinswoning of het niet-energiezuinige appartement een nieuw energieprestatiecertificaat voor aan de kredietgever.
```

### flemish-housing-code-government-decree-2021 p-337ca84f75aa468b8a3d124f (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 4. Als de ontlener de voorwaarden, vermeld in paragraaf 3, niet naleeft, is hij op de energetische renovatielening een intrest verschuldigd die gelijk is aan de referentierentevoet bij het aangaan van de lening, vermeld in artikel 5.117, eerste lid, 4°, verhoogd met twee procentpunten.
De kredietgever brengt de ontlener op de hoogte van de toekomstige maandelijks te betalen aflossing van de energetische renovatielening, verhoogd met de intrest, en vordert het genoten voordeel terug. De kredietgever vordert het genoten voordeel niet terug bij een vervroegde terugbetaling van de lening als gevolg van het overlijden van de ontlener of als gevolg van overmacht.
In afwijking van het tweede lid vordert de kredietgever alleen een percentage van het genoten voordeel terug. Dat percentage bedraagt:
1° 25% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel B heeft behaald, of als de ontlener zich ertoe heeft verbonden energielabel B te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald;
2° 50% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald.
```

### flemish-housing-code-government-decree-2021 p-1128f5caa89dc491b9e83c8f (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 5. Bij de toekenning van een energetische renovatielening zijn artikel 5.117 tot en met 5.123, artikel 5.125, artikel 5.127 tot en met 5.132 en artikel 5.135 en 5.136 van toepassing.
In afwijking van artikel 5.119 wordt de maximale verkoopwaarde van de eengezinswoning of het appartement verhoogd met 50% van de kostprijs van de werken die worden gefinancierd met de energetische renovatielening.
In afwijking van artikel 5.127 bedraagt de duur van de energetische renovatielening ten hoogste driehonderd maanden. De duur van de energetische renovatielening is niet langer dan de duur van de lening, vermeld in artikel 5.117, eerste lid, 4°.
```

### flemish-housing-code-government-decree-2021 p-d075629dcac31b8d93356341 (context by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
In deze titel wordt verstaan onder:
1° aanvraagdatum: de datum waarop de aanvraag van de verzekering is ingediend conform artikel 5.157 en die vermeld staat in de ontvangstmelding van het VWF;
2° aanvrager: de lener die de verzekering gewaarborgd wonen aanvraagt conform artikel 5.157;
3° gemiddeld maandelijks netto-inkomen:
a) van een werknemer: het gemiddelde over de laatste zes maanden die aan de werkloosheid of de arbeidsongeschiktheid voorafgaan, van het bruto belastbare maandloon, verminderd met het personenbelastingtarief dat erop van toepassing is. Voor seizoenarbeid wordt het gemiddelde berekend over de laatste twaalf maanden;
b) van een zelfstandige: het twaalfde deel van het nettoresultaat van het laatst beschikbare aanslagjaar, verlaagd met de basisbelasting en verhoogd met de belastingvermindering op de belastingvrije sommen. Als bij de laatst beschikbare aanslag het huwelijksquotiënt is toegepast, wordt het nettoresultaat bovendien verminderd met de basisbelasting voor de partner en verhoogd met de belastingvermindering op de belastingvrije som voor de partner;
4° inkomen: het aan de personenbelasting onderworpen inkomen van de lener;
5° lener: een of meer natuurlijke personen die de hypothecaire lening aangaan;
6° lening: een hypothecair krediet als vermeld in artikel I.9, 53° /1°, van het Wetboek Economisch Recht, gewaarborgd door een hypotheek of een voorrecht op de te kopen of te bouwen woning;
7° nettovervangingsinkomen: het brutovervangingsinkomen, verminderd met het personenbelastingtarief dat erop van toepassing is;
8° persoon ten laste:
a) het inwonende kind dat op de datum van de aanvraag van de verzekering geen achttien jaar is of dat op die datum recht geeft op gezinsbijslagen;
b) de aanvrager of een familielid dat deel uitmaakt van zijn gezin en met hem de woning betrekt of zal betrekken, als de aanvrager of het familielid als ernstig gehandicapt wordt beschouwd conform het besluit van de Vlaamse Regering van 12 oktober 1988 tot bepaling van de attesten die in aanmerking worden genomen om een ernstige handicap vast te stellen.
```

### flemish-housing-code-government-decree-2021 p-b6ccfdc752996e6e4dccc946 (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
Een herbouw komt niet in aanmerking voor de premie, vermeld in artikel 5.51, als:
1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;
2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;
3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw.
Bij de berekening van de premie van een herbouw kunnen aaneengesloten percelen die in eigendom zijn van dezelfde woonmaatschappij, als een geheel beschouwd worden. De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.
```

### flemish-housing-code-government-decree-2021 p-36a969a9d0d51b1050f922bf (cited by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid.
Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:
1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;
2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;
3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
6° ...;
7° ...;
8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden.
11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw.
De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2.
```

### flemish-housing-code-government-decree-2021 p-9d637a185824b0143cf0c75f (context by lk-584104d7-bb6b-473a-92f4-d55c04729799)

```text
§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:
1° een premie van 21 euro per m² voor dak- of zoldervloerisolatie die door een aannemer nieuw geplaatst is, als het geen plat dak is;
2° een premie van 51 euro per m² voor dakisolatie die door een aannemer nieuw geplaatst is, als het een plat dak is;
3° een premie van 16 euro per m² om een bestaande spouwmuur te laten navullen door een aannemer;
4° een premie van 60 euro per m² voor isolatie aan de buitenkant van een buitenmuur bij pleistersystemen, die door een aannemer nieuw geplaatst is;
5° een premie van 115 euro per m² bij andere systemen van isolatie aan de buitenkant van een buitenmuur, dan de systemen vermeld in punt 4°;
6° een premie van 15 euro per m² voor isolatie aan de binnenkant van een buitenmuur, die door een aannemer nieuw geplaatst is;
7° een premie van 20 euro per m² voor vloerisolatie op volle grond die door een aannemer nieuw geplaatst is, of voor isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, die door een aannemer nieuw geplaatst is;
8° een premie van 200 euro per m² voor een raamsysteem dat door een aannemer nieuw geplaatst is. Het raamsysteem wordt gemeten volgens de dagmaat;
9° een premie van 650 euro per wooneenheid die aangesloten is op de geoptimaliseerde collectieve verwarmingsinstallatie;
10° een premie van 4000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is;
11° een premie van 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
12° een premie van 8000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt of dat in een gebied zonder aardgasnet ligt;
13° een premie van 9600 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
14° een premie van 3000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
15° een premie van 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
16° een premie van 6000 euro per appartement voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of dat in een gebied zonder aardgasnet ligt;
17° een premie van 7200 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
18° ...;
19° ...;
```

### flemish-housing-code-government-decree-2021 p-eaa14a3f4a6c7ac98fb2a050 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het agentschap wordt aangeduid om de onterecht uitbetaalde tegemoetkomingen terug te vorderen. Bij terugvordering van tegemoetkomingen die ingevolge list, bedrog of valse verklaringen zijn verkregen, wordt het terug te vorderen bedrag verhoogd met de wettelijke intrest die verschuldigd is vanaf de dag van uitbetaling van de tegemoetkoming. De teruggevorderde bedragen worden conform artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting.
```

### flemish-housing-code-government-decree-2021 p-8766af3aa769387cdb5a193f (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, en onder de voorwaarden, vermeld in dit hoofdstuk, wordt aan de aanvrager die daarvoor een aanvraag indient, een tegemoetkoming verleend in de kosten voor de aanpassing van de premiewoning aan de lichamelijke gesteldheid van de 65-plusser. De gerenoveerde of nieuwe premiewoning ligt in het Vlaamse Gewest.
De minister bepaalt welke aanpassingswerkzaamheden voor de tegemoetkoming in aanmerking worden genomen met toepassing van artikel 5.200. Hij kan de voorwaarden, vermeld in dit hoofdstuk, nader preciseren met detailmaatregelen en met uitvoeringsmaatregelen van bijkomende aard.
```

### flemish-housing-code-government-decree-2021 p-4059d463074fcf7abe516f16 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het inkomen van de 65-plusser voor wie de aanpassingswerken zijn uitgevoerd, in voorkomend geval verhoogd met het inkomen van zijn gehuwde of wettelijk samenwonende partner die de premiewoning meebewoont, mag niet meer bedragen dan:
1° 25.000 euro voor een alleenstaande;
2° 35.000 euro voor een alleenstaande met één persoon ten laste, te verhogen met 2800 euro per persoon ten laste vanaf de tweede persoon ten laste;
3° 35.000 euro voor andere personen, te verhogen met 2800 euro per persoon ten laste.
De bedragen, vermeld in het eerste lid, worden gekoppeld aan het gezondheidsindexcijfer 104,32 van oktober 2006. Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing, en afgerond naar het hogere tiental.
```

### flemish-housing-code-government-decree-2021 p-be05a0ba324973c518970bd0 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De 65-plusser heeft op de aanvraagdatum naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het een ongeschikte woning betreft die hij heeft bewoond.
Als de 65-plusser bij de bewoner inwoont, is de 65-plusser een bloed- of aanverwant tot de tweede graad van de bewoner.
```

### flemish-housing-code-government-decree-2021 p-21d00fb02717166c79faaa29 (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:
1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;
2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser.
De minister bepaalt welke werken in aanmerking komen voor de aanpassingspremie.
Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap.
De werkzaamheden worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009.
```

### flemish-housing-code-government-decree-2021 p-5222f89cc173a4b940c73992 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.
Binnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering.
Als de aanvrager het niet eens is met het overzicht, vermeld in het tweede lid, kan hij binnen een maand nadat hij het overzicht heeft ontvangen, met een aangetekende brief beroep instellen bij de administrateur-generaal van het agentschap, die een beslissing neemt over de berekeningselementen binnen een termijn van drie maanden. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming betwisten door binnen een maand na de ontvangst ervan met een aangetekende brief beroep in te stellen bij de administrateur-generaal van het agentschap, die binnen een termijn van drie maanden de weigering bevestigt of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen drie maanden nadat hij de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, noch een beslissing tot weigering, noch het overzicht heeft ontvangen, vermeld in het tweede lid, kan de aanvrager binnen een maand met een aangetekende brief beroep aantekenen bij de administrateur-generaal tegen het stilzitten van de administratie die binnen een termijn van drie maanden de aanvraag weigert of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Met behoud van de toepassing van artikel 5.200, eerste lid, en na de vastlegging van het benodigde krediet, bezorgt het agentschap de definitieve beslissing tot het verlenen van de aanpassingspremie. Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn.
```

### flemish-housing-code-government-decree-2021 p-5bcf9fe1b16efe9d9485009b (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid.
De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:
1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;
2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;
3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn.
```

### flemish-housing-code-government-decree-2021 p-725a7450bb705e8d4032ede0 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De toezichthouder kan zich laten bijstaan door deskundigen, in het bijzonder bij het afleggen van plaatsbezoeken.
Conform artikel 4.81, eerste lid, van de Vlaamse Codex Wonen van 2021 beschikt de toezichthouder over de bevoegdheid om alle informatie te verkrijgen die noodzakelijk of nuttig is voor de uitoefening van zijn toezichtsfunctie. Die informatie wordt hem kosteloos bezorgd.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e184a5b1c8e5234db390731e (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14° van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7cdb8370cb6fee163447277f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b05cc8705d70beacb6c51f8f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-3aa2cbd231975e303c7fdc98 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 3° en in artikel 6.4.1/5, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7b0c95757707b118b55623ef (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 4° en in artikel 6.4.1/5, eerste lid, 4° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, eerste lid, 5° en in artikel 6.4.1/5, eerste lid, 5° van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-691ce4e670ac16b0c322dd9a (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6° en in artikel 6.4.1/5, eerste lid, 6° van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-cd29037bd9872a7456e34f8e (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-85aa32abeb9eed0bf289e596 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige verwarming is voor het gebouw en dat het gebouw beschikt over een fotovoltaïsche installatie;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
3° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5° en in artikel 6.4.1/5/1, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-1b6870d6ae7d8452326ccb70 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 4. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b670569378bf5169617d2c78 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 5. Dit besluit treedt in werking op 1 juli 2022.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimaal Europees
productlabel voor verwarming
1. Geothermisch A++
2. Lucht/water A+
3. Lucht/lucht A+
waarbij het productlabel is toegekend volgens de Gedelegeerde Verordening (EU) nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft; of de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van de airconditioners.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4° van het Energiebesluit van 19 november 2010, waarvoor geen productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimum eis voor verwarming
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e1c7c5b5ac0ea440af1c2759 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (context by lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c, lk-da520783-986a-4c9d-a01f-651c527ac2cd)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-f17fbb8c135a9fc34ddc1a14 (cited by lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 4°, en in artikel 6.4.1/5, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, § 1, eerste lid, 5°, en in artikel 6.4.1/5, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-37878ed823efdd760310a14c (cited by lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, § 1, eerste lid, 6°, en in artikel 6.4.1/5, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0cbd2f9ada39bae404b3a39 (context by lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, § 1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-ddc9049ae83ece9391952850 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, tiende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft het thermische zonnecollectorsysteem, vermeld in artikel 6.4.1/1/1, eerste lid, 1° en artikel 6.4.1/5/1, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;
b) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;
c) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;
d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;
e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
f) enkel voor thermische zonnecollectorsystemen geplaatst in een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;
g) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;
3) het merk en het type van het thermisch zonnecollectorsysteem;
4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;
5) het aantal liter van het opslagvat;
6) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
7) een verklaring dat de collector een systeemtest (volgens EN12976 of volgens EN/TS 12977) heeft ondergaan of een Solar KeyMark bezit of dat fabrieksmatig geproduceerde systemen gemarkeerd zijn conform EN 12976-1;
8) een verklaring dat de apertuuroppervlakte werd berekend volgens NEN-EN12975;
9) een verklaring dat de naverwarming niet uitsluitend met elektrische weerstandsverwarming gebeurt, tenzij er voordien al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water;
10) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
11) een gedateerde foto van de geïnstalleerde thermische zonnecollectoren waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-9026892c7ab7b863b08ff1df (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
2° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° en in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is;
c) in afwijking van 2°, b) en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovoltaïsche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
d) als de warmtepomp wordt geplaatst in een premiewoning of nieuwe premiewoning, moet de warmtepomp beschikken over een minimaal Europees productlabel, zoals bepaald in bijlage 1 bij dit besluit;
e) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel, vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen of nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat de actieve koelfunctie onmogelijk is voor het geplaatste toestel of combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het gebouw niet beschikt over een fotovoltaïsche installatie of de warmtepomp niet de enige centrale verwarming voor het gebouw is;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (context by lk-da520783-986a-4c9d-a01f-651c527ac2cd)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (cited by lk-da520783-986a-4c9d-a01f-651c527ac2cd)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (cited by lk-da520783-986a-4c9d-a01f-651c527ac2cd)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-efa8fc3f740963e37855b6c7 (context by lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';
7) in geval van het aanbrengen van dak- of zoldervloerisolatie en de gelijktijdige verwijdering van de asbesthoudende dakbedekking of het asbesthoudend onderdak: een bewijs van de reeds aanwezige thermische zonnecollectoren of fotovoltaïsche panelen of een kopie van het rapport aangemaakt via de zonnekaart, ter beschikking gesteld door het Vlaams Energie- en Klimaatagentschap.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ace72fba864192dc52b19ca2 (context by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Art. 4. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (context by lk-f7d95e47-5737-4ba9-84c0-aff9529283ad)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-33fd99c215c92a09ee43d368 (context by lk-f856a210-f75c-48d5-909f-4ce7b12d538d)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d745bfdae347ea85bedc3c90 (cited by lk-f856a210-f75c-48d5-909f-4ce7b12d538d)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, zesde lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, en in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 2°, c), en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen, nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-4a8be6dfb13e8b591321e4e4 (cited by lk-f856a210-f75c-48d5-909f-4ce7b12d538d)

```text
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat hetzij:
(i) de actieve koelfunctie onmogelijk is voor het geplaatste toestel;
(ii) combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het niet de enige centrale verwarming voor het gebouw is;
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, en in artikel 6.4.1/5/1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-7adb0045d6fd0fea99bb4fd1 (context by lk-f856a210-f75c-48d5-909f-4ce7b12d538d)

```text
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

