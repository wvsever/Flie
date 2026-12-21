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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a

- inputSha256: `4de929e6b5f684af75c427532d3818ed922de5707495d46b1836389344cfc674`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-bb1975b01d992c64b96452a9 (context), flemish-energy-decree-2010/p-67f230aaeb9a8ccd6a5b87ac (cited), flemish-energy-decree-2010/p-3e5e2bf23a491936487cd332 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a","kind":"obligation","title":"Green certificate expertise dossier: report changes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"De certificaatgerechtigde van een expertisedossier meldt aan het VEKA onmiddellijk :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"1° alle wijzigingen die ervoor kunnen zorgen dat niet langer voldaan wordt aan de voorwaarden voor de toekenning van groenestroomcertificaten, vermeld in de artikelen 6.1.3 en 6.1.4;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"2° alle wijzigingen die een invloed kunnen hebben op het aantal toe te kennen groenestroomcertificaten, vermeld in artikel 6.1.8 tot en met 6.1.13, of die een invloed kunnen hebben op de bepaling van de minimumsteun voor de toe te kennen certificaten, vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"3° iedere wijziging met betrekking tot de natuurlijke of rechtspersoon waaraan de groenestroomcertificaten toegekend moeten worden, zoals vermeld in artikel 7.1.1.van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Certificate beneficiary of an expertise dossier","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Notify VEKA of changes affecting eligibility, certificate quantity, minimum support or beneficiary identity","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Immediately.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 6.1.5., publisher version 1414437; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd

- inputSha256: `90897c02a233418100622a666386978516e433e4c91933a2e97aa7013b92d8e7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e9e1025af070038fe3c98c2c (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (cited), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd","kind":"financial","title":"Flemish Energiebesluit: Renovation loan baseline interest reference","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b3b72802621e5c71832fbe30","versionId":"1535838","versionStart":"2026-01-01","quote":"Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie."}],"actor":{"text":"New renovation loan applications","evidenceIds":["e1"]},"action":{"text":"Use the statutory interest rate reduced by three percentage points from the second working day after official publication, subject to derogations","evidenceIds":["e1"]},"timing":[{"text":"From the second working day after publication","evidenceIds":["e1"]}],"quantities":[{"text":"Statutory rate minus three percentage points","evidenceIds":["e1"]}],"limitations":["Archived article 7.9.2/0/11., publisher version 1535838, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-eed6af13-dd44-4343-9f89-0cfb637f06d0

- inputSha256: `ae540fe4a7445016288f2caa871e4978ab810479b6a8bda40a022fac07416df6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-392321e7d6a1387349e0ccac (context), flemish-energy-decree-2010/p-9125c5f996f99e1a7d9b42e0 (cited), flemish-energy-decree-2010/p-e2732c95c51ef3bb9e5f7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eed6af13-dd44-4343-9f89-0cfb637f06d0","kind":"deadline","title":"Flemish Energiebesluit: Demolition rebuilding grant payout after evidence of demolition completion","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9125c5f996f99e1a7d9b42e0","versionId":"1535852","versionStart":"2026-01-01","quote":"De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken."}],"actor":{"text":"VEKA","evidenceIds":["e1"]},"action":{"text":"Pay the premium within three months after the applicant supplies evidence that demolition works have ended, subject to the other eligibility provisions","evidenceIds":["e1"]},"limitations":["Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-f2920043-ee89-4f94-89af-c178dfe2187d

- inputSha256: `66b4765ef5f30d8cb6d66efcac33d62f6e4eee3f954fb636417c9aa3fb33bde5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e2732c95c51ef3bb9e5f7f41 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (cited), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2920043-ee89-4f94-89af-c178dfe2187d","kind":"exception","title":"Flemish Energiebesluit: Demolition and reconstruction grant reduced-VAT exclusion","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-215ae05d9965497802c88c0a","versionId":"1535852","versionStart":"2026-01-01","quote":"In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw."}],"actor":{"text":"Applicant for demolition and reconstruction grant","evidenceIds":["e1"]},"action":{"text":"Projects in the specified permit cohort eligible under federal law for reduced VAT below 21% are excluded from the grant","evidenceIds":["e1"]},"conditions":[{"text":"Permit application from applicable reduced VAT commencement and federal reduced VAT eligibility","evidenceIds":["e1"]}],"limitations":["Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","Check the 2026 closure/transition and federal VAT eligibility separately; no active grant inferred."]}
```

## lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b

- inputSha256: `2328f67c07de0da2585093fa4b3429f80c7e62217698c772920e738e9fb4717d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (context), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context), flemish-energy-decree-2010/p-22820a3f3b1e94d20399225b (context), flemish-energy-decree-2010/p-55c8933a5bc2911c750ed602 (cited), flemish-energy-decree-2010/p-057c0ef4ec012298d977a8dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b","kind":"obligation","title":"E-level calculation scope for building extensions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-55c8933a5bc2911c750ed602","versionId":"1545995","versionStart":"2026-07-20","quote":"In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd."}],"actor":{"text":"Party responsible for EPB calculation","evidenceIds":["e1","e2"]},"action":{"text":"Calculate E-level for the extension alone when qualifying enlargement occurs","evidenceIds":["e1","e2"]},"conditions":[{"text":"Extension, with or without prior demolition, adds one or more dwellings OR additional protected volume strictly above 800 m³.","evidenceIds":["e1"]}],"exceptions":[{"text":"Major energy renovation with extension above 800 m³ and exactly one dwelling in total: calculate E-level for the entire dwelling, with or without prior demolition.","evidenceIds":["e2"]},{"text":"Under the art. 9.1.17 §3 version from 20 July 2026, the joint E-level must comply with §1 of that article.","evidenceIds":["e3"]}],"limitations":["Archived article 9.1.11., publisher version 1465049; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The 800 m³ boundary is strict; an extension of exactly 800 m³ without an additional dwelling does not meet the volume trigger. The art. 9.1.17 evidence is the version from 20 July 2026; verify earlier permit cohorts separately. General EPB scope and calculation annexes still require project-specific verification."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit art. 9.1.17 §1 and §3","sourceId":"flemish-energy-decree-2010","evidenceIds":["e3"],"note":"Select the applicable dated IER E-level target; no numerical target asserted."}]}
```

## lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174

- inputSha256: `7b1b3b12da859b9ec9fac6f77490cdc0031c6fa9bd713e68ec649ddad843fae5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a41a8213268cb83adc13ffbd (context), flemish-energy-decree-2010/p-df8cbde6c67b63fa63f0f8b9 (cited), flemish-energy-decree-2010/p-842b7e7a3df3776c9e4b351b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174","kind":"financial","title":"Sector federation agreement project subsidy cost limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-df8cbde6c67b63fa63f0f8b9","versionId":"1454269","versionStart":"2022-09-10","quote":"§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten."}],"actor":{"text":"Applicant under sector federation agreement support","evidenceIds":["e1"]},"action":{"text":"Claim only personnel, operating and investment costs directly and exclusively linked to project","evidenceIds":["e1"]},"quantities":[{"text":"Personnel costs up to two FTE annually, accepted personnel costs subsidised 100%, flat-rate operating/investment costs 15% of accepted personnel subsidy.","evidenceIds":["e1"]}],"limitations":["Archived article 7.18.2., publisher version 1454269; start metadata 2022-09-10T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Call eligibility, budget and eligible applicant category must be verified; not a general contractor subsidy."]}
```

## lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7

- inputSha256: `aacfd262ba6101c62dbd5170b55dbad3d26e4be19ba6d82ff4ba5344ff6cd11d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cf445c85783899851a888001 (context), flemish-energy-decree-2010/p-f9cec5b05ad8d6811aee022b (cited), flemish-energy-decree-2010/p-0e9325c44f942e1f53ae711a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7","kind":"exception","title":"Historical energy loan plus interest exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-f9cec5b05ad8d6811aee022b","versionId":"1454622","versionStart":"2022-09-01","quote":"§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1."}],"actor":{"text":"Borrower under the archived scheme","evidenceIds":["e1"]},"action":{"text":"No interest due if the conditions in article 7.9.2/0/1 have been met","evidenceIds":["e1"]},"limitations":["Archived article 7.9.2/0., publisher version 1454622; start metadata 2022-09-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Cross-reference contains substantive conditions; not current loan eligibility."]}
```

## lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260

- inputSha256: `f97907ca59cc2a51964d107c393f06089f42c2d6a3a666f6860ab14265fbada1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3e8c750b8a27bbf7adc7bf86 (context), flemish-energy-decree-2010/p-50e8d67d7e72e0df5501297c (cited), flemish-energy-decree-2010/p-b5457853cb10d734c92a84e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260","kind":"threshold","title":"Flemish Energiebesluit: Public organisation roof data request threshold from 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026."}],"actor":{"text":"VEKA roof-area and compliance data requests under article 6.7.7","evidenceIds":["e1"]},"action":{"text":"Use the stated minimum gross electricity offtake threshold of 100 MWh per calendar year from 2026; this is a data-request threshold, not a stand-alone PV installation obligation","evidenceIds":["e1"]},"limitations":["Archived article 6.7.7., publisher version 1508305, recorded start 2024-07-05T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461

- inputSha256: `c7d50f5bad74df60de8733397cf2ea0fae8525d24b93cfb8fe4d6290154a781b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-66f868e1908a9c0c3965d05c (context), flemish-energy-decree-2010/p-934b696d12b08179bd6f16da (cited), flemish-energy-decree-2010/p-3c831183ca5d7ef40b54a881 (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (cited), flemish-energy-decree-2010/p-8e9d81d8ca86855053b497fa (cited), flemish-energy-decree-2010/p-ca8ed2c9cfb442a4f0c5532d (context), flemish-energy-decree-2010/p-35a41aeef010376e9193425a (context), flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (cited), flemish-energy-decree-2010/p-6dacdbcb13c083f40cd39c3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461","kind":"obligation","title":"Ordinary EPB renovation: thermal performance of changed components","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-934b696d12b08179bd6f16da","versionId":"1414528","versionStart":"2021-01-01","quote":"Bij de renovatie van een gebouw gelden de volgende EPB-eisen:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-934b696d12b08179bd6f16da","versionId":"1414528","versionStart":"2021-01-01","quote":"1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-934b696d12b08179bd6f16da","versionId":"1414528","versionStart":"2021-01-01","quote":"In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-934b696d12b08179bd6f16da","versionId":"1414528","versionStart":"2021-01-01","quote":"In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-d6b6c7e2cea067d78e571d59","versionId":"1545998","versionStart":"2026-07-20","quote":"In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-d6b6c7e2cea067d78e571d59","versionId":"1545998","versionStart":"2026-07-20","quote":"1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-d6b6c7e2cea067d78e571d59","versionId":"1545998","versionStart":"2026-07-20","quote":"In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-8e9d81d8ca86855053b497fa","versionId":"1545999","versionStart":"2026-07-20","quote":"De bestaande, niet herbouwde delen van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed worden vrijgesteld van de volgende eisen, vermeld in artikel 9.1.15 :"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-8e9d81d8ca86855053b497fa","versionId":"1545999","versionStart":"2026-07-20","quote":"1° het voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand, vermeld in bijlage VII die bij dit besluit is gevoegd, voor de gevelonderdelen die zichtbaar zijn vanaf de openbare weg;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-08a8560d341315166bbe3d52","versionId":"1545995","versionStart":"2026-07-20","quote":"Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:"}],"actor":{"text":"Party responsible for building renovation","evidenceIds":["e1","e2"]},"action":{"text":"Ensure new, renewed and newly insulated components satisfy maximum thermal transmittance or minimum thermal resistance in annex VII","evidenceIds":["e1","e2"]},"conditions":[{"text":"Ordinary building renovation within EPB scope; apply the default thermal requirement to new, renewed and post-insulated components, subject to the stated derogations.","evidenceIds":["e1","e2","e10"]}],"exceptions":[{"text":"VEKA administrator-general may apply art. 9.1.17 on a motivated request where all indoor-climate generators are replaced and less than 75% of existing and new exterior-envelope separating structures are insulated, or at least 75% are insulated and generators were replaced at most five years earlier.","evidenceIds":["e3","e4"]},{"text":"Art. 9.1.23 version from 20 July 2026: existing non-rebuilt parts of renovations of protected monuments and existing buildings within protected cultural-historical landscapes, townscapes or village views: renewed and post-insulated components other than roofs and floors are exempt from Annex VII maximum U/minimum R values. Roof/floor derogation may be granted where compliance would unacceptably change character or appearance.","evidenceIds":["e5","e6","e7"]},{"text":"Art. 9.1.24 version from 20 July 2026: existing non-rebuilt parts of inventoried architectural heritage are exempt from this U/R requirement for facade components visible from the public road.","evidenceIds":["e8","e9"]},{"text":"Major energy renovation of an EPW unit is governed by art. 9.1.17 in derogation from art. 9.1.15; use the relevant separate IER requirements.","evidenceIds":["e10"]}],"limitations":["Archived article 9.1.15., publisher version 1414528; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Other requirements and exceptions in the rest of the article and annex must be assessed separately.","Heritage exception evidence is dated 20 July 2026; earlier versions and permit transitions must be checked for historical projects. Annex VII numeric tables and other general scope/exemption rules not exhaustively assessed. Do not treat unknown exemption facts as false."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit Annex VII dated component tables","sourceId":"flemish-energy-decree-2010","evidenceIds":["e2"]},{"type":"DEPENDS_ON","citation":"Energiebesluit arts. 9.1.17, 9.1.20–30 general scope, derogations and application procedure","sourceId":"flemish-energy-decree-2010","evidenceIds":["e3","e4","e7","e10"],"note":"Verify applicable version and procedure, including art. 9.1.30 for individual roof/floor derogations; not automatic."}]}
```

## lk-fdf047de-d842-4f20-89cb-af114da55468

- inputSha256: `c03c663a82d4e07796dd6b92a26e99198e836d13ccb8c50ffd9052262ca4c5b5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context), flemish-energy-decree-2010/p-e12647bdc7177f90a6d9ee10 (cited), flemish-energy-decree-2010/p-865aea62023f1ea43f94911e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fdf047de-d842-4f20-89cb-af114da55468","kind":"financial","title":"Flemish Energiebesluit: Renovation loan invoice date baseline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e12647bdc7177f90a6d9ee10","versionId":"1535847","versionStart":"2026-01-01","quote":"De verbouwlening wordt uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening."}],"actor":{"text":"Renovation loan borrower","evidenceIds":["e1"]},"action":{"text":"Drawdowns are paid on the basis of invoices dated from the loan application, subject to derogations","evidenceIds":["e1"]},"timing":[{"text":"Invoices dated from application","evidenceIds":["e1"]}],"limitations":["Archived article 7.9.2/0/16., publisher version 1535847, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-bb1975b01d992c64b96452a9 (context by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
§ 3. De verplichting, vermeld in § 1, is niet van toepassing voor installaties die elektriciteit opwekken uit zonne-energie.
```

### flemish-energy-decree-2010 p-67f230aaeb9a8ccd6a5b87ac (cited by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
De certificaatgerechtigde van een expertisedossier meldt aan het VEKA onmiddellijk :
1° alle wijzigingen die ervoor kunnen zorgen dat niet langer voldaan wordt aan de voorwaarden voor de toekenning van groenestroomcertificaten, vermeld in de artikelen 6.1.3 en 6.1.4;
2° alle wijzigingen die een invloed kunnen hebben op het aantal toe te kennen groenestroomcertificaten, vermeld in artikel 6.1.8 tot en met 6.1.13, of die een invloed kunnen hebben op de bepaling van de minimumsteun voor de toe te kennen certificaten, vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° iedere wijziging met betrekking tot de natuurlijke of rechtspersoon waaraan de groenestroomcertificaten toegekend moeten worden, zoals vermeld in artikel 7.1.1.van het Energiedecreet van 8 mei 2009.
Bij wijzigingen als vermeld in het eerste lid, 1°, kan het VEKA haar beslissing als vermeld in artikel 6.1.2, § 2, herroepen. Vanaf de herroeping van haar beslissing worden geen groenestroomcertificaten meer toegekend voor de elektriciteit, opgewekt in de productie-installatie in kwestie.
Bij wijzigingen als vermeld in het eerste lid, 2°, kan het VEKA haar beslissing, vermeld in artikel 6.1.2, § 2, wijzigen.
Als het VEKA gegronde argumenten heeft om te oordelen dat geen groenestroomcertificaten meer mogen worden toegekend aan de certificaatgerechtigde, kan het VEKA haar oorspronkelijke beslissing wijzigen of herroepen, al dan niet met terugwerkende kracht tot het ogenblik waarop het recht op de toekenning van groenestroomcertificaten moet ophouden.
Als het VEKA vaststelt dat er meer of minder groenestroomcertificaten zijn toegekend dan waar de certificaatgerechtigde recht op had, dan kan het VEKA, na de certificaatgerechtigde gehoord te hebben, haar oorspronkelijke beslissing met terugwerkende kracht wijzigen, inclusief een rechtzetting van de toegekende groenestroomcertificaten doorvoeren.
De certificaatgerechtigde kan binnen twintig dagen na de dag van de ontvangst van de beslissing van het VEKA, met een aangetekende brief bij de minister een gemotiveerd beroep indienen tegen de beslissing van het VEKA.
De certificaatgerechtigde voor een productie-installatie met een elektrisch nominaal vermogen uit hernieuwbare energiebronnen van meer dan 1 MW, legt een nieuw keuringsverslag voor als vermeld in artikel 6.1.4, bij de melding van een wijziging als vermeld in het eerste lid, 2°.
Wijzigingen in standaarddossiers, zoals vermeld in het eerste lid, worden door de certificaatgerechtigde gemeld aan de beheerder van het net, bedoeld in artikel 6.1.2., § 4. Het tweede, derde en vierde lid zijn in dat geval van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-3e5e2bf23a491936487cd332 (context by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
De groenestroomcertificaten worden maandelijks toegekend voor de elektriciteit, geproduceerd in een productie-installatie waarvoor een aanvraag tot toekenning van groenestroomcertificaten werd goedgekeurd.
Het aantal groenestroomcertificaten dat maandelijks wordt toegekend aan een installatie, wordt berekend door het VEKA door de opgewekte elektriciteit uit hernieuwbare energiebronnen, uitgedrukt in MWh, te vermenigvuldigen met de voor die installatie vastgestelde bandingfactoren dit vervolgens op te tellen bij het eventuele overschot van de voorgaande maand. Het resultaat wordt naar beneden afgerond tot een geheel getal. Dit geheel getal is het aantal groenestroomcertificaten dat wordt toegekend. Het overschot, in MWh, bekomen door de afronding naar beneden van het resultaat van deze berekening tot een geheel aantal MWh, wordt overgedragen naar de volgende maand.
De eerste groenestroomcertificaten worden toegekend op basis van de elektriciteit die is geproduceerd vanaf de datum van het volledige keuringsverslag, vermeld in artikel 6.1.4. Aan installaties met een elektrisch nominaal vermogen uit hernieuwbare energiebronnen dat kleiner is of gelijk aan 200 kW, worden groenestroomcertificaten toegekend voor de elektriciteit die werd geproduceerd vanaf de datum van het verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, op voorwaarde dat de aanvraag, vermeld in artikel 6.1.2, wordt ontvangen binnen een jaar na de datum van het verslag. Als de aanvraag, vermeld in artikel 6.1.2., niet binnen die termijn wordt ontvangen, worden de groenestroomcertificaten toegekend voor de elektriciteit die werd geproduceerd vanaf de datum van de aanvraag tot toekenning van groenestroomcertificaten.
In afwijking van het vorige lid, worden, voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, de eerste groenestroomcertificaten toegekend op basis van de elektriciteit die is geproduceerd vanaf de meterstand vermeld in het volledige verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, behoudens voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, met een maximaal vermogen van de omvormer groter dan 10 kW, die hun eerste groenestroomcertificaten toegekend krijgen op basis van de elektriciteit die is geproduceerd vanaf de plaatsing van de productiemeter door de netbeheerder.
```

### flemish-energy-decree-2010 p-e9e1025af070038fe3c98c2c (context by lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd)

```text
Het energiehuis verstrekt leningen aan:
1° particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, voor werken aan de woning waarvan ze eigenaar zijn en die deze uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd, en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend, zelf bewonen als hoofdverblijfplaats;
2° particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, voor de financiering van werken aan de gemene delen van het gebouw waartoe hun woning, waarvan ze eigenaar zijn, behoort;
3° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor werken aan de woning waarvan ze eigenaar zijn en die deze verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
4° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor werken aan de woning waarvan ze eigenaar zijn en die deze verhuren conform de voorwaarden, vermeld in artikel 5.162/2 van het Besluit Vlaamse Codex Wonen van 2021;
5° particulieren, niet commerciële instellingen en coöperatieve vennootschappen voor de financiering van werken aan de gemene delen van het gebouw waartoe de verhuurde woning, vermeld in punt 3° en 4°, waarvan ze eigenaar zijn, behoort;
6° ...;
7° niet-commerciële instellingen en coöperatieve vennootschappen voor werken aan gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
8° de verenigingen van mede-eigenaars, voor werken aan de gemene delen van gebouwen waarvoor ze verantwoordelijk zijn.
Aan de leners, vermeld in het eerste lid, 1° en 2°, kan de lening alleen worden toegekend als ze voldoen aan de voorwaarden, vermeld in artikel 5.188 van het Besluit Vlaamse Codex Wonen van 2021.
Met behoud van toepassing van het eerste lid, kan de lening enkel aan een vereniging van mede-eigenaars, vermeld in het eerste lid, 8°, worden toegekend als deze als waarborg voor de lening een kredietverzekering heeft afgesloten.
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (cited by lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (context by lk-eaaef543-8fe8-4bbe-8522-4e51e16b22dd)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-392321e7d6a1387349e0ccac (context by lk-eed6af13-dd44-4343-9f89-0cfb637f06d0)

```text
§ 4. Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens :
1° de unieke identificatie en de contactgegevens van de premie-aanvrager;
2° een kopie van het ontvangstbewijs van de vergunningverlenende overheid;
3° het rekeningnummer waarop de premie wordt uitbetaald;
4° een verklaring op erewoord dat aan de voorwaarden, vermeld in paragraaf 2, is voldaan;
5° een kopie van de omgevingsvergunning voor stedenbouwkundige handelingen die voor dat dossier is verleend, waaruit blijkt dat voldaan is aan de voorwaarden, vermeld in § 2, 2° ;
6° een verklaring op eer dat men op basis van de federale btw-wetgeving voor dit bouwproject niet in aanmerking kan komen voor het btw-tarief lager dan 21% bij sloop en heropbouw en geen aanvraag daartoe ingediend heeft of zal indienen;
7° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 de startverklaring voor de op te richten woning of het op te richten appartementsgebouw, waaruit blijkt dat elke heropgerichte wooneenheid een E-peil van niet meer dan E24 zal halen;
8° het asbestinventarisattest, vermeld in hoofdstuk 3, afdeling 6 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, van het af te breken gebouw, of de conformiteitsverklaring van het sloopopvolgingsplan, vermeld in hoofdstuk 4, afdeling 4.3 van hetzelfde decreet, van het af te breken gebouw.
```

### flemish-energy-decree-2010 p-9125c5f996f99e1a7d9b42e0 (cited by lk-eed6af13-dd44-4343-9f89-0cfb637f06d0)

```text
§ 5. De vergunningverlenende overheden bezorgen maandelijks aan het VEKA elektronisch een lijst van de verleende en vernietigde omgevingsvergunningen voor stedenbouwkundige handelingen met als voorwerp de afbraak van een gebouw of gebouwen en de herbouw van woningen of appartementen die ermee gepaard gaat. De minister kan nadere regels vaststellen voor de wijze waarop die gegevens worden bezorgd.
Uit de verleende omgevingsvergunning blijkt dat zij zowel het aspect afbraak als het aspect herbouw van een woning of een appartementsgebouw bevat.
De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken. De minister kan nadere regels bepalen met betrekking tot de bewijsstukken die worden aanvaard.
```

### flemish-energy-decree-2010 p-e2732c95c51ef3bb9e5f7f41 (context by lk-eed6af13-dd44-4343-9f89-0cfb637f06d0, lk-f2920043-ee89-4f94-89af-c178dfe2187d)

```text
§ 6. Onverminderd de andere gevallen van verplichte terugvordering, wordt de premie door het VEKA teruggevorderd wanneer :
1° de voorwaarden die door of krachtens dit artikel van toepassing zijn, niet zijn nageleefd;
2° de omgevingsvergunning voor stedenbouwkundige handelingen die voor het bouwproject verleend is :
a) niet volledig wordt uitgevoerd binnen de termijnen, vermeld in artikel 99, § 1, eerste lid, 1° en 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
b) wordt vernietigd door de Deputatie, de Raad voor Vergunningsbetwistingen of de Raad van State, en de beslissing of het arrest kracht van gewijsde heeft;
c) voorafgaand aan de ingebruikname van het appartementsgebouw dat of de woning die heropgebouwd zal worden, wordt overgedragen aan een rechtspersoon;
3° de eigendom van de grond, het af te breken gebouw of het appartementsgebouw of de woning in de loop van het bouwproject wordt overgedragen aan een rechtspersoon of met een zakelijk recht wordt belast ten voordele van een rechtspersoon;
4° uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, blijkt dat niet aan de op het project van toepassing zijnde EPB-eisen is voldaan;
5° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, waaruit blijkt dat het E-peil meer dan E24 bedraagt.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (cited by lk-f2920043-ee89-4f94-89af-c178dfe2187d)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (context by lk-f2920043-ee89-4f94-89af-c178dfe2187d)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

### flemish-energy-decree-2010 p-a41a8213268cb83adc13ffbd (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 1. De steun voor een sectorfederatieovereenkomst wordt toegekend in de vorm van een subsidie. De subsidie wordt toegewezen via een call-systeem. De minister bepaalt per call het maximale steunbedrag waarvoor projecten geselecteerd kunnen worden. De subsidie bedraagt per sectorfederatieovereenkomst maximaal 100.000 euro op jaarbasis.
Een sectorfederatieovereenkomst heeft tot doel om de niet energie-intensieve ondernemingen die lid zijn van de niet-commerciële instelling, aan te zetten om investeringen voor de verbetering van de energie-efficiëntie uit te voeren die niet verplicht zijn door de regelgeving die van toepassing is op de leden van die niet-commerciële instelling. Hierbij kan onder andere ontzorging door de niet-commerciële instelling aangeboden worden aan haar leden om te voldoen aan de wettelijke verplichtingen, zoals bijvoorbeeld het opstellen van een energieaudit onderneming, of een energiebalans onderneming, en ook het ontzorgen van de uitvoering van de verplichte maatregelen, of no-regret maatregelen. Het doel is om door die ontzorging de leden ook aan te zetten om verder te gaan dan de verplichtingen en ook om de realisatie van niet-verplichte maatregelen te bewerkstelligen.
```

### flemish-energy-decree-2010 p-df8cbde6c67b63fa63f0f8b9 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten.
```

### flemish-energy-decree-2010 p-842b7e7a3df3776c9e4b351b (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 3. Een sectorfederatieovereenkomst heeft een duur van maximaal vier jaar.
```

### flemish-energy-decree-2010 p-cf445c85783899851a888001 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 2. De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%.
```

### flemish-energy-decree-2010 p-f9cec5b05ad8d6811aee022b (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1.
```

### flemish-energy-decree-2010 p-0e9325c44f942e1f53ae711a (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 4. De volledige looptijd van de energielening+ bedraagt maximaal twintig jaar.
De looptijd, vermeld in het eerste lid, bevat niet de opnameperiode van de energielening+ die niet langer kan duren dan 24 maanden. Deze opnameperiode kan op gemotiveerd verzoek van het energiehuis en mits voorafgaand schriftelijk akkoord van het energiehuis door de administrateur-generaal van het VEKA met maximaal zes maanden worden verlengd.
```

### flemish-energy-decree-2010 p-3e8c750b8a27bbf7adc7bf86 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij eigenaars, erfpachters of opstalhouders van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh per kalenderjaar vanaf het jaar 2021.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-50e8d67d7e72e0df5501297c (cited by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021. De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-b5457853cb10d734c92a84e6 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het platform waarbinnen de energieverbruiks- en productiegegevens en, waar beschikbaar, de fysische kenmerken van de installaties en gebouwen, van de gebouwen waarvan openbare besturen gebruiker zijn publiek beschikbaar is als open data, is de databank “Terra Patrimonium- en energiedatabank Vlaanderen” die wordt beheerd door het Vlaams Energiebedrijf.
```

### flemish-energy-decree-2010 p-66f868e1908a9c0c3965d05c (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
Bij nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte van meer dan 1000 m2, dient de bouwheer uiterlijk één maand na de indiening van de aanvraag voor een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen of na de melding een EPB-haalbaarheidsstudie in bij het VEKA.
Voor nieuw op te richten gebouwen met een totale bruikbare vloeroppervlakte kleiner dan 1000 m2 geldt de algemene haalbaarheidsstudie die voor het hele Vlaamse Gewest wordt opgesteld. De minister legt die algemene haalbaarheidsstudie vast.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (cited by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (cited by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-decree-2010 p-8e9d81d8ca86855053b497fa (cited by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
De bestaande, niet herbouwde delen van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed worden vrijgesteld van de volgende eisen, vermeld in artikel 9.1.15 :
1° het voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand, vermeld in bijlage VII die bij dit besluit is gevoegd, voor de gevelonderdelen die zichtbaar zijn vanaf de openbare weg;.
2° de luchttoevoereisen, vermeld in bijlage IX die bij dit besluit is gevoegd, in geval van residentiële gebouwen, en de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd, in geval van kantoor- en schoolgebouwen, gebouwen met een andere specifieke bestemming in de ruimten van woon-, kantoor- en schoolgebouwen en gebouwen met een andere specifieke bestemming waar alleen ramen die zichtbaar zijn vanaf de openbare weg, worden vervangen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die vastgesteld zijn in de inventaris van het bouwkundige erfgoed een vrijstelling van het S-peil.
```

### flemish-energy-decree-2010 p-ca8ed2c9cfb442a4f0c5532d (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
In afwijking van de waarden bij ontstentenis die voor een systeem van externe warmtelevering zijn geformuleerd, vermeld in artikel 9.1.10, 5°, 9.1.12/2, 9.1.12/3, en in punten 10.2.3.2, 10.3.3.4.2 van bijlage V, kan voor een EPB-eenheid die aangesloten is op een systeem van externe warmtelevering, gebruik gemaakt worden van waarden bepaald volgens door de minister vastgelegde regels.
In afwijking van het eerste lid en in afwijking van de waarden bij ontstentenis die voor een systeem van externe warmtelevering zijn geformuleerd, vermeld in artikel 9.1.10, 5°, 9.1.12/2, 9.1.12/3, en in punten 10.2.3.2, 10.3.3.4.2 van bijlage V, kan in het geval van gefaseerde uitbouw, voor één of meerdere EPB-eenheden die aangesloten zijn of worden op een systeem van externe warmtelevering, een afwijking worden aangevraagd om te worden beoordeeld met een detailberekening. Onder gefaseerde uitbouw wordt verstaan dat bepaalde delen van het systeem van externe warmtelevering pas gerealiseerd worden nadat de EPB-aangifte van de EPB-eenheid is ingediend, of desgevallend de eerste EPB-aangifte van de EPB-eenheden in de ontwikkeling, en uiterlijk binnen een termijn van drie jaar, die ingaat zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname, conform artikel 11.1.8, §1, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, van een EPB-eenheid die aangesloten is op het systeem van externe warmtelevering;
2° de beëindiging van de vergunnings- of meldingsplichtige werken of handelingen;
3° er is een periode van zes jaar verstreken na het verlenen van de omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding van de EPB-eenheid.
Met behoud van toepassing van het tweede lid worden bij de EPB-aangifte van elke EPB-eenheid waarop de afwijking van toepassing is, de volgende documenten voorgelegd :
1° een verwijzing naar het uniek nummer van de afwijking voor externe warmtelevering;
2° een contract van aansluiting met een clausule die de planning van aansluiting vastlegt binnen de uiterlijke termijn, vermeld in het tweede lid.
De minister kan nadere regels vastleggen voor de uitvoering en controle van deze maatregel.".
```

### flemish-energy-decree-2010 p-35a41aeef010376e9193425a (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
Voor EPW-eenheden in nieuw op te richten woongebouwen, bedraagt het S-peil, zoals berekend in overeenstemming met de bepalingen van bijlage XIII bij dit besluit, niet meer dan:
1° S31, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2018;
2° S28, als de melding gedaan is of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd is vanaf 1 januari 2022.
In afwijking van het eerste lid kan voor EPW-eenheden in nieuw op te richten woongebouwen waarvan het S-peil S29, S30 of S31 bedraagt, ook voldaan worden aan het S-peil als het E-peil niet meer bedraagt dan:
1° E25, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022 tot en met 31 december 2022;
2° E20, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
In beide gevallen, vermeld in het tweede lid, moeten de voorwaarden, vermeld in artikel 9.1.12/2, ook vervuld zijn. In het geval, vermeld in het tweede lid, 2°, moeten de voorwaarden, vermeld in artikel 9.1.12/4, tweede lid, ook vervuld zijn.
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (cited by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-6dacdbcb13c083f40cd39c3c (context by lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461)

```text
§2. Bij de ingrijpende energetische renovatie van kantoor- en schoolgebouwen gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015 :
1° het E-peil is niet hoger dan E90;
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 130 110 85 80
Kantoor 90 90 90 70
Onderwijs 90 90 90 65
Gezondheidszorg met verblijf 130 105 75 70
Gezondheidszorg zonder verblijf 130 110 90 75
Gezondheidszorg operatiezalen 105 80 60 60
Bijeenkomst hoge bezetting 130 100 75 75
Bijeenkomst lage bezetting 130 100 75 65
Bijeenkomst cafetaria/refter 120 100 75 65
Keuken 120 95 70 70
Handel 120 100 75 60
Sport: sporthal, sportzaal 115 85 60 60
Sport: fitness, dans 115 85 60 60
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context by lk-fdf047de-d842-4f20-89cb-af114da55468)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-decree-2010 p-e12647bdc7177f90a6d9ee10 (cited by lk-fdf047de-d842-4f20-89cb-af114da55468)

```text
De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening.
De verbouwlening wordt uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
In afwijking van het tweede lid kan in de gevallen beschreven in artikel 7.9.2/0/8, 2° en 5°, de verbouwlening pas worden uitbetaald als er bewijs wordt voorgelegd van specifieke opvragingen van financiering door de vereniging van mede-eigenaars. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
De leners van de verbouwlening gebruiken de premies, vermeld in artikel 6.4.1/1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en de tegemoetkomingen, die zijn berekend conform artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, rechtstreeks als vervroegde terugbetaling van die lening, voor de werken, vermeld in artikel 6.4.1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021. De lener vraagt in dat geval de premie zelf aan via het unieke loket, vermeld in artikel 12.6.1 van het Energiedecreet, en vermeldt hierbij dat zij voor dit onroerend goed een verbouwlening hebben lopen.
Indien de premies of tegemoetkomingen niet rechtstreeks worden aangewend als een vervroegde terugbetaling van de verbouwlening, zal het energiehuis deze premie of tegemoetkoming terugvorderen in overeenstemming met artikel 76, tweede lid, 2°, van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019. De administratieve, invorderings- en gerechtskosten die hiermee gepaard gaan zijn ten laste van de kredietnemer en worden door het energiehuis bij de kredietnemer ingevorderd.
```

### flemish-energy-decree-2010 p-865aea62023f1ea43f94911e (context by lk-fdf047de-d842-4f20-89cb-af114da55468)

```text
De particulieren, vermeld in artikel 7.9.2/0/8, 1°, die op moment van de toekenning van de verbouwlening de woning niet zelf bewonen als hoofdverblijfplaats, bewijzen uiterlijk binnen zesendertig maanden nadat hun de lening is toegekend, aan het energiehuis, dat ze de woning ondertussen zelf bewonen als hoofdverblijfplaats als vermeld in artikel 7.9.2/0/8, 1°.
Als de particulieren de woning, waarvoor een verbouwlening is toegekend, uiterlijk na de werken en in elk geval binnen zesendertig maanden nadat de verbouwlening is toegekend, niet zelf bewonen als hoofdverblijfplaats, past het energiehuis onmiddellijk op de verbouwlening een rentevoet toe die gelijk is aan de wettelijke rentevoet die van toepassing was op het moment dat de kredietovereenkomst is gesloten.
```

