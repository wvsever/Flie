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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-5d0b7a8b-034c-4734-b641-55c8a97c0251

- inputSha256: `e7857adaebe2652d09a749520dc8935c1ab05d7537cb39e673f38af5aba82332`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-3262eaeeba0bd192449702e8 (context), flemish-housing-code-government-decree-2021/p-98d5a84e15f9e4cf7077ac81 (cited), flemish-housing-code-government-decree-2021/p-f1812a8e4c031653ae769f61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d0b7a8b-034c-4734-b641-55c8a97c0251","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.48 (version from 15 October 2023): definitions for the title on VMSW premiums to housing companies for energy works, distinguishing 'herbouw' (new part over 800 m³ protected volume, a new dwelling unit, or at least 75% of the outer envelope new), 'ingrijpende energetische renovatie' (change of use over 800 m³, or full replacement of the climate installations plus insulation of at least 75% of the envelope), 'ontmanteling' (building over 3000 m³ keeping its structure while installations and 75% of the envelope are replaced), 'renovatie' (other works, including extensions up to 800 m³ without extra units) and prefabricated facade and roof elements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"Voor de toepassing van deze titel wordt verstaan onder:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"4° geprefabriceerd gevel- en dakelement: gestandaardiseerde wanden, wandcomponenten of dakelementen die in een atelier of fabriek in een gecontroleerde omgeving voorbereid worden, vervolgens getransporteerd worden naar de werf en ter plekke gemonteerd worden;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"5° herbouw: volledige of gedeeltelijke herbouw die geen renovatie is en waarbij het nieuwe deel een beschermd volume heeft dat groter dan 800 m³ is, of minstens een wooneenheid bevat, of waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw is;"},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"7° ingrijpende energetische renovatie: een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermde volume omhullen en die grenzen aan de buitenomgeving, wordt geïsoleerd, en die geen renovatie, ontmanteling of herbouw is;"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"11° ontmanteling: het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werkzaamheden, groter dan 3 000 m3 is, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving, worden vervangen;"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"13° renovatie: als het geen ontmanteling, herbouw of ingrijpende energetische renovatie betreft:\na) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m3 en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerkzaamheden;\nb) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800 m3."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-98d5a84e15f9e4cf7077ac81","versionId":"1484926","versionStart":"2023-10-15","quote":"2° EPC bouw: het energieprestatiecertificaat bij de bouw, vermeld in artikel 9.2.11 van het Energiebesluit van 19 november 2010;"}],"actor":{"text":"Applies to the title of the decree in which art. 5.48 stands (VMSW premiums to housing companies); no actor is addressed by the definitions themselves.","evidenceIds":["e1"]},"action":{"text":"Classifies works on a building as herbouw, ingrijpende energetische renovatie, ontmanteling or renovatie, and defines prefabricated facade and roof elements and the EPC bouw.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Herbouw: new part with protected volume over 800 m³, or containing at least one dwelling unit, or at least 75% of the outer envelope new.","evidenceIds":["e3"]},{"text":"Ingrijpende energetische renovatie: change of use over 800 m³, or full replacement of the climate generators and insulation of at least 75% of the envelope bordering the outside.","evidenceIds":["e4"]},{"text":"Ontmanteling: protected volume over 3000 m³ before the works, load-bearing structure kept, climate installations and at least 75% of the outer envelope replaced.","evidenceIds":["e5"]},{"text":"Renovatie: works on an existing building, including a new part of at most 800 m³ without extra dwelling units, or a change of use of at most 800 m³, when none of the other three applies.","evidenceIds":["e6"]}],"quantities":[{"text":"Thresholds: 800 m³ protected volume, 3000 m³ for ontmanteling, 75% of the envelope.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.48 is shown in its version from 15 October 2023 (version ID 1484926). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","The premiums that use these definitions (arts. 5.49 to 5.54, which in the archive appear in versions from 10 October 2026, including amounts per m² for insulation placed by a contractor) are outside this batch and were read only as context; their applicability was not checked. The definitions are close to, but are not, the Energiebesluit definitions used for EPB requirements.","A Flie job record could let the office tag the type of works a housing-company client classifies them as; Flie must not classify works itself or claim premium eligibility.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3

- inputSha256: `6f49d365dedb9c53798aceb705dffcfea4a0d989dc94ae69c88b7f4a53976735`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-17fe9237a77c4854ec9c37bd (context), flemish-housing-code-government-decree-2021/p-e3990f9b8723454124d66b29 (cited), flemish-housing-code-government-decree-2021/p-d0007deaa6ba4d5e8437d16d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3","kind":"definition","title":"Besluit Vlaamse Codex Wonen art. 5.47/8 (version from 30 June 2023): for the subsidies of titles 1/1 and 1/2 (social and conventioned rental housing by housing companies and private initiators), a 'grondige renovatie' is an energy renovation, other than a major energy renovation under the Energiebesluit, carried out in the five years before the subsidy application, that improves the dwelling's valid EPC label by at least two labels and to at least label B; for a building that cannot have an EPC, the dwelling must have at least label B after the renovation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e3990f9b8723454124d66b29","versionId":"1483248","versionStart":"2023-06-30","quote":"In de titel 1/1 en 1/2 wordt verstaan onder grondige renovatie: een energetische renovatie, met uitzondering van een ingrijpende energetische renovatie als vermeld in artikel 1.1.1, §2, 50°, van het Energiebesluit van 19 november 2010, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, waarbij het label van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het vermelde besluit, verbetert met minstens twee labels en minstens tot label B"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-e3990f9b8723454124d66b29","versionId":"1483248","versionStart":"2023-06-30","quote":"Als het bestaande gebouw niet in aanmerking komt voor een energieprestatiecertificaat als vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, is er sprake van een grondige renovatie als de woning na de renovatie, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, minstens het vermelde label B van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, heeft."}],"actor":{"text":"Initiator (initiatiefnemer) applying for a subsidy under titles 1/1 or 1/2, who must show the renovation.","evidenceIds":["e1"]},"action":{"text":"Defines 'grondige renovatie' by an EPC label improvement of at least two labels and to at least label B, excluding a major energy renovation.","evidenceIds":["e1"]},"conditions":[{"text":"For an existing building not eligible for an EPC: at least label B after the renovation.","evidenceIds":["e2"]}],"exceptions":[{"text":"A major energy renovation (ingrijpende energetische renovatie, Energiebesluit art. 1.1.1, § 2, 50°) is not a 'grondige renovatie' in this sense.","evidenceIds":["e1"]}],"timing":[{"text":"The renovation was carried out in the five years before the date of the subsidy application.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.47/8 is shown in its version from 30 June 2023 (version ID 1483248). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Titles 1/1 and 1/2 are the subsidies for housing companies (art. 5.47/1) and private initiators (art. 5.47/3-5.47/6) that realise conventioned or social rental housing; the Energiebesluit definitions referred to were not read here.","The label is evidenced by EPCs drawn up by energy experts; Flie can store a customer's documents but must not state that a project meets the definition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32

- inputSha256: `1a25303e501e1ff840751db455147e78aa2b366904b31fd152521d42c1ce8749`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-energy-guidance/p-7a080dff007baf40de1a3cb0 (cited), flemish-nonresidential-energy-guidance/p-0d44efd78f554f65197013ac (cited), flemish-nonresidential-energy-guidance/p-8371c6e7206c456ee5682a9b (context), flemish-nonresidential-renovation-obligation/p-d0a5296982089445b01b5c63 (context), flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (cited), flemish-nonresidential-renovation-obligation/p-449b15b4d242690870e003f8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32","kind":"deadline","title":"Vlaanderen guidance (not law) on non-residential buildings: owners of non-residential building units must have an EPC for non-residential buildings (EPC NR) on sale and other notarial transfers and on letting (from 1 May 2023), for all public and government buildings from 1 January 2024, for every large unit of at least 1000 m² from 1 January 2025 and for every large unit from 1 January 2026 regardless of sale or letting; large units of public buildings must show at least label E from 1 January 2028, and every large non-residential unit from 1 January 2030","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-7a080dff007baf40de1a3cb0","quote":"De EPC-plicht houdt in dat er een EPC NR aanwezig moet zijn. De verplichting geldt voor eigenaars van gebouweenheden die als hoofdbestemming ‘niet-residentieel’ hebben."},{"id":"e2","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-7a080dff007baf40de1a3cb0","quote":"De aanwezigheid van een EPC NR is verplicht bij verhuur en bij alle vormen van notariële overdracht in volle eigendom (open definitie) (bijv. verkoop)"},{"id":"e3","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-7a080dff007baf40de1a3cb0","quote":"Sinds 1 januari 2024 moeten alle gebouweenheden van publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen."},{"id":"e4","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Sinds 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur."},{"id":"e5","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Sinds 1 januari 2026 moet elke grote niet-residentiële gebouweenheid over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur."},{"id":"e6","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt."},{"id":"e7","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt."},{"id":"e8","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-7a080dff007baf40de1a3cb0","quote":"Stap 1/52023"},{"id":"e9","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-a9214ca26b4ce482ab2913d6","quote":"Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur."}],"actor":{"text":"Owners of building units whose main destination is non-residential.","evidenceIds":["e1"]},"action":{"text":"Have an EPC NR available, and from the label dates an EPC NR showing at least label E.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"On letting and on every notarial transfer in full ownership (step dated \"1/5 2023\" in the page layout).","evidenceIds":["e2","e8"]}],"exceptions":[{"text":"Community and subsidised education buildings are excepted from the 2028 public-building label step.","evidenceIds":["e6"]}],"timing":[{"text":"Public and government buildings: EPC NR since 1 January 2024.","evidenceIds":["e3"]},{"text":"Large units of at least 1000 m²: since 1 January 2025; all large units (also below 1000 m², per the renovation page): since 1 January 2026.","evidenceIds":["e4","e5","e9"]},{"text":"Label E: public large units from 1 January 2028; every large non-residential unit from 1 January 2030.","evidenceIds":["e6","e7"]}],"limitations":["flemish-nonresidential-energy-guidance and flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","The page cites Energiebesluit title IX, chapter II, section II; those articles and the definition of \"grote niet-residentiële gebouweenheid\" were not read. Step dates such as \"Stap 1/52023\" are page layout for 1 May 2023, read as such.","Second reading (10 December 2026): the two pages word the 2024 step differently (all units of public and government buildings on the EPC page, all large non-residential units in such buildings on the renovation page); the EPC page is quoted. Propositions read from the Energiebesluit itself cover parts of this timeline and take precedence over this guidance summary: lk-25e7344b-1f73-48fa-a24c-fd4d617273ec (label E for large units from 2030), lk-570153cb-6230-44ab-94e7-357d9dad9bc7 (EPC on letting) and lk-d8333f01-10dd-4800-859e-9ecf77fd8965 (EPC when real rights are created or transferred).","Owner duties only; for contractors this is information on client demand. Flie must not state a building's label or compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ab5f2dfb-8d67-451e-b857-b2ce1a39cf21

- inputSha256: `123a5b591372d8547e26c8cb4429725f58303835a896e6436332b210f44a0adb`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (context), flemish-energy-ministerial-decision/p-62726b0f7d7f5a94f9db1e6a (cited), flemish-energy-ministerial-decision/p-60ce44381ca3acc9b71e2707 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab5f2dfb-8d67-451e-b857-b2ce1a39cf21","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 55 (version from 19 December 2022): in renovation or change of use, the minimum system efficiency for space heating does not apply when the existing heat pump or gas or liquid-fuel boiler is kept, is at most 15 years old at the planning-permit application, and new or renewed heat emitters heat less than 25% of the total floor area","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-62726b0f7d7f5a94f9db1e6a","quote":"Artikel 55. ( 19/12/2022 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-62726b0f7d7f5a94f9db1e6a","quote":"wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-62726b0f7d7f5a94f9db1e6a","quote":"1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-62726b0f7d7f5a94f9db1e6a","quote":"2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-62726b0f7d7f5a94f9db1e6a","quote":"3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte."}],"actor":{"text":"Declarant of a renovation or change of use and the heating installer advising on it.","evidenceIds":["e2","e3"]},"action":{"text":"The minimum system efficiency for space heating (Energy Decree annex XII, chapter 5, table 1) does not apply.","evidenceIds":["e2"]},"conditions":[{"text":"All conditions apply cumulatively: renovation or change of use keeping the existing heat pump or gas or liquid-fuel boiler.","evidenceIds":["e2","e3"]},{"text":"The kept generator is not older than 15 years at the time of the planning-permit application.","evidenceIds":["e4"]},{"text":"New or renewed heat emitters heat less than 25% of the total floor area.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 19 December 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"15 years; 25% of the total floor area.","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","The minimum system efficiency values themselves (Energy Decree annex XII) are not in this source and were not checked.","The age of the boiler and the floor-area share are facts the EPB reporter establishes; Flie can at most record them as the company's own notes.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-b7fd46e5-82ff-4c3f-aad9-22749762f767

- inputSha256: `69464350318b7572fac2e2f179527d48cbe8e2867df5bde5e96bcc339a0ac317`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-15ef61010a63f2ed1f3f9182 (context), flemish-energy-ministerial-decision/p-503b44fc6324cf9e92905a5b (cited), flemish-energy-ministerial-decision/p-9fcdb1d390e4827c85426efc (cited), flemish-energy-ministerial-decision/p-801bc5ef002ea227b49da7af (cited), flemish-energy-ministerial-decision/p-b56a1f1f17216c9b1d595ca8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7fd46e5-82ff-4c3f-aad9-22749762f767","kind":"threshold","title":"Ministerial decree of 28 December 2018 on energy performance, arts. 58-60 (version from 1 January 2019): for new construction, renovation and heating-related change of use of buildings for energy-intensive production, storage or primary processing of plant products and of pig and poultry stables applied for or notified from 1 January 2015, roofs, ceilings and walls not in contact with the ground (new, renewed or post-insulated) need a U-value of at most 0.40 W/m²K, and transparent parts, doors and gates and ventilation follow annexes VII and X of the Energy Decree, instead of the general EPB requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"Artikel 58. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"voldoen nieuw op te richten gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, aan de volgende eisen:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"1° daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"2° muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"5° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"gelden bij de renovatie van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-9fcdb1d390e4827c85426efc","quote":"2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-801bc5ef002ea227b49da7af","quote":"gelden bij een functiewijziging van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen"},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-801bc5ef002ea227b49da7af","quote":"4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-503b44fc6324cf9e92905a5b","quote":"4° deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;"}],"actor":{"text":"Declarant and contractors building, renovating or converting the listed agricultural buildings and pig and poultry stables.","evidenceIds":["e2","e6","e8"]},"action":{"text":"Meet the specific requirements of arts. 58-60 instead of the general EPB requirements.","evidenceIds":["e2","e6","e8"]},"conditions":[{"text":"New construction (art. 58), renovation (art. 59), or change of use after which energy is used to reach a specific indoor temperature (art. 60).","evidenceIds":["e2","e6","e8"]},{"text":"Roofs and ceilings, post-insulated roofs and ceilings, and walls not in contact with the ground: U at most 0.40 W/m²K.","evidenceIds":["e3","e4","e7"]},{"text":"Transparent elements, doors and gates follow Energy Decree annex VII; ventilation follows annex X.","evidenceIds":["e5","e9","e10"]}],"timing":[{"text":"Applies where the planning permit is applied for or the notification made from 1 January 2015; article versions from 1 January 2019.","evidenceIds":["e1","e2","e6"]}],"quantities":[{"text":"U-value at most 0.40 W/m²K.","evidenceIds":["e3","e4","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","Annexes VII and X of the Energy Decree are not in this source; their values were not checked.","Arts. 56 (tent tennis halls) and 57 (greenhouses for warm crops) contain comparable specific regimes but were not converted (see the P1-106 report).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a

- inputSha256: `abd60933b1e657af47d337dd8eee51d9be9e5d4369f114fe71350844f8dc05c9`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-fc8e9fed9e8fa6e8294d4a28 (context), flemish-energy-ministerial-decision/p-f169496f18afcd46bead69bf (cited), flemish-energy-ministerial-decision/p-d360b2ccccb92167894800c3 (cited), flemish-energy-ministerial-decision/p-bc0fba59e7b8b59fb0661b8d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a","kind":"obligation","title":"Ministerial decree of 28 December 2018 on energy performance, art. 88 (version from 19 December 2022): the EPB reporter files the electronic EPB declaration (epba file) in the declarant's name and then uploads supporting documents covering at least as-built plans and area and volume calculations, a general photo report of every unique room in the protected volume and every technical room, the reported insulation, installations (generators and storage, emitters, domestic hot water), the ventilation system and, where not calculated with default values, sun shading, solar water heater, photovoltaic installation and lighting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"Artikel 88. ( 19/12/2022 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"De verslaggever dient in naam van de aangifteplichtige de elektronische versie van de EPB-aangifte (epba-file) in."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"Vervolgens worden de volgende stavingsstukken opgeladen op diezelfde website. Deze hebben minstens betrekking op:"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"2° de indeling en de werkelijke functie van de ruimtes. Hiervoor wordt een algemeen fotoverslag opgeladen dat minstens alle unieke ruimtes binnen het beschermd volume en elke technische ruimte omvat;"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"a) de toegepaste isolatie in de opake scheidingsconstructies;\nb) de gerapporteerde isolatiewaarde van de transparante scheidingsconstructies;"},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"a) de opwekkers, inclusief buffervaten en opslagvaten;\nb) het afgiftesysteem voor verwarming;"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"6° volgende overige gerapporteerde maatregelen, indien van toepassing en indien niet gerekend met de waarde bij ontstentenis:\na) de eigenschappen voor zonnewering en beschaduwing;"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d360b2ccccb92167894800c3","quote":"b) de zonneboiler;\nc) de fotovoltaïsche installatie;\nd) de eigenschappen van de verlichting."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"De epba-file wordt ingediend via de website die hiervoor werd aangeduid door het VEKA."},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"1° de geometrische gegevens van het gebouw. Ze omvatten minimaal:\na) plannen van het gebouw as-built, zoals omschreven onder artikel 70, 4° ;\nb) een oppervlakte- en volumeberekening van de EPB-eenheden, functionele delen en constructiedelen;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-f169496f18afcd46bead69bf","quote":"c) het afgiftesysteem voor warm tapwater, in het geval van een combilus of een circulatieleiding;\n5° het gerapporteerde ventilatiesysteem, conform het bepaalde in bijlage V, VI, IX en X bij het Energiebesluit."}],"actor":{"text":"EPB reporter (verslaggever) acting for the declarant; contractors and installers whose work the evidence documents.","evidenceIds":["e2"]},"action":{"text":"File the epba file and upload the supporting documents on the website designated by the Flemish Energy and Climate Agency.","evidenceIds":["e2","e3","e9"]},"conditions":[{"text":"Supporting documents cover at least geometry, a photo report of all unique rooms and technical rooms, insulation, installations, ventilation and other measures.","evidenceIds":["e3","e4","e5","e6","e10","e11"]},{"text":"Sun shading, solar water heater, PV installation and lighting only where applicable and not calculated with the default value.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Article version from 19 December 2022.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","The duty rests on the EPB reporter, not on the contractor; the deadline for filing the EPB declaration is in the Energy Decree and was not checked.","Site photos of insulation and installations taken by a contractor may serve as the reporter's evidence; Flie may help keep dated photos per room and per element as the company's own records, without claiming they satisfy the EPB rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e

- inputSha256: `b4c8aaf98b11a204620a603fdb76ad03e51687ed7282316cb6ec665806fc63ec`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-a8212f406f354bdd242732ea (context), flemish-energy-ministerial-decision/p-1c5d9a715ea4fee9ac3e73b2 (cited), flemish-energy-ministerial-decision/p-ffd03d3df422ab151531631c (cited), flemish-energy-ministerial-decision/p-282de6f1d3d14a579aa992c8 (context), flemish-energy-ministerial-decision/p-7e872d8ecbc7e79402bb5611 (context), flemish-energy-ministerial-decision/p-26b58453eb8c686c55832dae (cited), flemish-energy-ministerial-decision/p-b5538981044d0e32f19cae92 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e","kind":"definition","title":"Ministerial decree of 28 December 2018 on energy performance, arts. 70, 71 and 101: the EPB declaration contains the signed declaration, the EPB calculation file and its electronic version, as-built plans at scale 1/100 or larger (floor plans with room codes matching the ventilation form and supply and exhaust openings, all facades, sections, orientation, HVAC plans for collective residential and E-level non-residential buildings, lighting plans for E-level non-residential buildings), supporting documents for direct inputs and, for residential units applied for from 2016 and declared from 1 July 2017, the as-built ventilation performance report under STS-P 73-1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"Artikel 70. ( 01/01/2024 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"De EPB-aangifte bevat de volgende onderdelen:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"4° de plannen van het gebouw as-built, minstens op schaal 1/100. Die omvatten minimaal:\na) een grondplan van elk niveau met per lokaal een unieke code die overeenstemt met de codering in het ventilatieformulier, de voornaamste afmetingen en de aanduiding van de toevoer- en afvoervoorzieningen voor ventilatie;\nb) alle gevels;\nc) doorsneden waarbij elk verschillende hoogteprofiel zichtbaar is aangegeven;\nd) de oriëntatie van het gebouw;\ne) plannen van de HVAC-installatie bij collectieve woongebouwen en niet-residentiële gebouwen waarvoor een E-peil berekend wordt;\nf) plannen van de verlichting bij niet-residentiële gebouwen waarvoor een E-peil berekend wordt;"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"5° de stavingsstukken die horen bij de resultaten die via directe invoer zijn ingebracht in de EPB-software."},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"6° de rapportering in 1°, 2° en 3° van de EPB-gerelateerde prestaties van de as-built ventilatie-installatie uit het prestatieverslag, conform de STS-P 73-1"},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"De informatieve bijlage 5.5 moet verplicht worden gevolgd, opdat de behaalde prestaties van de ventilatie-installatie uit het prestatieverslag kunnen worden gebruikt in het kader van de energieprestatieregelgeving."},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-ffd03d3df422ab151531631c","quote":"Elke EPB-aangifte bevat een hoofdformulier met als bijlagen een formulier opdeling bouwproject en een transmissieformulier."},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26b58453eb8c686c55832dae","quote":"Artikelen 69, 5° en 70, 6° zijn van toepassing op nieuwe EPW-eenheden en de ingrijpende energetische renovatie van EPW-eenheden, waarvan de melding wordt gedaan of de stedenbouwkundige vergunning wordt aangevraagd vanaf 1 januari 2016."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-26b58453eb8c686c55832dae","quote":"maar waarvan de EPB-aangifte wordt ingediend vanaf 1 juli 2017."},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1c5d9a715ea4fee9ac3e73b2","quote":"1° de ondertekende EPB-aangifte en haar bijlagen, indien van toepassing;\n2° het elektronisch bestand (epb-file of de peb-file) waarin de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend;\n3° de elektronische versie van de EPB-aangifte (epba-file) welke uit de epb-file of de peb-file werd gegenereerd en digitaal verzonden werd aan de energieprestatiedatabank;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-ffd03d3df422ab151531631c","quote":"In afwijking van het eerste lid, is de EPB-aangifte voor de nieuwbouw en ingrijpende energetische renovatie van EPW-eenheden, samengevoegd met het energieprestatiecertificaat bij de bouw waarvan het model als bijlage 23/1 bij dit besluit is gevoegd. De EPB-aangifte voor de renovatie van EPW-eenheden bestaat uit één samengevoegd formulier waarvan het model als bijlage 23 bij dit besluit is gevoegd."}],"actor":{"text":"EPB reporter compiling the declaration for the declarant; contractors and installers supply as-built data and the ventilation performance report.","evidenceIds":["e2","e5"]},"action":{"text":"The EPB declaration contains the listed parts, including as-built plans and, where applicable, the ventilation performance report.","evidenceIds":["e2","e3","e4","e5","e7","e10"]},"conditions":[{"text":"As-built plans at a scale of at least 1/100 with the listed minimum content.","evidenceIds":["e3"]},{"text":"The ventilation performance report follows STS-P 73-1, and its informative annex 5.5 must be followed for the measured performance to be usable.","evidenceIds":["e5","e6"]},{"text":"Each declaration has a main form with a project-division form and a transmission form as annexes (art. 71).","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. 70, 6° applies only to new and deeply renovated residential (EPW) units notified or applied for from 1 January 2016 and declared from 1 July 2017.","evidenceIds":["e8","e9"]},{"text":"For new construction and deep energy renovation of residential (EPW) units the declaration is merged with the energy performance certificate at construction (annex 23/1); for renovation of EPW units it is one merged form (annex 23) (art. 71, version from 1 May 2024).","evidenceIds":["e11"]}],"timing":[{"text":"Art. 70 version from 1 January 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","The EPB declaration is filed by the EPB reporter in the declarant's name (art. 88); a construction company's role is to provide data, plans and test reports. Flie could keep as-built photos and test reports as the company's own records but must not present them as an EPB declaration.","STS-P 73-1 and the annex forms (annexes 20-23/1) are not in the source; the annex links are marked 'nog invoegen'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e402136b-c00f-49e4-83a6-37285d059bd8

- inputSha256: `379567485ec9a5e8eca5018fb79644d027b9d1292a3b1c692269938e0a06b775`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e402136b-c00f-49e4-83a6-37285d059bd8","kind":"obligation","title":"Besluit Vlaamse Codex Wonen art. 5.189 § 2, fourth and fifth paragraphs (version from 1 January 2026): where replacing exterior joinery with glazing or placing solid exterior doors (category 3°, a) and b)) needs no permit or notification and the joinery is placed in a living room, bedroom, study, playroom or similar room, the works must meet either the air-supply requirements of annex IX of the Energiebesluit for those rooms or the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018; the minister sets the proof","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:\n1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;\n2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan."}],"actor":{"text":"Applicant for the allowance; the joinery installer provides the ventilation that makes the works eligible.","evidenceIds":["e1","e2"]},"action":{"text":"Window or door replacement in habitable rooms without a permit or notification counts only if air supply or minimum ventilation requirements are met.","evidenceIds":["e1"]},"conditions":[{"text":"Only for category 3°, a) and b) works that need no permit and no notification under the VCRO, placed in a living room, bedroom, study, playroom or analogous room.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.189 is shown in its version from 1 January 2026 (version ID 1535853). Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Annex IX of the Energiebesluit, annex 18/4 of the ministerial decree of 28 December 2018 and the ministerial rule on proof were not read; the technical content of the requirements is unknown here.","Flie may show the office that ventilation evidence may be needed for such a job; it must not decide that the requirement is met.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff

- inputSha256: `27eb6c974f0f8828c41d4ff8598f30869bcff802f8fb6f97f450a7c7683e9606`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-energy-guidance/p-0d44efd78f554f65197013ac (context), flemish-nonresidential-energy-guidance/p-8371c6e7206c456ee5682a9b (cited), flemish-nonresidential-energy-guidance/p-353b86ec6394ae5dfb9f8b7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff","kind":"definition","title":"Vlaanderen guidance (not law): an EPC for a non-residential unit is valid for at most five years and lapses when the unit changes destination or a new EPC is filed; protected buildings have no exemption from the general EPC duty; a new unit with a valid EPC Bouw may use it for the EPC duty, but meeting new-build requirements does not show the minimum label, which can only be shown from usage data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-8371c6e7206c456ee5682a9b","quote":"Er is geen uitzondering voorzien op de algemene EPC-plicht voor beschermde gebouwen. Dus ook voor gebouwen die beschermd zijn (monument, stads- dorpsgezicht,...) moet een EPC NR worden opgemaakt."},{"id":"e2","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-8371c6e7206c456ee5682a9b","quote":"Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting."},{"id":"e3","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-8371c6e7206c456ee5682a9b","quote":"Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn."},{"id":"e4","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-8371c6e7206c456ee5682a9b","quote":"Een EPC van een niet-residentiële gebouweenheid is maximaal 5 jaar geldig."},{"id":"e5","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-8371c6e7206c456ee5682a9b","quote":"als de gebouweenheid van bestemming verandert (bijvoorbeeld van niet-residentieel naar wonen of industrie)\nals een nieuw EPC wordt ingediend."}],"actor":{"text":"Owners of non-residential building units (the duty holders of the EPC NR duty).","evidenceIds":["e1"]},"action":{"text":"Keep a valid EPC NR, renewed at least every five years; protected buildings included.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A new unit with a valid EPC Bouw may use it for the EPC duty, but not to show the minimum label.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Validity at most five years; the EPC lapses earlier on a change of destination or when a new EPC is filed.","evidenceIds":["e4","e5"]}],"limitations":["flemish-nonresidential-energy-guidance is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","The heritage exemptions differ by duty: no exemption from the general EPC duty here, but protected buildings are exempt from parts of the renovation obligation (see the measures proposition). The underlying Energiebesluit articles were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8

- inputSha256: `f6ab15fba8c2e1a0cbff7f2d1e730439295ba352833c588e10a4b37f8ba7327a`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-667c8a72e8e5c2b4b3945fce (context), flemish-energy-ministerial-decision/p-d748eb329fde70352c3500d9 (cited), flemish-energy-ministerial-decision/p-fc560f665a0aab5a9c861216 (cited), flemish-energy-ministerial-decision/p-cf1ea0df0dcd6c7939833004 (cited), flemish-energy-ministerial-decision/p-1d2a8a3bb8f43b0e0220e92d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8","kind":"obligation","title":"Ministerial decree of 28 December 2018 on energy performance, arts. 84-86: the EPB reporter files the start declaration electronically in the declarant's name with the most recent 'EPB-Software 3 Gewesten'; the declarant, the reporter and the architect sign it, the reporter keeps the paper version for the administration, and the municipality may consult the start date of the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d748eb329fde70352c3500d9","quote":"Artikel 84. ( 01/01/2021 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d748eb329fde70352c3500d9","quote":"De verslaggever dient in naam van de aangifteplichtige de startverklaring elektronisch in."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d748eb329fde70352c3500d9","quote":"Voor de opmaak en het indienen van de elektronische versie van de startverklaring wordt door de verslaggever de meest recente versie van de \"EPB-Software 3 Gewesten\" gebruikt"},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d748eb329fde70352c3500d9","quote":"De startverklaring wordt ingediend via de website van de administratie."},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-fc560f665a0aab5a9c861216","quote":"De aangifteplichtige, de verslaggever en de architect ondertekenen de elektronisch ingediende startverklaring, vermeld in artikel 2, tweede lid. Die papieren versie wordt door de verslaggever bijgehouden en op eerste verzoek aan de administratie ter beschikking gesteld."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-cf1ea0df0dcd6c7939833004","quote":"Voor bouwprojecten waarvoor een startverklaring werd ingediend, kan de gemeente waarin het gebouw is gelegen, de gegevens over de startdatum van de werkzaamheden consulteren."},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-d748eb329fde70352c3500d9","quote":"In afwijking van het tweede lid maakt de verslaggever voor de opmaak en het indienen van de elektronische versie van de startverklaring aangaande die dossiers waarvan de melding gedaan werd of de stedenbouwkundige vergunning aangevraagd werd voor 1 januari 2012 gebruik van de meest recente versie van de \"EPB-software Vlaanderen\"."}],"actor":{"text":"EPB reporter for the declarant; the declarant and architect co-sign.","evidenceIds":["e2","e5"]},"action":{"text":"File the start declaration electronically via the administration's website with the prescribed software; keep the signed paper version available.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The municipality where the building is located may consult the start date of the works.","evidenceIds":["e6"]}],"exceptions":[{"text":"Files notified or applied for before 1 January 2012 use the 'EPB-software Vlaanderen'.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 84 version from 1 January 2021.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","When the start declaration must be filed (before the start of works) follows from the Energy Decree and was not checked; the contractor is not the person filing it.","Flie may show the planned start date of a site to the office as context; it must not treat it as the official start date in the EPB database.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-3262eaeeba0bd192449702e8 (context by lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
Als een inwonend gezinslid de huurovereenkomst voortzet na het overlijden van de huurder, wordt dat gezinslid voor de toepassing van deze titel geacht in de rechten van de huurder te treden, op voorwaarde dat:
1° dat gezinslid minstens een jaar voor de voortzetting van de huurovereenkomst gedomicilieerd was op het adres van de huurder;
2° hij voldoet aan de voorwaarden, vermeld in hoofdstuk 3 van deze titel.
Als artikel 5.170, achtste lid, van toepassing was op de huurder, blijft ze ook gelden voor wie de huurovereenkomst voortzet conform het eerste lid, voor zover hij op het ogenblik van de voortzetting van het huurcontract ten minste 65 jaar oud is of erkend is als persoon met een handicap.
```

### flemish-housing-code-government-decree-2021 p-98d5a84e15f9e4cf7077ac81 (cited by lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
Voor de toepassing van deze titel wordt verstaan onder:
1° energielabel: het label, vermeld in artikel 73, tweede lid, van het ministerieel besluit van 28 december 2018;
2° EPC bouw: het energieprestatiecertificaat bij de bouw, vermeld in artikel 9.2.11 van het Energiebesluit van 19 november 2010;
3° EPC: het energieprestatiecertificaat residentiële gebouwen, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010;
4° geprefabriceerd gevel- en dakelement: gestandaardiseerde wanden, wandcomponenten of dakelementen die in een atelier of fabriek in een gecontroleerde omgeving voorbereid worden, vervolgens getransporteerd worden naar de werf en ter plekke gemonteerd worden;
5° herbouw: volledige of gedeeltelijke herbouw die geen renovatie is en waarbij het nieuwe deel een beschermd volume heeft dat groter dan 800 m³ is, of minstens een wooneenheid bevat, of waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw is;
6° industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
7° ingrijpende energetische renovatie: een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermde volume omhullen en die grenzen aan de buitenomgeving, wordt geïsoleerd, en die geen renovatie, ontmanteling of herbouw is;
8° ministerieel besluit van 28 december 2018: het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs;
9° ministerieel besluit van 20 mei 2022: het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010;
10° ministerieel besluit van 23 mei 2022: het ministerieel besluit van 23 mei 2022 tot vaststelling van de nadere regels en technische vereisten en de hoogten van de premies trajectbegeleidingen en collectieve renovatieprojecten, vermeld in artikel 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/5, 6.4.1/5/2, 6.4.1/9, 6.4.1/9/1 en 12.3.29 van het Energiebesluit van 19 november 2010;
11° ontmanteling: het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werkzaamheden, groter dan 3 000 m3 is, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving, worden vervangen;
12° reductiefactor: de reductiefactor voor vraaggestuurde ventilatie fred, vent, heat als vermeld in bijlage 11 bij het ministerieel besluit van 28 december 2018;
13° renovatie: als het geen ontmanteling, herbouw of ingrijpende energetische renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m3 en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerkzaamheden;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800 m3.
```

### flemish-housing-code-government-decree-2021 p-f1812a8e4c031653ae769f61 (context by lk-5d0b7a8b-034c-4734-b641-55c8a97c0251)

```text
De initiatiefnemer brengt het agentschap via het Projectportaal op de hoogte van een verzoek tot uitvoering van een renovatietoets voor een project dat een investeringsverrichting bevat die betrekking heeft op een deelrenovatie. In de voormelde renovatietoets geeft het agentschap op basis van het kader, vermeld in artikel 2.33/2, eerste lid, 1°, een advies over de rationaliteit van de voorgestelde investeringsverrichting die betrekking heeft op een deelrenovatie.
Binnen een termijn van dertig kalenderdagen, die ingaat op de dag na de melding door de initiatiefnemer, vermeld in het eerste lid, brengt het agentschap een advies uit. Het agentschap voert het advies in het Projectportaal in en brengt de initiatiefnemer op de hoogte.
Als het agentschap door de onvolledigheid van de aanvraag bijkomende documenten of inlichtingen moet opvragen, wordt de vervaltermijn, vermeld in het tweede lid, geschorst. De termijn begint opnieuw te lopen op de zevende kalenderdag nadat het agentschap alle bijkomende documenten of inlichtingen heeft ontvangen.
Als het agentschap een gunstig advies geeft en er voor de investeringsverrichting geen vergunning, melding of verhuisbeweging vereist is, komt de verrichting principieel in aanmerking voor programmatie. Als het agentschap een gunstig advies geeft en het project een investeringsverrichting bevat die betrekking heeft op een deelrenovatie, waarvoor een vergunning, een melding of een verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie nadat de lokale woontoets succesvol is doorlopen.
Als het agentschap een ongunstig advies geeft, past de initiatiefnemer die aanspraak blijft maken op financiering, met behoud van de toepassing van artikel 2.33/24 zijn project aan en verzoekt het agentschap een nieuwe renovatietoets uit te voeren.
Als het advies van het agentschap, vermeld in het eerste lid, niet tijdig wordt verleend, wordt de investeringsverrichting die betrekking heeft op een deelrenovatie, geacht een gunstig advies gekregen te hebben. Als voor de investeringsverrichting die betrekking heeft op een deelrenovatie, geen vergunning, melding of verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie. Als het project een investeringsverrichting die betrekking heeft op een deelrenovatie, bevat waarvoor een vergunning, een melding of een verhuisbeweging is vereist, komt de verrichting principieel in aanmerking voor programmatie nadat de lokale woontoets succesvol is doorlopen.
```

### flemish-housing-code-government-decree-2021 p-17fe9237a77c4854ec9c37bd (context by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
De middelen van het Rollend Grondfonds worden aangewend binnen het Vlabinvest-gebied volgens de doelstellingen die krachtens boek 5, deel 1, titel 3, van de Vlaamse Codex Wonen van 2021 geformuleerd zijn.
In de gemeenten buiten het Vlabinvest-gebied die behoren tot het werkingsgebied, vastgesteld bij artikel 4.41, kunnen de middelen van het Rollend Grondfonds op verzoek van een woonmaatschappij aangewend worden om een grondbeleidsmaatregel te financieren als de volgende voorwaarden vervuld zijn:
1° de grondbeleidsmaatregel past in een grootschalig project. Onder een grootschalig project wordt verstaan:
a) in de centrumsteden Aalst, Antwerpen, Brugge, Genk, Gent, Hasselt, Kortrijk, Leuven, Mechelen, Oostende, Roeselare, Sint-Niklaas en Turnhout: een project met een vloeroppervlakte van ten minste 5000 m² of een project met een grondoppervlakte van ten minste 5000 m²;
b) elders in het Vlaamse Gewest: een project met een grondoppervlakte van ten minste 5000 m²;
2° het project heeft een gemengde bestemming. De grondverwerving is gericht op de realisatie van in hoofdzaak een sociaal woonaanbod in combinatie met een andere bestemming, zoals zorgvoorzieningen, studentenhuisvesting, geconventioneerd huuraanbod en andere functiegebonden gebouwen;
3° in de gemeente waar de grondbeleidsmaatregel toegepast wordt, maakt de woonmaatschappij een nota over de reservegronden in die gemeente. Daarbij geeft de woonmaatschappij aan welke visie en ontwikkelingsperspectief die gronden hebben.
Voor ze verbintenissen aangaat voor grondbeleidsmaatregelen als vermeld in het tweede lid, die gefinancierd worden met middelen die afkomstig zijn van het Rollend Grondfonds, beoordeelt de VMSW de opportuniteit van de grondbeleidsmaatregel, waarbij zowel de maatschappelijke als financiële kosten en baten in rekening worden genomen. Daarbij wordt bijzondere aandacht besteed aan het verwachte rendement op projectbasis en aan het rollend karakter van het Rollend Grondfonds in zijn geheel. Als het initiatief voor de grondbeleidsmaatregel uitgaat van de woonmaatschappij, wordt een niet-bindend advies van de gemeente ingewonnen. Als de gemeente haar advies niet verleent binnen dertig kalenderdagen, wordt het geacht gunstig te zijn.
```

### flemish-housing-code-government-decree-2021 p-e3990f9b8723454124d66b29 (cited by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
In de titel 1/1 en 1/2 wordt verstaan onder grondige renovatie: een energetische renovatie, met uitzondering van een ingrijpende energetische renovatie als vermeld in artikel 1.1.1, §2, 50°, van het Energiebesluit van 19 november 2010, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, waarbij het label van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het vermelde besluit, verbetert met minstens twee labels en minstens tot label B als vermeld in artikel 73 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
Als het bestaande gebouw niet in aanmerking komt voor een energieprestatiecertificaat als vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, is er sprake van een grondige renovatie als de woning na de renovatie, waarvan de initiatiefnemer aantoont dat die in de vijf jaar voorafgaand aan de datum van de subsidieaanvraag, uitgevoerd is, minstens het vermelde label B van het geldige energieprestatiecertificaat van de woning, vermeld in artikel 1.1.1, §2, 37°, van het Energiebesluit van 19 november 2010, heeft.
```

### flemish-housing-code-government-decree-2021 p-d0007deaa6ba4d5e8437d16d (context by lk-5f17d87f-48cf-4edc-ac8b-d5b40163e6d3)

```text
In deze titel wordt verstaan onder:
1° energiehuis: een energiehuis als vermeld in artikel 1.1.1, §2, 33°/1, van het Energiebesluit van 19 november 2010;
2° verbouwlening: een verbouwlening als vermeld in artikel 1.1.1, §2, 102°/3, van het Energiebesluit van 19 november 2010.
De particulier, niet-commerciële instelling of coöperatieve vennootschap, vermeld in artikel 7.9.2/0/7, § 2, eerste lid, 2°, van het Energiebesluit van 19 november 2010, legt op de aanvraagdatum van de verbouwlening aan het energiehuis een huurbelofte voor. In deze huurbelofte verbindt enerzijds de particulier, niet-commerciële instelling of coöperatieve vennootschap zich om de woning na de uitvoering van de werken waarvoor de verbouwlening wordt aangevraagd, voor een duur van minstens negen jaar te verhuren met een geldig conformiteitsattest, als vermeld in artikel 3.6 van de Vlaamse Codex Wonen van 2021, aan een woonmaatschappij met het oog op de onderverhuring ervan en verklaart anderzijds de woonmaatschappij de woning voor dezelfde duur te huren. De huurbelofte wordt zowel door de particulier, niet-commerciële instelling of coöperatieve vennootschap als de woonmaatschappij ondertekend.
```

### flemish-nonresidential-energy-guidance p-7a080dff007baf40de1a3cb0 (cited by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32)

```text
Gedaan met laden. U bevindt zich op: Regelgeving voor niet-residentiële gebouwen Wat is het EPC NR?
Regelgeving voor niet-residentiële gebouwen
Voor niet-residentiële gebouwen streeft Vlaanderen naar koolstofneutraliteit tegen 2050. Om dat doel te bereiken zijn verplichtingen ingevoerd die grondige renovaties noodzakelijk maken. De verplichtingen en maatregelen voor niet-residentiële gebouwen gelden per gebouweenheid.
Verplichtingen
Er gelden meerdere verplichtingen voor niet-residentiële gebouwen.
EPC-plicht
De EPC-plicht houdt in dat er een EPC NR aanwezig moet zijn. De verplichting geldt voor eigenaars van gebouweenheden die als hoofdbestemming ‘niet-residentieel’ hebben.
De verplichting zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/52023
EPC NR verplicht bij notariële overdrachten en verhuur
De aanwezigheid van een EPC NR is verplicht bij verhuur en bij alle vormen van notariële overdracht in volle eigendom (open definitie) (bijv. verkoop)
Bij het te koop en te huur stellen, moeten een aantal elementen uit het EPC vermeld worden in advertenties of bekendmakingen waarin de gebouweenheid te koop of te huur wordt aangeboden. De verplichte vermelding van EPC-gegevens in advertenties geldt voor eigenaars, maar evenzeer voor makelaars, notarissen…
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
Let op: deze verplichting geldt enkel als een volledige gebouweenheid wordt verkocht, overgedragen of verhuurd. Als slechts een deel van een gebouweenheid verhuurd wordt (bv. een kleine kantoorruimte in een kantoorgebouw) moet geen EPC NR worden opgemaakt.
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle gebouweenheden van publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Stap 1/12025
```

### flemish-nonresidential-energy-guidance p-0d44efd78f554f65197013ac (cited by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32, lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff)

```text
EPC NR verplicht voor alle niet-residentiële gebouweenheden groter dan 1000m²
Sinds 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouweenheden
Sinds 1 januari 2026 moet elke grote niet-residentiële gebouweenheid over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Minimale labelplicht
De minimale labelplicht houdt in dat gebouweenheden een minimaal energielabel moeten behalen en dat kunnen aantonen met een EPC NR.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Renovatieverplichting
De renovatieverplichting die sinds 1 januari 2022 geldt, was een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen. De verplichting bestaat uit twee onderdelen: een minimaal maatregelenpakket en een minimaal te behalen energielabel. Aan beiden moet worden voldaan.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Gebouwautomatisering- en controlesysteem
Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken.
Uitzonderingen
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-plicht (aanwezigheid EPC en minimaal label). Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig.
```

### flemish-nonresidential-energy-guidance p-8371c6e7206c456ee5682a9b (cited by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32, lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff)

```text
Er is geen uitzondering voorzien op de algemene EPC-plicht voor beschermde gebouwen. Dus ook voor gebouwen die beschermd zijn (monument, stads- dorpsgezicht,...) moet een EPC NR worden opgemaakt.
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting.
Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Geldigheid
Een EPC van een niet-residentiële gebouweenheid is maximaal 5 jaar geldig.
Het EPC NR vervalt:
als de gebouweenheid van bestemming verandert (bijvoorbeeld van niet-residentieel naar wonen of industrie)
als een nieuw EPC wordt ingediend.
Regelgeving
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling IIopent in nieuw venster
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II
Blijf op de hoogte
Schrijf u in op de EPC-nieuwsbrief
EPC-nieuwsbrieven
Info per energiedeskundige
Energiedeskundige type A
Energiedeskundige type D
Snel naar
EPC-regelgeving
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (context by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (cited by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (context by lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32)

```text
u bezit een niet-residentieel gebouw van 1800 m²: voor 1 januari 2025 moet u een EPC NR laten opmaken (algemene verplichting tot het hebben van een EPC NR). Tenzij het gebouw wordt gesloopt en er een sloopvergunning werd verleend. In dat geval moet u geen EPC NR laten opmaken.
u verkoopt in 2026 een niet-residentieel gebouw van 600 m²: uw gebouw beschikt al over een EPC NR (algemene verplichting voor het hebben van een EPC NR).
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting. Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie:
Subsidies aan ondernemingen voor energiebesparende maatregelen
Subsidies aan ondernemingen voor energiebesparende maatregelenSubsidies aan ondernemingen voor energiebesparende maatregelen
Overzicht van de financiële steun voor de energetische renovatie van een niet-residentieel gebouw
Situaties waarvoor de renovatieverplichting geldt
De renovatieverplichting geldt:
voor elke niet-residentiële gebouweenheid (open definitie) die vanaf 1 januari 2022 wordt overgedragen,
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom (zoals een aankoop, of andere overdracht (open definitie) ).
bij het vestigen van een opstalrecht of erfpacht op alle gebouweenheden met een niet-residentiële bestemming.
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een niet-residentiële bestemming, dan geldt de renovatieverplichting voor niet-residentiële gebouwen. Hoe de gebouweenheid na verkoop zal worden gebruikt, of welke functie de eenheid daarna zal krijgen, speelt geen rol.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn.
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
Type overdracht Renovatie-
verplichting? Toelichting
Notariële akten met declaratieve werking Renovatie-
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (context by lk-ab5f2dfb-8d67-451e-b857-b2ce1a39cf21)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-62726b0f7d7f5a94f9db1e6a (cited by lk-ab5f2dfb-8d67-451e-b857-b2ce1a39cf21)

```text
Artikel 55. ( 19/12/2022 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, wordt in een algemene vrijstelling voorzien op het minimaal systeemrendement voor ruimteverwarming, vermeld in tabel 1 van hoofdstuk 5 van bijlage XII van het Energiebesluit van 19 november 2010, wanneer aan elk van onderstaande voorwaarden is voldaan:
1° het betreft een renovatie of functiewijziging waarbij de bestaande warmtepomp of ketel op gasvormige of vloeibare brandstof behouden blijft;
2° de warmtepomp of ketel op gasvormige of vloeibare brandstof is op het moment van de aanvraag tot stedenbouwkundige vergunning niet ouder dan 15 jaar;
3° de vloeroppervlakte die verwarmd wordt door de nieuwe/vernieuwde afgifte-elementen, bedraagt minder dan 25 % van de totale vloeroppervlakte.
```

### flemish-energy-ministerial-decision p-60ce44381ca3acc9b71e2707 (context by lk-ab5f2dfb-8d67-451e-b857-b2ce1a39cf21)

```text
Artikel 56. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, voldoen nieuw op te richten tennishallen vervaardigd uit zeildoeken enkel aan de volgende eisen:
1° ze beschikken over ventilatievoorzieningen, vermeld in bijlage X van het Energiebesluit van 19 november 2010;
2° de binnentemperatuur:
a) kan niet hoger ingesteld worden dan 13 ° C;
b) wordt 's nachts automatisch verlaagd naar maximaal 5 ° C;
c) wordt automatisch teruggeregeld naar 5 ° C door middel van aanwezigheidsdetectie als er gedurende 15 minuten geen spelers aanwezig zijn op de terreinen;
3° de wanden zijn minstens dubbelwandig of de U-waarde van de wanden is kleiner dan of gelijk aan 2,8 W/m2K.
In geval van luchthallen dienen de luchtlekken tussen de verwarmde binnenruimte en de buitenomgeving beperkt te worden door het verwezenlijken van een continue verbinding van de zeilen aan de grond.
```

### flemish-energy-ministerial-decision p-15ef61010a63f2ed1f3f9182 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 57. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij de nieuwbouw, renovatie en functiewijziging van serres voor warme teelten, waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen, de volgende eisen:
1° er is minimaal 1 energiescherm geïnstalleerd;
2° het binnenklimaat wordt automatisch geregeld voor minstens de parameters temperatuur en luchtvochtigheid.
```

### flemish-energy-ministerial-decision p-503b44fc6324cf9e92905a5b (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 58. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, voldoen nieuw op te richten gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, aan de volgende eisen:
1° daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
4° deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-9fcdb1d390e4827c85426efc (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 59. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij de renovatie van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:
1° de nieuwe en vernieuwde daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° de nieuwe en vernieuwde muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de nieuwe en vernieuwde deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
6° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-801bc5ef002ea227b49da7af (cited by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 60. ( 01/01/2019 - ... )
In afwijking van de EPB-eisen, opgenomen in het Energiebesluit van 19 november 2010, gelden bij een functiewijziging van gebouwen voor energie-intensieve productie-, bewaring of primaire behandeling van plantaardige producten en varkens- en pluimveestallen waarbij na de functiewijziging in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen, en waarvoor de stedenbouwkundige vergunning wordt aangevraagd of de melding wordt gedaan vanaf 1 januari 2015, de volgende eisen:
1° de nieuwe en vernieuwde daken en plafonds, vermeld in punt 1.2.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
2° de nageïsoleerde daken en plafonds, vermeld in punt 4.1.1 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
3° de nieuwe en vernieuwde muren niet in contact met de grond, vermeld in punt 1.2.2 van bijlage VII van het Energiebesluit van 19 november 2010, hebben een U-waarde die kleiner dan of gelijk is aan 0,40 W/m2K;
4° de nieuwe en vernieuwde transparante scheidingsconstructies voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
5° de nieuwe en vernieuwde deuren en poorten voldoen aan de eisen zoals vastgelegd in bijlage VII van het Energiebesluit van 19 november 2010;
6° de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010.
```

### flemish-energy-ministerial-decision p-b56a1f1f17216c9b1d595ca8 (context by lk-b7fd46e5-82ff-4c3f-aad9-22749762f767)

```text
Artikel 61. ( 01/01/2019 - ... )
De aangifteplichtige zal in de gevallen, vermeld in artikel 57 tot en met artikel 60 gebruik kunnen maken van de financiële ondersteuningsmaatregelen waarvoor hij voor de naleving van de EPB-eisen in aanmerking komt, in het bijzonder van de steunmaatregelen van het Vlaams Landbouwinvesteringsfonds, zoals voorzien in het Besluit van de Vlaamse Regering van 24 november 2000 betreffende steun aan de investeringen en aan de installatie in de landbouw.
```

### flemish-energy-ministerial-decision p-fc8e9fed9e8fa6e8294d4a28 (context by lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a)

```text
Artikel 87. ( 01/07/2024 - ... )
Voor de opmaak en het indienen van de elektronische versie van de EPB-aangifte wordt door de verslaggever de meest recente versie van de "EPB-Software 3 Gewesten" gebruikt die ter beschikking wordt gesteld door het VEKA op de publieke website www.energiesparen.be.
In afwijking van het eerste lid maakt de verslaggever voor de opmaak en het indienen van de elektronische versie van de EPB-aangifte aangaande die dossiers waarvan de melding gedaan werd of de stedenbouwkundige vergunning aangevraagd werd voor 1 januari 2012 gebruik van de meest recente versie van de "EPB-software Vlaanderen".
```

### flemish-energy-ministerial-decision p-f169496f18afcd46bead69bf (cited by lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a)

```text
Artikel 88. ( 19/12/2022 - ... )
De verslaggever dient in naam van de aangifteplichtige de elektronische versie van de EPB-aangifte (epba-file) in.
De epba-file wordt ingediend via de website die hiervoor werd aangeduid door het VEKA. Vervolgens worden de volgende stavingsstukken opgeladen op diezelfde website. Deze hebben minstens betrekking op:
1° de geometrische gegevens van het gebouw. Ze omvatten minimaal:
a) plannen van het gebouw as-built, zoals omschreven onder artikel 70, 4° ;
b) een oppervlakte- en volumeberekening van de EPB-eenheden, functionele delen en constructiedelen;
2° de indeling en de werkelijke functie van de ruimtes. Hiervoor wordt een algemeen fotoverslag opgeladen dat minstens alle unieke ruimtes binnen het beschermd volume en elke technische ruimte omvat;
3° de gerapporteerde isolatie in de constructiedelen, conform het bepaalde in bijlage VII bij het Energiebesluit. In voorkomend geval, hebben de stukken minimaal betrekking op:
a) de toegepaste isolatie in de opake scheidingsconstructies;
b) de gerapporteerde isolatiewaarde van de transparante scheidingsconstructies;
4° de gerapporteerde prestaties van de installaties, conform het bepaalde in bijlage V, VI en XII bij het Energiebesluit. In voorkomend geval, hebben de stukken minimaal betrekking op:
a) de opwekkers, inclusief buffervaten en opslagvaten;
b) het afgiftesysteem voor verwarming;
c) het afgiftesysteem voor warm tapwater, in het geval van een combilus of een circulatieleiding;
5° het gerapporteerde ventilatiesysteem, conform het bepaalde in bijlage V, VI, IX en X bij het Energiebesluit. In voorkomend geval, hebben de stukken minimaal betrekking op:
a) de ventilator(en) en een eventueel warmteterugwinapparaat, voor zover niet opgenomen in het ventilatieprestatieverslag;
b) de gerapporteerde debieten, voor zover niet opgenomen in het ventilatieprestatieverslag;
c) de gerapporteerde energetische parameters van het ventilatiesysteem, voor zover er niet werd gerekend met de waarde bij ontstentenis en voor zover niet opgenomen in het ventilatieprestatieverslag;
6° volgende overige gerapporteerde maatregelen, indien van toepassing en indien niet gerekend met de waarde bij ontstentenis:
a) de eigenschappen voor zonnewering en beschaduwing;
```

### flemish-energy-ministerial-decision p-d360b2ccccb92167894800c3 (cited by lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a)

```text
b) de zonneboiler;
c) de fotovoltaïsche installatie;
d) de eigenschappen van de verlichting.
Nadat de epba-file en de bijhorende stavingsstukken elektronisch werden ingediend, ontvangt de verslaggever een of meerdere elektronische formulieren als onderdeel van de EPB-aangifte.
Verslaggevers die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, delen dit onverwijld mee aan het VEKA. Na de noodzakelijke gegevens van de verslaggever te hebben gekregen, zorgt het VEKA voor een manuele indiening van de EPB-aangifte in kwestie.
```

### flemish-energy-ministerial-decision p-bc0fba59e7b8b59fb0661b8d (context by lk-bca99eb1-7d65-4721-a8f6-6828c5dbf14a)

```text
[HOOFDSTUK 4. Toegang tot de energieprestatiedatabank (ing. MB 28 december 2022, art. 4, I: 21 januari 2023)] (... - ...)
```

### flemish-energy-ministerial-decision p-a8212f406f354bdd242732ea (context by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
HOOFDSTUK 2. EPB-Aangifte (... - ...)
```

### flemish-energy-ministerial-decision p-1c5d9a715ea4fee9ac3e73b2 (cited by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
Artikel 70. ( 01/01/2024 - ... )
De EPB-aangifte bevat de volgende onderdelen:
1° de ondertekende EPB-aangifte en haar bijlagen, indien van toepassing;
2° het elektronisch bestand (epb-file of de peb-file) waarin de thermische isolatie, de energieprestatie en de ventilatie van het gebouw werd berekend;
3° de elektronische versie van de EPB-aangifte (epba-file) welke uit de epb-file of de peb-file werd gegenereerd en digitaal verzonden werd aan de energieprestatiedatabank;
4° de plannen van het gebouw as-built, minstens op schaal 1/100. Die omvatten minimaal:
a) een grondplan van elk niveau met per lokaal een unieke code die overeenstemt met de codering in het ventilatieformulier, de voornaamste afmetingen en de aanduiding van de toevoer- en afvoervoorzieningen voor ventilatie;
b) alle gevels;
c) doorsneden waarbij elk verschillende hoogteprofiel zichtbaar is aangegeven;
d) de oriëntatie van het gebouw;
e) plannen van de HVAC-installatie bij collectieve woongebouwen en niet-residentiële gebouwen waarvoor een E-peil berekend wordt;
f) plannen van de verlichting bij niet-residentiële gebouwen waarvoor een E-peil berekend wordt;
5° de stavingsstukken die horen bij de resultaten die via directe invoer zijn ingebracht in de EPB-software.
6° de rapportering in 1°, 2° en 3° van de EPB-gerelateerde prestaties van de as-built ventilatie-installatie uit het prestatieverslag, conform de STS-P 73-1 en haar informatieve bijlage 5.2, informatieve bijlage 5.3, informatieve bijlage 5.4, met uitzondering van de punten 5.4.4 en 5.4.5 en conform met het STS-werkgroepdocument prestatieverslag. Het prestatieverslag bevat naast de opgesomde prestaties conform de STS-P 73-1 ook de unieke code van de EPW-eenheid. De STS-P 73-1 bevat ook een informatieve bijlage 5.5 waarin een kwaliteitskader wordt beschreven voor de evaluatie van de prestaties van residentiële ventilatie-installaties. De informatieve bijlage 5.5 moet verplicht worden gevolgd, opdat de behaalde prestaties van de ventilatie-installatie uit het prestatieverslag kunnen worden gebruikt in het kader van de energieprestatieregelgeving.
```

### flemish-energy-ministerial-decision p-ffd03d3df422ab151531631c (cited by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
Artikel 71. ( 01/05/2024 - ... )
Elke EPB-aangifte bevat een hoofdformulier met als bijlagen een formulier opdeling bouwproject en een transmissieformulier.
Het model van het hoofdformulier en het model van de bijlagen bij de EPB-aangifte zijn respectievelijk als bijlage 20 tot en met 22 bij dit besluit gevoegd.
In afwijking van het eerste lid, is de EPB-aangifte voor de nieuwbouw en ingrijpende energetische renovatie van EPW-eenheden, samengevoegd met het energieprestatiecertificaat bij de bouw waarvan het model als bijlage 23/1 bij dit besluit is gevoegd. De EPB-aangifte voor de renovatie van EPW-eenheden bestaat uit één samengevoegd formulier waarvan het model als bijlage 23 bij dit besluit is gevoegd.
```

### flemish-energy-ministerial-decision p-282de6f1d3d14a579aa992c8 (context by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
HOOFDSTUK 2. EPC bij de bouw (... - ...)
```

### flemish-energy-ministerial-decision p-7e872d8ecbc7e79402bb5611 (context by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
In afwijking van het eerste lid, 8°, kunnen de reductiefactoren voor ventilatie voor vraaggestuurde systemen, freduc,vent,heat,seci, freduc,vent,cool,seci en freduc,vent,overh,seci, die zijn vastgesteld op datum van 31 december 2014 conform de procedures beschreven in titel 3, hoofdstuk 2, afdeling 1, nog worden gebruikt voor dossiers met aanvraagdatum van de stedenbouwkundige vergunning of meldingsdatum tot 31 december 2015.
In afwijking van het eerste lid, 15°, zijn de wijzigingen ingevoegd door artikel 4, 1°, 2°, 3°, 4°, 5° en 6° van het ministerieel besluit van 25 januari 2018 houdende de wijziging van het ministerieel besluit van 2 april 2007 betreffende de vastlegging van de vorm en de inhoud van de EPB-aangifte en het model van het energieprestatiecertificaat bij de bouw en van het ministerieel besluit van 9 september 2016 betreffende externe warmtelevering, aan bijlage 1 van het ministerieel besluit van 9 september 2016 betreffende externe warmtelevering en houdende de wijziging van diverse ministeriële besluiten in het kader van de energieprestatieregelgeving, voor het eerst van toepassing op dossiers waarvan de EPB-aangifte wordt ingediend vanaf 20 februari 2018 en waarvan de melding of de aanvraag van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2017.
```

### flemish-energy-ministerial-decision p-26b58453eb8c686c55832dae (cited by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
Artikel 101. ( 01/01/2019 - ... )
Artikelen 69, 5° en 70, 6° zijn van toepassing op nieuwe EPW-eenheden en de ingrijpende energetische renovatie van EPW-eenheden, waarvan de melding wordt gedaan of de stedenbouwkundige vergunning wordt aangevraagd vanaf 1 januari 2016.
In afwijking van het eerste lid, wordt artikel 70, 6° pas voor het eerst toegepast op nieuwe EPW-eenheden en de ingrijpende energetische renovatie van EPW-eenheden, waarvan de melding wordt gedaan of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen wordt aangevraagd vanaf 1 januari 2016, maar waarvan de EPB-aangifte wordt ingediend vanaf 1 juli 2017.
```

### flemish-energy-ministerial-decision p-b5538981044d0e32f19cae92 (context by lk-d086d5d9-1708-4cea-a05c-9e5bbef9d83e)

```text
Artikel 102. ( 01/01/2019 - ... )
Dit besluit treedt in werking op 1 januari 2019.
BIJLAGE ( 01/01/2019 - ... )
Bijlage 1
BIJLAGE 1/1 ( 01/09/2025 - ... )
BIJLAGE ( 01/01/2026 - ... )
Bijlage 2
* Bij artikel 11 van het MB van 27 november 2023, BS 7 december 2023, wordt met ingang van 1 januari 2024 de volgende wijziging aangebracht:
in punt c), 2° worden de woorden “Earth Energy Designer-oefensessie” vervangen door het woord “oefensessie”.
* Bij artikel 6 van het MB van 15 december 2025, wordt met ingang van 1 januari 2026 de volgende wijziging aangebracht:
punt a) wordt vervangen door wat volgt:
“a) Fotovoltaïsche systemen op zonne-energie
De lesgever beschikt bij het geven van de opleiding minstens over het volgend materiaal:
1° Klaslokaal met voldoende aantal zitplaatsen, een videoprojector of televisie en een bord of flipover (eventueel elektronisch). Voorzieningen voor de docent om op afstand les te kunnen geven (oa. webcam en geschikte internetconnectie);
2° Verschillende types van fotovoltaïsche panelen (mono- en polykristallijn, "half-cut" en "shingles" panelen);
3° 1 praktijkinstallatie om in groep mee te kunnen werken: minstens 5 fotovoltaïsche panelen, 1 stringomvormer en een DNB-meter (distributienetbeheerder-meter);
4° Smartphone of computer met een applicatie voor zonnestand analyse, te demonstreren op een groter scherm voor de klas, een paneeltester voor 1 enkel paneel en een I-U curve tester tot 1500V met grafisch display of via een extern apparaat (oa. smartphone of computer);
5° Verschillende stalen van materialen waarmee de panelen zijn opgebouwd: cellen, glas, backsheet, EVA, etc.
6° Meetapparatuur: multimeter geschikt tot 1000V DC, geschikte ampèremeter (voor AC- en DC-stroom) met DC ampèretang, kompas met hellingmeter of een applicatie op een smartphone met dezelfde functionaliteiten en een solarimeter of een applicatie op een smartphone met dezelfde functionaliteiten;
7° Verschillende aansluittypes zoals Staubli MC4, Phoenix Contact SUNCLIX met de bijhorende tangen om de connectoren correct te kunnen krimpen. De connectoren dienen in voldoende hoeveelheden aanwezig te zijn met bijhorende lengtes solarkabel zodat elke cursist verschillende connecties zelf kan maken;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (context by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-e402136b-c00f-49e4-83a6-37285d059bd8)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-nonresidential-energy-guidance p-353b86ec6394ae5dfb9f8b7f (context by lk-ebabdffb-fb4f-4f55-a29a-dda09d8540ff)

```text
EPC-wegwijzer opent in nieuw venster
EPC Overzicht voor de burger
Software
Energieprestatiedatabank opent in nieuw venster
Software EPC NR opent in nieuw venster
Type A - Leeromgeving opent in nieuw venster
Type D - Leeromgeving opent in nieuw venster
Sluit definitie
```

### flemish-energy-ministerial-decision p-667c8a72e8e5c2b4b3945fce (context by lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8)

```text
HOOFDSTUK 2. Indienen van de EPB-Startverklaring (... - ...)
```

### flemish-energy-ministerial-decision p-d748eb329fde70352c3500d9 (cited by lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8)

```text
Artikel 84. ( 01/01/2021 - ... )
De verslaggever dient in naam van de aangifteplichtige de startverklaring elektronisch in.
Voor de opmaak en het indienen van de elektronische versie van de startverklaring wordt door de verslaggever de meest recente versie van de "EPB-Software 3 Gewesten" gebruikt die ter beschikking wordt gesteld door het VEKA op de publieke website www.energiesparen.be.
In afwijking van het tweede lid maakt de verslaggever voor de opmaak en het indienen van de elektronische versie van de startverklaring aangaande die dossiers waarvan de melding gedaan werd of de stedenbouwkundige vergunning aangevraagd werd voor 1 januari 2012 gebruik van de meest recente versie van de "EPB-software Vlaanderen". Als de melding gedaan werd of de stedenbouwkundige vergunning aangevraagd werd in de periode 1 januari 2012 tot en met 31 december 2013 kan de verslaggever voor de opmaak en het indienen van de elektronische versie van de startverklaring kiezen tussen het gebruik van de meest recente versie "EPB-software Vlaanderen" en de meest recente versie van de "EPB-software 3 Gewesten".
De startverklaring wordt ingediend via de website van de administratie. Nadat de startverklaring elektronisch werd ingediend, ontvangt de verslaggever een elektronisch bestand dat hij moet afdrukken als papieren versie van de starverklaring. Het model van de starverklaring is als bijlage 19 bij dit besluit gevoegd.
Voor verslaggevers die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, legt de administratie een alternatieve procedure vast.
```

### flemish-energy-ministerial-decision p-fc560f665a0aab5a9c861216 (cited by lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8)

```text
Artikel 85. ( 01/01/2019 - ... )
De aangifteplichtige, de verslaggever en de architect ondertekenen de elektronisch ingediende startverklaring, vermeld in artikel 2, tweede lid. Die papieren versie wordt door de verslaggever bijgehouden en op eerste verzoek aan de administratie ter beschikking gesteld.
```

### flemish-energy-ministerial-decision p-cf1ea0df0dcd6c7939833004 (cited by lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8)

```text
Artikel 86. ( 01/01/2019 - ... )
Voor bouwprojecten waarvoor een startverklaring werd ingediend, kan de gemeente waarin het gebouw is gelegen, de gegevens over de startdatum van de werkzaamheden consulteren.
```

### flemish-energy-ministerial-decision p-1d2a8a3bb8f43b0e0220e92d (context by lk-eec69988-3e9b-4ad1-81b9-2e0d25cd83c8)

```text
HOOFDSTUK 3. Indienen van de EPB-aangifte (... - ...)
```

