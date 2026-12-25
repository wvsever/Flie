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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-d38e2623-953b-4500-bf39-7752ef58bf61

- inputSha256: `0f570d761ae8b915e0fcde02c6a04257a6ddef1b35017c7c2e1de24e59ab8b52`
- dependencyDigests: `{"lk-f7911266-c211-4ef2-b246-36f2bcba1472": "b877c6813bacee0055762eb02eed7386e881fc9e6d5e38309f31b06d5078f15f"}`
- passages: flemish-vlarema-2012/p-f8b55085cb1296314994b909 (context), flemish-vlarema-2012/p-9c4125a6f86801415c79de18 (cited), flemish-vlarema-2012/p-7385820d021f903d5d89085b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d38e2623-953b-4500-bf39-7752ef58bf61","kind":"obligation","title":"VLAREMA art. 5.5.4.5 (version from 1 September 2021): under subsection 5.5.4 (collection individually per waste producer, without mixing of several producers' business residual waste in one vehicle), a collector, dealer or broker that notices sorting errors during collection at the customer may refuse the waste and leave it at the waste producer; it draws up a non-conformity, informs the producer and notes each refusal in the register, except refusals concerning sole traders without legal personality","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-9c4125a6f86801415c79de18","versionId":"1431690","versionStart":"2021-09-01","quote":"Als een inzamelaar, afvalstoffenhandelaar of -makelaar tijdens de ophaling bij de klant sorteerfouten opmerkt, mag het afval geweigerd worden en blijven staan bij de afvalstoffenproducent."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-9c4125a6f86801415c79de18","versionId":"1431690","versionStart":"2021-09-01","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar maakt een non-conformiteit op conform artikel 5.5.4.2 en brengt de afvalstoffenproducent daarvan op de hoogte conform artikel 5.5.4.3."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-9c4125a6f86801415c79de18","versionId":"1431690","versionStart":"2021-09-01","quote":"Elke weigering, waarbij het afval niet wordt meegenomen, wordt genoteerd in het register, vermeld in artikel 5.5.4.2, met uitzondering van weigeringen die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid."}],"actor":{"text":"The collector, dealer or broker of business residual waste under subsection 5.5.4 (collection individually per waste producer, by the heading of the subsection); the waste producer keeps the refused waste.","evidenceIds":["e1"]},"action":{"text":"Where it notices sorting errors at the customer, may refuse the waste and leave it at the waste producer; it draws up a non-conformity under art. 5.5.4.2 and informs the producer under art. 5.5.4.3, and notes each refusal in which the waste is not taken along in the register.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Sorting errors noticed during collection at the customer.","evidenceIds":["e1"]},{"text":"The non-conformity is drawn up under art. 5.5.4.2 and the producer informed under art. 5.5.4.3.","evidenceIds":["e2"]}],"exceptions":[{"text":"Refusals concerning sole traders without legal personality are not noted in the register.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); the articles are shown in the versions named in the title, without an end date in the archive. Later amendments were not verified.","Section 5.5 does not apply in the cases of art. 5.5.1.1 (among others business residual waste comparable to household waste that is collected through the municipal channels and charged under art. 10 of the Materials Decree); not restated here.","The register is in lk-f7911266-c211-4ef2-b246-36f2bcba1472 and the notice by the next working day in lk-abe73fcf-c7f6-4544-bdef-a820e5bf0de0. A permitted processor accepting directly refuses at its site instead (lk-197725ac-abff-45a3-8d64-b9f34c5b531d).","For Flie: a site lead could record a refused container or a received non-conformity notice as an event on the site, for the office's follow-up; Flie does not record non-conformities for collectors.","LR5 improvement 2026-12-24: split from lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the rules of subsections 5.5.3, 5.5.4 and 5.5.5 with different actors and triggers, presented the check at the producer as the general rule and gave refusal as optional also for hazardous waste; this record states the refusal at the customer of art. 5.5.4.5.","Scope criterion from the heading of onderafdeling 5.5.4 in the archived consolidation (inserted by BVR 2 July 2021, art. 64, in force 27 August 2021): \"Regels voor de inzamelaars, afvalstoffenhandelaars en -makelaars van bedrijfsrestafval als de inzameling individueel per afvalstoffenproducent gebeurt, waarbij bedrijfsrestafval van meerdere afvalstoffenproducenten niet in één voertuig gemengd raakt\". Headings are not indexed as passages, so it is not cited as evidence.","LR5 improvement 2026-12-24: after final review claude-w25-rev-a, subsection 5.5.4 is described by its heading (collection individually per producer, no mixing in one vehicle) instead of 'the regime without a check at the producer'.","LR5 improvement 2026-12-24: after final review claude-w25-rev-a, the action no longer says the non-conformity is drawn up 'then', after a refusal: art. 5.5.4.5 does not make the non-conformity and the notice depend on a refusal; only the register note concerns each refusal in which the waste is not taken along.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3","evidenceIds":["e1"],"note":"Atomic successor (art. 5.5.4.5, refusal at the customer) of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f7911266-c211-4ef2-b246-36f2bcba1472","evidenceIds":["e2","e3"],"note":"Art. 5.5.4.5 requires a non-conformity under art. 5.5.4.2 and notes refusals in that register."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 5.5.4.5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d64b050a-80c8-47d3-8c44-27be80ee3059

- inputSha256: `129a3f5fe9cc3044c585d74aa81a2568bd70934cdd8c16cee3980710fdb63baf`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-bc6957d7fe149e803d4f172f (context), flemish-vlarema-2012/p-25671b7be07839f285fc56ea (cited), flemish-vlarema-2012/p-ceda38bcd8ed90aefee83e6c (context), flemish-vlarema-2012/p-39017511f6cc8f214b79f0c2 (cited), flemish-vlarema-2012/p-00482c222908afdeb000a103 (context), flemish-vlarema-2012/p-18ef7cddafbb3ac9a60fa488 (context), flemish-vlarema-2012/p-c05058fa02474c55fb9dea10 (cited), flemish-vlarema-2012/p-b792fa05eecb9531c7ce0340 (cited), flemish-vlarema-2012/p-8a417c9457cb8c098d3c15df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d64b050a-80c8-47d3-8c44-27be80ee3059","kind":"prohibition","title":"VLAREMA art. 4.5.2 §§ 1 and 3 (version from 23 July 2026) with art. 4.5.3 §§ 1-2 (version from 1 January 2020): incineration (R1, D10) and delivery for incineration are banned for waste collected separately for reuse or recycling, waste suitable for reuse or recycling, business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16, with exceptions for wood waste used in the wood-processing producer's own company, the woody fraction of sod and chopper material and reduced-levy recycling residues; the minister may grant individual reasoned derogations of at most five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"§ 1. Onverminderd artikel 6.11.1 van titel II van het VLAREM, zijn voor de volgende afvalstoffen de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", alsook de afvoer voor het toepassen van de verwerkingshandelingen \"R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking\" en \"D10 - verbranding op het land\", verboden:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"1° afvalstoffen die ter voorbereiding voor hergebruik of voor de recyclage ervan afzonderlijk zijn ingezameld;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"2° afvalstoffen die door hun aard of hun hoeveelheid of hun homogeniteit overeenkomstig de meest geschikte en beschikbare technieken in aanmerking komen voor hergebruik of recyclage, al dan niet na voorbehandeling of verdere uitsortering;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"4° bedrijfsrestafval dat niet conform afdeling 5.5 is beheerd;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-25671b7be07839f285fc56ea","versionId":"1546417","versionStart":"2026-07-23","quote":"6° gemengd bouw- en sloopafval dat niet conform onderafdeling 5.2.16 is beheerd."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-39017511f6cc8f214b79f0c2","versionId":"1546417","versionStart":"2026-07-23","quote":"1° onbehandeld houtafval dat in de houtverwerkende industrie wordt geproduceerd en dat door de producent in de eigen onderneming nuttig wordt toegepast als energiebron;\n2° de houtige fractie afkomstig van het behandelen van plagsel en choppermateriaal;\n3° recyclageresidu's waarvoor conform artikel 46, § 1, van het Materialendecreet een verlaagde heffing geldt voor het verbranden of meeverbranden ervan."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-c05058fa02474c55fb9dea10","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 1. De minister kan bij gemotiveerd besluit individuele afwijkingen toestaan van de verbodsbepalingen, vermeld in artikel 4.5.1, eerste lid, en artikel 4.5.2, § 1."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"§ 2. De afwijking wordt schriftelijk aan de OVAM aangevraagd door de exploitant van de stortplaats of verbrandingsinstallatie of, in geval van uitvoer van de afvalstoffen, door de afvalstoffenproducent, -makelaar of -handelaar."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De OVAM verleent binnen 45 kalenderdagen na de ontvangst van de volledig verklaarde aanvraag een advies aan de minister. De minister doet uitspraak over de afwijkingsaanvraag binnen negentig kalenderdagen na de indiening ervan."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-b792fa05eecb9531c7ce0340","versionId":"1375596","versionStart":"2020-01-01","quote":"De afwijkingen kunnen voor maximaal vijf jaar worden toegestaan."}],"actor":{"text":"Every holder of waste that has it incinerated or delivers it for incineration, including a contractor and its collector.","evidenceIds":["e1"]},"action":{"text":"Does not incinerate (R1, D10), or deliver for incineration, the listed waste.","evidenceIds":["e1"]},"conditions":[{"text":"Waste collected separately for preparation for reuse or recycling, and waste whose nature, quantity or homogeneity makes it suitable for reuse or recycling under the most suitable available techniques, possibly after pretreatment or further sorting.","evidenceIds":["e2","e3"]},{"text":"Business residual waste not managed under section 5.5 and mixed construction and demolition waste not managed under subsection 5.2.16.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not under the incineration ban (§ 3): untreated wood waste produced in the wood-processing industry and used as energy source by the producer in its own company, the woody fraction from treating sod and chopper material, and recycling residues with a reduced levy for incineration or co-incineration under art. 46, § 1, of the Materials Decree.","evidenceIds":["e6"]},{"text":"The minister may, by reasoned decision, grant individual derogations from the ban of art. 4.5.2, § 1 (art. 4.5.3, § 1), on a written application to OVAM by the operator of the incineration installation or, for export of the waste, by the waste producer, broker or dealer (art. 4.5.3, § 2).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Derogation procedure: OVAM advises the minister within 45 calendar days of receiving the application declared complete; the minister decides within ninety calendar days of its submission.","evidenceIds":["e9"]}],"quantities":[{"text":"A derogation is granted for at most five years.","evidenceIds":["e10"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 4.5.1 and 4.5.2 are shown in their versions 'vanaf 2026-07-23' and art. 4.5.3 in its version from 1 January 2020 (Codex version 1375596), each without an end date in the archive.","The ban applies without prejudice to art. 6.11.1 of VLAREM II (open burning); see lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad. Waste under this ban also falls under the landfill ban of art. 4.5.1, 1°; see lk-51b9487c-8e51-45df-8d3a-f8450e1b2de2.","Only the items relevant to a construction company are listed: art. 4.5.2, § 1, 3° (household residual waste not collected under art. 4.3.1 or 5.1.4) and 5° (unsorted bulky waste) and § 2 (molten animal fats from category 3 material, with its own application procedure in art. 4.5.3, § 3) are not restated. The ministerial decision is sent within fourteen calendar days and derogations granted are published in the Belgian Official Gazette and on OVAM's website (art. 4.5.3, § 2); OVAM sets the form of the application, whose contents the article lists.","Who is the addressee of the ban in a chain (producer, collector or processor) is not specified by the article.","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-24: split from lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the incineration and landfill bans and gave the art. 4.5.3 derogation route only for landfill; this record states the incineration ban of art. 4.5.2 with its § 3 exceptions and the individual ministerial derogation of art. 4.5.3, §§ 1-2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c93db48-5fe4-40b6-ba36-38dc661e3d55","evidenceIds":["e1","e6"],"note":"Atomic successor (art. 4.5.2, incineration ban) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 4.5.2, the latest version start among the quoted passages. The derogation procedure in art. 4.5.3 is quoted from its version from 1 January 2020. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef

- inputSha256: `fe59d444ec6bcac9e82cdbe9e027be9fe10556e9b00e304207570e5a395a1a61`
- dependencyDigests: `{"lk-98967093-2fbd-482e-8a41-02c99d9e0050": "d525ef2694012df2f0c07dbf314c46ca298372a195a25411b718c5609227ace5"}`
- passages: flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (context), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (cited), flemish-vlarema-2012/p-5e18ce4fe9471b877a7668d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef","kind":"obligation","title":"VLAREMA art. 6.1.2.3 (version from 5 March 2018): a carrier of waste registers electronically with OVAM through OVAM's registration web counter on its website; OVAM notifies correct registration through a notification in that web counter, and as long as the applicant has received no electronic notification the application is deemed not submitted; the registration is valid for ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-867f74acdd7bc689d2ffdc24","versionId":"1333900","versionStart":"2018-03-05","quote":"De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.\nDe OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.\nDe registratie geldt voor een periode van tien jaar."}],"actor":{"text":"The carrier of waste that applies for registration; OVAM, which notifies correct registration.","evidenceIds":["e1"]},"action":{"text":"Registers electronically with OVAM through the registration web counter on its website.","evidenceIds":["e1"]},"conditions":[{"text":"As long as the applicant receives no electronic notification of correct registration from OVAM, the application is deemed not submitted.","evidenceIds":["e1"]}],"timing":[{"text":"The registration is valid for ten years.","evidenceIds":["e1"]}],"quantities":[{"text":"Ten years.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.3 is shown in a single version (Codex version 1333900, from 5 March 2018) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified.","The registration duty is in art. 6.1.2.1 § 1 (lk-98967093-2fbd-482e-8a41-02c99d9e0050); the content of the application is in lk-f9548b46-8728-4e57-b10b-7018ad8dfc00. Renewal after ten years is not regulated in this article.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the electronic procedure, the deemed non-submission and the ten-year validity (art. 6.1.2.3).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1.2.3 (electronic registration, deemed non-submission, ten-year validity)."},{"type":"DEPENDS_ON","target":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","evidenceIds":["e1"],"note":"The procedure and validity apply to the carrier registration required by art. 6.1.2.1 § 1, stated in lk-98967093."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-03-05","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 6.1.2.3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc842b32-fd3e-4308-b671-1444d5b69e64

- inputSha256: `df2bc23f8f204521754f3dbf338de6377d2a401b217236e22b4c5cb37523f8ae`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-95dce2c497d24ac81a6416f9 (context), flemish-vlarema-2012/p-bd6903efacd8a7d94611490d (cited), flemish-vlarema-2012/p-483a7feb88a9f61dad92e702 (context), flemish-vlarema-2012/p-0356f74ee647624047d716e0 (context), flemish-vlarema-2012/p-77b86ac4a5256143eb42db1e (cited), flemish-vlarema-2012/p-1e5fa9937a4ce347a11bc178 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc842b32-fd3e-4308-b671-1444d5b69e64","kind":"prohibition","title":"VLAREMA art. 4.6.1 (version from 27 August 2021) with art. 1.2.1 § 2, 77°/2 (version from 23 July 2026): fly-tipping (sluikstorten), that is deliberately evading the household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-bd6903efacd8a7d94611490d","versionId":"1431636","versionStart":"2021-08-27","quote":"Het is verboden om te sluikstorten."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-77b86ac4a5256143eb42db1e","versionId":"1546414","versionStart":"2026-07-23","quote":"77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;"}],"actor":{"text":"Anyone; for Flie, the company and its workers on sites and on the road.","evidenceIds":["e1"]},"action":{"text":"Must not dump waste illegally (sluikstorten).","evidenceIds":["e1"]},"conditions":[{"text":"'Sluikstorten' is deliberately evading the household or business waste collection by leaving or dumping waste at non-regulatory places or times or in the wrong containers.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 4.6.1 is shown in a single version (Codex version 1431636, from 27 August 2021, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. The definition is quoted from art. 1.2.1 in its version from 23 July 2026 (Codex version 1546414).","The separate ban on creating litter (art. 4.6.2) is in lk-3c832af6-c6b5-44f2-9569-ebdc49b9eabc.","Sanctions were not examined. The archived Omgevingshandhavingsbesluit of 23 May 2025 names arts. 4.6.1 and 4.6.2 among the rules for which the remediation authorities of art. 16.1.3 § 1, first paragraph, 2° to 4°, DABM are competent (its annex on the competences of the remediation authorities, art. 1, 7°, texts from 1 April 2026 and 11 December 2026); that text was not turned into a claim here.","Product use: at most a reminder in site or waste guidance; Flie must not monitor workers to detect such behaviour.","LR5 improvement 2026-12-24: split from lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde, which joined two separate prohibitions of two articles with different definitions (the fly-tipping definition requires deliberate evasion of collection, the litter definition has no intent element), as found by a blind Opus review (claude-w25-rev-a, MAJOR) and noted by another (claude-w25-rev-b, MINOR); this record states the fly-tipping ban of art. 4.6.1.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65e84a79-e0e6-4a6c-b9f1-71f8e0f72cde","evidenceIds":["e1","e2"],"note":"Atomic successor (art. 4.6.1, fly-tipping ban) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 1.2.1, from which the definition of fly-tipping is quoted: the latest version start among the quoted passages. Art. 4.6.1 is quoted from its version from 27 August 2021, so the rule itself probably applied earlier; the earlier text of the definition is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df45988d-de70-4dbf-a08b-545769de3fa3

- inputSha256: `b88ec135d622657311794583e7e7750ec018fccdc8217e1b7cee9cec0bfa15c3`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-d20245a7032a40666e3a4b65 (context), flemish-vlarema-2012/p-5d36d7d7d0e10300824aebc2 (cited), flemish-vlarema-2012/p-65935d2c3645ac4327a4c323 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df45988d-de70-4dbf-a08b-545769de3fa3","kind":"obligation","title":"VLAREMA art. 4.3.5 § 3, third paragraph, 5° and 6° (version from 8 April 2024): the ministerial standard procedure for the traceability system of a recognised demolition management organisation includes a control system that traces the transport of demolition material from origin to controlled processing, with at least the compulsory mention of the presence of a processing permit in the identification forms for transport of demolition material and in the acceptance register, and provides for the destination of the material to send the organisation a receipt confirmation of the quantity of demolition material delivered","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"De voorwaarden waaraan een traceerbaarheidssysteem moet voldoen, worden opgenomen in een standaardprocedure die wordt vastgesteld door de minister, op voorstel van OVAM."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-5d36d7d7d0e10300824aebc2","versionId":"1499355","versionStart":"2024-04-08","quote":"6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;"}],"actor":{"text":"The minister, who sets the standard procedure on OVAM's proposal; the items concern those who fill in identification forms and acceptance registers and the destination of the demolition material.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The standard procedure includes the transport control system and the receipt confirmation by the destination.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The control system makes it possible to trace transport from origin to controlled processing and contains at least the compulsory mention of whether a processing permit is present in the identification forms for transport of demolition material and in the acceptance register.","evidenceIds":["e2"]},{"text":"The destination of the material sends a receipt confirmation of the quantity of demolition material delivered to the recognised organisation.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.5 is shown in its version 'vanaf 2024-04-08'. The listed items are content requirements for the ministerial standard procedure, which was not read; the procedure itself may set details.","These are contents the standard procedure must lay down, not duties the article itself imposes on a named actor; the standard procedure was not read. Other contents of the standard procedure are not restated: 3° (when a control report by an expert is required) and 4° (the processing permit within five working days, held in lk-273488b2-e463-4484-85b6-daf04dc5887d). The demolition certificate is in lk-603d6b11-2227-4e87-a454-747a986b4232 and the plan conformity declaration in lk-06b7c1d9-6ede-4310-8c4f-ab7848f6419f.","For Flie: a site record could keep, as the company's own entries, the identification forms and receipt confirmations it receives; Flie must not decide that traceability is complete.","LR5 improvement 2026-12-24: split from lk-60643400-7e62-4f74-84bf-e408f16e89f6, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the demolition-certificate duty with distinct contents of the ministerial standard procedure, claimed the five-day processing permit without evidence and stated items 5° and 6° as direct duties; this record states the transport control system and receipt confirmation of § 3, 5° and 6°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-60643400-7e62-4f74-84bf-e408f16e89f6","evidenceIds":["e2","e3"],"note":"Atomic successor (art. 4.3.5 § 3, 5° and 6°, transport control and receipt confirmation) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 4.3.5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7911266-c211-4ef2-b246-36f2bcba1472

- inputSha256: `b877c6813bacee0055762eb02eed7386e881fc9e6d5e38309f31b06d5078f15f`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-f74ac3fa10fe68fa7a898b7d (context), flemish-vlarema-2012/p-926a3ee84e32955fd3f9e56c (cited), flemish-vlarema-2012/p-46b672e302a16e7e2c2770cb (cited), flemish-vlarema-2012/p-f486e231faa8f3a68ee0e09b (context), flemish-vlarema-2012/p-b64f24340b271064fe43e691 (cited), flemish-vlarema-2012/p-f8b55085cb1296314994b909 (context), flemish-vlarema-2012/p-02e9ea97f5d2d17760d511ca (context), flemish-vlarema-2012/p-9c4125a6f86801415c79de18 (context), flemish-vlarema-2012/p-7385820d021f903d5d89085b (cited), flemish-vlarema-2012/p-2bb47cb7147d59dea3836b96 (cited), flemish-vlarema-2012/p-c6da8c91f95933fd5e8979b9 (cited), flemish-vlarema-2012/p-706f1c7dd0963abfbdf2aafe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7911266-c211-4ef2-b246-36f2bcba1472","kind":"obligation","title":"VLAREMA subsection 5.5.4 (art. 5.5.4.1 and 5.5.4.3/1 in versions from 8 April 2024, arts. 5.5.4.2 and 5.5.4.6 from 1 September 2021) with arts. 5.5.5.1 and 5.5.6.1: where business residual waste is collected individually per waste producer, without the waste of several producers becoming mixed in one vehicle (heading of subsection 5.5.4), and also where waste falls under subsection 5.5.3 but the acceptance choice under art. 5.5.3.7 is not clear, where waste sent to incineration together was collected in different ways and can fall under different subsections, and for a permitted processor accepting directly from the first waste producer, the business residual waste of each first waste producer is tipped at a permitted location and there thoroughly checked for waste under the sorting duty; each observed sorting error or non-transparent bag is a non-conformity recorded in a non-conformity register kept on an electronic medium (date, producer's name and enterprise number, establishment number or collection address, description; sole traders without legal personality excluded), updated every working day and kept at least five years; in OVAM's optional central register the data are erased after 18 months","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-926a3ee84e32955fd3f9e56c","versionId":"1499465","versionStart":"2024-04-08","quote":"Het bedrijfsafval van elke eerste afvalstoffenproducent wordt uitgekipt op een daartoe vergunde locatie. Daar gebeurt een grondige visuele controle op de sorteerplicht."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-926a3ee84e32955fd3f9e56c","versionId":"1499465","versionStart":"2024-04-08","quote":"Tijdens de controle hoeven gesloten zakken niet te worden geopend."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin volgende elementen worden beschreven:"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"1° de datum van de non-conformiteit;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM en waarin overtreders in kaart worden gebracht."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-46b672e302a16e7e2c2770cb","versionId":"1499466","versionStart":"2024-04-08","quote":"Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-7385820d021f903d5d89085b","versionId":"1431691","versionStart":"2021-09-01","quote":"Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het register worden minstens vijf jaar bijgehouden."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, toont aan of het door hem naar verbranding afgevoerde of verbrande bedrijfsrestafval valt onder de regels van onderafdeling 5.5.3, 5.5.4 of 5.5.5."},{"id":"e13","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4."},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-2bb47cb7147d59dea3836b96","versionId":"1431699","versionStart":"2021-08-27","quote":"De vergunde verwerker die rechtstreeks bedrijfsrestafval aanvaardt van een eerste afvalstoffenproducent zonder tussenkomst van een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, leeft de bepalingen van onderafdeling 5.5.4 na."},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-926a3ee84e32955fd3f9e56c","versionId":"1499465","versionStart":"2024-04-08","quote":"Als de zak doorzichtig is of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd volgens een visuele controle en voor zover dat mogelijk is zonder de zak te openen."},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het register."},{"id":"e18","sourceId":"flemish-vlarema-2012","passageId":"p-b64f24340b271064fe43e691","versionId":"1431687","versionStart":"2021-09-01","quote":"De OVAM voorziet in een standaardformaat voor het register en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht."}],"actor":{"text":"The collector, dealer or broker of business residual waste whose collection falls under subsection 5.5.4 (collection individually per waste producer, without mixing of several producers' business residual waste in one vehicle, by the heading of the subsection) or to which art. 5.5.6.1 applies subsection 5.5.4, and the permitted processor that accepts business residual waste directly from the first waste producer (art. 5.5.5.1, first paragraph).","evidenceIds":["e12","e15"]},"action":{"text":"Has the waste of each first waste producer tipped at a permitted location for a thorough visual check, and records each sorting error as a non-conformity in a non-conformity register.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Subsection 5.5.4 governs collection individually per waste producer, where the business residual waste of several producers is not mixed in one vehicle (heading of the subsection; see limitations). The collector, dealer or broker must show whether the waste falls under subsection 5.5.3, 5.5.4 or 5.5.5; subsection 5.5.4 also applies where the waste falls under subsection 5.5.3 but the acceptance choice under art. 5.5.3.7 is not clear, and exclusively where business residual waste sent to incineration together was collected in different ways and can fall under different subsections (art. 5.5.6.1).","evidenceIds":["e12","e13","e14"]},{"text":"Closed bags need not be opened during the check; where a bag is transparent or waste protrudes from it, the visible material is checked visually as far as possible without opening the bag.","evidenceIds":["e2","e16"]},{"text":"A non-transparent waste bag (prohibited by art. 5.3.13.2) is treated as a non-conformity in the same way as observed waste under the sorting duty.","evidenceIds":["e10"]},{"text":"Each non-conformity records the date, the producer's name and enterprise number, its establishment number or collection address, and a clear description with at least the waste observed that falls under the sorting duty. Instead of its own register, the collector may keep its non-conformities in a central register managed by OVAM. The register is kept on an electronic medium for easy exchange of register data between OVAM, the supervisors and its holder; OVAM provides a standard format on its website, and the use of that template is compulsory for the exchange.","evidenceIds":["e4","e5","e6","e7","e8","e17","e18"]}],"exceptions":[{"text":"Non-conformities concerning sole traders without legal personality are not kept in the register.","evidenceIds":["e3"]}],"timing":[{"text":"The register is updated at least every working day and its data are kept for at least five years; the data in OVAM's central register are erased after 18 months.","evidenceIds":["e11","e9"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); the articles are shown in the versions named in the title, without an end date in the archive. Later amendments were not verified.","Section 5.5 does not apply in the cases of art. 5.5.1.1 (among others business residual waste comparable to household waste that is collected through the municipal channels and charged under art. 10 of the Materials Decree); not restated here.","The result requirements of art. 5.5.4.4 (maximum pieces and volumes per 10 m3 of business residual waste sent to incineration) are not restated. The notice to the producer by the next working day is in lk-abe73fcf-c7f6-4544-bdef-a820e5bf0de0, refusal at the customer under this regime in lk-d38e2623-953b-4500-bf39-7752ef58bf61 and the processor's refusal at its site in lk-197725ac-abff-45a3-8d64-b9f34c5b531d; the check before loading under subsection 5.5.3 (round collection at several producers with one vehicle) is in lk-fce8ee9a-2183-40f1-987d-baacb275bedd.","The non-conformity register is a collector-side record; it contains producer identification (enterprise data, not personal data of workers).","For Flie: a site lead could record a refused container or a received non-conformity notice as an event on the site, for the office's follow-up; Flie does not record non-conformities for collectors.","LR5 improvement 2026-12-24: split from lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the rules of subsections 5.5.3, 5.5.4 and 5.5.5 with different actors and triggers, presented the check at the producer as the general rule and gave refusal as optional also for hazardous waste; this record states the check and the register under subsection 5.5.4.","Scope criterion from the heading of onderafdeling 5.5.4 in the archived consolidation (inserted by BVR 2 July 2021, art. 64, in force 27 August 2021): \"Regels voor de inzamelaars, afvalstoffenhandelaars en -makelaars van bedrijfsrestafval als de inzameling individueel per afvalstoffenproducent gebeurt, waarbij bedrijfsrestafval van meerdere afvalstoffenproducenten niet in één voertuig gemengd raakt\". Headings are not indexed as passages, so it is not cited as evidence.","LR5 improvement 2026-12-24: after final reviews claude-w25-rev-a and -b, the primary scope of subsection 5.5.4 is stated by its heading (collection individually per producer, no mixing in one vehicle) instead of the label 'regime without a check at the producer', the art. 5.5.6.1 fallback is limited to an unclear acceptance choice under art. 5.5.3.7 for waste under subsection 5.5.3, and the bag-visibility rule of art. 5.5.4.1 and the electronic standard-format register of art. 5.5.4.2, second paragraph, are added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3","evidenceIds":["e3"],"note":"Atomic successor (subsection 5.5.4, visual check after tipping and register) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e1","e2","e10","e16"],"note":"Start of the archived Codex Vlaanderen versions of VLAREMA arts. 5.5.4.1 and 5.5.4.3/1, the latest version start among the quoted passages. The other quoted articles of section 5.5 date from 27 August and 1 September 2021. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9548b46-8728-4e57-b10b-7018ad8dfc00

- inputSha256: `adf6447f2a46f57bcc3e0537f4c8160930a3d2a14cc60674ab8343b2430e7270`
- dependencyDigests: `{"lk-98967093-2fbd-482e-8a41-02c99d9e0050": "d525ef2694012df2f0c07dbf314c46ca298372a195a25411b718c5609227ace5"}`
- passages: flemish-vlarema-2012/p-aeeb06b1a4b0111849e023c3 (context), flemish-vlarema-2012/p-cc71289d54a6887fa5d70a19 (cited), flemish-vlarema-2012/p-867f74acdd7bc689d2ffdc24 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9548b46-8728-4e57-b10b-7018ad8dfc00","kind":"obligation","title":"VLAREMA art. 6.1.2.2 (version from 5 March 2018): an application for registration as carrier of waste must contain administrative data (name, street and number, postcode and municipality, country, telephone number, fax number, contact person, e-mail address, the enterprise number for Belgian companies and the VAT number for foreign companies) and a declaration that the applicant will transport on behalf of others, that the information it gives is complete and correct and that it takes note of the transport conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-cc71289d54a6887fa5d70a19","versionId":"1333899","versionStart":"2018-03-05","quote":"De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :\n1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;\n2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden."}],"actor":{"text":"The applicant for registration as carrier of waste.","evidenceIds":["e1"]},"action":{"text":"Includes the listed administrative data and the declaration in the application.","evidenceIds":["e1"]},"conditions":[{"text":"Administrative data: name, street and number, postcode and municipality, country, telephone number, fax number, contact person, e-mail address, the enterprise number for Belgian companies and the VAT number for foreign companies. Declaration: the applicant will transport on behalf of others (in opdracht), the information given is complete and correct, and it takes note of the transport conditions.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…); art. 6.1.2.2 is shown in a single version (Codex version 1333899, from 5 March 2018) with no end date; the consolidation lists no future version of it, and the archived VLAREMA amending decree of 5 June 2026 does not amend subsection 6.1.2. Amendments after the archive date were not verified.","The registration to which the application leads is required by art. 6.1.2.1 § 1 (lk-98967093-2fbd-482e-8a41-02c99d9e0050); the electronic procedure and validity are in lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef. The 'transport conditions' the applicant takes note of are not specified in this article.","Flie may store a carrier's registration number and expiry as the company's own data; it cannot confirm a registration with OVAM.","LR5 improvement 2026-12-24: split from the compound record lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a, which two Opus initial reviews (claude-w25-rev-a and -b, package lp-5bd9dad0b4a14ad01db49aaa) found joined separate rules of arts. 6.1.2.1 to 6.1.2.3 with different actors and triggers; the registration duty itself, the transit exception, the carrier definition and the proof duty of a deemed-registered carrier are already stated in lk-98967093-2fbd-482e-8a41-02c99d9e0050 and are not restated. Quotations re-checked against the archived text. This record states the content of the application (art. 6.1.2.2).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2ce894b0-b9be-4117-9ff5-4d2bf168573a","evidenceIds":["e1"],"note":"Atomic successor: art. 6.1.2.2 (content of the application for carrier registration)."},{"type":"DEPENDS_ON","target":"lk-98967093-2fbd-482e-8a41-02c99d9e0050","evidenceIds":["e1"],"note":"The application content applies to the carrier registration required by art. 6.1.2.1 § 1, stated in lk-98967093."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-03-05","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREMA art. 6.1.2.2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fce8ee9a-2183-40f1-987d-baacb275bedd

- inputSha256: `79867a26790c60681710a8ad0206a370a0fc07faeb92fff1b0c9eb4f70de54ee`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-5c62fef5512df8eed5efd084 (context), flemish-vlarema-2012/p-2066c36fb08e4da78d182688 (cited), flemish-vlarema-2012/p-56807515f260a3ab92c9b1ea (cited), flemish-vlarema-2012/p-f74ac3fa10fe68fa7a898b7d (cited), flemish-vlarema-2012/p-926a3ee84e32955fd3f9e56c (context), flemish-vlarema-2012/p-17213489d33d9f37626cffc1 (context), flemish-vlarema-2012/p-90eeb527fd467758cc27710e (cited), flemish-vlarema-2012/p-20bf80a7d81f9007a355e5a7 (context), flemish-vlarema-2012/p-a703fb544549d68b3ca06928 (context), flemish-vlarema-2012/p-f486e231faa8f3a68ee0e09b (cited), flemish-vlarema-2012/p-b64f24340b271064fe43e691 (context), flemish-vlarema-2012/p-2bb47cb7147d59dea3836b96 (context), flemish-vlarema-2012/p-c6da8c91f95933fd5e8979b9 (cited), flemish-vlarema-2012/p-706f1c7dd0963abfbdf2aafe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fce8ee9a-2183-40f1-987d-baacb275bedd","kind":"obligation","title":"VLAREMA subsection 5.5.3 (arts. 5.5.3.1, 5.5.3.2 and 5.5.3.5/1 in versions from 8 April 2024, arts. 5.5.3.4 and 5.5.3.9 from 1 September 2021): where business residual waste is collected at several waste producers in one round with one vehicle in which it becomes mixed (heading of subsection 5.5.3), the collector, dealer or broker checks each container (opening the lid of a lidded container) for waste under the sorting duty when collecting at the first waste producer before loading (or during emptying with an OVAM-approved camera system), records observed sorting errors or a non-transparent bag as one non-conformity per producer and collection in a non-conformity register kept on an electronic medium (date, producer's name and enterprise number, establishment number or collection address, description; sole traders without legal personality excluded), updates the register every working day and keeps its data at least five years; in OVAM's optional central register the data are erased after 18 months","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-2066c36fb08e4da78d182688","versionId":"1499462","versionStart":"2024-04-08","quote":"Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-2066c36fb08e4da78d182688","versionId":"1499462","versionStart":"2024-04-08","quote":"In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-56807515f260a3ab92c9b1ea","versionId":"1499463","versionStart":"2024-04-08","quote":"De visuele controle gebeurt door minstens een inspectie van de afvalstoffen die aan de oppervlakte van het recipiënt zichtbaar zijn."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-56807515f260a3ab92c9b1ea","versionId":"1499463","versionStart":"2024-04-08","quote":"Gesloten zakken hoeven niet te worden geopend."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-f74ac3fa10fe68fa7a898b7d","versionId":"1499464","versionStart":"2024-04-08","quote":"Als bij één afvalstoffenproducent tijdens dezelfde ophaling het bedrijfsrestafval uit verschillende recipiënten wordt meegenomen, gebeurt de visuele controle bij elke recipiënt. Als in meerdere recipiënten afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er maar één non-conformiteit opgemaakt."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f74ac3fa10fe68fa7a898b7d","versionId":"1499464","versionStart":"2024-04-08","quote":"Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin de volgende elementen worden beschreven:"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"1° de datum van de non-conformiteit;"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;"},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM, waarin overtreders in kaart worden gebracht."},{"id":"e13","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden."},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-f486e231faa8f3a68ee0e09b","versionId":"1431685","versionStart":"2021-09-01","quote":"Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het non-conformiteitenregister worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, toont aan of het door hem naar verbranding afgevoerde of verbrande bedrijfsrestafval valt onder de regels van onderafdeling 5.5.3, 5.5.4 of 5.5.5."},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4."},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4."},{"id":"e18","sourceId":"flemish-vlarema-2012","passageId":"p-56807515f260a3ab92c9b1ea","versionId":"1499463","versionStart":"2024-04-08","quote":"Als de inzameling gebeurt door middel van containers met deksel, wordt het deksel van de container geopend om de controle uit te voeren."},{"id":"e19","sourceId":"flemish-vlarema-2012","passageId":"p-56807515f260a3ab92c9b1ea","versionId":"1499463","versionStart":"2024-04-08","quote":"Als de zak doorzichtig is, of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd voor zover dat mogelijk is zonder de zak te openen."},{"id":"e20","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het non-conformiteitenregister."},{"id":"e21","sourceId":"flemish-vlarema-2012","passageId":"p-90eeb527fd467758cc27710e","versionId":"1431680","versionStart":"2021-09-01","quote":"De OVAM voorziet in een standaardformaat voor het non-conformiteitenregister en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht."}],"actor":{"text":"The collector, dealer or broker of business residual waste whose collection falls under subsection 5.5.3: collection at several waste producers in one round with one vehicle, in which their business residual waste becomes mixed (heading of the subsection).","evidenceIds":["e1","e15"]},"action":{"text":"Visually checks the business residual waste for waste under the sorting duty at collection, before loading, and records each sorting error as a non-conformity in a non-conformity register.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Subsection 5.5.3 governs collection at several waste producers in one round with one vehicle in which their business residual waste becomes mixed (heading of the subsection; see limitations). The collector, dealer or broker must show whether the business residual waste it sends to incineration falls under subsection 5.5.3, 5.5.4 or 5.5.5 (art. 5.5.6.1). For waste under subsection 5.5.3 the acceptance choice under art. 5.5.3.7 must be clear; if there is no clarity, the rules of subsection 5.5.4 apply. Where business residual waste sent to incineration together was collected in different ways and can fall under different subsections, exclusively the rules of subsection 5.5.4 apply.","evidenceIds":["e15","e16","e17"]},{"text":"The check covers at least the waste visible at the surface of the container; the lid of a lidded container is opened for the check. Closed bags need not be opened; where a bag is transparent or waste protrudes from it, the visible material is checked as far as possible without opening the bag. Where several containers are collected from one producer in the same collection, each is checked, but only one non-conformity is drawn up.","evidenceIds":["e3","e18","e4","e19","e5"]},{"text":"A non-transparent waste bag (prohibited by art. 5.3.13.2) is treated as a non-conformity in the same way as observed waste under the sorting duty.","evidenceIds":["e6"]},{"text":"Each non-conformity records the date, the producer's name and enterprise number, its establishment number or collection address, and a clear description with at least the waste observed that falls under the sorting duty. Instead of its own register, the collector may keep its non-conformities in a central register managed by OVAM. The register is kept on an electronic medium for easy exchange of register data between OVAM, the supervisors and its holder; OVAM provides a standard format on its website, and the use of that template is compulsory for the exchange.","evidenceIds":["e8","e9","e10","e11","e12","e20","e21"]}],"exceptions":[{"text":"By derogation from the check before loading, the check may take place during emptying of the containers into the vehicle if the waste is recognised by a camera system that demonstrably performs better; the system must be approved by OVAM before use.","evidenceIds":["e2"]},{"text":"Non-conformities concerning sole traders without legal personality are not kept in the register.","evidenceIds":["e7"]}],"timing":[{"text":"The register is updated at least every working day and its data are kept for at least five years; only the data in OVAM's central register are erased after 18 months.","evidenceIds":["e14","e13"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); the articles are shown in the versions named in the title, without an end date in the archive. Later amendments were not verified.","Section 5.5 does not apply in the cases of art. 5.5.1.1 (among others business residual waste comparable to household waste that is collected through the municipal channels and charged under art. 10 of the Materials Decree); not restated here.","The notice to the producer by the next working day is in lk-abe73fcf-c7f6-4544-bdef-a820e5bf0de0; what happens to a container with a sorting error (refusal, central registration or post-sorting) is in lk-c7425d13-bb26-40c6-8c1d-a6e7edc31b38; the rules for collection individually per waste producer (subsection 5.5.4) are in lk-f7911266-c211-4ef2-b246-36f2bcba1472. The ban on non-transparent bags itself (art. 5.3.13.2) is lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2, a successor of the split record lk-16b4eac0-d906-4943-bedf-1ff5b7e1555d.","The non-conformity register is a collector-side record; it contains producer identification (enterprise data, not personal data of workers).","For Flie: a site lead could record a refused container or a received non-conformity notice as an event on the site, for the office's follow-up; Flie does not record non-conformities for collectors.","LR5 improvement 2026-12-24: split from lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3, which two blind Opus reviews (claude-w25-rev-a and -b) found joined the rules of subsections 5.5.3, 5.5.4 and 5.5.5 with different actors and triggers, presented the check at the producer as the general rule and gave refusal as optional also for hazardous waste; this record states the check and the register under subsection 5.5.3.","Scope criterion from the heading of onderafdeling 5.5.3 in the archived consolidation (inserted by BVR 2 July 2021, art. 64, in force 27 August 2021): \"Regels voor de inzamelaars, afvalstoffenhandelaars en -makelaars van bedrijfsrestafval als de inzameling bij meerdere afvalstoffenproducenten in één ronde met één voertuig gebeurt, waarbij het bedrijfsrestafval van die afvalstoffenproducenten in dat voertuig gemengd raakt\". Headings are not indexed as passages, so it is not cited as evidence.","LR5 improvement 2026-12-24: after final reviews claude-w25-rev-a and -b, the scope of subsection 5.5.3 is stated by its heading (round collection at several producers with one vehicle, waste mixed) instead of as a regime the collector applies, the last sentence of art. 5.5.6.1 (loads collected in different ways: only subsection 5.5.4) is added, the lid-opening and bag-visibility rules of art. 5.5.3.2 and the electronic standard-format register of art. 5.5.3.4, second paragraph, are added, and the reference for art. 5.3.13.2 now names the active successor lk-a9b31a1d-95d3-4abc-a929-827ce5f7dee2.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5dffd995-ad28-42e5-8f5e-7872e194c7f3","evidenceIds":["e1","e7"],"note":"Atomic successor (subsection 5.5.3, visual check at the producer and register) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e18","e19"],"note":"Start of the archived Codex Vlaanderen versions of VLAREMA arts. 5.5.3.1, 5.5.3.2 and 5.5.3.5/1, the latest version start among the quoted passages. The other quoted articles of section 5.5 date from 27 August and 1 September 2021. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83

- inputSha256: `8d829475455c3e108bc197076d764a625e0790a6732556aa54f3cd59bed7379d`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9a7a65a950cb59f0350a5b23 (cited), flemish-vlarema-2012/p-4ffe920c5aea79c2df0f742d (cited), flemish-vlarema-2012/p-9fc46c872120638ce464ec78 (cited), flemish-vlarema-2012/p-69e118b9bcb744ad25d144f0 (context), flemish-vlarema-2012/p-023c899f98bd24351453ddcc (cited), flemish-vlarema-2012/p-6f9960d26fff1046f99b9a9d (cited), flemish-vlarema-2012/p-129b9a761ec22e85f6c76a95 (cited), flemish-vlarema-2012/p-ac58d1ddf9d4c42c968b12ab (cited), flemish-vlarema-2012/p-2bd2dcd42a2c8b8febd73719 (context), flemish-vlarema-2012/p-bf2e0a67fbd5da12169a03a8 (cited), flemish-vlarema-2012/p-5ca9aa0e3f5e75480040c254 (cited), flemish-vlarema-2012/p-a7e51d92849ecc4672494e6d (context), flemish-vlarema-2012/p-22969dfd71cc5b3ab9791d3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83","kind":"threshold","title":"VLAREMA arts. 5.3.19.1, 5.3.20.1, 5.3.22.1 and 5.3.23.1 (versions from 8 April 2024 and 23 July 2026): plastic window systems and non-transparent plastic outdoor noise screens tendered by municipal, provincial or Flemish authorities must contain recycled plastic from 1 January 2026 (windows at least 30% on average, screens at least 80%), plastic cover plates for cables, gas pipes and other utilities at least 50% from 2026 and 90% from 2028, and plastic parts of outdoor furniture in public space at least 80% from 2024 and 90% from 2026, each proven by a certification such as QA-CER; products already in use and stock bought before the start date are exempt","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-4ffe920c5aea79c2df0f742d","versionId":"1499412","versionStart":"2024-04-08","quote":"§1. Het gebruik van kunststoffen raamsystemen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet gedeeltelijk geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-4ffe920c5aea79c2df0f742d","versionId":"1499412","versionStart":"2024-04-08","quote":"De kunststoffen raamsystemen moeten gemiddeld over de totale hoeveelheid kunststoffen in het raamsysteem, voor minimaal 30% uit gerecycleerde kunststoffen bestaan vanaf 1 januari 2026."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-023c899f98bd24351453ddcc","versionId":"1499409","versionStart":"2024-04-08","quote":"§1. Het gebruik van niet-transparante kunststoffen geluidsschermen voor buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-023c899f98bd24351453ddcc","versionId":"1499409","versionStart":"2024-04-08","quote":"Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op 80% vanaf 1 januari 2026, waarvan minstens de helft bestaat uit postconsumerkunststoffen."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-129b9a761ec22e85f6c76a95","versionId":"1546445","versionStart":"2026-07-23","quote":"§1. Het gebruik van kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-129b9a761ec22e85f6c76a95","versionId":"1546445","versionStart":"2026-07-23","quote":"1° 50% vanaf 1 januari 2026, waarvan minstens de helft bestaande uit postconsumer kunststoffen.\n2° 90% vanaf 1 januari 2028, waarvan minstens de helft bestaande uit postconsumer kunststoffen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-bf2e0a67fbd5da12169a03a8","versionId":"1546444","versionStart":"2026-07-23","quote":"§1. Het gebruik van meubilair met kunststoffen onderdelen in de openbare buitenruimte, waarbij de kunststofonderdelen niet geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-bf2e0a67fbd5da12169a03a8","versionId":"1546444","versionStart":"2026-07-23","quote":"1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;\n2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-4ffe920c5aea79c2df0f742d","versionId":"1499412","versionStart":"2024-04-08","quote":"Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen raamprofielen garandeert."},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-023c899f98bd24351453ddcc","versionId":"1499409","versionStart":"2024-04-08","quote":"Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling, die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen geluidsschermen garandeert."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-129b9a761ec22e85f6c76a95","versionId":"1546445","versionStart":"2026-07-23","quote":"Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen garandeert."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-bf2e0a67fbd5da12169a03a8","versionId":"1546444","versionStart":"2026-07-23","quote":"Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststofonderdelen van het meubilair garandeert."},{"id":"e13","sourceId":"flemish-vlarema-2012","passageId":"p-9fc46c872120638ce464ec78","versionId":"1499412","versionStart":"2024-04-08","quote":"Bestaande kunststoffen raamsystemen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-9fc46c872120638ce464ec78","versionId":"1499412","versionStart":"2024-04-08","quote":"Kunststoffen raamsystemen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-9a7a65a950cb59f0350a5b23","versionId":"1499409","versionStart":"2024-04-08","quote":"Bestaande kunststoffen geluidsschermen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-9a7a65a950cb59f0350a5b23","versionId":"1499409","versionStart":"2024-04-08","quote":"Kunststoffen geluidsschermen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-ac58d1ddf9d4c42c968b12ab","versionId":"1546445","versionStart":"2026-07-23","quote":"Bestaande kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1."},{"id":"e18","sourceId":"flemish-vlarema-2012","passageId":"p-ac58d1ddf9d4c42c968b12ab","versionId":"1546445","versionStart":"2026-07-23","quote":"Kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen voor buitentoepassingen uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod."},{"id":"e19","sourceId":"flemish-vlarema-2012","passageId":"p-6f9960d26fff1046f99b9a9d","versionId":"1546444","versionStart":"2026-07-23","quote":"Bestaand meubilair met kunststoffen onderdelen voor de openbare buitenruimte dat al in gebruik genomen is voor 1 januari 2024, valt niet onder het verbod, vermeld in paragraaf 1."},{"id":"e20","sourceId":"flemish-vlarema-2012","passageId":"p-6f9960d26fff1046f99b9a9d","versionId":"1546444","versionStart":"2026-07-23","quote":"Meubilair met kunststoffen onderdelen uit bestaande voorraden dat aangekocht is voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mag nog onbeperkt in gebruik genomen worden na de ingang van het verbod."},{"id":"e21","sourceId":"flemish-vlarema-2012","passageId":"p-5ca9aa0e3f5e75480040c254","versionId":"1546444","versionStart":"2026-07-23","quote":"§2. Verbindingselementen in kunststof die bestemd zijn om de verschillende onderdelen van het meubilair met elkaar te verbinden tot één structureel geheel, vallen niet onder het verbod, vermeld in paragraaf 1."}],"actor":{"text":"Users of the listed products, in practice the public authority and the contractor supplying or installing them under a public contract.","evidenceIds":["e1","e3","e5"]},"action":{"text":"The listed plastic products may only be used if made with the minimum share of recycled plastic, proven by an accredited certification.","evidenceIds":["e1","e3","e5","e7","e9","e10","e11","e12"]},"conditions":[{"text":"Window systems, noise screens and utility cover plates: only when tendered (aanbesteed) by a municipal, provincial or Flemish authority.","evidenceIds":["e1","e3","e5"]},{"text":"Outdoor furniture: the text covers furniture with plastic parts in public outdoor space without the tender wording.","evidenceIds":["e7"]},{"text":"The declared recycled content is proven by a certification such as QA-CER or equivalent issued by an accredited body.","evidenceIds":["e9","e10","e11","e12"]}],"exceptions":[{"text":"Products already put into use before the start date of the ban (1 January 2026 for window systems, noise screens and cover plates, 1 January 2024 for outdoor furniture) are not covered.","evidenceIds":["e13","e15","e17","e19"]},{"text":"Products from existing stock bought before the start date of the ban may still be put into use afterwards without a time limit.","evidenceIds":["e14","e16","e18","e20"]},{"text":"Plastic connecting elements that join the parts of outdoor furniture into one structural whole are not covered.","evidenceIds":["e21"]}],"timing":[{"text":"Bans start on 1 January 2026 for window systems, noise screens and cover plates, and on 1 January 2024 for outdoor furniture.","evidenceIds":["e1","e3","e5","e7"]}],"quantities":[{"text":"Window systems: at least 30% recycled plastic on average over the plastic in the system from 1 January 2026.","evidenceIds":["e2"]},{"text":"Non-transparent outdoor noise screens: at least 80% from 1 January 2026, of which at least half post-consumer.","evidenceIds":["e4"]},{"text":"Cover plates for cables, gas pipes and other utilities: at least 50% from 1 January 2026 and 90% from 1 January 2028, at least half post-consumer.","evidenceIds":["e6"]},{"text":"Outdoor furniture plastic parts: 80% from 1 January 2024 and 90% from 1 January 2026, of which at least 75% post-consumer.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 5.3.19.1 and 5.3.22.1 are shown in versions from 23 July 2026, arts. 5.3.20.1 and 5.3.23.1 from 8 April 2024. The further paragraphs of each article (products already in use, existing stock, connecting elements of furniture) lie outside the batch and are quoted for the exceptions.","Similar rules for municipal waste containers, compost bins and plant pots (arts. 5.3.16.1, 5.3.17.1, 5.3.18.1) were read and skipped as outside construction work.","For Flie: a public-works site could keep the supplier's recycled-content certificate as a document; Flie does not verify product compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e5","e6","e7","e8","e11","e12","e17","e18","e19","e20","e21"],"note":"Start of the archived Codex Vlaanderen versions of VLAREMA arts. 5.3.19.1 (outdoor furniture) and 5.3.22.1 (cover plates), the latest version start among the quoted passages. The bans themselves started earlier: on 1 January 2024 for outdoor furniture and on 1 January 2026 for window systems, noise screens and cover plates. The 90% level for cover plates follows only on 1 January 2028."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95a32afc-74fa-4947-bb5d-29ad08132e4c

- inputSha256: `d446806960ddafd6b79f294393b297984cb7107e8ac8f1f66cbbc9a8efabdb41`
- dependencyDigests: `{}`
- passages: flemish-water-catchment-activities-decree-1985/p-6dfefa481af95077a88b2796 (cited), flemish-water-catchment-activities-decree-1985/p-dc8f97b9824d5261ebc0ba88 (cited), flemish-water-catchment-activities-decree-1985/p-2c23db7b867ae67cb3117ef2 (context), flemish-water-catchment-activities-decree-1985/p-cffc124eaa6637b16eef6c5a (cited), flemish-water-catchment-activities-decree-1985/p-91403191b54437be8b997a28 (cited), flemish-water-catchment-activities-decree-1985/p-5c83d20e92824fc138baf3ee (context), flemish-water-catchment-activities-decree-1985/p-d55bf7c4a66ae024c0ecbe42 (context), flemish-water-catchment-activities-decree-1985/p-d00e896e3ab464ce1ecc982d (cited), flemish-water-catchment-activities-decree-1985/p-a9209bfe4a3b843a56a674a7 (context), flemish-water-catchment-activities-decree-1985/p-3776298a3899db019299824f (context), flemish-water-catchment-delineation-decree-1985/p-e47f66dc6ed1b579c3bc5169 (context), flemish-water-catchment-delineation-decree-1985/p-49095dc5291bd9b2a616870d (cited), flemish-water-catchment-delineation-decree-1985/p-e36b14b9bb98104d413e0a91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95a32afc-74fa-4947-bb5d-29ad08132e4c","kind":"prohibition","title":"Flemish decree of 27 March 1985 regulating activities in water-catchment areas and protection zones, arts. 2-4 (with the delineation criteria of the decree of the same date): in a water-catchment area or protection zone type I only acts needed for drinking-water production or groundwater protection, or acts that cannot pollute groundwater with the drinking-water company's favourable advice, are allowed; in protection zone type II drilling, excavation and digging works more than 2.50 m below ground level (except monitoring wells), landfills, waste-processing and sewage-treatment installations, pipelines of at least 100 m for list I or II substances and direct discharge of those substances are prohibited, and storing them on or in the soil is prohibited unless, among other exceptions, it is storage of hydrocarbons in a tank that meets VLAREM II title II; in zone type III landfills, direct discharge and the same storage ban apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-dc8f97b9824d5261ebc0ba88","versionId":"1213117","versionStart":"2015-01-01","quote":"In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:\n1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;\n2° de handelingen die de bescherming van het grondwater tot doel hebben;\n3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:\na) de betrokken drinkwatermaatschappij een gunstig advies verleent;\nb) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5."},{"id":"e2","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"[In de beschermingszones type II zijn de volgende handelingen verboden:\n1° het direct lozen van stoffen van lijst I of II;"},{"id":"e3","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;"},{"id":"e4","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"4° het inrichten van stortplaatsen;"},{"id":"e5","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;"},{"id":"e6","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II."},{"id":"e7","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e8","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten."},{"id":"e9","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-cffc124eaa6637b16eef6c5a","versionId":"1035713","quote":"- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"},{"id":"e10","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-91403191b54437be8b997a28","versionId":"1035714","quote":"[In de beschermingszones type III zijn de volgende handelingen verboden:\n1° het inrichten van stortplaatsen;\n2° het direct lozen van stoffen van lijst I of II;\n3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:"},{"id":"e11","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-91403191b54437be8b997a28","versionId":"1035714","quote":"- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;"},{"id":"e12","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-d00e896e3ab464ce1ecc982d","versionId":"1213119","versionStart":"2015-01-01","quote":"Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen."},{"id":"e13","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-d00e896e3ab464ce1ecc982d","versionId":"1213119","versionStart":"2015-01-01","quote":"7. Minerale oliën en koolwaterstoffen."},{"id":"e14","sourceId":"flemish-water-catchment-activities-decree-1985","passageId":"p-6dfefa481af95077a88b2796","versionId":"1213116","versionStart":"2015-01-01","quote":"3° \"waterwingebieden en beschermingszones type I, II of III\", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;"},{"id":"e15","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"2° de beschermingszone type II, \"bacteriologische zone\": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;"},{"id":"e16","sourceId":"flemish-water-catchment-delineation-decree-1985","passageId":"p-49095dc5291bd9b2a616870d","versionId":"1013094","quote":"3° de beschermingszone type III, \"chemische zone\": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied."}],"actor":{"text":"Anyone carrying out works or activities, such as excavation, drilling, storage or discharges, inside a delineated water-catchment area or groundwater protection zone.","evidenceIds":["e1","e2","e10","e14"]},"action":{"text":"Does not carry out the activities prohibited in the zone concerned; in zone I does only the activities the decree allows.","evidenceIds":["e1","e2","e3","e10"]},"conditions":[{"text":"Zone I and the catchment area itself: only acts needed for drinking-water production, acts aimed at protecting groundwater, or acts that cannot pollute groundwater with the drinking-water company's favourable advice and that are not prohibited by arts. 3 or 5.","evidenceIds":["e1"]},{"text":"Zone II prohibits, among others: direct discharge of list I or II substances; drilling, excavation ('ontgrondingen') and digging works deeper than 2.50 m below ground level, except monitoring wells; landfills; sewage-treatment or waste-processing installations; pipelines of at least 100 m carrying list I or II substances.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"Zones II and III prohibit indirect discharge, depositing, storing on or in the soil, spreading and transporting list I or II substances; mineral oils and hydrocarbons are list I substances.","evidenceIds":["e7","e10","e12","e13"]}],"exceptions":[{"text":"The storage ban does not apply to storage of hydrocarbons where the tank meets VLAREM II title II, nor where the substances contain list I or II substances in such small quantity and concentration that any danger of groundwater pollution is excluded (other exceptions: drinking-water production and normal fertilising of farmland).","evidenceIds":["e8","e9","e11"]}],"quantities":[{"text":"Excavation and drilling limit in zone II: 2.50 m below ground level. Zone II reaches points from which water reaches the catchment within sixty days, at most 150 m (artesian) or 300 m (other catchments); zone III the recharge area, for phreatic aquifers at most 2,000 m from the catchment area.","evidenceIds":["e3","e15","e16"]}],"limitations":["Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.","Sources: flemish-water-catchment-activities-decree-1985 (Codex Vlaanderen WetgevingDocument 1007914) and flemish-water-catchment-delineation-decree-1985 (WetgevingDocument 1002781), both archived from Codex on 9 December 2026. Codex gives arts. 3 and 4 of the activities decree and arts. 19-20 of the delineation decree without a start date and shows no future version; art. 2 of the activities decree is in a version from 1 January 2015. Arts. 3 and 4 carry the note '(verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995)', i.e. they were replaced by VLAREM II itself. A consolidation is not the Official Gazette: the Gazette texts were not read.","The decree applies only inside zones that the Flemish Government has delineated for a named catchment (art. 14 of the delineation decree); the delineation decisions and their maps are not archived, so whether a site, yard or depot lies in a zone cannot be read from the archive. Art. 5 (pesticides in zones II and III) and art. 6 (a decision of the municipal executive after advice, whose subject the archived text does not state) were not claimed. List II and the rest of list I were not repeated. 'Graafwerken' and 'ontgrondingen' are not defined in the archived text; whether a trench, foundation pit or dewatering well counts was not established.","VLAREM II rules that reserve these zones are proposed in lk-318f3654 (bund capacity in zones), lk-a8c8df04 (rubric 17 bund) and lk-910f502f (private heating-oil tanks). Other permit or derogation routes for works in a zone were not examined.","For Flie: a construction company may be asked to dig, drill or store fuel in a protection zone. Flie cannot know zone boundaries; the office could record, per site, that the site lies in a protection zone and attach the drinking-water company's advice or the permit, as the company's own unvalidated information. Flie must not block or approve works on that basis.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen versions of arts. 1/1 and 2 and of the list of substances of the Flemish decree of 27 March 1985, the latest version start among the quoted passages. Arts. 3 and 4 apply in their quoted wording from 31 July 1995 according to their amendment note. Art. 20 of the delineation decree shows neither a version date nor an amendment note and is read as the original text of 1985; that reading is not certain."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec

- inputSha256: `9eac768d57ea30f6ac4bb16960e1d33bfaad946768cab9e34baef0a46cee1767`
- dependencyDigests: `{"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07": "c61ee6a0f8f43a49295e2aeb448a251168b5a10776ae8740f54f8259d071e6bd"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.1.2 (category 6 mobile works on roads above 50 up to 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): in addition to the art. 7.1.1 equipment, the works vehicle carries a D1 sign of at least 0.70 m showing the mandatory direction, and an F21 sign of at least 0.60 m x 0.40 m in its middle where traffic may pass on both sides, facing the traffic and where possible at least 1.50 m high","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.2° De plus, si la vitesse maximale autorisée est supérieure à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"50 km/h et inférieure ou égale à 90 km/h, un signal D1, dont la flèche"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"est placé. Si la circulation est admise de part et d’autre du véhicule, un"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"signal F21 est placé au milieu du véhicule. Ces signaux sont dirigés vers"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"le trafic concerné et placés, dans la mesure du possible, à une hauteur"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"minimale de 1,50 m. Le signal D1 a un diamètre minimal de 0,70 m. Le"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"signal F21 a une dimension minimale de 0,60 m x 0,40 m."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"},{"id":"e13","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e14","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e15","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e17","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e18","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e19","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle on such roads. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e14","e16"]},"action":{"text":"Place on the works vehicle, in addition to the art. 7.1.1 equipment ('de plus'), a D1 sign with its arrow at about 45° showing the mandatory direction, and an F21 sign in the middle of the vehicle where traffic is allowed on both sides of it.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Applies to works wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is above 50 km/h and at most 90 km/h.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e13","e14","e15","e16","e17"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e11","e12"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e18","e19"]}],"quantities":[{"text":"D1 diameter at least 0.70 m; F21 at least 0.60 m x 0.40 m; both facing the traffic concerned and where possible at least 1.50 m high.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the additional D1 and F21 signs of art. 7.1.2 with their sizes (claude-w25-rev-a f3, claude-w25-rev-b f2). Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.2 (roads above 50 up to 90 km/h)."},{"type":"DEPENDS_ON","target":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","evidenceIds":["e4"],"note":"'De plus' (in addition): the D1 and F21 signs are added to the art. 7.1.1 equipment stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e15","e14","e18"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3542c389-c084-4df9-a32a-0d201cca37d3

- inputSha256: `a3ebb966b203a0bd6caec6d79248f98494b1d8ffb01277313ee6887c8138a051`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (cited), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3542c389-c084-4df9-a32a-0d201cca37d3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4.1 (category 3 works that strongly hinder traffic, roads of at most 50 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 about 150 m before the works (the distance may be adapted to the layout, the A31 then completed by a type I additional panel), optional F79-F85 signs, a 30 km/h C43 where the layout requires it, and optionally the type I annex 3 device; an annex 4 barrier topped by a D1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light, with at least three amber flashing lights at most 1 m apart; cones by day in line with a barrier that leaves access open; a C1 sign at the far end where traffic is one-way and a C3 sign at each end where it is forbidden in both directions; type II annex 2 lateral beacons at most 30 m apart lit with white or yellowish lamps (cones at least 0.40 m high); F47 at most 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 3ème catégorie, les chantiers établis sur les voies publiques où"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"4.1. Chantiers gênant fortement la circulation."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"telle qu’au moins une bande ou la largeur d’une bande de circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Cette distance peut être adaptée à la disposition des lieux; dans ce"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"cas, ce signal est complété par un panneau additionnel du type I de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"b) Il peut être fait usage des signaux du modèle F79 à F85."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"à 30 km/h peut être placé."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"placé au-dessus de la barrière; son bord inférieur se trouve au moins à"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"b) Si pour une raison quelconque, la barrière n’empêche pas"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"dans le prolongement de la barrière afin d’indiquer efficacement toute"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"c) Si la circulation n’est autorisée que dans un seul sens sur la partie"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"même partie de la chaussée, est surmontée en son milieu par un signal"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"extrémités du chantier sera surmonté en son milieu par un signal C3"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"e) Le dispositif visé sous a) peut être remplacé ou complété par le"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"Le balisage latéral est réalisé par un des dispositifs du type II de"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"blanche ou jaunâtre."},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"au maximum au-delà de la fin du chantier, ou après le dernier dispositif"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"complété, éventuellement, par le panneau additionnel ″EXCEPTE"},{"id":"e38","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e39","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e40","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e41","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e42","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e43","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e44","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e45","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu"}],"actor":{"text":"Whoever signals category 3 works (public roads where the maximum authorised speed is at most 50 km/h) that strongly hinder traffic. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e3","e4","e39","e41"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 4.1.","evidenceIds":["e6","e14","e30","e35"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e38","e39","e40","e41","e42"]},{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway (art. 4.1).","evidenceIds":["e4","e5"]},{"text":"The A31 distance may be adapted to the layout of the place; the A31 sign is then completed by a type I additional panel of annex 1 (art. 4.1.1 a). Signs of models F79 to F85 may be used (art. 4.1.1 b). A C43 sign limiting the speed to 30 km/h may be placed where the layout of the place requires it (art. 4.1.1 c). The type I device of annex 3 may be placed, the A31 and C43 signs then being incorporated in it (art. 4.1.1 d).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Where for any reason the barrier does not wholly prevent access to the carriageway or to its closed part, traffic cones are placed by day in line with the barrier to show the whole part of the public road made inaccessible (art. 4.1.2 b).","evidenceIds":["e20","e21","e22"]},{"text":"Where traffic may use the remaining part of the carriageway in one direction only, the barrier at the opposite end of the works carries in its middle a C1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 4.1.2 c).","evidenceIds":["e23","e24","e25"]},{"text":"Where traffic is forbidden in both directions on the carriageway, the barrier at each end of the works carries in its middle a C3 sign, possibly completed by the additional panel \"except local traffic\" of type II of annex 1, with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 4.1.2 d).","evidenceIds":["e26","e27","e37","e45"]},{"text":"The annex 4 barrier may be replaced or completed by the type I device of annex 3 carrying the D1 sign (art. 4.1.2 e).","evidenceIds":["e28","e29"]}],"timing":[{"text":"Art. 4 entered into force on 1 October 1999: arts. 3 to 7 enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e43","e44"]}],"quantities":[{"text":"A31 about 150 m from the device placed where the works begin.","evidenceIds":["e6"]},{"text":"Start barrier (annex 4): D1 sign with its arrow at about 45° towards the ground and its lower edge at least 1.50 m above the ground, an amber flashing light above it; amber flashing lights over the whole width of the barrier at most 1 m apart, at least three.","evidenceIds":["e14","e15","e16","e17","e18","e19"]},{"text":"Lateral signalling with one of the type II devices of annex 2, at most 30 m apart and lit with white or yellowish lamps; traffic cones, if used, at least 0.40 m high.","evidenceIds":["e30","e31","e32","e33","e34"]},{"text":"F47 and end-of-prohibition signs at most 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e35","e36"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7 on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on the current date was not verified. The jurisdiction field stays BE because it takes one value; the Walloon position is stated in the title, actor and territorial condition.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2370dc931f62dac1d304ba39 (the category definitions of art. 1) lies outside the assigned packages and is cited as context. Art. 1 also says that where different speed limits apply on a road the highest is used to set the category. The name and telephone panel at most 50 m beyond the end (art. 4.1.4 b) is held in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5 and is not restated here; the art. 4.2 rules for works that hardly hinder traffic are in lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c. Art. 6.3 applies art. 4 to category 5 daylight works on these roads (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-ff0353e4-f795-433e-9056-a28b80085b23, which two Opus final reviews (claude-w25-rev-a f1 and claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2) found joined the art. 4.1 and art. 4.2 regimes with their own triggers and signalling sets; this record states the art. 4.1 signalling of strongly hindering category 3 works, with the cone, C1 and C3 rules and the annex 3 alternatives as conditions; the art. 4.2 rules are in lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c. It also cites the archived Walloon government decree of 16 December 2020 (arts. 72 and 73) instead of calling it unarchived (claude-w25-rev-a f2, claude-w25-rev-b f2), adds the elements the original omitted (claude-w25-rev-a f3, claude-w25-rev-b f3) and gives 1 October 1999 as the commencement of art. 4 (claude-w25-rev-a f4). Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ff0353e4-f795-433e-9056-a28b80085b23","evidenceIds":["e4"],"note":"Atomic successor: art. 4.1 (category 3 works that strongly hinder traffic)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e40","e39","e43"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-452e9784-44b3-46c1-b228-00a94cebaa3a

- inputSha256: `f1b0bdc7d50acf78a7dd7d477371dead77c5a4d7744f515e52c9f30c2b120072`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (cited), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-452e9784-44b3-46c1-b228-00a94cebaa3a","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.1 (category 4 works that force pedestrians, cyclists and moped riders off the pavement or cycle path without using the carriageway; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 with additional panel 50 m before the works, an annex 4 device with at least one amber flashing light, a corridor of at least 1.50 m or 2 m (exceptionally 1 m) separated by lit type II annex 2 beacons, a solid device or protective net where the level difference exceeds 0.20 m, otherwise type II cones at most 5 m apart and at least 0.40 m high, lateral lighting with white or yellowish lamps, and F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"5.1. L’emplacement du chantier oblige les piétons, les conducteurs de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"piste cyclable, sans emprunter la chaussée."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"un dispositif de l’annexe 4 au présent arrêté doit être placé au début"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"du chantier. Au moins un feu jaune-orange clignotant doit être placé sur"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"a) Le long du chantier, un couloir est aménagé :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"c) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Si cette différence de niveau est inférieure à 0,20 m, il est fait usage"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"d) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier"},{"id":"e20","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e21","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e22","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e23","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e24","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e25","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e26","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders) where art. 5.1 applies. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e21","e23"]},"action":{"text":"Place the advance sign, the start device, the corridor with its separation and the lateral protection of art. 5.1, light the lateral signalling adequately with white or yellowish lamps and place the F47 end sign.","evidenceIds":["e4","e5","e7","e18","e19"]},"conditions":[{"text":"Art. 5.1 applies where the works force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path without using the carriageway.","evidenceIds":["e2","e3"]},{"text":"The lateral separation between these users and other traffic is made with type II annex 2 beacons and adequately lit; traffic cones used for it are at least 0.40 m high.","evidenceIds":["e11","e12"]},{"text":"Where the level difference between the works and the users' path exceeds 0.20 m, a sufficiently solid device or a protective net is placed over the whole length; below 0.20 m type II annex 2 cones are used.","evidenceIds":["e13","e14","e15"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e20","e21","e22","e23","e24"]}],"exceptions":[{"text":"In exceptional circumstances of the place where the full width is not possible, the corridor may be reduced to 1 m.","evidenceIds":["e10"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e25","e26"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel 50 m before the start of the works; at least one amber flashing light on the start device.","evidenceIds":["e4","e6"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders all use it.","evidenceIds":["e8","e9"]},{"text":"Cones at most 5 m apart and at least 0.40 m high; F47 about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e16","e17","e19"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.1 regime (users must leave the pavement or cycle path); art. 5.2 is in lk-f74d15f1-dd26-485a-b540-f56eba0b8d07 and art. 5.3 in lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.1 (users must leave the pavement or cycle path)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e22","e21","e25"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09

- inputSha256: `01e89b01a4b9052fdee1d1606a6667e3bb44f4ea1be7ae6485c8774e2946762c`
- dependencyDigests: `{"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec": "9eac768d57ea30f6ac4bb16960e1d33bfaad946768cab9e34baef0a46cee1767", "lk-9adfd369-7069-4083-bdf5-47bd64ee8c07": "c61ee6a0f8f43a49295e2aeb448a251168b5a10776ae8740f54f8259d071e6bd", "lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3": "ff3525838bb48a244275777c099d7c218b917476a57a56880fbaa23b97721a24"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (context), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09","kind":"exception","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.5 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): road maintenance vehicles whose size and structure do not allow the signalling art. 7 requires are equipped with at least two amber flashing lights on top and an A31 sign with a side of at least 0.40 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.5. Les véhicules d’entretien de la voirie dont le gabarit et la"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"structure ne permettent pas de placer la signalisation requise dans le"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"présent article, sont équipés d’au moins deux feux jaune-orange"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"clignotants placés au-dessus du véhicule et du signal A31."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"Dans ce cas, le signal A31 a un côté d’au moins 0,40 m."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e11","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e12","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e13","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever uses road maintenance vehicles for category 6 mobile works. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e8","e10"]},"action":{"text":"Equip such a vehicle with at least two amber flashing lights on top and an A31 sign, instead of the signalling art. 7 otherwise requires.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Applies only to road maintenance vehicles whose size and structure do not allow the signalling required by art. 7 to be placed.","evidenceIds":["e2","e3"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e12","e13"]}],"quantities":[{"text":"At least two amber flashing lights on top; A31 side at least 0.40 m.","evidenceIds":["e4","e6"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 7.5 does not say how it relates to the escort alternative of art. 7.3; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.5 derogation for road maintenance vehicles that the original omitted (claude-w25-rev-a f2, claude-w25-rev-b f1). Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e2"],"note":"Atomic successor: art. 7.5 (road maintenance vehicles)."},{"type":"EXCEPTION_TO","target":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.1 stated in the target."},{"type":"EXCEPTION_TO","target":"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.2 stated in the target."},{"type":"EXCEPTION_TO","target":"lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.3 stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e9","e8","e12"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5fb60b2a-ed74-40bb-8e74-a030924d0528

- inputSha256: `60b024f3007a91a2fe6d5bdb5389622f229cc1459a750360a39836ead62b29fc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (context), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fb60b2a-ed74-40bb-8e74-a030924d0528","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.4 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): vehicles used for the winter service of roads are equipped with at least two amber flashing lights on top of the vehicle","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"équipés d’au moins deux feux jaune-orange clignotants placés au-dessus"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"van de wegen in de winter worden minstens uitgerust met twee"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e9","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever uses vehicles for the winter service of roads (keeping roads passable in winter), within art. 7 on category 6 mobile works. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e4","e6","e8"]},"action":{"text":"Equip the vehicle with at least two amber flashing lights on top.","evidenceIds":["e3"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e5","e6","e7","e8","e9"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"At least two amber flashing lights on top of the vehicle.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 7.4 does not say whether the other art. 7 equipment is also required for winter service vehicles; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.4 rule for winter service vehicles. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e2"],"note":"Atomic successor: art. 7.4 (winter service vehicles)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7","e6","e10"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60e5067f-1cc2-4e11-873b-e9d66123b774

- inputSha256: `3b79e56358b9f524cd39930a85216f2544d92104de5e59f033279b83a9b01278`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (context), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (context), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (cited), gazette-1999-05-21-works-signalling-annexes/p-7cbed7efae4cd2649f609b53 (cited), gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (cited), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60e5067f-1cc2-4e11-873b-e9d66123b774","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3.2 (category 2 works that hardly hinder traffic, roads above 50 up to 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 with additional panel at 300 m and an A31 or more suitable danger sign at 150 m, with an optional 50 km/h C43 announced at 200 m; an annex 4 device with at least three amber flashing lights at most 1.00 m apart, topped by a D1 sign at least 1.50 m high where at least part of the works is on the carriageway; lit lateral beacons at most 30 m apart; a corridor of at least 1.50 m or 2 m (exceptionally 1 m) where pedestrians, cyclists and moped riders must use the carriageway; F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"3.2. Chantiers gênant peu la circulation."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"telle que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"rées à partir du dispositif placé à l’endroit où commence le chantier."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) Le signal A31 est placé à 300 m et complété par un panneau"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"c) Le signal A31 ou un signal de danger plus approprié est placé à"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"n’impose déjà avant une vitesse inférieure."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Si une partie du chantier au moins est aménagée sur la chaussée, un"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"de feux ne peut être inférieur à trois."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"Ce dispositif peut être remplacé ou complété par le dispositif du"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"piste cyclable et de circuler sur la chaussée, un couloir est aménagé le"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"Dans ce cas :"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide,"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e28","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e29","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e30","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e31","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e32","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e33","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h) that hardly hinder traffic. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e29","e31"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 3.2.","evidenceIds":["e6","e12","e18","e27"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic.","evidenceIds":["e2","e3","e4"]},{"text":"The D1 sign with its arrow at about 45°, its lower edge at least 1.50 m above the ground and an amber flashing light above it is placed above the start device only if at least part of the works is laid out on the carriageway (art. 3.2.2).","evidenceIds":["e13","e14"]},{"text":"Where the works force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works (art. 3.2.3 b). 'Dans ce cas' (in that case) the separation from other traffic is made and lit as the lateral beacons, and the separation from the works is made over its whole length by a sufficiently rigid device or a protective net and adequately lit; the text does not say whether 'that case' is every corridor or only the 1 m reduction that precedes it.","evidenceIds":["e20","e21","e25","e26"]},{"text":"The type I device of annex 3 may be placed, the A31 or danger sign and the C43 then being incorporated in it (art. 3.2.1 d); the annex 4 device may be replaced or completed by the type II device of annex 3 (art. 3.2.2).","evidenceIds":["e11","e17"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e28","e29","e30","e31","e32"]}],"exceptions":[{"text":"In exceptional circumstances of the place where the full width is not possible, the corridor may be reduced to 1 m.","evidenceIds":["e24"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e33","e34"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel at 300 m; A31 or a more suitable danger sign at 150 m; a 50 km/h C43 may be placed below the danger sign unless the layout already imposes a lower speed before it, and is then announced at 200 m by an identical sign with an additional panel; distances measured from the device at the start of the works.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Start device: amber flashing lights at most 1.00 m apart over the barrier's whole width, at least three.","evidenceIds":["e15","e16"]},{"text":"Lateral type II annex 2 beacons at most 30 m apart, lit with white or yellowish lamps; F47 and end-of-prohibition signs about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e18","e19","e27"]},{"text":"Corridor at least 1.50 m where one category of users must use it, at least 2 m where pedestrians, cyclists and moped riders all must.","evidenceIds":["e22","e23"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Distances are approximate, measured from the device placed where the works begin, and may be adapted to the layout of the place (art. 3.2.1° a). The name and telephone panel 50 to 100 m beyond the end (art. 3.2.4° b) is stated in lk-5f1676d3-256b-46be-a49b-90427d0fef67; art. 6.2 applies art. 3 to category 5 daylight works on these roads with lighting relaxations (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 3.2 signalling of hardly hindering category 2 works, with the D1 sign only where part of the works is on the carriageway (claude-w25-rev-a f2, claude-w25-rev-b f1) and the corridor of art. 3.2.3 b; the art. 3.1 rules for strongly hindering works are in lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2 (category 2 works that hardly hinder traffic)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e30","e29","e33"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-f8b55085cb1296314994b909 (context by lk-d38e2623-953b-4500-bf39-7752ef58bf61, lk-f7911266-c211-4ef2-b246-36f2bcba1472)

```text
De afvalstoffenproducent waarbij de non-conformiteit is vastgesteld, wordt uiterlijk de volgende werkdag op de hoogte gebracht van de opgemaakte non-conformiteit door de inzamelaar, afvalstoffenhandelaar of -makelaar. Alle elementen, vermeld in artikel 5.5.4.2, worden daarbij aan de afvalstoffenproducent meegedeeld, alsook de melding dat hij vermoedelijk de wettelijke sorteerplicht heeft overtreden.
```

### flemish-vlarema-2012 p-9c4125a6f86801415c79de18 (cited by lk-d38e2623-953b-4500-bf39-7752ef58bf61, lk-f7911266-c211-4ef2-b246-36f2bcba1472)

```text
Als een inzamelaar, afvalstoffenhandelaar of -makelaar tijdens de ophaling bij de klant sorteerfouten opmerkt, mag het afval geweigerd worden en blijven staan bij de afvalstoffenproducent. De inzamelaar, afvalstoffenhandelaar of -makelaar maakt een non-conformiteit op conform artikel 5.5.4.2 en brengt de afvalstoffenproducent daarvan op de hoogte conform artikel 5.5.4.3. Elke weigering, waarbij het afval niet wordt meegenomen, wordt genoteerd in het register, vermeld in artikel 5.5.4.2, met uitzondering van weigeringen die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid.
```

### flemish-vlarema-2012 p-7385820d021f903d5d89085b (cited by lk-d38e2623-953b-4500-bf39-7752ef58bf61, lk-f7911266-c211-4ef2-b246-36f2bcba1472)

```text
Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het register worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist.
```

### flemish-vlarema-2012 p-bc6957d7fe149e803d4f172f (context by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
Voor de volgende afvalstoffen zijn de verwerkingshandelingen "D1 - storten op of in de bodem" en "D5 - verwijderen op speciaal ingerichte locaties", alsook de afvoer voor het toepassen van de verwijderingshandeling "D1 - storten op of in de bodem" en "D5 - verwijderen op speciaal ingerichte locaties", verboden:
1° afvalstoffen waarvoor conform artikel 4.5.2 van dit besluit een verbrandingsverbod geldt;
2° oude en vervallen geneesmiddelen;
3° andere brandbare afvalstoffen zoals wordt verstaan onder artikel 46, § 1, van het Materialendecreet.
In afwijking van het eerste lid vallen brandbare recyclageresidu's waarvoor conform artikel 46, § 2, van het Materialendecreet een verlaagde heffing geldt voor het storten ervan en recyclageresidu's van fysicochemische grondreiniging conform artikel 46, § 1, 6° tot en met 8°, niet onder het stortverbod.
In afwijking van het eerste lid kan er volgens de procedure, vermeld in artikel 4.5.3, een afwijking worden voorzien voor specifieke afvalstoffen waarvoor wordt aangetoond dat storten het beste milieuresultaat oplevert conform artikel 4 van het Materialendecreet.
```

### flemish-vlarema-2012 p-25671b7be07839f285fc56ea (cited by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 1. Onverminderd artikel 6.11.1 van titel II van het VLAREM, zijn voor de volgende afvalstoffen de verwerkingshandelingen "R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking" en "D10 - verbranding op het land", alsook de afvoer voor het toepassen van de verwerkingshandelingen "R1 - hoofdgebruik als brandstof of als ander middel voor energieopwekking" en "D10 - verbranding op het land", verboden:
1° afvalstoffen die ter voorbereiding voor hergebruik of voor de recyclage ervan afzonderlijk zijn ingezameld;
2° afvalstoffen die door hun aard of hun hoeveelheid of hun homogeniteit overeenkomstig de meest geschikte en beschikbare technieken in aanmerking komen voor hergebruik of recyclage, al dan niet na voorbehandeling of verdere uitsortering;
3° huishoudelijk restafval dat niet conform artikel 4.3.1 of artikel 5.1.4 werd ingezameld, met uitzondering van huishoudelijk afval dat nog bioafval bevat en waarvoor door de OVAM uitstel is verleend uiterlijk tot 1 januari 2026;
4° bedrijfsrestafval dat niet conform afdeling 5.5 is beheerd;
5° grofvuil dat nog niet werd gesorteerd met als doel de recycleerbare materialen te valoriseren;
6° gemengd bouw- en sloopafval dat niet conform onderafdeling 5.2.16 is beheerd.
```

### flemish-vlarema-2012 p-ceda38bcd8ed90aefee83e6c (context by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 2. Voor gesmolten dierlijke vetten afgeleid van categorie 3-materiaal is verstoking en verbranding verboden.
```

### flemish-vlarema-2012 p-39017511f6cc8f214b79f0c2 (cited by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 3. In afwijking van paragraaf 1 vallen de volgende afvalstoffen niet onder het verbrandingsverbod:
1° onbehandeld houtafval dat in de houtverwerkende industrie wordt geproduceerd en dat door de producent in de eigen onderneming nuttig wordt toegepast als energiebron;
2° de houtige fractie afkomstig van het behandelen van plagsel en choppermateriaal;
3° recyclageresidu's waarvoor conform artikel 46, § 1, van het Materialendecreet een verlaagde heffing geldt voor het verbranden of meeverbranden ervan.
```

### flemish-vlarema-2012 p-00482c222908afdeb000a103 (context by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
Niet-risicohoudend medisch afval kan, afhankelijk van de fysische toestand ervan, verpakt worden overeenkomstig artikel 5.2.3.3 en 5.2.3.4 en moet minstens als volgt verpakt worden :
1° vloeibare en pasteuze afvalstoffen worden opgeborgen in een recipiënt als vermeld in artikel 5.2.3.3,1° ;
2° vaste afvalstoffen worden opgeborgen in een grijze kunststofzak die één keer wordt gebruikt en die is geproduceerd met gerecycleerde kunststoffen conform artikel 5.3.13.1. De kunststofzak is scheurbestendig, lekvrij en aangepast aan de aard en het gewicht van de inhoud. De kunststofzak wordt bedrukt of bestickerd om het onderscheid met andere afvalfracties te verduidelijken.
```

### flemish-vlarema-2012 p-18ef7cddafbb3ac9a60fa488 (context by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
De minister kan de erkenning, vermeld in artikel 4.3.6, op elk moment opheffen in de volgende gevallen:
1° als de houder van de erkenning de taken waarmee hij is belast krachtens dit besluit herhaaldelijk niet reglementair of niet objectief uitvoert;
2° als de houder van de erkenning bij het verstrijken van de schorsingsperiode nog altijd niet voldoet aan de erkenningsvoorwaarden waarvoor hij met toepassing van artikel 4.3.9, eerste lid, 2°, geschorst is;
3° als de houder van de erkenning ernstige onregelmatigheden of bij herhaling onregelmatigheden begaat bij het uitreiken van conformverklaringen selectieve sloop, verwerkingstoelatingen en/of sloopattesten;
4° als de houder van de erkenning bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld is voor een misdrijf dat door de aard ervan de beroepsmoraal van de betrokken rechtspersoon in ernstige mate aantast;
5° als de houder van de erkenning zich niet onafhankelijk heeft getoond ten opzichte van betrokkenen.
De minister brengt de houder van de erkenning met een beveiligde zending op de hoogte van de voorgenomen beslissing tot opheffing, met vermelding van de redenen. Binnen een termijn van dertig dagen na de datum van ontvangst van die brief kan de houder van de erkenning alle nodige formaliteiten vervullen om de opheffing te voorkomen of kan hij zijn verweermiddelen aan de minister kenbaar maken.
De beslissing tot opheffing wordt door de OVAM met een beveiligde zending aan de houder van de erkenning betekend en wordt bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
De opheffing gaat in op de dertigste dag na de datum van de betekening van de beslissing aan de betrokkene.
```

### flemish-vlarema-2012 p-c05058fa02474c55fb9dea10 (cited by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 1. De minister kan bij gemotiveerd besluit individuele afwijkingen toestaan van de verbodsbepalingen, vermeld in artikel 4.5.1, eerste lid, en artikel 4.5.2, § 1.
```

### flemish-vlarema-2012 p-b792fa05eecb9531c7ce0340 (cited by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 2. De afwijking wordt schriftelijk aan de OVAM aangevraagd door de exploitant van de stortplaats of verbrandingsinstallatie of, in geval van uitvoer van de afvalstoffen, door de afvalstoffenproducent, -makelaar of -handelaar.
De OVAM bepaalt de vorm van de afwijkingsaanvraag. De afwijkingsaanvraag bevat de volgende elementen:
1° de identificatie van de aanvrager;
2° de identificatie van de afvalstof;
3° de motivering voor de afwijkingsaanvraag;
4° de periode waarvoor de afwijking wordt aangevraagd.
De OVAM verleent binnen 45 kalenderdagen na de ontvangst van de volledig verklaarde aanvraag een advies aan de minister. De minister doet uitspraak over de afwijkingsaanvraag binnen negentig kalenderdagen na de indiening ervan. De beslissing van de minister wordt met een beveiligde zending bezorgd aan de aanvrager binnen veertien kalenderdagen na de datum van de beslissing.
De afwijkingen kunnen voor maximaal vijf jaar worden toegestaan.
De verleende afwijkingen worden bekendgemaakt in het Belgisch Staatsblad en op de website van de OVAM..
```

### flemish-vlarema-2012 p-8a417c9457cb8c098d3c15df (context by lk-d64b050a-80c8-47d3-8c44-27be80ee3059)

```text
§ 3. De afwijkingsaanvraag voor artikel 4.5.2, § 2, wordt schriftelijk aangevraagd door de exploitant van de verbrandingsinstallatie of de exploitant van de installatie voor het verstoken van gesmolten dierlijke vetten afgeleid van categorie 3-materiaal. De aanvragen worden ingediend voor 1 december van het jaar voorafgaand aan het jaar waarin men gesmolten dierlijke vetten afgeleid van categorie 3-materiaal wil verstoken of verbranden.
De afwijkingsaanvraag bevat de volgende elementen:
1° de vermelding van de verbodsbepalingen van dit besluit waarvoor de afwijking wordt aangevraagd;
2° de redenen die de afwijking motiveren, in het bijzonder in het licht van de aard en de hoeveelheden van de afvalstoffen, en de beschikbare verwerkingscapaciteit;
3° de vergunde en de geïnstalleerde verbrandings- of verstokingscapaciteit op het moment van de afwijkingsaanvraag.
Om de individuele afwijkingsaanvragen op gelijke basis te behandelen en tegelijkertijd een bepaalde mate van sturing in het kader van de afvalverwerkingshiërarchie te behouden, bepaalt de minister jaarlijks vóór 1 januari een contingent van gesmolten dierlijke vetten afgeleid van categorie 3-materiaal die het volgende jaar verbrand of verstookt mogen worden, en verdeelt dat contingent onder de aanvragen die voor 1 december werden ingediend. Aanvragen die na 1 december ingediend worden, kunnen niet meer meegenomen worden in de voormelde verdeling.
De verleende afwijkingen worden bekendgemaakt in het Belgisch Staatsblad en op de website van de OVAM.
```

### flemish-vlarema-2012 p-cc71289d54a6887fa5d70a19 (cited by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef, lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
De aanvraag tot een registratie als vervoerder van afvalstoffen moet de volgende gegevens bevatten :
1° administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer;
2° verklaring: de aanvrager verklaart dat hij in opdracht zal vervoeren, dat de door hem verstrekte inlichtingen volledig en correct zijn, en dat hij kennisneemt van de vervoersvoorwaarden.
```

### flemish-vlarema-2012 p-867f74acdd7bc689d2ffdc24 (cited by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef, lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
De vervoerder van afvalstoffen registreert zich elektronisch bij de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM, dat ter beschikking wordt gesteld via de website van de OVAM.
De OVAM brengt de vervoerder van afvalstoffen op de hoogte van de correcte registratie via een melding in het webloket registraties van de OVAM. Zolang de aanvrager geen elektronische melding ontvangt, moet de aanvraag beschouwd worden als niet ingediend.
De registratie geldt voor een periode van tien jaar.
```

### flemish-vlarema-2012 p-5e18ce4fe9471b877a7668d0 (context by lk-d88539ab-6026-4ef1-96ca-b7fb40a20bef)

```text
Elke wijziging in de geregistreerde gegevens wordt elektronisch aan de OVAM meegedeeld. Daarvoor maakt de geregistreerde vervoerder gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM. De OVAM past de gewijzigde gegevens in het register van geregistreerde vervoerders aan.
De registratie kan niet aan derden worden doorgegeven.
Bij stopzetting van de activiteiten kan de geregistreerde vervoerder van afvalstoffen op zijn verzoek de registratie opheffen. De vervoerder wordt dan verwijderd uit het register van geregistreerde vervoerders. De geregistreerde vervoerder meldt de stopzetting van de activiteiten elektronisch aan de OVAM. Daarvoor maakt hij gebruik van het webloket registraties van de OVAM. Die registratietoepassing wordt ter beschikking gesteld via de website van de OVAM.
```

### flemish-vlarema-2012 p-95dce2c497d24ac81a6416f9 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
16° andere occasionele afvalstoffen, zoals :
a) waswater dat afkomstig is van het cleanen van de ruimen;
b) sediment uit de ballastwatertanks;
c) hull biofouling;
d) antifouling paintresidues;
e) sludge, afkomstig van afvalwaterbehandeling aan boord;
f) afval, afkomstig van apparatuur ter voorkoming van luchtemissies;
g) afgedankte elektrische en elektronische apparatuur;
17° niet recycleerbaar plastic en mengsels van plastics met andere afvalstoffen;
18° recycleerbare plastics, inclusief geëxtrudeerd polystyreen en andere vergelijkbare plastics;
19° aluminium drankblikjes.
In afwijking van het eerste lid mag de inzamelaar, afvalstoffenhandelaar of -makelaar verschillende afvalfracties die in aanmerking komen voor hoogwaardige materiaalrecyclage, alsook houtafval, samenvoegen in hetzelfde recipiënt, onder de volgende cumulatieve voorwaarden:
1° het zijn afvalfracties waarbij de samenvoeging van de fracties het uitsorteren en de hoogwaardige verwerking van de afzonderlijke afvalfracties niet verhindert;
2° het recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd;
3° de afvalstoffenproducent, zijn agent of zijn vertegenwoordiger in de haven, daarover een contract heeft afgesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties worden gespecifieerd.
```

### flemish-vlarema-2012 p-bd6903efacd8a7d94611490d (cited by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
Het is verboden om te sluikstorten.
```

### flemish-vlarema-2012 p-483a7feb88a9f61dad92e702 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
Het is verboden om zwerfvuil te creëren.
```

### flemish-vlarema-2012 p-0356f74ee647624047d716e0 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
60° /1 onlinemarktplaats: een digitaal platform, portaal of een enig ander gelijkaardig elektronisch middel, applicatie of dienst, die een verkoper in staat stelt een overeenkomst op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, af te sluiten met gebruikers van de onlinemarktplaats;
60° /2 opvulling: een handeling voor nuttige toepassing waarbij niet-gevaarlijk afval wordt gebruikt voor het herstel van uitgegraven terreinen of voor civieltechnische toepassingen bij de landschapsaanleg. Afval dat wordt gebruikt voor opvulling moet dienen ter vervanging van niet-afvalmaterialen, geschikt zijn voor de voornoemde doelen en worden beperkt tot de hoeveelheid die strikt noodzakelijk is om die doelen te bereiken;
61° organisch-biologische afvalstoffen : groenafval, gft-afval of organisch-biologische bedrijfsafvalstoffen;
61° /1 organisch-biologisch bedrijfsafval: het organisch-biologisch afval van bedrijven, met inbegrip van keukenafval en etensresten en levensmiddelenafval;
62° oude en vervallen geneesmiddelen : restanten van geneesmiddelen als vermeld in artikel 1 van de wet van 25 maart 1964 op de geneesmiddelen, met uitzondering van artikel 1bis van die wet, die farmaceutische specialiteiten zijn, en die aan een particulier werden verstrekt en waarvan hij zich ontdoet, wil ontdoen of moet ontdoen. Een specialiteit is elk vooraf bereid geneesmiddel dat onder een speciale benaming en in een bijzondere verpakking in de handel wordt gebracht;
63° pcb-houdend apparaat : elk toestel dat pcb's bevat of heeft bevat, zoals transformatoren, condensatoren, recipiënten die resthoeveelheden bevatten, en dat niet is gereinigd. Tenzij redelijkerwijs het tegendeel kan worden aangenomen, worden toestellen die mogelijk pcb's bevatten als pcb-houdende apparaten beschouwd;
64° pcb's : polychloorbifenylen, polychloorterfenylen, monomethyltetrachloordifenylmethaan, monomethyldichloordifenylmethaan, monomethyldibroomdifenylmethaan en alle mengsels waarvan het totale gehalte aan de bovenvermelde stoffen hoger is dan 0,005 gewichtsprocent;
65° percentage van hergebruik en recyclage : het percentage van het gewicht aan afvalstoffen, onderverdeeld per materiaalsoort als vermeld in artikel 3.4.4.5, die tot grondstof gerecycleerd worden, vermeerderd met de apparatuur, onderverdeeld per materiaalsoort, die wordt voorbereid voor hergebruik, ten opzichte van het totale gewicht van de overeenkomstige materiaalsoort van de afgedankte elektrische en elektronische apparatuur die werd ingezameld;
66° plastic: een polymeer in de zin van artikel 3, lid 5, van Verordening (EG) nr. 1907/2006 van 18 december 2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie, waaraan additieven of andere stoffen kunnen zijn toegevoegd en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt;
67° pmd-afval: afval van alle plastic verpakkingen, metalen verpakkingen en drankkartons bestemd voor gebruik door huishoudens of vergelijkbaar bedrijfsmatig gebruik, met uitzondering van afval afkomstig van klein gevaarlijk afval, en geëxpandeerd polystyreen verpakkingen voor non-food toepassingen;
68° producent: elke natuurlijke persoon of rechtspersoon die ongeacht de gebruikte verkooptechniek, met inbegrip van verkoop op afstand overeenkomstig de bepalingen van artikel I.8, 15° van het Wetboek van economisch recht:
a) is gevestigd op het grondgebied en een product vervaardigt onder zijn eigen naam of merk, of laat een product ontwerpen of vervaardigen dat hij onder zijn naam of merk op het grondgebied verhandelt of bestemt voor eigen gebruik;
b) is gevestigd op het grondgebied en een product op het grondgebied wederverkoopt of bestemt voor eigen gebruik dat door andere leveranciers is geproduceerd onder zijn eigen naam of merk. Daarbij wordt de wederverkoper niet als producent van het product aangemerkt als het merkteken van de producent, vermeld in punt a), op het product zichtbaar is;
c) is gevestigd op het grondgebied en beroepsmatig een product op de markt brengt;
d) is gevestigd buiten het grondgebied en een product via verkoop op afstand, in de zin van artikel I.8, 15° van het Wetboek van economisch recht, rechtstreeks of door gebruik van een online marktplaats, aan particuliere huishoudens of andere gebruikers dan particuliere huishoudens op het grondgebied verkoopt.
Diegene die uitsluitend voorziet in financiering op grond van of in het kader van een financieringsovereenkomst, en die de voor- en nadelen verbonden aan de eigendom niet draagt, wordt niet als producent van het product aangemerkt, tenzij hij ook optreedt als producent als vermeld in punt a) tot en met d);
69° producent van drukwerk : de uitgever of de persoon die handelt in opdracht van een buitenlandse uitgever, die drukwerk verspreidt in het Vlaamse Gewest. De uitgever is de persoon die het drukwerk laat aanmaken en die verantwoordelijk is voor de vorm en de inhoud;
70° puin : steenachtige fractie uit bouw- en sloopafval;
71° reclamedrukwerk : al het drukwerk dat minder dan vijfmaal per week verschijnt en waarin minder dan 30 % van de gedrukte oppervlakte besteed wordt aan artikelen met algemene informatie met uitzondering van flyers ter promotie van activiteiten van lokale verenigingen;
72° recyclagevoet : het percentage van het gewicht aan gerecycleerd drukwerk ten opzichte van het totale gewicht aan drukwerk dat tijdens het voorgaande kalenderjaar door om het even welke producent van om het even welk drukwerk verspreid werd in het Vlaamse Gewest;
```

### flemish-vlarema-2012 p-77b86ac4a5256143eb42db1e (cited by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
73° regeneratie van afvalolie : iedere recyclingshandeling waardoor basisoliën kunnen worden geproduceerd door raffinage van afvalolie, in het bijzonder door uit die olie de verontreinigende stoffen, oxidatieproducten en additieven te verwijderen;
74° reiniging van pcb-houdende apparaten : het geheel van werkzaamheden waardoor een pcb-houdend apparaat opnieuw gebruikt, gerecycleerd of onder veilige omstandigheden verwijderd kan worden. De vervanging, namelijk de werkzaamheden waarbij pcb's worden vervangen door een passende vloeistof die geen pcb's bevat, wordt ook als reiniging beschouwd;
74° /1 risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie : alle risicohoudende medische afvalstoffen, behalve als ze zijn opgenomen in de lijst, vermeld in bijlage 5.2.3.C;
75° ruimingsspecie : ruimingsspecie als vermeld in artikel 2, 36°, van het Bodemdecreet;
76° ...;
77° ...;
77° /1 sorteerinrichting voor bouw- en sloopafval: een vergunde inrichting voor het uitsorteren van bouw- en sloopafval via een aparte installatie. De sortering is een aparte activiteit en vindt plaats voor het eventuele breekproces;
77° /2 sluikstorten: het bewust ontwijken van de huishoudelijke afvalophaling of bedrijfsafvalophaling door afvalstoffen achter te laten of te storten op niet-reglementaire plaatsen, tijdstippen of in de foute recipiënten;
78° sorteerzeefgranulaat: gerecycleerd granulaat met d ≥ 4mm en Dmax ≤ 80 mm dat verkregen is na het uitsorteren, afzeven en kalibreren van puin met fysische verontreiniging of met asbestverdachte materialen. Het sorteerzeefgranulaat is afkomstig van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78°/1 sorteerzeefpuin: afgezeefde grove inerte puinfractie met een korrelmaat groter dan 20 mm die verkregen is na het uitsorteren van puin met fysische verontreinigingen of asbestverdachte materialen, en die afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
78/1/1° stalmest: mest als vermeld in artikel 3, §5, 19°, van het Mestdecreet;
79° sorteerzeefzand: gerecycleerd granulaat met Dmax = 20 mm dat verkregen is bij het uitsorteren van puin met fysische verontreinigingen en asbestverdachte materialen, en dat afkomstig is van een sorteerinrichting die beschikt over een kwaliteitsborgingssysteem als vermeld in het eenheidsreglement voor gerecycleerde granulaten;
79° /1 thuisverzorging: de geneeskundige of diergeneeskundige behandelingen in het huis van de belanghebbende, verstrekt door de beoefenaar van een geneeskundig beroep, al dan niet in georganiseerd verband;
80° ...;
81° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
82° tussenhandelaar : iedere natuurlijke persoon of rechtspersoon die producten verdeelt aan één of meer eindverkopers of andere tussenhandelaars in het Vlaamse Gewest;
83° vergisting : gecontroleerd afbraakproces door micro-organismen van organisch-biologisch afval en ander organisch-biologisch materiaal in afwezigheid van zuurstof waardoor biogas en een gehomogeniseerd product (het digestaat) worden gevormd;
83°/0 verordening (EU) 2023/1542: verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
83°/0/1 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
83°/0/2 verordening (EU) 2019/1020: verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011.
```

### flemish-vlarema-2012 p-1e5fa9937a4ce347a11bc178 (context by lk-dc842b32-fd3e-4308-b671-1444d5b69e64)

```text
83° /1 verstoking: een procedé als vermeld in bijlage 1, 41, van de verordening (EU) 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
84° vervoer van afvalstoffen : afvalstoffen van de ene plaats naar de andere brengen over de openbare weg, spoorweg, waterweg, via luchtvaart of via pijpleiding;
85° vervoerder van afvalstoffen : de natuurlijke persoon of rechtspersoon die in opdracht van derden beroepsmatig afvalstoffen vervoert. Beroepsmatig houdt in dat afvalstoffen worden vervoerd in het kader van een professionele activiteit, ongeacht of deze professionele activiteit exclusief bestaat uit het vervoer en de inzameling van afvalstoffen of bestaat uit het, al dan niet occasioneel, inzamelen en vervoeren van afvalstoffen als onderdeel van een bredere professionele activiteit;
86° ...;
87° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
87° /1 ...;
88° vormgegeven bouwstof: een bouwstof die:
a) een proefstuk kan omvatten waarvan de afmeting van twee van de drie dimensies groter dan 40 millimeter is;
b) een druksterkte heeft van minstens 9,0 N/mm2, bepaald volgens de proefmethode uit de NBN-reeksen, aangepast aan het eindproduct;
89° wegwerpluier: luier die bestemd is voor eenmalig gebruik, of delen ervan;
89° /1 zeefzand van asfalt : brekerzeefzand en brekerzand van asfalt bekomen voor en na het breken of zeven van het asfaltpuin en freesasfalt;
90° zuiveringsslib :
a) slib dat afkomstig is van zuiveringsinstallaties voor huishoudelijk of stedelijk afvalwater;
b) slib dat afkomstig is van zuiveringsinstallaties voor bedrijfsafvalwater;
91° zwerfvuil : klein vast afval dat terug te vinden is op een niet daarvoor bestemde plaats.
92°...;
93° ...;
94° ...;
95° ...
```

### flemish-vlarema-2012 p-d20245a7032a40666e3a4b65 (context by lk-df45988d-de70-4dbf-a08b-545769de3fa3)

```text
§2. Voor alle sloop-, renovatie- of ontmantelingswerken, vermeld in artikel 4.3.3, paragraaf 1, moet een sloopattest afgegeven worden door een erkende sloopbeheerorganisatie, tenzij het anders bepaald is in de conformverklaring van het sloopopvolgingsplan..
```

### flemish-vlarema-2012 p-5d36d7d7d0e10300824aebc2 (cited by lk-df45988d-de70-4dbf-a08b-545769de3fa3)

```text
§3. Het sloopattest attesteert de gescheiden inzameling van het sloopmateriaal en de traceerbaarheid van de herkomst tot aan de gecontroleerde verwerking van de sloopmaterialen. Het sloopattest wordt pas afgeleverd nadat het traceerbaarheidssysteem van een erkende sloopbeheerorganisatie correct is doorlopen.
De voorwaarden waaraan een traceerbaarheidssysteem moet voldoen, worden opgenomen in een standaardprocedure die wordt vastgesteld door de minister, op voorstel van OVAM.
De standaardprocedure bepaalt:
1° ...;
2° de voorwaarden tot het behalen van een conformiteitsverklaring voor het sloopopvolgingsplan door een erkende sloopbeheerorganisatie binnen dertig werkdagen na de ontvangst van het sloopopvolgingsplan. Die conformiteitsverklaring kan een advies bevatten over de hergebruiks- en verwerkingsmogelijkheden van de sloopmaterialen;
2°/1 de voorwaarden waaronder de sloopbeheerorganisatie het sloopopvolgingsplan onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn van dertig werkdagen opnieuw te lopen vanaf de ontvangst van de verduidelijkingen;
3° de voorwaarden waaronder een controleverslag door een deskundige vereist is. Het controleverslag moet worden goedgekeurd door een erkende sloopbeheersorganisatie;
4° de voorwaarden tot het aanvragen en het verkrijgen van een verwerkingstoelating door een erkende sloopbeheersorganisatie binnen vijf werkdagen na de ontvangst van de aanvraag voor de afvoer en verwerking van sloopmateriaal door de uitvoerder van de bouw-, infrastructuur-, sloop-, ontmantelings- en renovatiewerken, voorafgaand aan de afvoer en verwerking van het sloopmateriaal bij de bestemmeling;
5° een controlesysteem dat het mogelijk maakt het transport van herkomst tot aan de gecontroleerde verwerking te traceren. Dit controlesysteem bevat minstens de verplichte vermelding van de aanwezigheid van een verwerkingstoelating in de identificatieformulieren bij het transport van sloopmateriaal en in het acceptatieregister;
6° het opsturen van een ontvangstbevestiging van de geleverde hoeveelheid sloopmateriaal door de bestemmeling van het materiaal naar de erkende sloopbeheersorganisatie;
7° de voorwaarden voor de aflevering en de inhoud van een sloopattest door de erkende sloopbeheerorganisatie binnen een termijn van dertig werkdagen na de ontvangst van de aanvraag;
8° de voorwaarden waaronder de sloopbeheerorganisatie de aanvraag van het sloopattest onvolledig kan verklaren en aanvullingen kan vragen. In dat geval wordt de termijn van dertig werkdagen geschorst vanaf de verzending van het verzoek om aanvullingen en begint de termijn opnieuw te lopen vanaf de ontvangst van de verduidelijkingen.
De minister kan nadere regels vaststellen voor de procedure tot aanvraag van een sloopattest.
```

### flemish-vlarema-2012 p-65935d2c3645ac4327a4c323 (context by lk-df45988d-de70-4dbf-a08b-545769de3fa3)

```text
§ 1. Om als sloopbeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan de volgende voorwaarden voldoen:
1° opgericht zijn als een vereniging zonder winstoogmerk conform de bepalingen van het Wetboek van vennootschappen en verenigingen van 23 maart 2019, en als leden alleen organisaties hebben zonder winstgevend doel;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij de uitvoering van bouw- en sloopwerken. Een sloopbeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties zitten die voldoende representatief zijn voor de sectoren die actief zijn in de uitvoering van bouw- en sloopwerken;
3° de leden van de raad van bestuur kunnen aantonen dat ze voldoende onafhankelijk zijn van individuele bedrijven;
4° als statutair doel `het afleveren van sloopattesten, het leveren van studiewerk over selectieve sloop, het slopen en verwerken van afvalstoffen afkomstig van bouw- en sloopwerken en het verstrekken van informatie en advies over bouw- en sloopmaterialen' hebben;
5° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis hebben van milieu en traceerbaarheidssystemen;
6° voldoen aan een intern systeem dat de organisatie in staat stelt de taken die opgelegd zijn krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en het bijhouden van de volgende registers, die ter inzage van de toezichthoudende overheid op de exploitatiezetel liggen:
a) een klachtenregister;
b) een register van de sloopopvolgingsplannen, met inbegrip van de opmerkingen van de slooporganisatie op die verslagen. De sloopopvolgingsplannen inclusief de opmerkingen van de slooporganisatie worden gedurende een termijn van vijf jaar bewaard;
c) een register van conformverklaringen van selectieve sloop. Die conformverklaringen worden gedurende een termijn van vijf jaar bewaard;
d) een register van de sloopattesten. De sloopattesten worden gedurende een termijn van vijf jaar bewaard;
7° beschikken over een traceerbaarheidssysteem dat minstens voldoet aan de voorwaarden, vermeld in artikel 4.3.5, § 3;
88° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
9° voor de bestuurders en de personen die de rechtspersoon kunnen verbinden: beschikken over burgerlijke en politieke rechten en de laatste vijf jaar geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving in een lidstaat van de Europese Unie;
10° op verzoek van de OVAM de gegevens verstrekken over specifieke transporten;
11° op verzoek van de OVAM de gegevens verstrekken over de aard, de herkomst, de kwaliteit en de kwantiteit van de materiaalstromen, zoals opgenomen in het sloopattest.
In de gevallen, vermeld in het eerste lid, 10° en 11°, worden alle documenten in een leesbare en verstaanbare vorm aan de OVAM bezorgd.
```

### flemish-vlarema-2012 p-f74ac3fa10fe68fa7a898b7d (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Als bij één afvalstoffenproducent tijdens dezelfde ophaling het bedrijfsrestafval uit verschillende recipiënten wordt meegenomen, gebeurt de visuele controle bij elke recipiënt. Als in meerdere recipiënten afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er maar één non-conformiteit opgemaakt.
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-926a3ee84e32955fd3f9e56c (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Het bedrijfsafval van elke eerste afvalstoffenproducent wordt uitgekipt op een daartoe vergunde locatie. Daar gebeurt een grondige visuele controle op de sorteerplicht. Tijdens de controle hoeven gesloten zakken niet te worden geopend. Als de zak doorzichtig is of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd volgens een visuele controle en voor zover dat mogelijk is zonder de zak te openen.
```

### flemish-vlarema-2012 p-46b672e302a16e7e2c2770cb (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472)

```text
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-f486e231faa8f3a68ee0e09b (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het non-conformiteitenregister worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist.
```

### flemish-vlarema-2012 p-b64f24340b271064fe43e691 (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin volgende elementen worden beschreven:
1° de datum van de non-conformiteit;
2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen.
Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het register. De OVAM voorziet in een standaardformaat voor het register en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht.
Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM en waarin overtreders in kaart worden gebracht. De gegevens in dat centraal non-conformiteitenregister zijn niet openbaar, wel raadpleegbaar door toezichthouders in het kader van handhaving. De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden.
```

### flemish-vlarema-2012 p-02e9ea97f5d2d17760d511ca (context by lk-f7911266-c211-4ef2-b246-36f2bcba1472)

```text
Elke willekeurige partij van 10 m3 bedrijfsrestafval, ongeacht de dichtheid, die naar verbranding wordt afgevoerd of verbrand, mag voor de afvalstromen, vermeld in punt 1° en 2°, samengesteld zijn uit:
1° tot 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 1 m2;
b) maximum drie stukken houtafval met een oppervlakte van meer dan 1 m2;
c) maximum drie stukken stammig groenafval met een lengte van meer dan 1 m;
d) maximum drie stukken metaal met een oppervlakte van meer dan 1 m2 of met een lengte van meer dan 1 m;
e) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 1 m2;
f) maximum drie stukken puin met een oppervlakte van meer dan 1 m2;
g) maximum één pakket transparante of witte kunststoffolie van meer dan 60 liter;
h) maximum drie stukken recycleerbare harde kunststoffen met een oppervlakte van meer dan 1 m2;
i) nul doorzichtige zakken gevuld met PMD;
j) nul doorzichtige zakken gevuld met EPS;
k) nul stukken gevaarlijk afval, AEEA, kga, afvalbanden en asbestcement en asbesthoudende afvalstoffen;
2° vanaf 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m2;
b) maximum dertig liter samen verpakt papier en karton;
c) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m2 met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;
d) maximum dertig liter samen verpakt houtafval;
e) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;
f) maximum zestig liter samen verpakt groenafval;
```

### flemish-vlarema-2012 p-2bb47cb7147d59dea3836b96 (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De vergunde verwerker die rechtstreeks bedrijfsrestafval aanvaardt van een eerste afvalstoffenproducent zonder tussenkomst van een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, leeft de bepalingen van onderafdeling 5.5.4 na.
In afwijking van artikel 5.5.4.5 kan de vergunde verwerker, vermeld in het eerste lid, die afval weigert, dat niet doen tijdens de ophaling bij de klant, maar wel door het niet aanvaarden van het afval op de site. Hierdoor is de afvalstoffenproducent verplicht terug te keren met de vracht.
```

### flemish-vlarema-2012 p-c6da8c91f95933fd5e8979b9 (cited by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, toont aan of het door hem naar verbranding afgevoerde of verbrande bedrijfsrestafval valt onder de regels van onderafdeling 5.5.3, 5.5.4 of 5.5.5. Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4. Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4.
```

### flemish-vlarema-2012 p-706f1c7dd0963abfbdf2aafe (context by lk-f7911266-c211-4ef2-b246-36f2bcba1472, lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, beschikt over een uitgeschreven procedure die omschrijft hoe binnen het bedrijf verzekerd wordt dat aan de voorwaarden, vermeld in deze afdeling voldaan wordt. Bij de vergunde verwerker kan dat geïntegreerd worden in het werkplan.
```

### flemish-vlarema-2012 p-aeeb06b1a4b0111849e023c3 (context by lk-f9548b46-8728-4e57-b10b-7018ad8dfc00)

```text
Gesmolten dierlijke vetten afgeleid van categorie 1-, 2- en 3-materiaal mogen verstookt worden als aan al de volgende criteria voldaan wordt:
1° de dierlijke vetten ontstaan in een conform verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 erkende verwerkingsinstallatie;
2° de verbrandingsinstallatie waarin de dierlijke vetten als brandstof verstookt of verbrand worden, is vergund en erkend voor het verstoken of het verbranden van dierlijke vetten;
3° voor de gesmolten dierlijke vetten afgeleid van categorie 3-materiaal werd conform artikel 4.5.3 van dit besluit een afwijking op het verbrandingsverbod verkregen.
In dit artikel wordt verstaan onder:
1° categorie 1-materiaal: categorie 1-materiaal als vermeld in artikel 8 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
2° categorie 2-materiaal: categorie 2-materiaal als vermeld in artikel 9 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002.
```

### flemish-vlarema-2012 p-5c62fef5512df8eed5efd084 (context by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De inzamelaar, de afvalstoffenhandelaar of -makelaar van bedrijfsrestafval, alsook de verwerker die bedrijfsrestafval rechtstreeks van een afvalstoffenproducent aanvaardt, weegt elk recipiënt waarin het bedrijfsrestafval wordt aangeboden en vermeldt dat gewicht op de factuur voor de klant. De kosten die gepaard gaan met de verwerking van dit werkelijk aangeboden gewicht aan bedrijfsrestafval, worden door de inzamelaar, afvalstoffenhandelaar of -makelaar of verwerker op basis van dat gewicht gefactureerd aan de afvalstoffenproducent. De kosten die gepaard gaan met de door het Vlaamse gewest bepaalde heffingen, vermeld in artikel 46 van het Materialendecreet, worden daarbij altijd apart op de factuur vermeld. Dat geldt ook als de inzamelaar, de afvalstoffenhandelaar of -makelaar of de verwerker zelf niet heffingsplichtig is, maar het bedrijfsrestafval in een latere fase wordt afgevoerd naar een heffingsplichtige. Deze verplichting geldt niet voor de gemeentelijke opcentiemen.
Het eerste lid is niet van toepassing als het bedrijfsrestafval uitsluitend wordt ingezameld of aangeboden in zakken met een inhoud die kleiner dan 120 liter is. In dat geval kan de factuur worden opgesteld aan de hand van een gemiddeld gewicht van dergelijke zakken.
```

### flemish-vlarema-2012 p-2066c36fb08e4da78d182688 (cited by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Er gebeurt een visuele controle op de sorteerplicht op het moment dat het bedrijfsrestafval wordt opgehaald bij de eerste afvalstoffenproducent, vooraleer het afval in het voertuig wordt geladen.
In afwijking van het eerste lid kan een visuele controle ook gebeuren tijdens de lediging van de recipiënten in het voertuig, als de afvalstoffen worden herkend via een camerasysteem en een dergelijk systeem aantoonbaar performanter werkt dan een visuele controle die voorafgaat aan de lediging van de recipiënt. Een dergelijk camerasysteem moet door de OVAM goedgekeurd worden voor het in gebruik kan worden genomen. De OVAM baseert zich daarbij op de informatie die de inzamelaar, handelaar of makelaar aanlevert en die de performantie aantoont.
```

### flemish-vlarema-2012 p-56807515f260a3ab92c9b1ea (cited by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De visuele controle gebeurt door minstens een inspectie van de afvalstoffen die aan de oppervlakte van het recipiënt zichtbaar zijn. Als de inzameling gebeurt door middel van containers met deksel, wordt het deksel van de container geopend om de controle uit te voeren. Gesloten zakken hoeven niet te worden geopend. Als de zak doorzichtig is, of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd voor zover dat mogelijk is zonder de zak te openen. Dat geldt zowel voor de ophaling die alleen met zakken gebeurt, als voor de ophaling met zakken die in een container of ander recipiënt aan de oppervlakte zichtbaar zijn.
```

### flemish-vlarema-2012 p-17213489d33d9f37626cffc1 (context by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag een afvalstoffenproducent er nooit toe aanzetten gebruik te maken van ondoorzichtige zakken, voor zover dat als doel heeft de sorteerplicht of de visuele controle op die sorteerplicht te ontwijken.
```

### flemish-vlarema-2012 p-90eeb527fd467758cc27710e (cited by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Als bij de visuele controle afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt een non-conformiteit opgesteld. Elke non-conformiteit wordt bijgehouden in een non-conformiteitenregister, met uitzondering van non-conformiteiten die betrekking hebben op eenmanszaken zonder rechtspersoonlijkheid, waarin de volgende elementen worden beschreven:
1° de datum van de non-conformiteit;
2° de naam en het ondernemingsnummer van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
3° het vestigingsnummer of ophaaladres van de afvalstoffenproducent waarbij de non-conformiteit werd opgesteld;
4° een duidelijke omschrijving van de non-conformiteit, met minstens een beschrijving van de afvalstoffen die zijn waargenomen en die onder de sorteerplicht vallen.
Het non-conformiteitenregister wordt bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouders en de houder van het non-conformiteitenregister. De OVAM voorziet in een standaardformaat voor het non-conformiteitenregister en stelt dat op de website ter beschikking. Bij de uitwisseling is het gebruik van dat sjabloon verplicht.
Als alternatief kan de inzamelaar, afvalstoffenhandelaar of -makelaar zijn non-conformiteiten bijhouden in een centraal non-conformiteitenregister dat wordt beheerd door de OVAM, waarin overtreders in kaart worden gebracht. De gegevens in dat centraal non-conformiteitenregister zijn niet openbaar, wel raadpleegbaar door toezichthouders in het kader van handhaving. De gegevens in het centraal non-conformiteitenregister worden gewist na 18 maanden.
```

### flemish-vlarema-2012 p-20bf80a7d81f9007a355e5a7 (context by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
De afvalstoffenproducent waarbij een non-conformiteit is vastgesteld, wordt door de inzamelaar, afvalstoffenhandelaar of -makelaar uiterlijk de volgende werkdag op de hoogte gebracht van de opgemaakte non-conformiteit. Alle elementen, vermeld in artikel 5.5.3.4, worden daarbij aan de afvalstoffenproducent meegedeeld, alsook de melding dat hij vermoedelijk de wettelijke sorteerplicht heeft overtreden.
```

### flemish-vlarema-2012 p-a703fb544549d68b3ca06928 (context by lk-fce8ee9a-2183-40f1-987d-baacb275bedd)

```text
Elke weigering van gevaarlijk of niet-gevaarlijk afval, waarbij het afval niet wordt meegenomen, wordt bijkomend genoteerd in het register, vermeld in artikel 5.5.3.4.
```

### flemish-vlarema-2012 p-9a7a65a950cb59f0350a5b23 (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§2. Bestaande kunststoffen geluidsschermen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen geluidsschermen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-4ffe920c5aea79c2df0f742d (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§1. Het gebruik van kunststoffen raamsystemen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet gedeeltelijk geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
De kunststoffen raamsystemen moeten gemiddeld over de totale hoeveelheid kunststoffen in het raamsysteem, voor minimaal 30% uit gerecycleerde kunststoffen bestaan vanaf 1 januari 2026.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen raamprofielen garandeert.
```

### flemish-vlarema-2012 p-9fc46c872120638ce464ec78 (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§3. Bestaande kunststoffen raamsystemen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen raamsystemen uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-69e118b9bcb744ad25d144f0 (context by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§3. Bestaande kunststoffen rolcontainers voor afval die in gebruik genomen zijn voor 1 januari 2024, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen rolcontainers voor afval uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-023c899f98bd24351453ddcc (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§1. Het gebruik van niet-transparante kunststoffen geluidsschermen voor buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op 80% vanaf 1 januari 2026, waarvan minstens de helft bestaat uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling, die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen geluidsschermen garandeert.
```

### flemish-vlarema-2012 p-6f9960d26fff1046f99b9a9d (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§3. Bestaand meubilair met kunststoffen onderdelen voor de openbare buitenruimte dat al in gebruik genomen is voor 1 januari 2024, valt niet onder het verbod, vermeld in paragraaf 1.
Meubilair met kunststoffen onderdelen uit bestaande voorraden dat aangekocht is voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mag nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-129b9a761ec22e85f6c76a95 (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§1. Het gebruik van kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2026.
Het minimaal gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 50% vanaf 1 januari 2026, waarvan minstens de helft bestaande uit postconsumer kunststoffen.
2° 90% vanaf 1 januari 2028, waarvan minstens de helft bestaande uit postconsumer kunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen garandeert.
```

### flemish-vlarema-2012 p-ac58d1ddf9d4c42c968b12ab (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§2. Bestaande kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen in buitentoepassingen die bestemd zijn voor openbare aanbestedingen en die al in gebruik genomen zijn voor 1 januari 2026, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen afdekplaten voor kabels, gasleidingen en andere nutsvoorzieningen voor buitentoepassingen uit bestaande voorraden, die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-2bd2dcd42a2c8b8febd73719 (context by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§2. Kweekpotten, plantentrays en kweektrays die als verpakking worden ingezet, vallen niet onder het verbod.
Bestaande kweekpotten, plantentrays en kweektrays die voor een eerste keer in gebruik genomen zijn voor 1 januari 2024, vallen niet onder het verbod, vermeld in paragraaf 1.
Kunststoffen kweekpotten, plantentrays en kweektrays uit bestaande voorraden die aangekocht zijn voor de ingangsdatum van het verbod, vermeld in paragraaf 1, mogen nog onbeperkt in gebruik genomen worden na de ingang van het verbod.
```

### flemish-vlarema-2012 p-bf2e0a67fbd5da12169a03a8 (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§1. Het gebruik van meubilair met kunststoffen onderdelen in de openbare buitenruimte, waarbij de kunststofonderdelen niet geproduceerd zijn op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2024.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 80% vanaf 1 januari 2024, en van dit percentage moet minstens 75% bestaan uit postconsumerkunststoffen;
2° 90% vanaf 1 januari 2026, waarvan minstens 75% bestaand uit postconsumerkunststoffen.
Bij het inzetten van gerecycleerde kunststoffen moet het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen worden door een certificatie, zoals QA-CER of gelijkwaardig, dat uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststofonderdelen van het meubilair garandeert.
```

### flemish-vlarema-2012 p-5ca9aa0e3f5e75480040c254 (cited by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§2. Verbindingselementen in kunststof die bestemd zijn om de verschillende onderdelen van het meubilair met elkaar te verbinden tot één structureel geheel, vallen niet onder het verbod, vermeld in paragraaf 1.
```

### flemish-vlarema-2012 p-a7e51d92849ecc4672494e6d (context by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
De eigenaar van een toegankelijke constructie met risicobouwjaar hoeft niet te beschikken over een geldig asbestinventarisattest als de grondoppervlakte van die constructie kleiner is dan 20 m2. Als meerdere toegankelijke constructies met risicobouwjaar aanwezig zijn, moet de som van de grondoppervlaktes kleiner dan 20 m2 zijn. Onder grondoppervlakte wordt verstaan: de loodrechte, horizontale projectie op het maaiveld van het dak gemeten aan de buitenzijden.
In afwijking van het eerste lid moet een eigenaar van een toegankelijke constructie met risicobouwjaar met een grondoppervlakte kleiner dan 20 m², die deel uitmaakt van een grotere toegankelijke constructie met een grondoppervlakte gelijk aan of groter dan 20 m², beschikken over een asbestinventarisattest.
```

### flemish-vlarema-2012 p-22969dfd71cc5b3ab9791d3f (context by lk-fe57cf67-58e5-4e3e-a28d-ebde95517f83)

```text
§1. Het gebruik van ondergrondse drukloze buizen met een diameter van 110 mm tot en met 400 mm voor de afvoer van regen- en afvalwater die zijn geproduceerd uit pvc, aanbesteed door de gemeentelijke, provinciale en Vlaamse overheid, en die niet worden geproduceerd op basis van gerecycleerde kunststoffen, is verboden vanaf 1 januari 2027.
Het minimale gehalte aan gerecycleerde kunststoffen is vastgelegd op:
1° 5% vanaf 1 januari 2027, volledig bestaand uit postconsumer-pvc;
2° 10% vanaf 1 januari 2030, volledig bestaand uit postconsumer-pvc.
Als gerecycleerde kunststoffen worden gebruikt, wordt het gedeclareerde gehalte aan gerecycleerde kunststoffen bewezen door een certificatie, zoals QA-CER of gelijkwaardig, die uitgereikt wordt door een geaccrediteerde instelling die de oorsprong en het gehalte aan gerecycleerde kunststoffen in de kunststoffen buizen voor de afvoer van regenwater en afvalwater garandeert.
```

### flemish-water-catchment-activities-decree-1985 p-6dfefa481af95077a88b2796 (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
Voor de toepassing van onderhavig besluit wordt verstaan onder:
1° "handelingen": alle zaken bedoeld in artikel 3, § 1, 3°, a en b van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
2° "stoffen van lijst I of II": produkten of stoffen, die stoffen bevatten, behorend tot de families en groepen van stoffen, opgenomen in de lijsten I of II, gevoegd in bijlage bij dit besluit;
3° "waterwingebieden en beschermingszones type I, II of III", de respectievelijke waterwingebieden en beschermingszones afgebakend overeenkomstig het besluit van de Vlaamse regering van 27 maart 1985, houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones;
4° decreet : decreet van 8 februari 2013 houdende duurzaam gebruik van pesticiden in het Vlaamse Gewest.
```

### flemish-water-catchment-activities-decree-1985 p-dc8f97b9824d5261ebc0ba88 (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
In de waterwingebieden en beschermingszones type I zijn uitsluitend volgende handelingen toegelaten:
1° de handelingen die noodzakelijk zijn voor de produktie van drinkwater;
2° de handelingen die de bescherming van het grondwater tot doel hebben;
3° de handelingen die de kwaliteit van het grondwater niet kunnen verontreinigen op voorwaarde dat:
a) de betrokken drinkwatermaatschappij een gunstig advies verleent;
b) het geen behandeling betreft, verboden overeenkomstig artikel 3 en artikel 5.
```

### flemish-water-catchment-activities-decree-1985 p-2c23db7b867ae67cb3117ef2 (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
§ 1. In dit artikel wordt verstaan onder :
1° afdeling, bevoegd voor grondwater: afdeling van de Vlaamse Milieumaatschappij die bevoegd is voor het operationele waterbeheer;
2° besluit : besluit van de Vlaamse Regering van 15 maart 2013 houdende nadere regels inzake duurzaam gebruik van pesticiden in het Vlaamse Gewest voor niet-land- en tuinbouwactiviteiten en de opmaak van het Vlaams Actieplan Duurzaam Pesticidengebruik.
```

### flemish-water-catchment-activities-decree-1985 p-cffc124eaa6637b16eef6c5a (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
[In de beschermingszones type II zijn de volgende handelingen verboden:
1° het direct lozen van stoffen van lijst I of II;
2° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elke stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten;
3° het besproeien en bevloeien met afvalwaters;
4° het inrichten van stortplaatsen;
5° het oprichten van begraafplaatsen;
6° het installeren van rioolwaterzuiveringsinstallaties of installaties voor verwerking van afval;
7° boringen, ontgrondingen, graafwerken van meer dan 2,50 m onder het maaiveld, uitgezonderd peilputten;
8° de opslag van drijfmest in ondergrondse of bovengrondse opslagruimten;
9° het gebruik van sleuf- en grondsilo's;
10° het aanleggen van mestvaalten;
11° het aanleggen van leidingen met een minimumlengte van 100 m voor het transport van stoffen van de lijst I of II. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-91403191b54437be8b997a28 (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
[In de beschermingszones type III zijn de volgende handelingen verboden:
1° het inrichten van stortplaatsen;
2° het direct lozen van stoffen van lijst I of II;
3° het indirect lozen, deponeren, opslaan op of in de bodem, uitstrooien en het vervoeren van stoffen van lijst I of II, uitgezonderd indien:
- bedoelde stoffen slechts in zulk een geringe hoeveelheid en concentratie de stoffen van lijst I of II bevatten, dat elk gevaar voor een verontreiniging van het ontvangende grondwater nu of in de toekomst is uitgesloten. De Vlaamse regering kan voor elk stof van lijst I of II deze hoeveelheid en concentratie vaststellen;
- bedoelde stoffen nodig zijn voor de produktie van drinkwater;
- het de opslag van koolwaterstoffen betreft, voor zover de opslagtank voldoet aan de bepalingen van titel II van het Vlarem;
- bedoelde stoffen nodig zijn voor een normale bemesting van landbouwgronden, voor zover de bemesting gebeurt overeenstemming de bepalingen van het decreet van 23 januari 1991 inzake de bescherming van het leefmilieu tegen de verontreiniging door meststoffen en zijn uitvoeringsbesluiten. (verv. B.V.R. 1 juni 1995, art. 7.1.2.1, I: 31 juli 1995) ]
```

### flemish-water-catchment-activities-decree-1985 p-5c83d20e92824fc138baf3ee (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
(ing. B.V.R. 20 december 1995, art. 1) ] [In bijlage II, gevoegd bij dit besluit worden de beschermingszones type III opgenoemd waar ontheffing gegeven wordt van de maximale hoeveelheid meststoffen die wordt toegelaten per ha en per jaar, bepaald in artikel 15, § 7 van het decreet tot het niveau bepaald in artikel 13bis en artikel 14 van het decreet. (verv. B.V.R. 31 maart 2000, art. 9, I: 1 januari 2000) ]
```

### flemish-water-catchment-activities-decree-1985 p-d55bf7c4a66ae024c0ecbe42 (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
§ 5. De gegevens van het pesticidengebruik, vermeld in paragraaf 3, eerste lid, 1° en 2°, worden tot vijf jaar na gebruik bijgehouden door de gebruiker. DoorhetVlaamse Gewest, de Vlaamse Gemeenschap en alle diensten en agentschappen die er van afhangen, de provinciale overheden, de gemeenten, de autonome gemeentebedrijven en de polders en wateringen wordt gerapporteerd op de wijze, vermeld in artikel 8, § 1, van het besluit.
Met het oog op de opmaak van de indicatoren, vermeld in artikel 9, eerste lid, van het decreet, kunnen de door de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, gemachtigde personeelsleden van de afdeling, bevoegd voor grondwater, de volgende gegevens opvragen :
1° de plaats van het gebruik;
2° de productnaam;
3° het erkenningsnummer of het toelatingsnummer;
4° de hoeveelheid die gebruikt is in dat jaar.
```

### flemish-water-catchment-activities-decree-1985 p-d00e896e3ab464ce1ecc982d (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
LIJST 1. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst I omvat de afzonderlijke stoffen van onderstaande families of groepen van stoffen.
1. Organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan.
2. Organische fosforverbindingen met uitzondering van pesticiden.
3. Organische tinverbindingen met uitzondering van pesticiden.
4. Stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben.
5. Kwik en kwikverbindingen.
6. Cadmium en cadmiumverbindingen.
7. Minerale oliën en koolwaterstoffen.
8. Cyaniden.
LIJST II. - FAMILIES EN GROEPEN VAN STOFFEN
Lijst II omvat de afzonderlijke stoffen en kategoriëen van stoffen van de onderstaande families die schadelijk zijn voor het grondwater.
1. De volgende metalloïden en metalen alsmede verbindingen daarvan:
1. zink
11. tin
2. koper
12. borium
3. nikkel
13. beryllium
4. chroom
```

### flemish-water-catchment-activities-decree-1985 p-a9209bfe4a3b843a56a674a7 (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
14. barium
5. lood
15. uranium
6. selenium
16. vanadium
7. arsenicum
17. kobalt
8. antimoon
18. thallium
9. molybdeen
19. tellurium
10. titaan
20. zilver
2. ...
3. Stoffen met een schadelijke werking op de smaak en/of geur van het grondwater alsmede verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. Organische siliciumverbindingen die toxisch of persistent zijn en stoffen waaruit dergelijke verbindingen kunnen ontstaan, met uitzondering van die welke biologisch onschadelijk zijn of die in water snel worden omgezet in onschadelijke stoffen.
5. Anorganische fosforverbindingen en elementair fosfor.
6. Fluoriden, chloriden.
7. Ammoniak, nitrieten en nitraten.
```

### flemish-water-catchment-activities-decree-1985 p-3776298a3899db019299824f (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
Dit besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
```

### flemish-water-catchment-delineation-decree-1985 p-e47f66dc6ed1b579c3bc5169 (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
Een waterwingebied wordt begrensd door de lijn die op maximaal 20 m afstand ligt van de buitengrenzen van de kunstwerken en inrichtingen, bestemd voor het winnen en verzamelen van grondwater.
```

### flemish-water-catchment-delineation-decree-1985 p-49095dc5291bd9b2a616870d (cited by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
De beschermingszones worden afgebakend als volgt:
1° de beschermingszones type I: door het geheel der punten, vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd die kleiner is dan 24 uur en met als minimale buitengrens voor deze zone, de grens van het waterwingebied;
2° de beschermingszone type II, "bacteriologische zone": door het geheel der punten vanwaar het water de putten, opvangplaatsen, enz. van het waterwingebied kan bereiken na een tijd van minder dan zestig dagen, met als buitenste maximale grens een lijn, gelegen op 150 m voor artesische grondwaterwinningen en 300 m voor alle andere;
3° de beschermingszone type III, "chemische zone": door het geheel der punten van het voedingsgebied van de grondwaterwinning, met voor freatische waterlagen als een buitenste grens, een lijn gelegen op maximum 2 000 m van de grens van het waterwingebied.
```

### flemish-water-catchment-delineation-decree-1985 p-e36b14b9bb98104d413e0a91 (context by lk-95a32afc-74fa-4947-bb5d-29ad08132e4c)

```text
Voor de bepaling van de tijd, die het grondwater nodig heeft om de winplaats te bereiken, wordt geen rekening gehouden met de tijd, die het water nodig heeft om in een oppervlaktelaag van 0,60 m dikte door de dringen in groengebieden, agrarische gebieden en bosgebieden en van 3 m in woon- en industriezones en ambachtelijke zones.
De begrenzing en afbakening van de beschermingszones mag natuurlijke of kunstmatige topografische richtpunten zoals wegen, waterlopen, afsluitingen, of administratieve grenzen zoals kadastrale secties omvatten, die dienstig kunnen zijn bij het zich oriënteren ter plaatse, zelfs wanneer hun ligging niet strikt beantwoordt aan de bepalingen van artikel 20.
```

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528)

```text
ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het
circulation normale est rétablie. normale verkeer hersteld.
Si, pour des raisons fortuites, la circulation normale ne peut pas être Indien om een of andere reden het normaal verkeer niet kan worden
rétablie, la signalisation du chantier est maintenue et complétée, hersteld, blijft de signalisatie van het werk staan en worden de
s’agissant de la signalisation de guidage et latérale, par des feux signalisatie van de geleiding en de zijdelingse signalisatie aangevuld
jaune-orange clignotants. met oranjegele knipperlichten.
Le signal F47 et le panneau indiquant en jaune sur fond noir le nom Het verkeersbord F47 en het bord waarop in het geel, op een zwarte
du responsable de la signalisation et son numéro de téléphone, sont achtergrond, de naam staat van de verantwoordelijke voor de signali-
placés conformément aux dispositions qui sont applicables pour satie en diens telefoonnummer, worden geplaatst overeenkomstig de
chaque catégorie de chantier. voorschriften voor elke categorie van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528)

```text
Art. 7. Chantiers de 6ème catégorie. Art. 7. Werken van 6e categorie.
7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou 7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op
sur la piste cyclable et à moins de 0,50 m du bord de celle-ci. het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° sur les voies publiques où la vitesse maximale autorisée est 7.1.1° op openbare wegen waarop de maximum toegelaten snelheid
inférieure ou égale à 50 km à l’heure : lager is dan of gelijk aan 50 km per uur :
Le véhicule utilisé pour les chantiers est, sur les parties avant et Het voertuig gebruikt bij de werken is op de voor- en achterkant
arrière, pourvu de bandes alternées de couleur rouge et blanche de voorzien van afwisselend rode en witte strepen van ten minste 0,10 m
0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à breed, die met de verticale as van het voertuig een hoek van ongeveer
la verticale du véhicule. 45° vormen.
Si la structure de ce véhicule ne permet pas d’avoir une surface d’au Indien de structuur van dit voertuig niet toelaat een oppervlakte van
moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen
inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde
largeur approximativement égale à celle du véhicule, revêtu des mêmes afwisselende strepen, met een hoogte van ten minste 0,50 m en een
bandes alternées, est fixé au véhicule. breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig
vastgemaakt.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17821
Ce véhicule est également équipé : Dit voertuig is eveneens uitgerust met :
- d’au moins deux feux jaune-orange clignotants, placés au-dessus du - ten minste twee oranjegele knipperlichten bovenop het voertuig
véhicule. aangebracht.
Ces feux peuvent clignoter indépendamment, simultanément ou en Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend
```

### gazette-1999-05-21-works-signalling-annexes p-c81efdf71928faffcbc33b91 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528)

```text
cadence; knipperen;
- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne - een verkeersbord A31 gericht naar het betrokken verkeer; de zijde
peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn
possible, ne peut se trouver à moins de 1,50 m du sol. onderrand mag zich, in de mate van het mogelijke, niet op minder dan
1,50 m boven de grond bevinden.
7.1.2° De plus, si la vitesse maximale autorisée est supérieure à 7.1.2° Indien de maximum toegelaten snelheid hoger is dan 50 km/h
50 km/h et inférieure ou égale à 90 km/h, un signal D1, dont la flèche en lager dan of gelijk aan 90 km/h, wordt bovendien een verkeersbord
est inclinée à environ 45° vers le sol indiquant la direction obligatoire D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden
est placé. Si la circulation est admise de part et d’autre du véhicule, un gericht is, die de verplichte rijrichting aangeeft, aangebracht. Indien het
signal F21 est placé au milieu du véhicule. Ces signaux sont dirigés vers verkeer aan de ene en de andere kant van het voertuig toegelaten is,
le trafic concerné et placés, dans la mesure du possible, à une hauteur wordt een verkeersbord F21 aangebracht op het midden van het
minimale de 1,50 m. Le signal D1 a un diamètre minimal de 0,70 m. Le voertuig. Deze verkeersborden worden gericht naar het betrokken
signal F21 a une dimension minimale de 0,60 m x 0,40 m. verkeer en in de mate van het mogelijke aangebracht op een hoogte van
ten minste 1,50 m. Het verkeersbord D1 heeft een diameter van ten
minste 0,70 m. Het verkeersbord F21 meet ten minste 0,60 m x 0,40 m.
7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à 7.1.3° Indien de maximum toegelaten snelheid hoger is dan 90 km
l’heure, le véhicule doit être équipé du dispositif du type II de per uur wordt het voertuig uitgerust met de inrichting van type II van
l’annexe 3 au présent arrêté. bijlage 3 bij dit besluit.
Ce véhicule est annoncé à environ 500 m par un véhicule de Dit voertuig wordt op ongeveer 500 m aangekondigd door een
présignalisation, sur lequel le dispositif du type I de l’annexe 3 au voorsignalisatievoertuig waarop de inrichting van type I van bijlage 3
```

### gazette-1999-05-21-works-signalling-annexes p-be33f0ce8664a4fe4ceca007 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528)

```text
présent arrêté est placé et sur lequel le signal A31 et éventuellement le bij dit besluit is aangebracht en waarop het verkeersbord A31 en
signal F79 sont apposés. eventueel het verkeersbord F79 zijn aangebracht.
7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la 7.2. Het voertuig dat gebruikt wordt voor werken uitgevoerd buiten
chaussée et/ou de la piste cyclable et à au moins 0,50 m du bord de de rijbaan en/of het fietspad op ten minste 0,50 m van de rand ervan,
celle-ci, est équipé comme prévu à l’article 7.1.1° is uitgerust zoals voorzien in artikel 7.1.1°.
7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier 7.3. Indien het bij de werken gebruikte voertuig niet kan voorzien
de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de worden van de hierboven voorziene uitrusting, wordt het vergezeld
sécurité pourvu de cet équipement. door een veiligheidsvoertuig dat deze uitrusting voert.
7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont 7.4. De voertuigen die gebruikt worden voor het berijdbaar houden
équipés d’au moins deux feux jaune-orange clignotants placés au-dessus van de wegen in de winter worden minstens uitgerust met twee
du véhicule. oranjegele knipperlichten bovenop het voertuig.
7.5. Les véhicules d’entretien de la voirie dont le gabarit et la 7.5. De voertuigen voor het onderhoud van de wegen, wanneer de
structure ne permettent pas de placer la signalisation requise dans le afmetingen en de structuur ervan het onmogelijk maken om de
présent article, sont équipés d’au moins deux feux jaune-orange signalisatie vereist bij dit artikel aan te brengen, worden minstens
clignotants placés au-dessus du véhicule et du signal A31. uitgerust met twee oranjegele knipperlichten bovenop het voertuig en
het verkeersbord A31.
Dans ce cas, le signal A31 a un côté d’au moins 0,40 m. Het verkeersbord A31 heeft in dit geval een zijde van ten minste
0,40 m.
```

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528)

```text
Art. 8. Signalisation des conteneurs. Art. 8. Signalisatie van containers.
8.1. Les conteneurs placés sur la voie publique doivent être pourvus 8.1. De containers die worden geplaatst op de openbare weg moeten
sur les parties avant et arrière de bandes alternées de couleur rouge et op de voor- en achterkanten voorzien zijn van afwisselende rode en
blanche de 0,10 m de largeur au minimum et inclinées d’environ 45° par witte strepen van ten minste 0,10 m breed die met de verticale as van de
rapport à la verticale du véhicule. container een hoek van ongeveer 45° vormen.
Si le conteneur n’offre pas une surface d’au moins 1,00 m2 divisée en Indien de container niet over een oppervlakte beschikt van ten
bandes ou si la hauteur de ces bandes est inférieure à 0,50 m, un minste 1,00 m2 waarop zulke strepen kunnen worden aangebracht of
panneau d’au moins 0,50 m de hauteur et d’une largeur approximati- indien die strepen minder dan 0,50 m hoog zijn, wordt een bord
vement égale à celle du conteneur, revêtu des mêmes bandes alternées, voorzien van dezelfde strepen, met een hoogte van ten minste 0,50 m en
est fixé audit conteneur. een breedte die ongeveer gelijk is aan die van de container, aan deze
container vastgemaakt.
17822 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
8.2. Un signal D1 d’un diamètre minimal de 0,70 m, dont la flèche est 8.2. Een verkeersbord D1 met een diameter van ten minste 0,70 m,
inclinée à environ 45° vers le sol, est placé du côté où la circulation est waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht
autorisée. is, wordt aangebracht aan de kant waar het verkeer toegelaten is.
Un feu jaune-orange clignotant est placé au-dessus du signal D1. Een oranjegeel knipperlicht wordt boven het verkeersbord D1
aangebracht.
8.3. Le conteneur est disposé de manière à n’autoriser la circulation 8.3. De container wordt zodanig geplaatst dat het verkeer slechts aan
que d’un côté. één zijde mogelijk is.
8.4. L’article 4.2., 3°, b), est applicable lorsque le conteneur oblige les 8.4. Artikel 4.2., 3°, b), is van toepassing wanneer de container zo
```

### walloon-worksite-signalling-decree-2020 p-e0300e295946f19451555156 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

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
Dossiernummer : 2020121626
Naar boven
Naar boven
```

### walloon-worksite-signalling-decree-2020 p-bea96af5bada3677ddad4c53 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Titel
2021040366
16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken [...] op de openbare weg(NOTA : Raadpleging van vroegere versies vanaf 11-02-2021 en tekstbijwerking tot 18-11-2024)
Bron: Waalse Overheidsdienst
Publicatie: 11 februari 2021
Nummer: 2021040366
bladzijde: 13088
Dossiernummer: 2020-12-16/26
Inwerkingtreding : 1 maart 2021
Deze tekst wijzigt de volgende tekst:
1999014134
1 gearchiveerde versie
1 uitvoeringbesluit
```

### walloon-worksite-signalling-decree-2020 p-5fe4e9e3c0092a901385962c (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisation de fin de chantier : 3.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier, ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
```

### gazette-1999-05-21-works-signalling-annexes p-e7c965988ff729d493b9bad5 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 4. Chantiers de 3ème catégorie. Art. 4. Werken van 3e categorie.
4.1. Chantiers gênant fortement la circulation. 4.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
17816 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
4.1.1° Signalisation à distance : 4.1.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
l’endroit où commence le chantier. inrichting aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage des signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval worden de verkeersborden A31 en C43 opgeno-
dispositif. men in de inrichting.
4.1.2° Signalisation sur place au début du chantier. 4.1.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-29eacceba3dda7c1ce469a24 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van onge-
placé au-dessus de la barrière; son bord inférieur se trouve au moins à veer 45° naar beneden gericht is, wordt geplaatst boven het hek; de
1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
signal. boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale d’un mètre l’un de l’autre. Le vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal
nombre de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
b) Si pour une raison quelconque, la barrière n’empêche pas b) Indien om een of andere reden het hek niet helemaal de toegang
entièrement d’avoir accès à la chaussée ou à la partie de la chaussée verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het
soustraite à la circulation, des cônes de trafic sont placés pendant le jour verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst
dans le prolongement de la barrière afin d’indiquer efficacement toute in het verlengde van het hek, ten einde gans het gedeelte van de
la partie de la voie publique rendue inaccessible aux usagers. openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is,
afdoende aan te duiden.
c) Si la circulation n’est autorisée que dans un seul sens sur la partie c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor
de la chaussée encore accessible à la circulation, la barrière placée à het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt
l’extrémité opposée du chantier et qui interdit la circulation sur cette boven het hek, geplaatst aan het tegenovergestelde uiteinde van het
même partie de la chaussée, est surmontée en son milieu par un signal werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules 1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op
et destinés à absorber les chocs. een voertuig bevestigd, mogen gebruikt worden.
1.11. Lorsque, sur une voie publique, différentes limitations de vitesse 1.11. Wanneer op een openbare weg verschillende snelheidsbeperkin-
sont instaurées, la vitesse maximale autorisée la plus élevée est prise en gen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid
compte pour fixer la catégorie du chantier. rekening gehouden om de categorie van het werk vast te stellen.
Les chantiers sont classés en six catégories De werken worden in zes categorieën gerangschikt.
Appartiennent : Behoren :
- à la 1ère catégorie, les chantiers établis sur autoroutes et sur les - tot de 1e categorie, de werken ingeplant op autosnelwegen en op
voies publiques où la vitesse maximale autorisée est supérieure à openbare wegen waar de maximum toegelaten snelheid hoger is dan
90 km/h; 90 km/h;
- à la 2ème catégorie, les chantiers établis sur les voies publiques où - tot de 2e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of
égale à 90 km/h; gelijk aan 90 km/h;
- à la 3ème catégorie, les chantiers établis sur les voies publiques où - tot de 3e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est inférieure ou égale à 50 km/h; de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- à la 4ème catégorie, les chantiers établis en dehors de la chaussée, - tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan
mais qui représentent un danger pour les piétons, les cyclistes et les maar die een gevaar betekenen voor de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues; bestuurders van tweewielige bromfietsen;
- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée - tot de 5e categorie, de werken die uitgevoerd worden tussen het
du jour et lorsqu’il est possible de voir distinctement jusqu’à une aanbreken van de dag en het vallen van de avond en wanneer het
```

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de opstelling van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmonté en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″ van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé sous a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag vervangen worden door of
dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal aangevuld met de inrichting van type I van bijlage 3 bij dit besluit
D1 est apposé. waarop het verkeersbord D1 is aangebracht.
4.1.3° Signalisation latérale : 4.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
```

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17817
4.1.4° Signalisation de fin de chantier : 4.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier, ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 50 m au maximum au-delà de la fin du b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
4.2. Chantiers gênant peu la circulation. 4.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
4.2.1° Signalisation à distance : 4.2.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
```

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3)

```text
l’endroit où commence le chantier. inrichting, aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage de signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A31 en C43
dispositif. opgenomen in de inrichting.
4.2.2° Signalisation sur place au début du chantier : 4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-452e9784-44b3-46c1-b228-00a94cebaa3a)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-6ae3b66b74e5c5141ee5f802 (cited by lk-452e9784-44b3-46c1-b228-00a94cebaa3a)

```text
Art. 5. Chantiers de 4ème catégorie. Art. 5. Werken van 4e categorie.
5.1. L’emplacement du chantier oblige les piétons, les conducteurs de 5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en
bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou la de bestuurders van tweewielige bromfietsen om het trottoir of fietspad
piste cyclable, sans emprunter la chaussée. te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisation à distance : 5.1.1° signalisatie op afstand :
un signal A31 complété par un panneau additionnel du type I de een verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier. bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het
werk.
5.1.2° signalisation sur place, au début du chantier : 5.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté doit être placé au début een inrichting van bijlage 4 bij dit besluit moet aan het begin van het
du chantier. Au moins un feu jaune-orange clignotant doit être placé sur werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht
le dispositif. op de inrichting geplaatst worden.
5.1.3° signalisation latérale : 5.1.3° zijdelingse signalisatie :
a) Le long du chantier, un couloir est aménagé : a) Langsheen het werk wordt een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (cited by lk-452e9784-44b3-46c1-b228-00a94cebaa3a)

```text
b) Le balisage latéral qui sépare la circulation des piétons, des b) De zijdelingse afbakening die het verkeer van de voetgangers, de
cyclistes et des conducteurs de cyclomoteurs à deux roues de celle des fietsers en de bestuurders van tweewielige bromfietsen van dat van de
autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2 andere weggebruikers scheidt, wordt aangebracht door een van de
au présent arrêté et éclairé de manière adéquate. middelen van type II van bijlage 2 bij dit besluit en op gepaste manier
verlicht.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een minimale
0,40 m. hoogte van 0,40 m.
c) Lorsque la différence de niveau entre le chantier et l’endroit où les c) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
d) La signalisation latérale est éclairée de manière adéquate au moyen d) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of gele lampen.
5.1.4° Signalisation de fin de chantier : 5.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
```

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (context by lk-452e9784-44b3-46c1-b228-00a94cebaa3a)

```text
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier, b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17819
5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes 5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en
et les conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou de bestuurders van tweewielige bromfietsen niet om het trottoir of het
la piste cyclable : fietspad te verlaten :
La signalisation mentionnée ci-après ne peut être placée pour autant De hierna vermelde signalisatie mag slechts geplaatst worden
que les piétons, les cyclistes et les conducteurs de cyclomoteurs à deux voorzover de voetgangers, de fietsers en de bestuurders van tweewie-
roues disposent d’un couloir d’au moins 1,00 m. lige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Si ce n’est pas le cas, le chantier est signalé conformément à Is dit niet het geval, dan wordt het werk gesignaleerd overeenkom-
l’article 5.1. du présent arrêté. stig artikel 5.1. van dit besluit.
5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m 5.2.1. Werken die ingeplant zijn over een afstand van meer dan
environ. ongeveer 20 m.
5.2.1.1° signalisation à distance : 5.2.1.1° signalisatie op afstand :
le signal A31, complété par un panneau additionnel du type I de het verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à environ 50 m. bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est a) De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 3°
applicable. is van toepassing.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir d’au moins fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone een gang aangebracht van ten minste 1,00 m breed. In dit geval is de
de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire. veiligheidszone voorzien in artikel 2.1.1.3° niet verplicht.
Dans ce cas : In dit geval wordt :
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, de bestuurders van tweewielige bromfietsen scheidt van dat van de
est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°; andere weggebruikers, aangebracht en verlicht overeenkomstig de
bepalingen van artikel 2.2.1. 3°;
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur de bestuurders van tweewielige bromfietsen scheidt van het werk
toute la longueur, soit par un dispositif rigide, soit par un filet de aangebracht, over de volledige lengte hetzij door een stevige inrichting
protection, et éclairé de manière adéquate. hetzij door een beschermnet, en op een gepaste manier verlicht.
2.2.2.4° Signalisation de fin de chantier : 2.2.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 4° is
applicable. van toepassing.
```

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 3. Chantiers de 2ème catégorie. Art. 3. Werken van 2e categorie.
3.1. Chantiers gênant fortement la circulation. 3.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
3.1.1° Signalisation à distance : 3.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier; vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 400 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 400 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. geplaatst op 150 m.
d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du d) Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt
signal de danger à moins que la disposition des lieux n’impose déjà onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteld-
avant une vitesse inférieure. heid niet voordien reeds een lagere snelheid vereiste.
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
```

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
placé. Dans ce cas, les signaux A31 ou des signaux de danger plus geplaatst. In dit geval, worden de verkeersborden A31 of beter
appropriés et C43 sont incorporés dans ce dispositif. aangepaste gevaarsborden en C43 opgenomen in de inrichting.
f) Lorsque le nombre de bandes de circulation diminue ou lorsque les f) Wanneer het aantal rijstroken vermindert of wanneer de rijstroken
bandes de circulation se déportent, un signal du type F79 à F85 est uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst,
placé, sauf si une seule bande de circulation reste disponible pour la behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer
circulation dans les deux directions et que la circulation est réglée par in beide richtingen en dit verkeer geregeld wordt door de verkeersbor-
les signaux B19 et B21 ou par des signaux lumineux de circulation. den B19 en B21 of door verkeerslichten.
Ce signal est placé à 500 m avant le signal A31 prévu au b). Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord
A31 voorzien onder b).
Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où In dit geval wordt een geleiding aangebracht vanop een afstand van
commence le chantier. 50 m vanaf het begin van het werk.
Le balisage est réalisé par un des dispositifs du type I de l’annexe 2 De geleiding wordt aangebracht door een van de middelen van type I
au présent arrêté. van bijlage 2 bij dit besluit.
Les balises sont espacées de 10 m au maximum. De bakens zijn ten hoogste 10 m van elkaar verwijderd.
Alternativement, au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van witte
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. of geelachtige lampen.
3.1.2° Signalisation sur place au début du chantier : 3.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
17814 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de inplanting van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmontée en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″, van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé au a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type II de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Signalisation latérale : 3.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
3.1.4° Signalisation de fin de chantier : 3.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
```

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
3.2. Chantiers gênant peu la circulation. 3.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
3.2.1° Signalisation à distance : 3.2.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier. vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
Elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 300 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
au-dessous du signal de danger, à moins que la disposition des lieux beperkt, mag onder het gevaarsbord aangebracht worden indien
n’impose déjà avant une vitesse inférieure. tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid
vereiste.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17815
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 ou un signal de danger plus geplaatst. In dit geval worden de verkeersborden A31, of een beter
approprié et C43 sont incorporés dans le dispositif. aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisation sur place au début du chantier : 3.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-7cbed7efae4cd2649f609b53 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Ce dispositif peut être remplacé ou complété par le dispositif du Deze inrichting mag worden vervangen door of aangevuld met de
type II de l’annexe 3 au présent arrêté. inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Signalisation latérale : 3.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir est aménagé le fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
long du chantier : een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

