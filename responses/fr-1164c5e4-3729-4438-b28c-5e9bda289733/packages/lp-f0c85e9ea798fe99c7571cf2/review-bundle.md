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
  "detail": "run by the remote factory executor at 4af870e898d8555ff311aa9a7b644ffb8eddeba8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 4af870e898d8555ff311aa9a7b644ffb8eddeba8"
 }
]
```

## lk-355d657b-c1e0-49d0-b445-7667de0580e8

- inputSha256: `1e1f88d651de07a61a86eb0e89885dd9584652c59cf32066292f392963a3f2c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-2442e479bc99704bd107da92 (cited), flemish-vlarem-ii-1995/p-9d97920c333f3fd60384b079 (cited), flemish-vlarem-ii-1995/p-870c71c51f6f557200b8b76f (cited), flemish-vlarem-ii-1995/p-df3169f40aa954844459463c (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (context), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-355d657b-c1e0-49d0-b445-7667de0580e8","kind":"obligation","title":"VLAREM II art. 6.2.2.4.1: domestic wastewater discharged in the individually optimised outlying area (individueel te optimaliseren buitengebied) of a municipality with a final zoning plan must meet general conditions (pH 6.5-9, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l, leak-free and durable installation), deemed met by an individual treatment installation (IBA) sized to the connected population equivalents with at least 90% BOD and 70% suspended-solids removal; a building or rebuilding permitted after the final zoning plan must comply at once","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;\n3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :\n25 milligram zuurstofverbruik per liter\n4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :\n60 milligram per liter voor de zwevende stoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2442e479bc99704bd107da92","versionStart":"2017-02-23","quote":"7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d97920c333f3fd60384b079","versionStart":"2017-02-23","quote":"Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-870c71c51f6f557200b8b76f","versionStart":"2017-02-23","quote":"Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan."}],"actor":{"text":"Person discharging non-classified domestic wastewater (dwellings, or other domestic wastewater up to 600 m3 per year) in the individually optimised outlying area; in practice the building owner, with the contractor or installer who builds the treatment installation.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Meet the general discharge conditions, including a leak-free, structurally stable, durable and corrosion-resistant installation; they are deemed met when the water is treated at least by an individual treatment installation sized to the connected population equivalents.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The discharge is located in the individually optimised outlying area of a municipality whose zoning plan is final.","evidenceIds":["e2","e8"]}],"exceptions":[{"text":"For a building or rebuilding permitted before the final zoning plan, the conditions that are stricter than the earlier situation apply from the date set in the implementation plan, and an existing individual treatment installation is deemed to meet the conditions of § 1.","evidenceIds":["e9","e7"]}],"timing":[{"text":"A building or rebuilding with an urban-planning permit granted after the final zoning plan must comply immediately.","evidenceIds":["e6"]}],"quantities":[{"text":"pH between 6.5 and 9; BOD5 at 20 °C at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"An individual treatment installation removes at least 90% of BOD and 70% of suspended solids.","evidenceIds":["e5"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The section heading is quoted from the Codex table of contents in the archive. Conditions 1°, 5° and 6° of § 1 (disinfection, hazardous substances, floating layers) are not restated here. Subsection 6.2.2.5 (operation and maintenance), the classified counterpart in chapter 4.2.8 and the zoning plans themselves were not read; whether a given address lies in the individually optimised outlying area must come from the official zoning plan, not from Flie.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-3743e9a6-f647-4ec1-a247-d8727da5766f

- inputSha256: `84e953f6dd6e670f148fcf7840afd8104d00f6c069436d73bb6479487fb41e7d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-508ee31959387dcf8bf1b521 (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (cited), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (cited), flemish-vlarem-ii-1995/p-16812f29051c0beab89aacdb (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3743e9a6-f647-4ec1-a247-d8727da5766f","kind":"definition","title":"Flemish VLAREM II arts. 3.2.3.1, 3.2.3.2 and 3.2.3.4 (transitional rules for existing storage of dangerous products and flammable liquids after the CLP adaptation): 'existing storage' is storage permitted on 1 June 2015 or applied for (permit or minor change) before that date, class 3 storage put into service and notified before 1 June 2015, or storage present on 1 June 2015 that becomes subject to permit or notification under rubric 6.4 or 17 as from that date; stricter running conditions linked to the CLP adaptation stay in force for their duration, and derogations granted before 1 June 2015 apply until the end of the permit term, the decisions being kept available to the supervisor by the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c53f5c95fcfaf584dbafa82","versionStart":"2014-10-04","quote":"3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-161658459248d49218d28d1e","versionStart":"2014-10-04","quote":"Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"}],"actor":{"text":"The operator of storage of dangerous products or flammable liquids that existed around 1 June 2015.","evidenceIds":["e1","e7"]},"action":{"text":"Defines 'existing storage' for the transitional section and keeps stricter running conditions and earlier derogations in force, with the derogation decisions available to the supervisor.","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"Storage counts as existing under one of three cases tied to 1 June 2015: permitted or applied for, class 3 put into service and notified, or present and newly subject to permit or notification under rubric 6.4 or 17.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Stricter running conditions stay in force for their duration; derogations granted before 1 June 2015 apply until the end of the permit term.","evidenceIds":["e5","e6"]},{"text":"Art. 3.2.3.3 (version from 5 September 2016): unless the provisions concerned say otherwise, where running conditions are less strict than the CLP-adapted rules of the decree, existing storage meets those stricter and any additional rules from 1 June 2016, except a listed set of provisions that apply from 1 June 2018, among them art. 5.6.1.3.6 §§ 3-6 (bund construction), 5.6.1.3.7 (bund capacity) and 5.6.1.3.8.","evidenceIds":["e8","e9","e10"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (flemish-vlarem-ii-1995). Assigned passages p-9c53f5c95fcfaf584dbafa82, p-f306875d92221782b826f12f, p-161658459248d49218d28d1e.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 3.2.3.1 (version from 4 October 2014), art. 3.2.3.2 (version from 4 October 2014), art. 3.2.3.3 (version from 5 September 2016) and art. 3.2.3.4 (version from 4 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Phase-2 follow-up: art. 3.2.3.3 was read and is claimed above; its list also names articles of chapters 4.1, 5.5, 5.7 and 5.17 that are not repeated here. The '§§§§' in the quoted list is the source's own text. Rubrics 6.4 and 17 of the classification list (version from 3 November 2026) are now readable (see lk-1c56c10c and lk-a8c8df04 for the thresholds); whether a particular store is 'existing' is not concluded. Since the environmental permit decree (from 23 February 2017) permits are mostly of indefinite duration; how 'end of the permit term' applies to them was not examined.","For Flie: a company that has kept an older depot fuel or chemical store could record the permit date and any derogation decision as its own permit data; Flie must not decide whether storage is 'existing'.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1

- inputSha256: `c08cd1d0005666a8b157e17812ad46447b5e8136685ee2b8fe77e6a75ff3f5d7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-vlarem-ii-1995/p-7fee16b7c346aa40fb9700a1 (cited), flemish-vlarem-ii-1995/p-02f5f820a381c674a945dcb5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","kind":"exception","title":"VLAREM II art. 5.30.0.1 § 2: the sectoral conditions for building materials and mineral products (chapter 5.30) do not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone tied to carrying out actual construction, demolition or road works, nor to concrete and mortar mixers; mechanically treating inert waste from road or demolition works falls under waste rubric 2.2.2 instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fee16b7c346aa40fb9700a1","versionStart":"2026-11-03","quote":"(De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))"}],"actor":{"text":"Contractor sawing, cutting, crushing or otherwise mechanically treating mineral products, or working stone, as part of construction, demolition or road works; user of concrete or mortar mixers.","evidenceIds":["e2"]},"action":{"text":"Chapter 5.30 (installations of rubric 30) does not apply to these activities; the article describes them as acts not classified in the classification list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The mechanical treatment or stone working is tied to carrying out the actual construction, demolition or road works.","evidenceIds":["e2"]}],"exceptions":[{"text":"Installations that mechanically treat inert waste arising from road or demolition works are not in rubric 30.1 but in waste rubrics 2.2.2 a), b) or h); limited sorting or screening of soil materials belongs to rubrics 60, 61 or 63.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 23 February 2017 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The exclusion only removes chapter 5.30 and, per its wording, classification of the listed acts; it does not exempt crushing or screening of construction and demolition waste (waste rubric 2 and subsection 5.2.2.4bis, not read in this batch), general noise, dust and waste rules, VLAREMA, soil rules or municipal regulations. What 'gekoppeld aan de uitvoering van eigenlijke' works covers (for example a mobile crusher serving several sites) was not researched.","The rubric 30.1 note is quoted from the classification list as extracted (passage labelled mechanically 'Art. 5.59.1.2'; the archive marks rubrics 30 to 36.4 as a version from 3 November 2026).","The Flemish government decree of 1 October 2026 on industrial emissions (numac 2026008277, Gazette 20 November 2026, in force 3 November 2026) does not amend the rubric 30.1 note quoted in e3: in rubric 30 it replaces 30.2 and changes column 6 codes of 30.4 to 30.10 (art. 41, 144° to 149°). The annex version from 3 November 2026 in the archive matches that decree's changes; the decree also removed column 7 'jaarverslag'. Re-check of 9 December 2026: docs/legal-knowledge/research-results/p1-081-085-amending-acts.md.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."]}
```

## lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10

- inputSha256: `8160c188696bebd6d05690c0728ebfeac8b23cd25e691921a45a3154b79a2774`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4104a89df2d3248d5a143b8f (context), flemish-vlarem-ii-1995/p-841cbaf349996066f6f0d3a1 (cited), flemish-vlarem-ii-1995/p-d6ab3ac438921bd6c2a9942f (context), flemish-vlarem-ii-1995/p-e945e4d3081aa222e4ec1c06 (cited), flemish-vlarem-ii-1995/p-3d65297ed886fe814c21c2b9 (cited), flemish-vlarem-ii-1995/p-1e7231f6be7d459387cb735e (context), flemish-vlarem-ii-1995/p-90ed657e14799e3bee4d4026 (context), flemish-vlarem-ii-1995/p-b44353b65dbb1b6a364c55e3 (cited), flemish-vlarem-ii-1995/p-66a7852019cb9842bb5a814a (context), flemish-vlarem-ii-1995/p-dd4d491f365dbc468e47c5f7 (cited), flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (cited), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.13 §§ 2-3 and 5.17.4.2.13 §§ 2-3 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): after a professional repair a tank may be used again only after a successful tightness test and a certificate from an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; on permanent decommissioning, for leaks or otherwise, the tank is emptied, cleaned and removed within 36 months, without prejudice to the VLAREMA, or if removal is materially impossible emptied, cleaned and filled with sand, foam or equivalent inert material in consultation with such an expert, and since 1 June 2015 the expert or technician issues a certificate that decommissioning followed the rules of the trade","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-841cbaf349996066f6f0d3a1","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.13. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e945e4d3081aa222e4ec1c06","versionStart":"2025-01-01","quote":"Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d65297ed886fe814c21c2b9","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b44353b65dbb1b6a364c55e3","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.13. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4d491f365dbc468e47c5f7","versionStart":"2025-01-01","quote":"§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31b3bc72f222f22882ba606f","versionStart":"2025-01-01","quote":"Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus."}],"actor":{"text":"Operator of a classified underground tank for flammable or dangerous liquids; the environmental expert (tanks for gases or dangerous substances), competent expert or, for heating storage, recognised fuel-oil technician.","evidenceIds":["e2","e5","e8"]},"action":{"text":"Re-uses a repaired tank only after a successful tightness test and an expert certificate, and on permanent decommissioning empties, cleans and removes the tank (or, if removal is materially impossible, empties, cleans and fills it with sand, foam or equivalent inert material), with an expert certificate of decommissioning.","evidenceIds":["e2","e4","e5","e6","e8","e9","e10","e11"]},"conditions":[{"text":"The repair certificate must show unambiguously that tank and installation comply with the decree.","evidenceIds":["e3"]},{"text":"Filling in place is done in consultation with the expert or technician, with the necessary measures for explosion protection and prevention of groundwater pollution (art. 5.6.1.2.13) or of soil and groundwater pollution (art. 5.17.4.2.13).","evidenceIds":["e5","e10"]},{"text":"Decommissioning applies whether or not because of leaks; the removal is without prejudice to the VLAREMA (decision of 17 February 2012 on materials and waste).","evidenceIds":["e4","e9"]},{"text":"The decommissioning certificate states the name and recognition number of the expert or technician.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Within 36 months of permanent decommissioning; decommissioning certificates from 1 June 2015.","evidenceIds":["e4","e9","e6","e11"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"36 months.","evidenceIds":["e4","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.13 and 5.17.4.2.13 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Paragraph 1 of both articles (on finding leaks the operator prevents explosion risk and limits further soil and groundwater pollution, p-d6ab3ac438921bd6c2a9942f, p-66a7852019cb9842bb5a814a) was read as context and not quoted. The Flemish minister may set the certificate's minimum content and form; such a ministerial decree was not read.","Highly relevant to demolition and renovation jobs that remove old tanks: the tank, residues and cleaning waste are waste under the VLAREMA, and a contractor removing a tank does not itself issue the certificate unless recognised. Soil-investigation duties under the Soil Decree may apply separately and were not checked.","For Flie: a job could carry the 36-month deadline and the expected certificate as an office checklist item; Flie must not mark the tank as legally decommissioned.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf

- inputSha256: `0718af6b4b8813bf775b915081290d0b6edfaf3f1aa887e6b37f74c920cfe2d5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9458720d0cad6ab57a354a06 (context), flemish-vlarem-ii-1995/p-2e0c265e7a6e6d00055b3dd8 (cited), flemish-vlarem-ii-1995/p-1926c7e0198216170ba35b08 (context), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-4db4b968761c3ecc9a2c7450 (context), flemish-vlarem-ii-1995/p-22c71710b1590a91edb1af78 (cited), flemish-vlarem-ii-1995/p-f778aea22d1344ca81badd64 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-fd06f9bf5107679ef9915583 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-ebce4aa5304a1412d91801fa (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-64f65492eda843ba1e93ba7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf","kind":"obligation","title":"Flemish VLAREM II art. 5.30.0.4 § 5 (chapter 5.30, building materials and mineral products, rubric 30): cement silos are fitted with underpressure protection, overfill protection and self-cleaning dust filters; chapter 5.30 does not apply to mechanical treatment of mineral products or working of marble, natural or artificial stone linked to actual construction, demolition or road works (not classified), nor to concrete and mortar mixers","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2e0c265e7a6e6d00055b3dd8","versionStart":"2014-10-02","quote":"§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22c71710b1590a91edb1af78","versionStart":"2014-10-02","quote":"ART. 5.30.0.4. (vanaf 2014-10-02)"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:\n30.3. | a) | | 5 kW tot en met 10 kW | | | | | | | | | 3\n30.3. | b) | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-a50a5af3cf235ae95b9a869f","versionId":"1553169","versionStart":"2026-11-03","quote":"30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:\n30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T\n30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2"}],"actor":{"text":"The operator of a rubric 30 installation (building materials and mineral products) with cement silos.","evidenceIds":["e2","e5"]},"action":{"text":"Fits cement silos with underpressure protection, overfill protection and self-cleaning dust filters.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.30 applies to installations under rubric 30 of the classification list.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products or working of stone linked to actual construction, demolition or road works, which are not classified, nor to concrete and mortar mixers.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Rubric 30 (annex 1, version from 3 November 2026): mortar and concrete plants 5-10 kW installed power class 3, more than 10 up to 200 kW class 2, more than 200 kW class 1; storage or transhipment of ores and other mineral products 1-10 ha class 2, more than 10 ha class 1; mechanical treatment of mineral products is rubric 30.1, which excludes mechanical treatment of inert waste arising from road or demolition works (rubrics 2.2.2 a), b) or h)).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§ 5) and rq-294c1b34fbdcf3b344f145678c4f00bc (article heading) (flemish-vlarem-ii-1995). Assigned passages p-22c71710b1590a91edb1af78, p-2e0c265e7a6e6d00055b3dd8; context passages p-8dc654b5a70d1805a3779db4, p-ffc6fab444f0ddab28846390 (art. 5.30.0.1, version from 23 February 2017).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.30.0.1 (version from 23 February 2017) and art. 5.30.0.4 (version from 2 October 2014) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","§§ 1-3 of art. 5.30.0.4 are elided ('...') in Codex Vlaanderen itself (checked on 9 December 2026), so their wording cannot be read from the consolidation; only the Official Gazette originals of the amending decrees would show it. § 4 (assigned passage p-9458720d0cad6ab57a354a06, dust removal for closed storage in IPPC installations) applied only until 1 July 2017 and is not claimed. Rubric 30 (Codex article version 1553169, no later or announced version) is now quoted; whether a particular silo or yard is classified is not concluded.","For Flie: the exclusion matters most. Crushing or stone working tied to actual construction, demolition or road works, and concrete or mortar mixers, are outside chapter 5.30; a contractor's on-site mixing is therefore not governed by this article, though other rules (general dust duties of section 4.4.7, municipal rules) may apply. Flie should show nothing for this unless the company records a rubric 30 permit.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-413fa5a9-1c88-419b-98a7-c18a45d41197

- inputSha256: `29e2977f318b01e23a1cb30554fe76c5239e13136bd0220770c713e2146f66d9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (cited), flemish-vlarem-ii-1995/p-ecd21f57e0dd3937a4ce88d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-413fa5a9-1c88-419b-98a7-c18a45d41197","kind":"threshold","title":"VLAREM II art. 4.2.5.1.1 (version from 23 February 2017): installations discharging more than 2 m3 of industrial wastewater a day, 50 m3 a month or 500 m3 a year must discharge it through a control device that allows easy sampling; unless the permit says otherwise, above 2 m3 an hour or 20 m3 a day a measuring flume (or equivalent) is required, and above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without) flow-measuring and sampling equipment that can always take a 24-hour flow-proportional mixed sample","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8337f0e2d46dbcbea100eb05","versionStart":"2017-02-23","quote":"dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen"}],"actor":{"text":"The operator of an installation that discharges industrial wastewater (bedrijfsafvalwater) above the volume thresholds.","evidenceIds":["e1"]},"action":{"text":"Discharges the industrial wastewater through a control device that allows its quality to be checked and samples to be taken easily.","evidenceIds":["e1"]},"conditions":[{"text":"Unless the permit provides otherwise, the control device must meet the additional flow-dependent requirements, and the sampling equipment must always work so that a 24-hour flow-proportional mixed sample can be taken.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Control device required above 2 m3 a day, 50 m3 a month or 500 m3 a year of industrial wastewater.","evidenceIds":["e1"]},{"text":"Measuring flume (preferably) or equivalent above 2 m3 an hour or 20 m3 a day.","evidenceIds":["e2"]},{"text":"Flow-measuring and sampling equipment above 50 m3 an hour (wastewater with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e3"]}],"limitations":["Research package rq-bf45260833a70bf6d2ea90f31b6c6a84 (flemish-vlarem-ii-1995). Assigned passages p-654eebffec521060ae1db62e, p-8337f0e2d46dbcbea100eb05.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.2.5.1.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.2.5.1.1 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.5.1.1; the chemical waste-gas decree changes the sulphide wording of art. 4.2.5.3.1 § 1 and annex 4.2.5.2 (arts. 3 and 20), which are not quoted here. The version from 23 February 2017 of art. 4.2.5.1.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 218 (p-a5d20707e1506eb5412a0424) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 1, second paragraph, § 2 and § 3. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","The article speaks of industrial wastewater (bedrijfsafvalwater); whether it also covers discharged dewatering water (bemalingswater), which the heading of the section mentions, was not checked. Annex 4.2.5.1 (flume and equipment specifications) was not read.","For Flie: a company with a vehicle wash area or similar discharge at its yard could record its discharge permit and volumes; Flie must not classify the discharge or decide whether a control device is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4183d9ab-3497-4013-acc8-fed04e61e406

- inputSha256: `df513bb93ca2ebb8e363c7a05e876e47cf8eb8ef58ca3a4ad7a09131f9717162`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","kind":"exception","title":"VLAREM II art. 3.1.1 § 5 (version from 23 February 2017): unless the environmental conditions say otherwise, siting rules do not apply to a new installation or an authorised change where they would prevent the right to operate obtained from a permit or notification, nor at its renewal; siting rules that apply only because the classification list or land-use plans changed do not apply to a change limited to 100% of the operation authorised on the amending date; siting rules for hazardous products or flammable liquids that became applicable or stricter only through the CLP adaptation do not apply to existing storage (art. 3.2.3.1) or at renewal of its permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation with a permit or notification, including an existing storage of hazardous products or flammable liquids.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Is not subject to the siting rules (inplantingsregels) in the cases listed in § 5.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Siting rules do not apply where they would prevent the right to operate obtained from a granted permit or notification, nor at its renewal, unless the environmental conditions provide otherwise.","evidenceIds":["e1"]},{"text":"Siting rules applying only because of a change of the classification list or land-use or spatial implementation plans do not apply to a change limited to 100% of the operation authorised on the date the amendment entered into force.","evidenceIds":["e2"]},{"text":"Siting rules for hazardous products or flammable liquids that became applicable or stricter only through the CLP adaptation do not apply to existing storage under art. 3.2.3.1, nor at renewal of its environmental permit.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-9bb8f3be2989aee26be92b3f6ef23a0e (flemish-vlarem-ii-1995). Assigned passages p-78a75d56aafbb7ca60a2131d; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 3.1.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 3.1.1 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 3.1.1. The version from 23 February 2017 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in § 1 and replaces 'de lijst van bijlage 1 van titel I van het VLAREM' by 'de indelingslijst' in § 5, second paragraph (quote e2). The first two paragraphs of § 5 were added by art. 30 of the Flemish government decree of 23 December 2011, which is also archived (flemish-environment-technical-update-decree-2011-12-23, p-6d6c40a0737c43b0a4af6212, version from 31 March 2012). The decree that added the third paragraph on the CLP adaptation (quotes e3 and e4) is not archived, so that paragraph still rests on Codex.","Phase 2 (9 December 2026): art. 3.2.3.1 (version from 4 October 2014, current in Codex on 9 December 2026, p-9c53f5c95fcfaf584dbafa82) was read: 'existing storage' is storage permitted on 1 June 2015 or applied for before that date, class 3 storage put into service and notified before that date, or storage present on 1 June 2015 that became subject to a permit or notification under rubric 6.4 or 17 from that date. It is proposed separately in lk-3743e9a6-f647-4ec1-a247-d8727da5766f, so it is not repeated as evidence here. The decree that adapted VLAREM II to the CLP Regulation was not read.","For Flie: the date a store was authorised matters for which siting rules apply; Flie can keep the permit date and reference the office enters, not decide which rule applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae

- inputSha256: `866e0c376af19d001029893aa32fb4f873087795b9cf52367d89654a29eb73ee`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8956fdedcd0ea3201b87faf1 (context), flemish-vlarem-ii-1995/p-b01703d4ebd0ddb668b0d53e (cited), flemish-vlarem-ii-1995/p-05b7d89811a3d764e95024c0 (cited), flemish-vlarem-ii-1995/p-3e2fb30f90c3006e2632bb96 (context), flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae","kind":"obligation","title":"VLAREM II annex 4.2.5.1 (version from 1 October 2019), applied by art. 4.2.5.1.1, § 1: general requirements for a wastewater control installation and the measuring flume on an open discharge","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b7d89811a3d764e95024c0","versionStart":"2019-10-01","quote":"In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"}],"actor":{"text":"Operator (exploitant) required by article 4.2.5.1.1 to have a wastewater control installation.","evidenceIds":["e1"]},"action":{"text":"Choose an open- or closed-discharge control installation built and operated to a code of good practice, place it frost-free and keep it accessible to the supervisor and the Flemish Environment Agency; for open discharge, install the measuring flume on the discharge pipe as close as possible to the discharge point, with a closed measuring room nearby.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Unless the environmental permit says otherwise, art. 4.2.5.1.1, § 1 (version from 23 February 2017) applies the annex: a measuring flume (preferably) per annex 4.2.5.1, or another equivalent measuring arrangement, above 2 m3 an hour or 20 m3 a day of industrial wastewater, and flow-measuring and sampling equipment per the annex above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e8","e6","e7"]},{"text":"The annex applies where article 4.2.5.1.1 requires a control installation; the choice between open and closed discharge depends on how the wastewater is discharged.","evidenceIds":["e1"]}],"quantities":[{"text":"Measuring flume located as close as possible to the discharge point.","evidenceIds":["e4"]}],"limitations":["Art. 4.2.5.1.1 is read here only for how it applies the annex; its thresholds are in lk-413fa5a9. Whether a construction site's discharge (for example of dewatering water) is industrial wastewater of a classified installation that needs a control installation depends on that article and the environmental permit, and is not established here. The register entries are the environmental permit conditions (REG-21d350fa) and, for discharges of pumped water, water management (REG-d6256ca1).","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.2.5.1.1 and annex 4.2.5.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-450cce78-8881-4f92-bc84-d692d004390f

- inputSha256: `07f4ec39746bbb0833e1ac897ddfee3ca66138b150198f2358e2d04c7a5dcb9e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-099eb7ec7d377d3a1f246522 (context), flemish-vlarem-ii-1995/p-243232e6ddf8b41cee082a2c (cited), flemish-vlarem-ii-1995/p-73bf616f1d909c1f1b2e9231 (cited), flemish-vlarem-ii-1995/p-e445e7821cb9408b55597320 (context), flemish-vlarem-ii-1995/p-8a613ed7a2e04360c2a3b4c6 (context), flemish-vlarem-ii-1995/p-7c85f0e9aabdb92f84780e21 (cited), flemish-vlarem-ii-1995/p-14c9c3d4410aef86bcd512f1 (context), flemish-vlarem-ii-1995/p-72266b342b6e3c5927225b00 (context), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (cited), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (context), flemish-vlarem-ii-1995/p-da13fe2138ddc642a311ed9d (context), flemish-vlarem-ii-1995/p-97bec8d205a23630325cd0a6 (cited), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (context), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (cited), flemish-vlarem-ii-1995/p-d3888da469f4e3be5b7c1329 (cited), flemish-vlarem-ii-1995/p-33d30e0258ba99e1d11f7d37 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-450cce78-8881-4f92-bc84-d692d004390f","kind":"obligation","title":"Gas installation pipes and flexible hoses (VLAREM II art. 5.17.3.1.6 § 1 and § 4, art. 5.16.1.6 § 1, with art. 5.17.3.1.3): pipes and couplings suit the pressure, temperature and gas (high-weldability steel for commercial propane and butane, or an equivalent material); flexible hoses withstand 4 times (DN < 65) or 3 times (DN ≥ 65) the maximum working pressure and are replaced by new ones \"ten minste vijf jaar na indienstneming\" (literally \"at least five years after entry into service\", read as at the latest after five years), unless an environmental expert approves a lower rating, the manufacturer's instructions or a code of good practice in the certificate; after assembly hoses and fixed pipes undergo a test at 1.4 times the maximum working pressure with a minimum of 300 kPa, renewed every year for draw-off hoses on the liquid phase; these rules apply to installations placed after 1 January 2009; pressure equipment with an EC declaration of conformity and CE marking is deemed to meet the section's construction, leak-test and safety-device rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-243232e6ddf8b41cee082a2c","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"dergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"d) ofwel mag tenslotte een code van goede praktijk gevolgd worden;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73bf616f1d909c1f1b2e9231","versionStart":"2015-06-01","quote":"5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c85f0e9aabdb92f84780e21","versionStart":"2015-06-01","quote":"De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f93e72319af4fe25d235fa4","versionStart":"2015-06-01","quote":"§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-97bec8d205a23630325cd0a6","versionStart":"2014-10-04","quote":"§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a9c05863872fd03c8cd9894","versionStart":"2014-10-04","quote":"ART. 5.16.1.6. (vanaf 2014-10-04)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"dergelijke slangen dienen ten minste vijf jaar na indienstneming vervangen door nieuwe;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3888da469f4e3be5b7c1329","versionStart":"2014-10-04","quote":"4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa;"}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of a gas-handling installation (chapter 5.16), for its installation pipes and hoses.","evidenceIds":["e2","e16"]},"action":{"text":"Uses pipes, couplings and flexible hoses suited to the pressure, temperature and gas, replaces and pressure-tests them as prescribed.","evidenceIds":["e3","e10","e18"]},"conditions":[{"text":"For commercial propane, butane or their mixtures, pipes are of high-weldability steel under a standard for gases under pressure (or an equivalent material).","evidenceIds":["e3"]},{"text":"Measures prevent a pressure in liquid-phase pipes more than 20% above the pipe's PS.","evidenceIds":["e12"]}],"exceptions":[{"text":"Instead of the 4x/3x rating and five-year replacement, hoses may have a lower rating with faster replacement or automatic withdrawal, or follow the manufacturer's instructions or a code of good practice, each only with the approval of an environmental expert who states the pressure and replacement signal in the certificate.","evidenceIds":["e7","e8","e9"]},{"text":"Pressure equipment or assemblies with an EC declaration of conformity and CE marking are deemed to meet the section's rules on construction, leak-tightness test and safety devices, unless a user inspectorate drew up the declaration.","evidenceIds":["e13"]}],"timing":[{"text":"Flexible hoses rated 4x/3x are replaced by new ones \"ten minste vijf jaar na indienstneming\" (literally \"at least five years after entry into service\"); read in context as a replacement at the latest five years after entry into service.","evidenceIds":["e6","e17"]},{"text":"Draw-off hoses on the liquid phase are re-tested at least every year at the maximum working pressure.","evidenceIds":["e11"]},{"text":"Paragraphs 1 to 3 apply to installations placed after 1 January 2009.","evidenceIds":["e14","e15"]},{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.16.1.6) and 1 June 2015 (art. 5.17.3.1.6).","evidenceIds":["e1","e16"]}],"quantities":[{"text":"Burst rating 4 x maximum working pressure for DN < 65 and 3 x for DN ≥ 65.","evidenceIds":["e4","e5"]},{"text":"Test pressure after assembly 1.4 x maximum working pressure, minimum 300 kPa.","evidenceIds":["e10","e18"]}],"limitations":["Research packages rq-79be8929fe8c0dcc36e3318e1e4949e9, rq-11ba9efd1e2caf6fe4afb1700dad08a3 (flemish-vlarem-ii-1995). Assigned passages p-243232e6ddf8b41cee082a2c, p-73bf616f1d909c1f1b2e9231, p-7c85f0e9aabdb92f84780e21, p-8a9c05863872fd03c8cd9894, p-d3888da469f4e3be5b7c1329; context passages p-2f93e72319af4fe25d235fa4, p-97bec8d205a23630325cd0a6.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.6 (from 4 October 2014) and art. 5.17.3.1.3 and 5.17.3.1.6 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.6 § 4 and art. 5.16.1.6 § 4 (context passages p-2f93e72319af4fe25d235fa4 and p-97bec8d205a23630325cd0a6) limit §§ 1-3 to installations placed after 1 January 2009. § 3 of both articles (context passages p-72266b342b6e3c5927225b00 and p-da13fe2138ddc642a311ed9d) replaces these rules by standard NBN D 51-006 for the expanded-gas side of propane and butane stores in fixed unrefrigerated tanks; it was read and not quoted. Art. 5.17.3.1.7 (underground tanks) is in a separate proposition.","The gas-test alternative (1.2 x working pressure with expert agreement when the pipes were tested hydrostatically at 1.5 x by the constructor) was read and not quoted.","For Flie: a gas installer or a company with its own gas tank could keep the hose installation date and the next replacement or test date as reminders; Flie must not certify a test.","The Dutch text says hoses are replaced \"ten minste vijf jaar na indienstneming\", literally \"at least five years after entry into service\"; reading this as a maximum service life of five years is an interpretation of the wording, not a quote.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ee178905-8769-4ce3-8812-a3e4156cf2e5

- inputSha256: `8ef035ea585d8bf87ad9790ad2e1330ae55fd2957308df3c51746879e5851fee`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-b591c00fb6064d6904de20ae (context), flemish-permit-free-acts-decree-2010-07-16/p-ed5e1ae7866cf652e1b9ccb1 (cited), flemish-permit-free-acts-decree-2010-07-16/p-d99b55289ffa103f47c16146 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-97c99f2d51ddf382ce7f4ba4 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-18dc736d0ae7d5a619e93129 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b541768d2287376dc4b720b1 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-0f2de4a9febfdadfb096ade4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ee178905-8769-4ce3-8812-a3e4156cf2e5","kind":"exception","title":"Permit-free acts decree art. 7.1 (Justel text updated to 26 November 2026): no urban-development permit is needed for temporary acts needed to carry out permitted, acknowledged-notified, permit-free or non-permit-bound acts if they take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement, and they must be undone within thirty days after the end of the works; nor for temporarily placing movable constructions during permitted, notified, exempt or non-permit-bound renovation or rebuilding of buildings to house functions that cannot continue in the building, for at most two years (permitted or notified works) or one year (exempt or non-permit-bound works), at most 3.5 m high, at least 2 m from side and rear boundaries on private land, and removed within thirty days after the renovated building is taken into use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 ."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"1� de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;\n2� de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;\n3� de maximale hoogte is beperkt tot 3,5 meter;\n4� bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;\n5� de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-ed5e1ae7866cf652e1b9ccb1","quote":"(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>\n(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-18dc736d0ae7d5a619e93129","versionId":"1539380","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren"},{"id":"e6","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-f3dd292e2fedd6f569638292","versionId":"1539341","versionStart":"2026-03-01","quote":"1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;"}],"actor":{"text":"Contractor and building owner carrying out permitted, acknowledged-notified or permit-free works.","evidenceIds":["e1"]},"action":{"text":"May carry out temporary site acts (site set-up) and place temporary movable constructions for displaced functions without a separate urban-development permit, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Temporary acts must be needed to carry out the permitted, acknowledged-notified, permit-free or non-permit-bound acts and take place on public domain, on the property or within the works and site strip delineated in the permit or acknowledgement. The words \"or non-permit-bound\" in the first paragraph were inserted from 1 March 2026 by art. 15, 1° of the decree of 6 February 2026 and stand in the Codex Vlaanderen text; the Justel consolidation omits them.","evidenceIds":["e1","e5","e6"]},{"text":"Movable constructions house functions that cannot continue in the building during the works; at most 3.5 m high; on private land at least 2 m from side and rear boundaries.","evidenceIds":["e3"]}],"timing":[{"text":"Temporary acts are undone within thirty days after the end of the works.","evidenceIds":["e1"]},{"text":"Movable constructions: at most two years for permitted or notified renovation or rebuilding, at most one year for exempt or non-permit-bound renovation, removed within thirty days after the building is taken into use.","evidenceIds":["e3"]},{"text":"The works-and-site-strip wording and the 30-day rule date from an amendment in force on 24 August 2024; the references to non-permit-bound acts (first paragraph) and renovations (second paragraph) from 1 March 2026.","evidenceIds":["e4","e6"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Checked on 10 December 2026 against the Codex Vlaanderen consolidation (flemish-permit-free-acts-decree-2010-07-16-codex, art. 7.1 in its version from 1 March 2026, p-18dc736d0ae7d5a619e93129) and art. 15 of the amending decree of 6 February 2026 (p-f3dd292e2fedd6f569638292): the Justel consolidation applied art. 15, 2° and 3° but not 1°; the text of the instrument is followed.","Art. 7.1 (p-ed5e1ae7866cf652e1b9ccb1) is outside this batch's assigned passages and is cited as context because it governs construction-site set-up next to art. 7.2. Use of public domain (road occupation, GIPOD, municipal permits for containers and scaffolding) is governed by other rules not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: a site may record the end-of-works date and a company-set reminder to clear temporary site facilities within thirty days; this is the company's own planning aid, not a compliance statement.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-2442e479bc99704bd107da92 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 1. De algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied luiden als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20°C van het geloosde water mag volgende waarden niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C, in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een scheitrechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-9d97920c333f3fd60384b079 (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-870c71c51f6f557200b8b76f (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
§ 3. De inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend voor het bouwen of herbouwen van een gebouw na de vaststelling van het definitief zoneringsplan, moeten onmiddellijk aan de bepalingen van deze subafdeling voldoen.
Voor de inrichtingen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor het bouwen of herbouwen van een gebouw werd verleend vóór de vaststelling van het definitief zoneringsplan, gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege op de datum vastgesteld in het uitvoeringsplan. Evenwel wordt geacht dat in dit geval met een bestaande individuele behandelingsinstallatie wordt voldaan aan de voorwaarden, vermeld in paragraaf 1.
BIJLAGE 4.5.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-df3169f40aa954844459463c (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Artikel 1. Inhoud
Een volledig akoestisch onderzoek omvat ten minste :
1° een beschrijving van de bestaande akoestische situatie op basis van immissieniveaus op enkele representatieve meetplaatsen, gemeten onder representatieve meetomstandigheden die voldoen aan de bepalingen van bijlage 4.5.1. bij dit besluit;
2° een weergave en bespreking van de meetresultaten en van de meetomstandigheden met vermelding van de heersende windrichting en windsnelheid op het ogenblik van de metingen;
3° een grondplan met aanduiding van de schaal, waarop de meetpunten zijn aangeduid;
4° een verantwoording van de meetperiode en meetduur van de metingen en van de keuze van de meetpunten en van de meetgrootheden;
5° een beoordeling van de meetresultaten volgens de bepalingen van artikel 4 van bijlage 4.5.1 bij dit besluit en van de artikelen 4.5.1.1 tot en met 4.5.6.1 van dit besluit;
6° een weergave van de door de inrichting veroorzaakte overschrijding van de richtwaarden en/of van de volgens artikel 4.5.6.1 van dit besluit opgelegde bijzondere grenswaarden;
7° een beoordeling of aan de bepalingen van art. 4.5.1.1, § 1, van dit besluit is voldaan indien het specifieke geluid voortgebracht door de inrichting(en) de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden met minder dan 10 dB(A) overschrijdt.
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-355d657b-c1e0-49d0-b445-7667de0580e8)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-508ee31959387dcf8bf1b521 (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-16812f29051c0beab89aacdb (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 4.1.9.2.7. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-3743e9a6-f647-4ec1-a247-d8727da5766f)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1, lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-vlarem-ii-1995 p-7fee16b7c346aa40fb9700a1 (cited by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
| a) | tot en met 0,2 MW, waarbij wel een of meer van de hierboven vermelde verwijderingsactiviteiten plaatsvinden | 2 | | | | O
| b) | meer dan 0,2 MW | 1 | M | B | M2 | A
29.6 | De opslag van meer dan 10.000 ton schroot dat voldoet aan de criteria van de Europese Verordening 333/2011 en niet ingedeeld is in rubriek 2 | 1
01/04/2019 Rubriek 30 tot 36.4. (vanaf 2026-11-03)
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
1° | met een geïnstalleerde totale drijfkracht van:
a) 5 kW tot en met 10 kW | 3
b) meer dan 10 kW tot en met 200 kW | 2 | T | N
c) meer dan 200 kW | 1 | T | N
2° | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | 2 | T | N
30.2. | de productie van
1° | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | | | | O
c) | meer dan 200 kW | 1 | | B | M2 | O
2° | cementklinkers
a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M, X, Yk | A | M1 | O,S
3° | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X, Yk | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-02f5f820a381c674a945dcb5 (context by lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1)

```text
4° | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
a) | 5 kW tot en met 10 kW | 3
b) | meer dan 10 kW tot en met 200 kW | 2 | T | N
c) | meer dan 200 kW | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
1. | 5 kW tot en met 10 kW | 3
2. | meer dan 10 kW tot en met 200 kW | 2 | G | | | A
3. | meer dan 200 kW | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-4104a89df2d3248d5a143b8f (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§6. Voor ondergrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of 17.3 van de indelingslijst zoals deze van toepassing was vóór 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4, en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden, dezelfde overgangsbepalingen als voor de houders, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-841cbaf349996066f6f0d3a1 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.6.1.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6ab3ac438921bd6c2a9942f (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-e945e4d3081aa222e4ec1c06 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving, als vermeld in artikel 5.6.1.2.8, heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-3d65297ed886fe814c21c2b9 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. Hierbij worden de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-1e7231f6be7d459387cb735e (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.6.1.3.1. (vanaf 2025-01-01)
De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het voormelde lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-90ed657e14799e3bee4d4026 (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§6. Voor ondergrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b44353b65dbb1b6a364c55e3 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.17.4.2.13. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-66a7852019cb9842bb5a814a (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§1. Als lekken worden vastgesteld, treft de exploitant alle nodige maatregelen om explosiegevaar te voorkomen en verdere bodem- en grondwaterverontreiniging zoveel mogelijk te beperken.
```

### flemish-vlarem-ii-1995 p-dd4d491f365dbc468e47c5f7 (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§2. Na vakkundige herstelling mag de houder slechts opnieuw in gebruik worden genomen nadat deze een geslaagde dichtheidsbeproeving zoals vermeld in artikel 5.17.4.2.8 heeft ondergaan en een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus. Hieruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (cited by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (context by lk-39c01d4b-dfba-4d1e-847c-c46f046b7f10)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-9458720d0cad6ab57a354a06 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 4. Indien het de opslag betreft van stuivende stoffen in gesloten systemen behorende bij een GPBV-installatie, zijnde een inrichting die in de 4de kolom van de indelingslijst met het symbool X is gekenmerkt, moet ter beperking van de stofemissies :
1° een stofverwijderingsinstallatie worden gebruikt;
2° de emissie van stof van deze stofverwijderingsinstallatie lager zijn dan 10 mg/Nm3.
Deze bepalingen gelden tot 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-2e0c265e7a6e6d00055b3dd8 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 5. Cementsilo's worden uitgerust met een onderdrukbeveiliging, een overvulbeveiliging en zelfreinigende stoffilters.
BIJLAGE 1.2.2bis. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-1926c7e0198216170ba35b08 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 2.5.1.1. (vanaf 2014-10-04 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-4db4b968761c3ecc9a2c7450 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.20.3.10. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-22c71710b1590a91edb1af78 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
ART. 5.30.0.4. (vanaf 2014-10-02)
```

### flemish-vlarem-ii-1995 p-f778aea22d1344ca81badd64 (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
§ 1. ...
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-fd06f9bf5107679ef9915583 (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
30.1. | 1° | | met een geïnstalleerde totale drijfkracht van:
30.1. | 1° | | a) 5 kW tot en met 10 kW | | | | | | | | | 3
30.1. | 1° | | b) meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
30.1. | 1° | | c) meer dan 200 kW | | | | | | | | | 1 | T | N
30.1. | 2° | | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | | | | | | | | | 2 | T | N
30.2. | de productie van
30.2. | 1° | | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
30.2. | 1° | | a) | | | 5 kW tot en met 10 kW | | | | | | 3
30.2. | 1° | | b) | | | meer dan 10 kW tot en met 200 kW | | | | | | 2 | | | | O
30.2. | 1° | | c) | | | meer dan 200 kW | | | | | | 1 | | B | M2 | O
30.2. | 2° | | cementklinkers
30.2. | 2° | | a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 2° | | b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M, X, Yk | A | M1 | O,S
30.2. | 3° | | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 4° | | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
30.3. | a) | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.3. | b) | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | | | | | | | | | | | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | | | | | | | | | | | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
30.6. | 1. | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.6. | 2. | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | G | | | A
30.6. | 3. | | meer dan 200 kW | | | | | | | | | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
30.7. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.7. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.7. | 2° | | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | | N
30.7. | 2° | | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
30.8. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.8. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.8. | 2° | | a) | | | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
30.8. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
30.8. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | | N
30.8. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | | | | | | | | | | | 1 | N,M | B | M2 | O
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-ebce4aa5304a1412d91801fa (cited by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T
30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
31.1. | 1° | | a) | | | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
31.1. | 1° | | b) | | | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
31.1. | 2° | | a) | | | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
31.1. | 2° | | b) | | | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
31.1. | 3° | | meer dan 5000 kW | | | | | | | | | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
31.2. | a) | | meer dan 50 kW tot en met 20 MW | | | | | | | | | 2
31.2. | b) | | meer dan 20 MW | | | | | | | | | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | | | | | | | | | | | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
32.1. | 1° | | | feestzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 85 dB(A) LAeq,15min en ≤ 95 dB(A) LAeq,15min is | | | | | | | | 3
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
32.1. | 2° | | | feestzalen, schouwspelzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 95 dB(A) LAeq,15min is | | | | | | | | 2 | T
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 5.32.2.2.bis, §1, 4°, artikel 5.32.3.10, §4, en artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-64f65492eda843ba1e93ba7c (context by lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf)

```text
32.2. | andere schouwspelzalen dan de zalen, vermeld in rubriek 32.1, 2°:
32.2. | 1° | bioscopen | | | | | | | | | | 3
32.2. | 2° | schouwburgen, variététheaters, andere zalen voor sportmanifestaties dan de zalen, vermeld in punt 3°, polyvalente zalen en feestzalen met een speelruimte | | | | | | | | | | 3
32.2. | 3° | zalen voor gemotoriseerde sportmanifestaties met gebruik van verbrandingsmotoren, bijvoorbeeld indoorkarting en dergelijke | | | | | | | | | | 2 | T
32.3. | geautomatiseerde kegelbanen | | | | | | | | | | | 3
32.4. | rijscholen, inrichtingen voor ruiter-, draf-, ren- en mensport, inrichtingen voor verhuur en africhting van paarden en andere zadeldieren uitzondering: vallen niet onder deze indelingsrubriek: • particulier gebruik • activiteiten met een maximale duur van drie opeenvolgende dagen die tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerd worden • activiteiten die georganiseerd worden ter gelegenheid van bijzondere gelegenheden, zoals kermissen, carnavals • hippotherapie met maximaal twee paarden. | | | | | | | | | | | 2 | T
32.5. | lunaparken waar meer dan dertig speelautomaten zijn opgesteld uitzondering: vallen niet onder deze indelingsrubriek: lunaparken die gekoppeld zijn aan bijzondere gelegenheden, zoals carnavals en kermissen. | | | | | | | | | | | 2 | T
32.6. | modelvliegtuigen: terreinen die gebruikt worden als opstijg- en landingsplaats, waarbij wordt gevlogen met ten minste:
32.6. | 1° | | drie modelzweefvliegtuigen of modelvliegtuigen, aangedreven door een elektrische motor | | | | | | | | | 3
32.6. | 2° | | één modelvliegtuig, aangedreven door een motor met inwendige verbranding | | | | | | | | | 2 | T
32.7. | Schietstanden (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: - het schieten met de handboog, andere dan kruisbogen; - maximaal tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerde schietwedstrijd, elk met een maximale duur van vier opeenvolgende dagen; - schietoefeningen binnen gesloten oefengebouwen van de politiediensten waarbij de Ek1 kleiner of gelijk is aan 220 joule en geen stalen munitie wordt gebruikt.)
32.7. | 1° | | Niet vuurwapens
32.7. | 1° | | a) De Ek1 is kleiner of gelijk aan 50 joule | | | | | | | | | 3 | T | N
32.7. | 1° | | b) De Ek1 is groter dan 50 joule | | | | | | | | | 2 | T | N
32.7. | 1° | | c) Gebruik van kruisbogen | | | | | | | | | 2 | T | N
32.7. | 2° | | Vuurwapens
32.7. | 2° | | a) Uitsluitend gebruik van hagelpatronen | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | b) De Ek1 is kleiner of gelijk aan 250 joule | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | c) De Ek1 is groter dan 250 joule | | | | | | | | | 1 | T | N | | O
32.8. | vaste baden, open zwemgelegenheden, zones voor waterrecreatie en vrije zwemzones:
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (cited by lk-413fa5a9-1c88-419b-98a7-c18a45d41197, lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
```

### flemish-vlarem-ii-1995 p-ecd21f57e0dd3937a4ce88d3 (context by lk-413fa5a9-1c88-419b-98a7-c18a45d41197)

```text
§ 3. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat via de in § 1 bedoelde controle-inrichting geen huishoudelijk afvalwater, koelwater, of hemelwater mag worden afgevoerd.
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-4183d9ab-3497-4013-acc8-fed04e61e406)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-8956fdedcd0ea3201b87faf1 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
* In bijlage 4.1.12. worden met ingang van 1 oktober 2019 de volgende wijzigingen aangebracht:
1° de bepaling
"departement Leefmilieu, Natuur en Energie
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.lne.be"
wordt vervangen door de bepaling
"departement Omgeving
Afdeling Handhaving - Omgevingsinspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.omgevingvlaanderen.be";
2° de woorden "de buitendienst van de afdeling Milieu-inspectie" worden telkens vervangen door "de omgevingsinspectie van de afdeling Handhaving";
3° de woorden "uw buitendienst" worden vervangen door "de omgevingsinspectie van uw provincie";
4° aan punt 2 wordt de volgende bepaling toegevoegd:
" exploitatieadres:";
5° punt 22 wordt vervangen door wat volgt:
Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Handhaving Antwerpen Lange Kievitstraat 111-113 bus 62 2018 Antwerpen Tel.: 03 224 64 25 E-mail: omgevingsinspectie.ant@vlaanderen.be | Afdeling Handhaving Vlaams-Brabant Diestsepoort 6 bus 71 3000 Leuven Tel.: 016 66 60 70 E-mail: omgevingsinspectie.vbr@vlaanderen.be
Afdeling Handhaving Limburg Koningin Astridlaan 50 bus 5 3500 Hasselt Tel.: 011 74 26 00 E-mail: omgevingsinspectie.lim@vlaanderen.be | Afdeling Handhaving West-Vlaanderen Koning Albert I-laan 1/2 bus 73 8200 Brugge Tel.: 050 24 79 60 E-mail: omgevingsinspectie.wvl@vlaanderen.be
Afdeling Handhaving Oost-Vlaanderen Koningin Maria Hendrikaplein 70 bus 71 9000 Gent Tel.: 09 276 22 00 E-mail: omgevingsinspectie.ovl@vlaanderen.be
```

### flemish-vlarem-ii-1995 p-b01703d4ebd0ddb668b0d53e (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
(zie BVR 3 mei 2019, art. 193, I: 1 oktober 2019)".
BIJLAGE 4.2.5.1. (vanaf 2019-10-01)
(artikel 4.2.5.1.1. van titel II van het VLAREM)
A) ALGEMENE BEPALINGEN:
1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving.
2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren.
3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld.
4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter.
B) CONTROLE-INRICHTING BIJ OPEN AFVOER:
De controle-inrichting omvat in dit geval: een meetgoot en in geval de meting van het debiet en andere parameters verplicht is gesteld, tevens meet- en monstername-apparatuur.
Voormelde onderdelen dienen te beantwoorden aan de hierna vermelde veristen.
1° Meetgoot:
De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:
a) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;
b) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2.
Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt.
Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:
- stromend water;
- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;
- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux.
```

### flemish-vlarem-ii-1995 p-05b7d89811a3d764e95024c0 (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
2° Meetkamer:
In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:
a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;
b) afgrendlbaar is;
c) is uitgerust met:
i) stromend water;
ii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;
iii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux.
3° Meet- en monstername-apparatuur:
a) een debietmeter:
i) die continu een signaal afgeeft dat kan gebruikt worden voor de sturing van de monstername-apparatuur;
ii) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijk debiet eveneens het totaal per uur registreert en 24-uur periodes totaliseert;
iii) waarvan de hoogte-meetelektrode vast is opgesteld in de in sub 1° bedoelde meetput of meetgoot;
iv) die een continu signaal 4-20mA analoog met het geloosde debiet afgeeft, voor aansluiting externe controle-apparatuur;
b) monstername-apparatuur:
i) dat toelaat gedurende tenminste vier dagen autonoom mengmonsters van tenminste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
ii) dat de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4° C) die afgrendelbaar is;
iii) dat na het beëindigen van de ingestelde monsternamecyclus zichzelf automatisch uitschakelt met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
iv) waarbij de aanvoerleiding voor het verzamelen van de monsters in de in sub 1° bedoelde meetput of meetgoot vast is opgesteld, op een zodanige wijze dat zelfs bij zeer laag debiet nog voldoende afvalwater kan overgebracht worden naar de monsternemer; de aanvoerleiding mag voorzien worden van een filter, op voorwaarde dat deze filter derwijze is geconstrueerd dat deeltjes met een diameter kleiner of gelijk aan 2 mm niet tegengehouden worden;
v) dat beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
```

### flemish-vlarem-ii-1995 p-3e2fb30f90c3006e2632bb96 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
vi) dat bestand is tegen langdurige nullozingen.
C) Controle-inrichting bij gesloten afvoer:
De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur.
Die onderdelen beantwoorden aan de volgende vereisten:
1° debietmeetsysteem:
Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:
a) waarvan het meetbereik afgestemd is op het geloosde debiet en de watersnelheid voldoet aan de minimale eisen van de fabrikant;
b) die gekalibreerd en gecontroleerd wordt volgens de code van goede praktijk voor installatie, onderhoud en controle van elektromagnetische debietsmeting van afvalwater. Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in. Bij een monsternamecampagne in het kader van een afvalwaterheffingzijn een jaarlijkse controle en verzegeling vereist. De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;
c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen. Als dat wel het geval is, worden er onmiddellijk corrigerende acties ondernomen. Als de meetfout daarna meer dan 5% bedraagt, wordt er overgegaan tot herkalibratie of vervanging;
d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.
Stroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden.
In de onmiddellijke omgeving van de inductieve meter, binnen een straal van 5 meter, zijn de volgende voorzieningen voorhanden:
a) stromend water
b) tweepolige stopcontacten met aarding voor de afname van een elektrische voeding van 220 volt wisselstroom (50Hz), 15 ampère
c) een kunstmatige verlichting;
2° meet- en monstername-apparatuur:
a) een debietlogger:
1) die continu een signaal afgeeft dat gebruikt kan worden voor de sturing van de monstername-apparatuur;
2) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijke debiet ook het totaal per uur registreert en 24-uur periodes totaliseert;
b) monstername-apparatuur:
```

### flemish-vlarem-ii-1995 p-099eb7ec7d377d3a1f246522 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing het zoneringsplan, ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-243232e6ddf8b41cee082a2c (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.17.3.1.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-73bf616f1d909c1f1b2e9231 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§1. Voor de installatieleidingen voor gevaarlijke gassen gelden de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen:
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase of gasvormige fase):
1) voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan is de maximale werkdruk de in bijlage 5.16.4 aangeduide waarde verhoogd met de grootste overdruk die door eventuele compressoren of pompen kan worden veroorzaakt;
2) voor de overige gassen is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas: de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen:
a) ofwel zijn ze zo ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van:
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen worden ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-e445e7821cb9408b55597320 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-vlarem-ii-1995 p-8a613ed7a2e04360c2a3b4c6 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§4. Voor de toepassing van deze afdeling worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere gassen, die niet vermeld zijn in groep 1 tot en met groep 3.
```

### flemish-vlarem-ii-1995 p-7c85f0e9aabdb92f84780e21 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.17.3.1.3. (vanaf 2015-06-01)
De voorschriften, vermeld in deze afdeling, inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming blijven de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd.
```

### flemish-vlarem-ii-1995 p-14c9c3d4410aef86bcd512f1 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.17.3.1.4. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-72266b342b6e3c5927225b00 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en artikel 5.17.3.1.7 echter vervangen door de norm NBN D 51-006 “Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen”.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-da13fe2138ddc642a311ed9d (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§ 3. Wat betreft de pijpleidingen en slangen voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan bij opslagplaatsen voor deze gassen in vaste ongekoelde houders, worden, voor de elementen in contact met het ontspannen gas, de bovenstaande bepalingen en de bepalingen van artikel 5.16.1.7 echter vervangen door de norm NBN D 51-006 « Binnenleidingen voor commercieel butaan of propaan in gasfase op een werkdruk van maximum 5 bar en plaatsing van de verbruikstoestellen.
```

### flemish-vlarem-ii-1995 p-97bec8d205a23630325cd0a6 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§ 4. De bepalingen van de paragrafen 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d3888da469f4e3be5b7c1329 (cited by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§ 1. Voor de installatieleidingen voor samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen gelden de volgende voorschriften :
1° de pijpen en hun koppelingen zijn vervaardigd uit buizen met eigenschappen die verenigbaar zijn met de druk- en temperatuursvoorwaarden en het vervoerde fluïdum; voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan dienen zij van staal te zijn met hoge lasbaarheid conform een norm bedoeld voor gassen onder druk; een ander materiaal dat de vermelde hoedanigheden evenveel waarborgt, mag eveneens worden gebruikt;
2° voor de vaste leidingen is de maximale werkdruk als volgt te bepalen :
a) voor de elementen in contact met niet ontspannen gassen (vloeibare fase en/of gasvormige fase), met uitzondering voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is de maximaal toelaatbare werkdruk ten minste gelijk aan de maximale werkdruk van het aangesloten reservoir, vermeerderd met de overdruk veroorzaakt door de eventuele compressoren en pompen;
b) voor de elementen in contact met het ontspannen gas : de maximumdruk die na die ontspanner kan voorkomen;
3° eisen van maximaal toelaatbare druk (PS) en vervangtermijn voor buigbare vaste hydraulische slangen, voorzien van hun koppelingen :
a) ofwel dienen ze zo te zijn ontworpen en vervaardigd dat ze kunnen weerstaan aan een druk van :
1) 4 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) kleiner is dan 65;
2) 3 maal de maximale werkdruk voor de leidingen waarvan de nominale maat (DN) gelijk is aan of groter is dan 65;
dergelijke slangen dienen ten minste vijf jaar na indienstneming vervangen door nieuwe;
b) ofwel mogen ze zijn ontworpen en vervaardigd voor een kleinere druk als ze sneller vervangen worden, of als ze na een bepaald aantal draaiuren automatisch buiten dienst gesteld worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
c) ofwel mag hieromtrent de gebruiksaanwijzing van de fabrikant strikt gevolgd wordt; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de gebruiksaanwijzing, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt;
d) ofwel mag tenslotte een code van goede praktijk gevolgd worden; deze werkwijze mag alleen toegepast worden als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen hieraan zijn goedkeuring geeft en hij de code van goede praktijk, de druk en het vervangsignaal expliciet in het afgeleverde attest vermeldt.
4° de slangen voorzien van hun koppelingen en de vaste leidingen, worden, na het monteren, onderworpen aan een proefdruk gelijk aan 1,4 maal de maximale werkdruk met een minimum van 300 kPa; deze proef wordt zo uitgevoerd dat de dichtheid en ook de afwezigheid van vervormingen en van eventuele fouten die de veiligheid zouden kunnen schaden zo nauwkeurig mogelijk nagegaan worden;
mits akkoord van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, kunnen de hydrostatische druktesten vervangen worden door proeven met gas onder een druk van 1,2 maal de maximale werkdruk indien de pijpen bij de constructeur hydrostatisch werden getest op een druk van ten minste 1,5 maal de maximale werkdruk; Voor de aftapslangen voorzien van hun koppelingen aangesloten op de vloeibare fase is deze proef ten minste ieder jaar te hernieuwen; ze heeft plaats aan de maximale werkdruk;
5° de nodige maatregelen zijn getroffen om te voorkomen dat in de leidingen van de vloeibare fase een druk zou kunnen ontstaan die de druk PS van de leiding met meer dan 20 % overtreft;
De milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen kan andere maatregelen toestaan om te beletten dat overdrukken een onveilige toestand veroorzaken.
```

### flemish-vlarem-ii-1995 p-33d30e0258ba99e1d11f7d37 (context by lk-450cce78-8881-4f92-bc84-d692d004390f)

```text
§ 2. Alle onderdelen van de installatie, zoals afsluitkranen, ontspanners, kleppen, ventielen, slangen, dichtingen, zijn ontworpen en vervaardigd rekening houdend met de eigenschappen van het gebruikte gas.
```

### flemish-permit-free-acts-decree-2010-07-16 p-b591c00fb6064d6904de20ae (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 6.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel [3 of poel voor amfibieën]3 met een maximale oppervlakte van 100 vierkante meter.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 19, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 15, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 14, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 7. - Tijdelijke handelingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-ed5e1ae7866cf652e1b9ccb1 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.1.[1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de [2 werk- en werfstrook]2 die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. [2 De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken]2 .
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde [3 of niet vergunningsplichtige]3 verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning [3 of niet vergunningsplichtig zijn]3;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.]1
----------
(1)<BVR 2018-09-28/07, art. 16, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2024-06-07/26, art. 14, 021; Inwerkingtreding : 24-08-2024>
(3)<BVR 2026-02-06/03, art. 15, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-d99b55289ffa103f47c16146 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Art. 7.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° [2 op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;]2
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<BVR 2014-01-17/15, art. 7, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 21, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 674, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-97c99f2d51ddf382ce7f4ba4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het louter door uitgraving aanleggen van een veedrinkpoel of poel voor amfibieën met een maximale oppervlakte van 100 vierkante meter.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-18dc736d0ae7d5a619e93129 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor tijdelijke handelingen die nodig zijn om vergunde handelingen, meldingsplichtige handelingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige handelingen uit te voeren als die tijdelijke handelingen plaatsvinden op openbaar domein, op het goed of binnen de werk- en werfstrook die afgebakend is in de omgevingsvergunning voor stedenbouwkundige handelingen of in de meldingsakte. De tijdelijke handelingen worden ongedaan gemaakt binnen de dertig dagen na het einde der werken.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van verplaatsbare constructies tijdens de uitvoering van vergunde verbouwingen of herbouwingen van gebouwen, meldingsplichtige verbouwingen of herbouwingen waarvan akte is genomen of van vergunning vrijgestelde of niet vergunningsplichtige verbouwingen als aan al de volgende voorwaarden is voldaan :
1° de constructies worden gebruikt om functies in onder te brengen die door de uitvoering van de handelingen niet meer kunnen plaatsvinden in de te verbouwen of herbouwen gebouwen;
2° de constructies worden niet langer dan twee jaar geplaatst in geval van vergunde of meldingsplichtige verbouwingen of herbouwingen en niet langer dan een jaar in geval van verbouwingen die vrijgesteld zijn van vergunning of niet vergunningsplichtig zijn;
3° de maximale hoogte is beperkt tot 3,5 meter;
4° bij plaatsing op een goed dat niet tot het openbaar domein behoort, wordt de constructie op minimaal twee meter afstand van de zijdelingse en van de achterste perceelsgrens geplaatst;
5° de constructies worden verwijderd binnen dertig dagen nadat de verbouwde of herbouwde gebouwen in gebruik zijn genomen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b541768d2287376dc4b720b1 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de herinrichting van de volgende al dan niet omheinde terreinen, als er geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;
4°/1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen met ondergrondse of bovengrondse installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt.
9° dienstenzones langs autosnelwegen.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-0f2de4a9febfdadfb096ade4 (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 6.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, worden tussen het woord “veedrinkpoel” en de woorden “met een” de woorden “of poel voor amfibieën” ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (cited by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (context by lk-ee178905-8769-4ce3-8812-a3e4156cf2e5)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

