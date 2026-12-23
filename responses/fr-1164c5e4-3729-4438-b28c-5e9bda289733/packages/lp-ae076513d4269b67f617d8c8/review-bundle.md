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

## lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d

- inputSha256: `4ddbc491bfd136ebba62e54a8ce0a0966cb2f5e3990c11d8b63881d13a6eb68d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-375bf48a47d8423da93e5437 (context), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (cited), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (context), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (cited), flemish-vlarem-ii-1995/p-a0ab3a78ce993e442259a040 (cited), flemish-vlarem-ii-1995/p-7abf0e23b10167dd5dc7bc9d (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d","kind":"obligation","title":"VLAREM II art. 5.32.8.2.1.2 (version from 1 October 2019): swimming pool and therapy bath basin, grab rail, depth marking and drainage, for classified baths (rubric 32.8)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ca963a84c7bc9fb9dbc9d02","versionStart":"2019-10-01","quote":"§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c7852cc8c59ebee2e49227c","versionStart":"2019-10-01","quote":"2° de diepte in het therapiebad is maximaal 1,5 meter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0ab3a78ce993e442259a040","versionStart":"2019-10-01","quote":"§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën."}],"actor":{"text":"Operator of a classified swimming pool or therapy bath (rubric 32.8).","evidenceIds":["e1","e7"]},"action":{"text":"Provide a grab rail or rope on walls from 1.35 m depth, mark water depth and sudden depth changes, design inflow and outflow without dead corners, recycle at least 30% via the top outlet, and provide a drain at the deepest point.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public (art. 5.32.8.1.1, version from 9 March 2024); those baths must still meet the section's provisions on the water treatment system, the water quality requirements and the storage of chemicals.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Baths in facilities permitted or acknowledged before 1 July 2014 may remove residual water by pump or alternative system.","evidenceIds":["e5"]}],"quantities":[{"text":"Grab rail from 1.35 m depth.","evidenceIds":["e1"]},{"text":"Therapy bath maximum 1.5 m deep.","evidenceIds":["e3"]},{"text":"At least 30% via the top outlet.","evidenceIds":["e4"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Transitional dates for indoor pools and therapy baths first permitted before 1 October 2019 (from 1 October 2022) appear in the same passages and were not separately analysed.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists section 5.32.8 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor who builds or renovates such a pool is bound only through the operator's order.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-bb590064-21a2-48c1-a13f-4500e422c68e

- inputSha256: `c0f6c303c92170aee3ed47a85b707910377181d6e7f8361bfa5adc7a0d9e640f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2 and 3.4 (hydrocarbon separators at tank installations, version from 1 January 2025): without prejudice to art. 4.2.3bis, a hydrocarbon (KWS) separator prevents discharge of hydrocarbon-polluted rainwater, has a coalescence filter or equivalent when discharging to surface water, meets European standards and carries CE marking; its nominal size and class are calculated before installation; it is installed to the producer's instructions with a sampling point and an alarm; single-walled separators get an internal inspection by an expert at least every six years (double-walled ones with leak detection, automatic valve and alarm are exempt); the operator keeps a logbook of maintenance, cleaning dates and effluent measurements and holds the sizing calculation and CE declaration; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.\nBij de installatie wordt ook rekening gehouden met het volgende:\n1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;\n2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;\n3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;\n4° KWS-afscheiders zijn uitgerust met een alarmsysteem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring."}],"actor":{"text":"Operator of a tank installation whose liquid-tight areas drain through a hydrocarbon separator.","evidenceIds":["e3","e9"]},"action":{"text":"Uses a correctly sized, CE-marked hydrocarbon separator meeting European standards, installed with a sampling point and alarm, has it inspected, and keeps a maintenance and cleaning logbook.","evidenceIds":["e3","e4","e5","e6","e8","e9"]},"conditions":[{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The correct calculation of nominal size and class is available before installation; underground pipes carrying potentially polluted water meet the decree; the installation allows the internal inspections required by the standards.","evidenceIds":["e5","e6"]},{"text":"Inspection follows art. 4.2.3bis.4 and the periodic-control terms; single-walled separators get an internal inspection of general condition and tightness by an expert during the limited inspection at least every six years.","evidenceIds":["e7","e8"]},{"text":"The logbook records all maintenance and interim functional checks, cleaning dates and effluent measurements at the sampling point; results go into the periodic-inspection reports; the sizing calculation and CE declaration of performance are kept for the expert doing the commissioning inspection.","evidenceIds":["e9","e10","e12"]}],"exceptions":[{"text":"Double-walled separators with an audible leak detection, an automatic valve and an alarm system are exempt from the internal inspection.","evidenceIds":["e8"]},{"text":"Without prejudice to art. 4.2.3bis on operation and maintenance of separators and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]}],"timing":[{"text":"Internal inspection at least every six years for single-walled separators; compliance with the annex by 1 January 2028; annex version from 1 January 2025.","evidenceIds":["e8","e11","e1"]}],"quantities":[{"text":"Six years.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis (general separator rules) and annex 5.3.2 points 52-53 were not re-read. The six-yearly inspection sits in 'the limited inspection', whose own interval depends on the tank regime.","Practical for construction depots with refuelling or wash areas: a recurring maintenance and logbook task Flie could hold as the company's own record; it must not certify the separator.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bd46f66e-0b59-477d-a37f-9db270fe2f26

- inputSha256: `36d64e387fa5ef153a2f5e60790ddcca632dbfaca40882e4280b67f4b447344f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (cited), flemish-vlarem-ii-1995/p-6afd0505d69ba0ef67324c24 (cited), flemish-vlarem-ii-1995/p-a415c60624b0f3d74a573ed0 (context), flemish-vlarem-ii-1995/p-a430c144d87dbdee2cd50dd1 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (cited), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd46f66e-0b59-477d-a37f-9db270fe2f26","kind":"obligation","title":"VLAREM II arts. 6.5.4.1/1, 6.5.4.2 and 6.5.6.1 (private heating-oil storage, versions from 1 January 2025): the tank is made under a code of good practice of annex 5.17.2 with construction control under that annex (report for an individually built tank, declaration of conformity per series-built tank after one prototype inspection per model); only products and parts whose conformity with the applicable code is certified by a recognised certification body, or that passed a test under that code, may be used, and for a prefabricated concrete cylinder with a single-walled metal tank at least a manufacturer's declaration after prototype approval is needed; certified parts are those with a certificate of conformity under the law of 20 July 1990 on accreditation or another procedure approved by the Flemish Government","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"ART 6.5.4.1/1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-57f9242f2f2c88889da5e59f","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"ART. 6.5.4.2. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6afd0505d69ba0ef67324c24","versionStart":"2025-01-01","quote":"Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het attest op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf6830a23512227aff866b4e","versionStart":"2025-01-01","quote":"ART. 6.5.6.1. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bf6830a23512227aff866b4e","versionStart":"2025-01-01","quote":"Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd."}],"actor":{"text":"Installer and owner of a private heating-oil storage installation (operator holding the documents).","evidenceIds":["e3","e6"]},"action":{"text":"Uses a tank made and construction-controlled under annex 5.17.2, and only parts with certified conformity or a passed test under the applicable code of good practice.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"The operator holds the construction-control report (individually built tank) or a declaration of conformity per series-built tank.","evidenceIds":["e3","e4"]},{"text":"For a prefabricated concrete cylinder with a single-walled metal tank, the certificate is at least a manufacturer's declaration issued after a prototype inspection.","evidenceIds":["e7"]},{"text":"Certified parts are parts with a certificate of conformity with the code of good practice or technical specification under the law of 20 July 1990 on accreditation of conformity-assessment bodies or another procedure approved by the Flemish Government.","evidenceIds":["e9"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.4.1/1, 6.5.4.2 and 6.5.6.1 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 applies to tanks built from 1 January 2025 (annex point 6, separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bd62db85-b202-47f2-be85-d3ba2b67c161

- inputSha256: `9ea236ab19f97b0d3ae845fde3042d400ac0b5bbfbcf4661bc30139834c19ad4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (context), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (cited), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (cited), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd62db85-b202-47f2-be85-d3ba2b67c161","kind":"obligation","title":"VLAREM II art. 4.2.1.3 §§ 4-5: for classified installations, wastewater and rainwater from roofs and ground surfaces must be fully separated when a separated sewer is laid or relaid (for buildings existing before 1 February 2005 only if no pipes must be laid under or through the building), and rainwater is to be disposed of in decreasing priority by collection for reuse, infiltration on own land, buffering with delayed discharge into surface water or a rainwater drain, and discharge into the street's rainwater pipe; only if best available techniques allow none of these may rainwater go to the public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a4c4b4a236960aa177e98a8","versionStart":"2019-10-01","quote":"Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.\nOnder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bac9655d73b7a06f5f25f927","versionStart":"2019-10-01","quote":"§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :\n1° opvang voor hergebruik;\n2° infiltratie op eigen terrein;\n3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;\n4° lozing in de regenwaterafvoerleiding (RWA) in de straat.\nSlechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering."}],"actor":{"text":"Operator of a classified installation or activity (relevant to contractors who build or adapt drainage for such installations or operate a classified yard).","evidenceIds":["e1","e3"]},"action":{"text":"Separate wastewater and rainwater fully when a separated sewer is (re)laid, and give rainwater disposal priority in the order reuse, infiltration, buffering with delayed discharge, street rainwater pipe; public sewer only as last resort.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The environmental permit or the implementation plan provides otherwise.","evidenceIds":["e1"]},{"text":"Existing buildings: separation only required if no pipes must be laid under or through the building; existing means built before 1 February 2005 (entry into force of the 1 October 2004 regional rainwater regulation) or not subject to that regulation.","evidenceIds":["e2"]},{"text":"The hierarchy applies without prejudice to other legal provisions and special permit conditions.","evidenceIds":["e3"]}],"timing":[{"text":"Separation becomes required at the moment a separated sewer is laid or relaid.","evidenceIds":["e1"]}],"limitations":["The regional rainwater regulation (now the 2023 rainwater decree sources in the archive) and municipal rules may impose further requirements; this proposition does not reconcile them.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."]}
```

## lk-bf16207c-ecb7-474a-a97b-111ca3df459a

- inputSha256: `89d68505f3eaed3c9a962349c474797606fc592c1b43630e0d16f3f2dbd493ce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2adbd23d3881a754c05b052d (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (cited), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf16207c-ecb7-474a-a97b-111ca3df459a","kind":"threshold","title":"VLAREM II annex 1, rubric 50 (version from 3 November 2026 to 25 September 2027): a store of de-icing salt (strooizout) of more than 20 tonnes, other than stores of rubric 48 (sea-port transit stores), is a class 2 installation needing an environmental permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0c16efa622a21cc35d4efaa5","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A"}],"actor":{"text":"The operator of a de-icing salt store, for example a road contractor or depot holding salt for winter maintenance.","evidenceIds":["e1"]},"action":{"text":"Needs an environmental permit for a class 2 installation when the store holds more than 20 tonnes of de-icing salt.","evidenceIds":["e1"]},"exceptions":[{"text":"Stores of rubric 48 (sea-port and harbour transit stores) are excluded from rubric 50.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 20 tonnes of de-icing salt: class 2.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","No lower class is listed for 20 tonnes or less; whether such stores fall under another rubric was not checked.","Sectoral conditions for de-icing salt stores (if any in part 5) were not read.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c25c1a67-0f33-4547-8a69-18f04a97aa41

- inputSha256: `5a654778c96e97615ec4fe5d5f94f8d1e0af48cbafc424ecbec7ae5faa421a75`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (context), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (cited), flemish-vlarem-ii-1995/p-375f99e3241d22a107c49115 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c25c1a67-0f33-4547-8a69-18f04a97aa41","kind":"obligation","title":"VLAREM II art. 4.1.5.2 (version from 23 February 2017): all documents and data that must be given to the authorities under VLAREM II and the environmental-permit implementing decree for the operation of classified installations must also be made available to the employee representatives in the works council and to the committee for prevention and protection at work; failing both, to the union delegation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming."}],"actor":{"text":"The operator of a classified installation that must give documents or data to the authorities.","evidenceIds":["e1"]},"action":{"text":"Also makes those documents and data available to the employee representatives in the works council and to the committee for prevention and protection at work.","evidenceIds":["e2"]},"exceptions":[{"text":"Where neither body exists, they are made available to the union delegation of the company.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-2f725a91dfe35a4f57c26d2e.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.5.2 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.1.5.2 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.5.2. The industrial-emissions decree replaces section 4.1.9 (art. 15); its new art. 4.1.9.5.1 § 1, 2°, b) separately requires the operator of a class 1 or 2 installation to make available to the committee for prevention and protection at work the documents the company must give to the authorities under environmental rules (proposed in lk-c4fa447f-4bf6-4289-adaa-a61a01c827da and lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6). That rule overlaps with art. 4.1.5.2 and does not replace it. The version from 23 February 2017 of art. 4.1.5.2 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 197 (p-c7509d8477e9800a122043ae) inserts the words that refer to the decree of 27 November 2015 itself ('en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten', in quote e1). The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Small construction companies often have neither a works council, a committee nor a union delegation; the article does not say what happens then. Whether the duty is triggered by each submission or by a request was not researched.","For Flie: if Flie stores environmental submissions, an office reminder to share them with the employee bodies is possible; Flie must not distribute them automatically.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac

- inputSha256: `7acefa83c76ea332d90b6f5324b54d7710bfb90fbe5fe857590b29ddf7f3fd0b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac","kind":"obligation","title":"Discharge of non-classified dewatering water (VLAREM II art. 6.2.2.1.2 § 5, version from 8 April 2025): dewatering water may be discharged only once the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow it; dewatering water whose discharge is not classified must have a pH between 6.5 and 9 (or the natural groundwater pH where that lies outside this range), a BOD5 of at most 25 mg/l and suspended solids of at most 60 mg/l, and volumes above 10 m³ an hour may be discharged only into a public sewer connected to a sewage treatment plant with the express consent of that plant's operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."}],"actor":{"text":"Whoever discharges dewatering water whose discharge is not classified; the paragraph names no specific person (on a building site this may be the contractor, a specialised dewatering company or the client, depending on who runs the dewatering).","evidenceIds":["e1","e2"]},"action":{"text":"Discharges the dewatering water only when the dewatering cascade allows it, keeps the discharged water within the pH, BOD5 and suspended-solids limits, and discharges more than 10 m³ an hour only into a public sewer connected to a sewage treatment plant after that plant operator's express consent.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"conditions":[{"text":"The steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow the discharge.","evidenceIds":["e1"]},{"text":"The discharge of the dewatering water is not classified.","evidenceIds":["e2"]},{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted.","evidenceIds":["e8","e9"]},{"text":"Context from the classification list: rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53, and rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres below ground level for at most fourteen days after start-up.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 §§ 1 and 2, 3°): the sanitation contract the Vennootschap concludes covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2, and that water must be covered by a permit or by such a permission; the permission precedes the contract and is not the contract itself.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Where the natural pH of the groundwater (annex 2.4.1, art. 2) is above 9 or below 6.5, that natural pH may be taken for the pH limit.","evidenceIds":["e4"]}],"quantities":[{"text":"pH not above 9 and not below 6.5.","evidenceIds":["e3"]},{"text":"BOD5 at 20 °C at most 25 mg O2 per litre.","evidenceIds":["e5"]},{"text":"Suspended solids at most 60 mg per litre.","evidenceIds":["e6"]},{"text":"More than 10 m³ an hour: only into a public sewer connected to a sewage treatment plant, with the plant operator's express consent.","evidenceIds":["e7"]},{"text":"Rubric 53 exception d: less than 1,000 m³ a day, less than 10,000 m³ a year, lowering at most 4 m, at most 14 days.","evidenceIds":["e13"]}],"limitations":["P1-079 phase 2 follow-up (9 December 2026), not an assigned passage: art. 6.2.2.1.2 § 5 (p-070110455d009df6ac93da7e) was named in the P1-079 report as deserving its own proposition. Context passages p-6faa975d393413120da213da (art. 6.2.2.1.1), p-feb5ff32856e85da5a15671c (rubric 3) and p-616080d736b9a0de54f47319 (rubric 53, per-rubric source since round 3). Round 3 (10 December 2026) added art. 2.6.2.1 of the integral water policy decree (p-638b4e6340bf9254e701d353, p-e00d013f49a9c02a4fff279b).","Force (P1-079 phase 2, 9 December 2026): the archive shows this version of art. 6.2.2.1.2 (from 8 April 2025) as current; phase 1 found that every current-version heading of the copy matches the Codex Vlaanderen consolidation on 9 December 2026 and Codex lists no future version of this article. Official Gazette amending decrees not read, and the authentic Gazette text was not checked. Round 3 (10 December 2026): the decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 3 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026, current on 9 December 2026). That version follows the industrial emissions decree of 1 October 2026 (art. 41, from 3 November 2026), which in rubric 3 changes column 6 of 3.4, 3° and 3.5, 3° and replaces 3.6 (41° to 43°, passage p-3c778e731f9b934ca7954a82), besides the column changes for the whole list (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007); it does not name note 2 h) on dewatering water. Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Unresolved scope: the paragraph speaks of dewatering water 'whose discharge is not classified'. Whether the discharge from a dewatering classified under subrubric 53.2 falls under these limits, or only under the cascade of art. 5.53.6.1.3 and the permit, is not stated; rubric 53.2 itself includes re-infiltration and useful use up to 5,000 m³ a year but does not mention discharge. Rubric 53 exception d applies only outside protection zone type III; in water-catchment areas and protection zones the 1985 decrees (archived as flemish-water-catchment-activities-decree-1985 and flemish-water-catchment-delineation-decree-1985) apply and were not analysed for dewatering.","The cascade itself is claimed for subrubric 53.2 in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d; arts. 5.53.6.1/1.3 (subrubric 53.5, dewatering of constructions and grounds) and 5.53.6.5.2 (pumping tests) are only named here.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","Section 6.2.2 applies only where the municipal zoning plan is definitively adopted (lk-a0aeede0-3e44-43cd-99b8-f90a41631124). Whether water is 'non-polluted' is not defined here.","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from the current cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see the limitations of lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","For Flie: a site that uses dewatering could carry company-entered data on the discharge point (surface water, rainwater drain, separate rainwater sewer or public sewer), the start and end dates and the reference of the plant operator's consent where the sewer receives more than 10 m³ an hour. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee

- inputSha256: `7f8cda8b028d380843feea5cc84e39a72e99b3875869546817f39cfbacae8544`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","kind":"obligation","title":"VLAREM II arts. 6.5.1.1 and 6.5.1.3 (private heating-oil storage installations under 5,000 kg for dwellings, versions from 1 January 2025): the installation and its parts are built, transported, placed and connected under annex 5.17.2 and the applicable codes of good practice; the tank has an overfill system under annex 5.17.7 (an audible warning at 95% audible for the supplier, or automatic shut-off at no more than 98%; an alarm whistle on a tank placed before 1 January 2025 suffices until 31 December 2035), a vent ending where nuisance to neighbours is as limited as possible with measures against water entering, and a level-measuring facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"De houder is uitgerust met:\n1° een van de volgende systemen conform bijlage 5.17.7:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"3° een mogelijkheid tot peilmeting."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e3"]},"action":{"text":"Builds, transports, places and connects the installation under annex 5.17.2 and the applicable codes of good practice and equips the tank with an overfill system, a vent and a level-measuring facility.","evidenceIds":["e3","e5","e6","e7"]},"conditions":[{"text":"Overfill system under annex 5.17.7: an audible warning when the tank is 95% full that the supplier can hear, or automatic shut-off at no more than 98% (mechanical or electronic).","evidenceIds":["e5"]},{"text":"The vent ends where possible nuisance to the neighbourhood is as limited as possible, with all necessary measures against water infiltration through it.","evidenceIds":["e6"]}],"exceptions":[{"text":"A tank placed before 1 January 2025 with only an alarm whistle as warning system complies until 31 December 2035.","evidenceIds":["e5"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2035; article versions from 1 January 2025.","evidenceIds":["e5","e1","e4"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank; 95% warning; at most 98% shut-off.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1 and 6.5.1.3 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","lk-910f502f-5d67-4930-a03c-85dcdc6a481b already cites art. 6.5.1.1 for the permitted above-ground tank types (art. 6.5.2.1). Annex 5.17.7 repeats the private-tank alarm-whistle transition to 31 December 2035 (separate proposition).","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a

- inputSha256: `973aed594883754630514075ed56faa6437bdbca514de1b085a52b32898263f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (context), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (cited), flemish-vlarem-ii-1995/p-61bf4941f949521bf1d92da1 (context), flemish-vlarem-ii-1995/p-2bebc1da23844a1b6dccd45b (context), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (cited), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (cited), flemish-vlarem-ii-1995/p-1309ce0598ea5f664496fa23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.9 §§ 1, 4 and 5 (stores of dangerous gases in fixed tanks): precise written instructions are given to the person filling and that person keeps constant attentive supervision; filling hoses are used only in the open air unless the permit says otherwise (for class 3 stores an approved expert may allow part of the hose indoors, stated in the examination report); filling a fixed tank with visible defects that may affect safety, or without a report of an approved body or expert showing that the store meets the rules and conditions, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b005421b0bf524ab8e5bcd0","versionStart":"2017-02-23","quote":"§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f983229eba08444a4a6e629f","versionStart":"2017-02-23","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden."}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), and the person ('aangestelde') who fills it.","evidenceIds":["e1","e2"]},"action":{"text":"Give precise written instructions and keep constant supervision during filling; use filling hoses only in the open air; do not fill a fixed tank that shows safety-relevant visible defects or that has no report showing compliance.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The hose rule applies unless the environmental permit provides otherwise.","evidenceIds":["e3"]}],"exceptions":[{"text":"For class 3 stores an approved environmental expert may allow part of the hose not to be in the open air, if stated expressly in the examination report.","evidenceIds":["e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.17.3.3.1 is listed with the version '04/10/2014 - ...'. Its § 2 excludes stores existing on 1 May 1999 except as provided in art. 5.17.3.3.17, which makes art. 5.17.3.3.9 apply to them as well; §§ 2-3 of art. 5.17.3.3.9 (filling percentages and vapour pressure) were read but are not claimed here. The federal royal decree of 21 October 1968 on LPG stores, preserved by art. 5.17.3.3.1, is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","The similar rule for portable cylinders with an expired inspection date is an earlier proposition on another article and is not repeated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c

- inputSha256: `407b38b23f9a265e0538975e01d90a3499ee71fc53f81e90fcabca90c1203776`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (cited), flemish-vlarem-ii-1995/p-130414d4b37045b82d239545 (cited), flemish-vlarem-ii-1995/p-964d7cdaa6087cbe5e19ac4c (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (cited), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c","kind":"obligation","title":"VLAREM II art. 6.5.3.1 §§ 1 and 3 (private heating-oil storage, tanks buried directly in the ground, version from 1 January 2025): without prejudice to the rules for water-catchment areas and protection zones, fuel may be stored in directly buried tanks only in double-walled metal tanks, reinforced thermosetting plastic tanks, stainless steel tanks, prefabricated concrete cylinders with a single-walled metal tank, or systems accepted by a recognised environmental expert for gas or dangerous-substance tanks as offering the same guarantees (signed certificate kept for the supervisor); the top of the tank lies at least 0.50 m below ground level, and loads above it are avoided or, if present, carried by a sufficiently strong cover that does not transfer them to the tank","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8cc892f45fc83f89f3ac4353","versionStart":"2025-01-01","quote":"ART. 6.5.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :\n1° dubbelwandige houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Owner or user of a private heating-oil storage installation with a tank buried directly in the ground, and the installer or groundworks contractor placing it.","evidenceIds":["e2","e6"]},"action":{"text":"Uses only a permitted tank type for direct burial and places the top of the tank at least 0.50 m below ground level, avoiding loads above it.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Permitted types: double-walled metal tanks; reinforced thermosetting plastic tanks; stainless steel tanks; prefabricated concrete cylindrical tanks containing a single-walled metal tank.","evidenceIds":["e2"]},{"text":"Other storage systems only if a recognised environmental expert for gas or dangerous-substance tanks accepts that they give the same guarantees against soil and groundwater pollution; the expert's signed certificate is kept available for the supervisor.","evidenceIds":["e3"]},{"text":"If movable or immovable loads are nevertheless placed above the tank, a sufficiently load-bearing cover must keep the loads (apart from backfill and cover material) off the tank.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to the decree of 27 March 1985 on activities in water-catchment areas and protection zones.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Top of the tank at least 0.50 m below ground level.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.3.1 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Art. 6.5.3.1 § 2 lies outside this batch and is not quoted; it allows, for tanks placed in a pit, the storage types of § 1 and also single-walled metal tanks. § 3 is not worded as limited to directly buried tanks, so the 0.50 m depth and load rule may also cover tanks in a pit; that was not settled here. Single-walled metal tanks buried directly are not in the list; existing tanks first filled before 1 August 1995 are exempt from construction rules (art. 6.5.7.1, separate proposition).","Directly relevant to groundworks, driveways and paving over buried heating-oil tanks in renovation projects.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-375bf48a47d8423da93e5437 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.2.1.2. (vanaf 2019-10-01)
Het bad
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-a0ab3a78ce993e442259a040 (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§ 4. De aan- en afvoer van het water zijn zodanig uitgevoerd dat in het bad geen dode hoeken met stagnerend water aanwezig zijn.
Het badwater wordt voor ten minste 30% gerecycleerd via de bovenafvoer.
Het diepste punt van de badbodem is voorzien van een afvoer om het bad volledig te ledigen. In baden van inrichtingen die voor 1 juli 2014 vergund of geakteerd zijn, mag het restwater ook verwijderd worden met een pomp of een alternatief systeem.
```

### flemish-vlarem-ii-1995 p-7abf0e23b10167dd5dc7bc9d (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.2.1.3. (vanaf 2019-10-01)
Kaden en vloeren
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-bb2e65f0-9266-49b8-8a8f-f41cb782ff2d)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-bb590064-21a2-48c1-a13f-4500e422c68e)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-6afd0505d69ba0ef67324c24 (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.4.2. (vanaf 2025-01-01)
Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het attest op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
```

### flemish-vlarem-ii-1995 p-a415c60624b0f3d74a573ed0 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.4.4. (vanaf 2025-01-01)
Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het attest van de installatie samen met de attesten of de beproevingsverslagen van de onderdelen ervan. De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het attest van de installatie.
```

### flemish-vlarem-ii-1995 p-a430c144d87dbdee2cd50dd1 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.5.5. (vanaf 2025-01-01)
Met behoud van de toepassing van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen worden de houders van een opslaginstallatie die de eigenaar definitief buiten gebruik stelt, binnen 36 maanden na de buitengebruikstelling, geledigd en gereinigd.
Als de bovengrondse houder ook wordt verwijderd, stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 oktober 2019 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Dat attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Rechtstreeks in de grond ingegraven houders worden verwijderd. Als het onmogelijk is om de houder te verwijderen, wordt in overleg met een erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de houder gevuld met zand, schuim of een ander inert materiaal. Alle nodige maatregelen worden genomen om milieuverontreiniging te voorkomen.
Naar aanleiding van de buitengebruikstelling van de rechtstreeks in de grond ingegraven houder stelt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vanaf 1 maart 2009 een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling is uitgevoerd volgens de regels van het vak. Als de houder wordt opgevuld, motiveert de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op het attest waarom de houder niet kan worden verwijderd. Het attest vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (cited by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-bd46f66e-0b59-477d-a37f-9db270fe2f26)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-2d5ecdb1b1193f4e9643fb90 (context by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (cited by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (cited by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-bd62db85-b202-47f2-be85-d3ba2b67c161)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-2adbd23d3881a754c05b052d (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
1° meer dan 10 ton in een lokaal | 2 | T
2° meer dan 100 ton in openlucht | 2 | T
Art. Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
47. | ...
...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
a) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 2 | | | | A
b) | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | | A | M2 | A
2° | overige opslagplaatsen voor IMDG-goederen | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | 3
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (cited by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (context by lk-bf16207c-ecb7-474a-a97b-111ca3df459a)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (context by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (cited by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-375f99e3241d22a107c49115 (context by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.5.5. (vanaf 2017-02-23)
De exploitant bezorgt op verzoek van de instanties die belast zijn met het uitvoeren van een evaluatie, vermeld in artikel 1.4.4.1, alle gegevens die met toepassing van artikel 1.4.5.1.1, § 1, tweede lid, worden gevraagd.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-vlarem-ii-1995 p-61bf4941f949521bf1d92da1 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§2. Bij het vullen van de houders mag het percentage van vulling van de hierna opgegeven tabel in functie van de dichtheid van de vloeistof op 15 °C niet overschreden worden, het percentage van vulling zijnde het quotiënt van het gewicht van de ingehouden vloeistof en het gewicht water dat de houder zou kunnen bevatten:
1° maximaal percentage van vulling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan:
Dichtheid van het gas of van het mengsel op 15 °C kg/l | bovengrondse houders | ingegraven houders alle inhoudsvermogens
| van 0 tot 4,5 m³ | groter dan 4,5 m³
0,497 - 0,504 | 41% | 44% | 45%
0,505 - 0,511 | 42% | 45% | 46%
0,512 - 0,520 | 43% | 46% | 47%
0,521 - 0,528 | 44% | 47% | 48%
0,529 - 0,537 | 45% | 48% | 49%
0,538 - 0,545 | 46% | 49% | 50%
0,546 - 0,553 | 47% | 50% | 51%
0,554 - 0,561 | 48% | 51% | 52%
0,562 - 0,568 | 49% | 52% | 53%
0,569 - 0,576 | 50% | 53% | 54%
0,577 - 0,585 | 51% | 54% | 55%
0,586 - 0,592 | 52% | 55% | 56%
0,593 - 0,601 | 53% | 56% | 57%
0,602 - 0,609 | 54% | 57% | 58%
0,610 - 0,618 | 55% | 58% | 59%
0,619 - 0,627 | 56% | 59% | 60%
```

### flemish-vlarem-ii-1995 p-2bebc1da23844a1b6dccd45b (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-vlarem-ii-1995 p-37eed3bb264da00dfff1e590 (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-vlarem-ii-1995 p-f983229eba08444a4a6e629f (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-vlarem-ii-1995 p-1309ce0598ea5f664496fa23 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.12. (vanaf 2017-02-23)
Herstelling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-130414d4b37045b82d239545 (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :
1° dubbelwandige houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;
5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-964d7cdaa6087cbe5e19ac4c (context by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 2. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in houders geplaatst in een groeve toegelaten in :
1° de opslagwijzen vermeld in § 1;
2° enkelwandige houders uit metaal.
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

