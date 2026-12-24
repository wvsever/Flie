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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 025ad299b6203a19c0db83e39851e8e05743697e"
 }
]
```

## lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e

- inputSha256: `0e4ef245546806672b55b8445914620affdf78329632c7148a638728a8fc3f38`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (context), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (cited), flemish-vlarem-ii-1995/p-57053eb67f9c0f2d108f3151 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 2 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): the contents of a leaking tank are pumped or transferred without delay into another suitable tank, spilled liquids are immobilised without delay and put into a drum intended for that purpose, and the installation holds the necessary intervention means, such as absorbent and neutralising material, overpack drums and protective equipment, to intervene at once in case of leaks, faulty packaging, spills and other incidents and limit the possible harmful consequences as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f55ef72404561fe9459554f","versionStart":"2015-06-01","quote":"§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f55ef72404561fe9459554f","versionStart":"2015-06-01","quote":"In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Pumps or transfers the contents of a leaking tank into another suitable tank without delay, immobilises spilled liquids without delay and puts them in a drum intended for that purpose, and keeps the necessary intervention means in the installation.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Without delay ('onverwijld') for the leaking tank and for spills; the intervention means are present at all times so that intervention can be immediate.","evidenceIds":["e2","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","Existing-tank transitional rules (arts. 5.6.1.3.17, § 2 and 5.6.1.3.18, § 1) disapply construction and installation rules; this operational duty is not among the rules they name.","For Flie: a depot or site incident note (leak, spill) with photo and date fits Flie's existing work-order photos and notes; the company decides what it must report to whom.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.6.1.3.9, § 2 (leak and spill response and intervention means)."}]}
```

## lk-6cc5b67b-96ed-443c-874b-6c01e3328b38

- inputSha256: `682e665870e5b9cf2845300ed6d23ca2e186f49a03fb5a8c1d1d113212be3dc9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9cffd465bfceeb4e3e3db94 (context), flemish-vlarem-ii-1995/p-2503894e3898e48b4f663c7d (cited), flemish-vlarem-ii-1995/p-9c3e08af0a2cc7b4008aedf3 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-d2886907eabd4cafa052d4e6 (cited), flemish-vlarem-ii-1995/p-e7ab73393f9f0c9301736f07 (context), flemish-vlarem-ii-1995/p-08f2b25721432773b2510f40 (context), flemish-vlarem-ii-1995/p-9046add945185ef6c345ae03 (cited), flemish-vlarem-ii-1995/p-e4be754619e4d6dc77cb3d6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cc5b67b-96ed-443c-874b-6c01e3328b38","kind":"prohibition","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter I, binding for slurry stores of subrubric 28.2 installations through art. 5.28.2.3, § 2, a): within protection zones only manure cellars with a floor and upright walls of reinforced concrete meeting the standards and rules stated earlier in the chapter may be built; whether the chapter's closing clause allowing other materials and designs where an expert study shows them sound also reaches this sentence is not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2503894e3898e48b4f663c7d","versionStart":"2019-10-01","quote":"Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2886907eabd4cafa052d4e6","versionStart":"2019-10-01","quote":"In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9046add945185ef6c345ae03","versionStart":"2019-10-01","quote":"2° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor mengmest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.28.2.3. § 2 b) tot en met f)."}],"actor":{"text":"The operator of a slurry store (opslagplaats voor mengmest) of a classified animal-manure installation (subrubric 28.2), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e2","e4"]},"action":{"text":"Within a protection zone, builds a manure cellar only with a floor and upright walls of reinforced concrete meeting the standards and rules stated earlier in chapter I; masonry options are excluded there on the reading that the expert-study clause does not reach this sentence (see exceptions).","evidenceIds":["e1"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a), which requires slurry stores of subrubric 28.2 installations to be built according to the rules of good workmanship of annex 5.28 (chapter 1 for the manure cellar).","evidenceIds":["e2","e3","e4"]},{"text":"The cellar is within a protection zone (beschermingszone).","evidenceIds":["e1"]},{"text":"Existing slurry stores: art. 5.28.2.3, § 9, 2° requires them to meet only § 2, b) to f) from 1 January 1998, without prejudice to the permit conditions, so a) and through it this annex sentence do not reach existing stores by that route.","evidenceIds":["e7"]}],"exceptions":[{"text":"Chapter I ends by allowing other materials and designs if an expert study shows they are sound. Whether that clause also reaches the protection-zone sentence is not settled by the text: one reading keeps reinforced concrete as the only option in protection zones for animal slurry; the other lets an expert study justify another design there too, as art. 5.28.4.3, § 2, 1° does for other liquid fertilisers (lk-8c9f5827-9a0f-4278-add2-c74dfd976e08). Both readings are kept until an authoritative answer.","evidenceIds":["e5"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e6"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag). Chapter I is therefore a binding condition on the operator of those stores, not a recommendation. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Chapter I is also made binding for stores of other liquid fertilisers (rubric 28.4) by art. 5.28.4.3, § 2, 1°, whose own sentence on water-catchment areas and protection zones type I, II or III (also allowing manure silos), together with the art. 5.28.4.2 ban on operating such installations in those areas, is stated in lk-8c9f5827-9a0f-4278-add2-c74dfd976e08.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Annex 5.28 does not define 'beschermingszones'. Art. 5.28.4.3, § 2, 1° speaks of a 'waterwingebied of beschermingszones type I, II of III', and VLAREM II art. 1.1.2 defines 'waterwingebied' and 'beschermingszone type I, II en III' as the area and zones delimited under the groundwater decree of 24 January 1984 (in the version ending 10 December 2026 and in the version from 11 December 2026, saved as `flemish-vlarem-ii-art-1-1-2-2026-12-11`). Reading the annex's word in that sense is an inference; art. 5.28.2.3, § 5 speaks of 'beschermingszones van een grondwaterwinning'.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026; the quoted passages carry no end date. Earlier reviews found that the table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date and that the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them; a text search of the saved decrees of 12 September 2025 (chemical waste gas) and 1 October 2026 (industrial emissions, air quality) on 24 December 2026 found no reference to arts. 5.28.4.1 or 5.28.4.2. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-24: split from lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99, which stated the rubric 28.4 rule of art. 5.28.4.3, § 2, 1° as an exception to this rubric 28.2 rule; a GPT-6.2 review asked to separate the other-fertiliser rule and to keep both readings of the expert-study clause, and a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) found the art. 5.28.4.2 ban missing. The action no longer states the reinforced-concrete rule as settled for all designs, and the art. 5.28.2.3, § 9, 2° qualification for existing stores is now a condition with its quotation.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99","evidenceIds":["e1","e4"],"note":"Atomic successor: the annex 5.28, chapter I protection-zone sentence for subrubric 28.2 slurry stores."}]}
```

## lk-82218606-e5ee-41c9-b3c4-20c4777db0cd

- inputSha256: `3127380e0bbbf28d256f301d6f1e750107e24b71fb699639c44489e49bb08c0a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82218606-e5ee-41c9-b3c4-20c4777db0cd","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.2 (construction control of a repair or modification of a tank, version from 1 January 2025): every repair or modification of a tank is submitted to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts; the construction control is carried out as set out in points 2.1 and 2.2, and the tank gets an additional identification plate under point 4.3 referring to that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.\nDe controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Not named: the paragraph is passive ('wordt voorgelegd') and does not say who submits the repair or modification; the expert decides and communicates the findings to the builder or the operator.","evidenceIds":["e2"]},"action":{"text":"Submits every repair or modification of the tank to the expert, who decides whether it calls for a new construction control and communicates the findings in writing to the builder or the operator; where a construction control follows, it is carried out under points 2.1 and 2.2 and the tank gets an additional identification plate referring to it.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Important modifications include replacing part of a tank because of corrosion, adding manholes, adding connections, adding a gas scrubber and changing essential construction parts.","evidenceIds":["e3"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Annex version from 1 January 2025; the repair or modification is submitted to the expert, who then decides; the text sets no period.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 24 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Relevant to contractors who repair, cut into or modify tanks: the annex makes the expert's prior assessment the gate. Submission to the expert is required for every repair or modification; a new construction control follows only where the expert decides it is needed.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The actor now says that the paragraph does not name who submits.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 5.17.2, point 2.3.2 (repair or modification of a tank)."}]}
```

## lk-83637f00-8b4d-4643-96f6-e080808f3ffc

- inputSha256: `7bdc283e53949b0cdfd2653bad2b2f1b6a2d68bf32322a71dacc44b4fa415a2a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (context), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-1995/p-00f16439f7fb449d4b3385dc (context), flemish-vlarem-ii-1995/p-1e168ef950382a312c910573 (cited), flemish-vlarem-ii-1995/p-20f73b464d0338049121fa9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83637f00-8b4d-4643-96f6-e080808f3ffc","kind":"deadline","title":"VLAREM II art. 5.6.1.3.18 §§ 1, 4 and 7 (above-ground storage of flammable liquids, section 5.6.1, version from 23 February 2017): for above-ground tanks of flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date, the distance and prohibition rules, the separation distances and the section's rules on the construction and installation of the tanks, associated pipes, bund, filling place and filling point do not apply; the other provisions of the section had to be met, and the first general examination carried out as far as technically possible, by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside, the tanks staying in use meanwhile and the periodic examinations running from that first examination; by derogation, tanks not part of a tank park had to meet arts. 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 and 5.6.1.3.8 by 1 June 2020 unless the permit says otherwise; § 7 extends the same transitional rules, for the stricter conditions, to tanks whose storage was permitted under the former rubric 17.2 or 17.3 and is classified in rubric 6.4 from 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e168ef950382a312c910573","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."}],"actor":{"text":"Operator of above-ground tanks of flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date (§ 1), or whose storage was permitted under the former rubric 17.2 or 17.3 and moved to rubric 6.4 (§ 7).","evidenceIds":["e1","e6"]},"action":{"text":"The listed distance, prohibition, separation and construction and installation rules do not apply to these tanks; they meet the other provisions of section 5.6.1 and undergo a first general examination, as far as technically possible, by the dates below, and then the periodic examinations of arts. 5.6.1.3.14 and 5.6.1.3.15.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"§ 7: for above-ground tanks whose storage of flammable liquids was permitted on 1 June 2015 (or applied for or notified as a minor change before that date) under rubric 17.2 or 17.3 as it applied before 1 June 2015, that is classified in rubric 6.4 from that date and is subject to stricter conditions from then, the same transitional rules as for the § 1 tanks apply to those stricter conditions, without prejudice to the special conditions of the permit.","evidenceIds":["e6"]}],"exceptions":[{"text":"§ 4: by derogation from § 1, the § 1 tanks that are not part of a tank park meet arts. 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 and 5.6.1.3.8 by 1 June 2020, unless the permit says otherwise.","evidenceIds":["e5"]},{"text":"§ 7, second sentence: the § 7 tanks that are not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015.","evidenceIds":["e7"]}],"timing":[{"text":"Other provisions of the section and first general examination: by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside; the tanks may stay in use until that examination, and the periodic examinations run from its date.","evidenceIds":["e2","e3","e4"]},{"text":"Listed articles for tanks outside a tank park: by 1 June 2020.","evidenceIds":["e5"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), which shows the article in the version '23/02/2017 - ...' with no end date; the identity-linked Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10, flemish-vlarem-ii-1995-codex-2026-12-13) show the same wording. Later amendments and the authentic Belgian Official Gazette text were not verified.","All deadlines in this proposition lie in the past; it matters for recording which older tank is under the transitional regime, not for a future due date. The referenced art. 5.6.1.3.1 has a version from 1 January 2025 in the copy that was not read for this proposition; the periodic examinations of arts. 5.6.1.3.14 and 5.6.1.3.15 (which distinguish tanks by size and liquid) are not stated here.","§§ 2 and 3 (a replacement tank meets all rules of the section except the distance and prohibition rules and separation distances; the tanks count as existing tanks when the permit is renewed) and the tank-park observation-well duties of §§ 5-6 were read and are not claimed here. 'Tankenpark' is defined in art. 1.1.2 (read at an earlier review in the version from 3 November 2026; not quoted) as one or more above-ground tanks within one bund with a total capacity above 250 m3.","The parallel transitional article for rubric 17.2 and 17.3 tanks of chapter 5.17 (art. 5.17.4.3.20) is stated in lk-a5850cbb-ad45-44a6-af90-f556432e671d.","LR5 improvement 2026-12-24: split from lk-c298397c-af4b-403b-893c-45e3b019ec27, which joined art. 5.6.1.3.18 with the separately amendable art. 5.17.4.3.20 of chapter 5.17; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The quotations are those of the original record.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c298397c-af4b-403b-893c-45e3b019ec27","evidenceIds":["e1","e5","e6"],"note":"Atomic successor: art. 5.6.1.3.18 §§ 1, 4 and 7 (rubric 6.4, section 5.6.1)."}]}
```

## lk-8c9f5827-9a0f-4278-add2-c74dfd976e08

- inputSha256: `f1dea79cd7ee213669e77a196537cca1495223ff10c6cddd27c0fc2dba1db325`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-67783ff8494ce5fe1851413a (context), flemish-vlarem-ii-1995/p-23f61801eb71a4811de05018 (cited), flemish-vlarem-ii-1995/p-5d2dcf858fe6ee34cbc8ace2 (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context), flemish-vlarem-ii-1995/p-9046add945185ef6c345ae03 (context), flemish-vlarem-ii-1995/p-e4be754619e4d6dc77cb3d6c (cited), flemish-vlarem-ii-1995/p-f025b51c22ab46692c19b9b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c9f5827-9a0f-4278-add2-c74dfd976e08","kind":"prohibition","title":"VLAREM II art. 5.28.4.3, § 2, 1° (stores of other liquid fertilisers, rubric 28.4, version from 1 October 2019): within a water-catchment area or protection zones type I, II or III only stores with a floor and upright walls of reinforced concrete under the current Belgian or European standards and rules, or manure silos, may be operated; if other materials are used, an expert study shows that the proposed design is sound and is kept available for the supervisor; the sentence operates only for rubric 28.4 installations that escape the art. 5.28.4.2 ban on operating wholly or partly in a water-catchment area, protection zone I, II or III or residential area, or within 100 m of a residential area (installations already permitted for storing animal manure under rubric 28.2, or parts of them); for installations permitted before 1 October 2019 the § 2 obligations apply from 1 October 2022","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23f61801eb71a4811de05018","versionStart":"2022-11-26","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in de rubriek 28.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4be754619e4d6dc77cb3d6c","versionStart":"2019-10-01","quote":"Het is verboden een inrichting als bedoeld in artikel 5.28.4.1. te exploiteren die aan een van de volgende voorwaarden voldoet:\n1° ze ligt geheel of gedeeltelijk in een waterwingebied, in een beschermingszone I, II of III of in een woongebied;\n2° ze ligt op minder dan 100 meter afstand van een woongebied."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4be754619e4d6dc77cb3d6c","versionStart":"2019-10-01","quote":"Het eerste lid geldt niet voor inrichtingen die al vergund zijn voor de opslag van dierlijke mest (rubriek 28.2 van de indelingslijst) of gedeelten ervan als vermeld in artikel 1.1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."}],"actor":{"text":"The operator of an installation of rubric 28.4 with stores of other liquid fertilisers; the stores are built under the control of an architect or one of the engineers § 2, 1° lists.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Within a water-catchment area or protection zone type I, II or III, operates only stores with a reinforced-concrete floor and upright walls under the current Belgian or European standards, or manure silos; where other materials are used, has an expert study show that the design is sound and keeps it available for the supervisor.","evidenceIds":["e4"]},"conditions":[{"text":"Section 5.28.4 applies to installations of rubric 28.4 of the classification list (art. 5.28.4.1).","evidenceIds":["e1"]},{"text":"§ 2, 1°: the floor, walls and channel connections of stores of other liquid fertilisers are built of durable and sound materials according to the rules of good workmanship of annex 5.28, chapter 1, 2 or 3, under the control of an architect or one of the listed engineers.","evidenceIds":["e2","e3"]},{"text":"Art. 5.28.4.2 prohibits operating a rubric 28.4 installation that lies wholly or partly in a water-catchment area, a protection zone I, II or III or a residential area, or less than 100 m from a residential area; the ban does not apply to installations already permitted for storing animal manure (rubric 28.2), or parts of them as referred to in art. 1.1. The protection-zone sentence therefore operates only for rubric 28.4 stores that fall under that saving.","evidenceIds":["e5","e6"]}],"timing":[{"text":"For installations permitted before 1 October 2019 the obligations of § 2 apply from 1 October 2022.","evidenceIds":["e7"]}],"limitations":["The text places the expert-study sentence directly after the zone sentence; whether it is confined to stores in those areas or zones, or reaches every store of § 2, 1°, is not stated. Art. 1.1, to which the art. 5.28.4.2 saving refers for 'parts' of installations, was not read for this proposition.","VLAREM II art. 1.1.2 defines 'waterwingebied' and 'beschermingszone type I, II en III' as the area and zones delimited under the groundwater decree of 24 January 1984 (read at an earlier review in the version ending 10 December 2026 and in the version from 11 December 2026; not quoted here).","The annex 5.28, chapter I protection-zone sentence for subrubric 28.2 slurry stores, which does not name manure silos, is stated in lk-6cc5b67b-96ed-443c-874b-6c01e3328b38.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026; the quoted passages carry no end date. Earlier reviews found that the table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date and that the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them; a text search of the saved decrees of 12 September 2025 (chemical waste gas) and 1 October 2026 (industrial emissions, air quality) on 24 December 2026 found no reference to arts. 5.28.4.1 or 5.28.4.2. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-24: split from lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99, where this rule was an exception to the rubric 28.2 annex rule; a GPT-6.2 review asked to separate it, a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked to add the art. 5.28.4.2 ban (passage p-e4be754619e4d6dc77cb3d6c), and both blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b) asked to add the 1 October 2022 start date for installations permitted before 1 October 2019. The scope article (art. 5.28.4.1, version from 26 November 2022) and the duty to keep the expert study available are added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c6d9215f-896b-4fa2-8f0d-9fe5d9aabe99","evidenceIds":["e2","e4"],"note":"Atomic successor: the art. 5.28.4.3, § 2, 1° protection-zone rule for rubric 28.4 stores, with the art. 5.28.4.2 ban."}]}
```

## lk-a5850cbb-ad45-44a6-af90-f556432e671d

- inputSha256: `87dd81ae196d445e80fa29fa87f640f262d9c5c9e35917d45f0618e035fc400f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (context), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-642a4a98d289d9215498b0fa (context), flemish-vlarem-ii-1995/p-5a4d8e12a56114b773aeb567 (cited), flemish-vlarem-ii-1995/p-c62cb2d4d53722322bac7b4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5850cbb-ad45-44a6-af90-f556432e671d","kind":"deadline","title":"VLAREM II art. 5.17.4.3.20 §§ 1, 4 and 7 (above-ground storage of dangerous substances, chapter 5.17, version from 23 February 2017): for above-ground tanks of dangerous substances that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date, the distance and prohibition rules, the separation distances and the rules on the construction and installation of the tanks, associated pipes, bund, filling place and filling point do not apply; the first general examination had to be carried out, as far as technically possible, by 1 June 2016 inside water-catchment areas or protection zones and by 1 June 2018 outside, the tanks staying in use meanwhile and the periodic examinations running from it; by derogation, tanks not part of a tank park had to meet arts. 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 and 5.17.4.3.8 by 1 June 2020 unless the permit says otherwise; § 7 extends the same transitional rules, for the stricter conditions, to tanks permitted under the former rubrics 17.2 or 17.3 that fall in the amended rubrics 17.2 or 17.3, and tanks of § 7 outside a tank park keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.\nVanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5a4d8e12a56114b773aeb567","versionStart":"2017-02-23","quote":"In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015."}],"actor":{"text":"Operator of above-ground tanks of dangerous substances that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date (§ 1), or whose storage was permitted under the former rubrics 17.2 or 17.3 and falls in the amended rubrics (§ 7).","evidenceIds":["e1","e5"]},"action":{"text":"The listed distance, prohibition, separation and construction and installation rules do not apply to these tanks; they undergo a first general examination, as far as technically possible, by the dates below, and then the periodic examinations of arts. 5.17.4.3.16 and 5.17.4.3.17.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"§ 7: for above-ground tanks whose storage of dangerous products was permitted on 1 June 2015 (or applied for or notified as a minor change before that date) under rubric 17.2 or 17.3 as it applied before 1 June 2015, that is classified in the amended rubrics 17.2 or 17.3 from that date and is subject to stricter conditions from then, the same transitional rules as for the § 1 tanks apply to those stricter conditions, without prejudice to the special conditions of the permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"§ 4: by derogation from § 1, the § 1 tanks that are not part of a tank park meet arts. 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 and 5.17.4.3.8 by 1 June 2020, unless the permit says otherwise.","evidenceIds":["e4"]},{"text":"§ 7, second sentence: the § 7 tanks that are not part of a tank park must keep meeting arts. 5.17.3.1, 5.17.3.6, 5.17.3.7 and 5.17.3.8 as they applied before 1 June 2015.","evidenceIds":["e6"]}],"timing":[{"text":"First general examination: by 1 June 2016 inside a water-catchment area or protection zone and by 1 June 2018 outside; the tanks may stay in use until that examination, and the periodic examinations run from its date.","evidenceIds":["e2","e3"]},{"text":"Listed articles for tanks outside a tank park: by 1 June 2020.","evidenceIds":["e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), which shows the article in the version '23/02/2017 - ...' with no end date; the identity-linked Codex copies of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10, flemish-vlarem-ii-1995-codex-2026-12-13) show the same wording. Later amendments and the authentic Belgian Official Gazette text were not verified.","Unlike art. 5.6.1.3.18 § 1, art. 5.17.4.3.20 § 1 has no sentence setting a deadline for the other provisions of the chapter; none is stated here. All deadlines lie in the past; the proposition matters for recording which older tank is under the transitional regime. The referenced art. 5.17.4.3.1 has a version from 1 January 2025 in the copy that was not read for this proposition, and the periodic examinations of arts. 5.17.4.3.16 and 5.17.4.3.17 are not stated here.","§§ 2 and 3 (a replacement tank meets all rules of the chapter except the distance and prohibition rules and separation distances; the tanks count as existing tanks under art. 5.17.4.3.19 § 2 when the permit is renewed) and the tank-park observation-well duties of §§ 5-6 were read and are not claimed here. 'Tankenpark' is defined in art. 1.1.2 (read at an earlier review in the version from 3 November 2026; not quoted) as one or more above-ground tanks within one bund with a total capacity above 250 m3.","The parallel transitional article for rubric 6.4 tanks of section 5.6.1 (art. 5.6.1.3.18) is stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc.","LR5 improvement 2026-12-24: split from lk-c298397c-af4b-403b-893c-45e3b019ec27, which joined art. 5.17.4.3.20 with the separately amendable art. 5.6.1.3.18; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. § 7 of this article, not stated in the original record, is added from passage p-5a4d8e12a56114b773aeb567.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c298397c-af4b-403b-893c-45e3b019ec27","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: art. 5.17.4.3.20 §§ 1, 4 and 7 (rubrics 17.2 and 17.3, chapter 5.17)."}]}
```

## lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479

- inputSha256: `a6a7af9b73fdbef1b5eba31197834c4681892425b0fe1e4566a15dc28652cebe`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-da0bde13ea778195a906182b (context), flemish-vlarem-ii-1995/p-b963a2e0f165614e34f7f6c2 (cited), flemish-vlarem-ii-1995/p-724aea24b1ab0d0541fd04fe (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479","kind":"obligation","title":"VLAREM II annex 5.17.2, point 2.3.1 (construction control after a change of destination of a built tank, version from 1 January 2025): where a tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank, or where the necessary documents are missing, the expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, judging whether an incomplete construction file suffices; a construction control that follows filling with another liquid than the one the tank was designed for is likewise carried out under points 2.1 and 2.2; such a control ends in a report approving or rejecting the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and if the builder is unknown the operator provides that plate himself without the builder's name and mark","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde\nhouder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b963a2e0f165614e34f7f6c2","versionStart":"2025-01-01","quote":"Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."}],"actor":{"text":"The expert (who may carry out the control and writes the report) and the operator of the tank (who wants to use it as a classified tank and, if the builder is unknown, provides the identification plate).","evidenceIds":["e2","e5"]},"action":{"text":"The expert may still carry out a construction control under a code of good practice, as set out in points 2.1 and 2.2, and judges whether an incomplete construction file gives enough information; after the control a report approves or rejects the tank, an approved tank gets a new identification plate under point 4.3 referring to the control, and where the builder is unknown the operator provides that plate himself.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The tank was originally not classified and had no control of the built tank at construction, or no construction control was requested for a classified tank, and the operator wants to use it as a classified tank; or the necessary documents are missing.","evidenceIds":["e2"]},{"text":"Third paragraph: a construction control that a tank undergoes because it is filled with another liquid than the one it was designed for is carried out as set out in points 2.1 and 2.2. The paragraph says how such a control is done, not when it is required; for section 5.6.1 tanks, art. 5.6.1.1.10, first subparagraph, 8° (version from 1 January 2025) provides that a tank cannot be filled with another liquid than the one it was designed for unless an examination under annex 5.17.2 by an environmental expert in the discipline tanks for gases or dangerous substances, or by a competent expert, has shown that the tank is suitable and the installation meets the decree.","evidenceIds":["e4","e8"]},{"text":"The annex in this version applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025 (annex point 6).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 24 December 2026, and any later amendment, was not verified.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them. Point 1 of the annex defines the expert ('deskundige') as a competent expert or an environmental expert in the discipline tanks for gases and dangerous substances recognised in the applicable (sub)domains (read, not quoted).","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Annex point 6 limits this version to tanks built from 1 January 2025; the former annex that governs older tanks is not in the archived text, so what it requires was not read.","Art. 5.6.1.1.10, first subparagraph, 8° is quoted only for section 5.6.1 tanks; whether chapter 5.17 and chapter 6.5 contain a similar rule was not read for this proposition.","LR5 improvement 2026-12-24: split from lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24, which joined points 2.3.1 and 2.3.2 of annex 5.17.2 (different triggers and consequences); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. The different-liquid paragraph is now stated as a rule on how the control is carried out, not as a separate ground for a late control, and the operative rule of art. 5.6.1.1.10, first subparagraph, 8° is added.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4a7a0d1-dacc-4925-92ed-e8df3afcac24","evidenceIds":["e2","e5"],"note":"Atomic successor: annex 5.17.2, point 2.3.1 (construction control after a change of destination)."}]}
```

## lk-cf30352b-e25c-4d92-8649-5199f0769c4a

- inputSha256: `584ba35d3600bd4d676d39717430f35a2b4a5c56d94594cdc0b973fd1b5ebdff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bdc475b9562c224d0e22ab6a (context), flemish-vlarem-ii-1995/p-94066e064927facce81dce4f (cited), flemish-vlarem-ii-1995/p-37ffb3f522f0759e42209a97 (cited), flemish-vlarem-ii-1995/p-7d21b8fc42adfd3671fcf844 (context), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf30352b-e25c-4d92-8649-5199f0769c4a","kind":"obligation","title":"VLAREM II art. 5.2.1.2 §§ 5-6: a waste storage or treatment installation may accept only the waste and carry out only the treatments its environmental permit (or, failing that, the application) names; the operator checks every load for origin, nature and quantity with at least a visual inspection, confirms every accepted delivery in writing, and must be able to total supplied, treated, stored and removed waste by waste-catalogue code on the supervisor's request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37ffb3f522f0759e42209a97","versionStart":"2020-06-01","quote":"§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94066e064927facce81dce4f","versionStart":"2020-06-01","quote":"In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."}],"actor":{"text":"Operator of an installation for the storage and treatment of waste (rubric 2).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Accept only waste named in the permit (or the application), carry out only the treatments for which the permit was granted (or, failing that, those named in the application), inspect every load at least visually for origin, nature and quantity, follow an internal non-conformity procedure, and confirm each accepted delivery in writing.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Totals of supplied, treated, stored and removed waste must be available per waste-catalogue heading on request of the supervisor.","evidenceIds":["e3"]}],"exceptions":[{"text":"Under art. 5.2.1.1 § 3 the conditions on acceptance of waste do not apply to storage of waste, pending its regular removal, at the installation where the waste is produced.","evidenceIds":["e4"]},{"text":"Under art. 5.2.1.1 § 6 the section does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e7"]}],"timing":[{"text":"Totals must be communicated 'within the shortest time' on request.","evidenceIds":["e3"]}],"limitations":["The duty rests on the receiving waste installation. For a contractor the practical point is that each accepted load should come with a written acceptance confirmation that it can keep as evidence of disposal; whether the contractor must keep it is governed by VLAREMA (waste registers, identification forms), which was not read for this proposition. The landfill-specific notification of refused waste in the same paragraph is left out. Rubric 2.2.2, h) is the class 3 installation that treats waste of one building or demolition site or road work on the spot (quoted in lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c), so a crusher brought to one site is outside this section; rubrics 2.3.2, f) and 2.3.3, b) were not read.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice.","LR5 improvement 2026-12-24: split into lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c (§ 5, first to third paragraphs), lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15 (§ 5, fourth paragraph) and lk-74d7f256-994a-4011-b537-81cbfa0bafdb (§ 6); this record keeps its original text, evidence and history and is no longer the current statement."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three rules of art. 5.2.1.2 §§ 5-6 with different triggers (permit limits on accepted waste and treatments; inspection and written confirmation of each load; totals on the supervisor's request) that are separately amendable; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split. Original meaning and history are kept.","successorIds":["lk-31da274d-7c37-4d09-9200-4f8d52dcfa7c","lk-cef5979b-c7d7-422d-ba30-c89ddcfe8f15","lk-74d7f256-994a-4011-b537-81cbfa0bafdb"]}}
```

## lk-e417e5d1-3fb5-4148-aefe-d66473548a05

- inputSha256: `ea1fe8f648e559244808d79671ed583790ee243781e443c3a093b359fc8cd518`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc30cc60d5c9a4cc6a569292 (context), flemish-vlarem-ii-1995/p-2fac2781995b20d44ec1be77 (cited), flemish-vlarem-ii-1995/p-7c1088b4d3b8eaa7979a1f8f (cited), flemish-vlarem-ii-1995/p-2f55ef72404561fe9459554f (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e417e5d1-3fb5-4148-aefe-d66473548a05","kind":"obligation","title":"VLAREM II art. 5.6.1.3.9, § 1 (above-ground storage of flammable liquids, rubric 6.4, version from 1 June 2015): every room where flammable liquids are handled is constructed so that accidentally spilled substances or leaking liquids can be captured","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2fac2781995b20d44ec1be77","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c1088b4d3b8eaa7979a1f8f","versionStart":"2015-06-01","quote":"§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids classified in rubric 6.4; the paragraph is passive and names no addressee.","evidenceIds":["e1","e3"]},"action":{"text":"Has every room where flammable liquids are handled constructed so that accidentally spilled substances or leaking liquids can be captured.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified in rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 5.6.1.1.1, § 2: short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree; stores in ports, along quays or in railway yards that are intended to store such liquids regularly for a short time are subject to it.","evidenceIds":["e4","e5"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows arts. 5.6.1.3.9 and 5.6.1.3.10 in their versions from 1 June 2015 as current, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point; liquid fuels labelled GHS02 fall under rubric 17.3, for which chapter 5.17 has its own rules. The definitions and classification thresholds quoted in lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd are not repeated here; whether a particular depot, yard or site tank is classified is not concluded.","Existing installations: art. 5.6.1.3.17, § 2 (version from 1 October 2019) disapplies for existing tanks the distance and prohibition rules and the section's rules on the construction and installation of the tanks, associated pipes and filling point, and art. 5.6.1.3.18, § 1 does the same (adding separation distances, the bund and the filling place) for tanks first classified on 1 June 2015. Rooms for handling flammable liquids are not named in either list, so on the wording they do not disapply § 1; whether § 1 binds rooms of existing installations is not settled by the texts read.","LR5 improvement 2026-12-24: split from lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd, which joined art. 5.6.1.3.9 §§ 1-3 and art. 5.6.1.3.10, four duties with different triggers (design, incident, routine emptying, rainwater); two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) asked for a split. Following a GPT-6.2 review, the transport exclusion of art. 5.6.1.1.1, § 2 and its counter-exception are added (passage p-deeabd71f8da32adc8be24fc).","Research proposition reviewed by Fable against the saved texts (as part of lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd), not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c9ef36fc-3585-44d6-a13e-e9eba84d4cbd","evidenceIds":["e2"],"note":"Atomic successor: art. 5.6.1.3.9, § 1 (construction of handling rooms)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-bc30cc60d5c9a4cc6a569292 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§3. Voor de opslagplaatsen gelegen buiten een waterwingebied of beschermingszone van brandbare vloeistoffen in verplaatsbare recipiënten mag de capaciteit van de inkuiping worden beperkt tot 10% van het totale waterinhoudsvermogen van de erin opgeslagen recipiënten. In ieder geval is de capaciteit van de inkuiping minstens gelijk aan het inhoudsvermogen van het grootste recipiënt geplaatst in de inkuiping.
```

### flemish-vlarem-ii-1995 p-2fac2781995b20d44ec1be77 (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
ART. 5.6.1.3.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-7c1088b4d3b8eaa7979a1f8f (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§1. De constructie van alle ruimten voor de behandeling van brandbare vloeistoffen is zodanig uitgevoerd dat accidenteel gemorste stoffen of lekvloeistoffen kunnen opgevangen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-2f55ef72404561fe9459554f (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§2. De inhoud van een lekkende houder wordt onverwijld in een andere geschikte houder overgepompt of overgeladen. Gemorste vloeistoffen worden onverwijld geïmmobiliseerd en in een speciaal daartoe bestemd vat gebracht. In de inrichting zijn de nodige interventiemiddelen, zoals absorptie- en neutralisatiemateriaal, overmaatse vaten, beschermingsmiddelen, en dergelijke, aanwezig om in geval van lekkages, ondeugdelijke verpakking, morsen en andere incidenten dadelijk te kunnen ingrijpen om de mogelijke schadelijke gevolgen maximaal te beperken.
```

### flemish-vlarem-ii-1995 p-57053eb67f9c0f2d108f3151 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e)

```text
§3. De opvanginrichtingen en de opvangputten worden regelmatig, en ten minste na elke calamiteit, geledigd. De verkregen afvalstroom wordt op een aangepaste manier verwijderd.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-46766b00-5acc-4a4e-9266-5d73e55e3a5e, lk-e417e5d1-3fb5-4148-aefe-d66473548a05)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-f9cffd465bfceeb4e3e3db94 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§2. Opstaande muur
De dikte en de constructie zijn zodanig dat zowel aan de druk van de omliggende grond als aan deze van de meststof kan worden weerstaan zonder vorming van scheuren welke infiltratie zouden toelaten.
De opstaande muren bestaan uit hetzij:
metselwerk van betonblokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte);
De betonblokken moeten beantwoorden aan de norm NBN B 21-001, zijn vol, en behoren tot klasse f20 of hoger. Zij zijn geschikt voor buiten- en grondmetselwerk.
Met betrekking tot de hygrometrische krimp en opzwelling behoren zij tot de klasse ε 0,4. Zij dragen het BENOR-merk.
De metselmortel beantwoordt aan NBN B 14-001 en is van categorie M2. Zij is op basis van cement met een hoge sulfaatbestendigheid.
Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk op basis van holle betonnen stapelblokken, die achteraf met wapening en beton gevuld worden. Deze stenen worden aanzien als een verloren bekisting. Voor de eisen met betrekking tot het beton, zie «opstaande muur uit gewapend beton».
metselwerk op basis van baksteen met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De bakstenen moeten beantwoorden aan de norm NBN B 23-003 en behoren tot klasse f20 of hoger. Zij zijn van de soort «zeer vorstbestand» en geschikt voor buiten- en grondmetselwerk. De metselmortel beantwoordt aan NBN B 14-001, is van categorie M2 en op basis van cement met een hoge sulfaatbestendigheid. Omwille van de vereiste mestdichtheid moet de mortel tussen de stenen onderling en tussen de stenen en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
metselwerk van kalkzandsteen, volle of holle blokken met een dikte van minimum 19 cm (voor meer dan 80 cm diepte) en minimum 29 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De metselmortel beantwoordt aan de norm NBN B 14-001, is van categorie M3 of van categorie M2 en M1 op voorwaarde dat een cement met een hoge sulfaatbestendigheid wordt gebruikt. Omwille van de vereiste mestdichtheid moet de mortel tussen de blokken onderling en tussen de blokken en andere constructiedelen met de nodige zorg worden aangebracht. De voegen moeten steeds vol zijn.
kalkzandsteen-metselwerk met blokken of elementen, vol of hol, met lijmmortel verwerkt. De dikte bedraagt minimum 14 cm (voor meer dan 80 cm diepte) en minimum 19 cm (voor meer dan 120 cm diepte). De stenen moeten beantwoorden aan de norm NBN B 21-003 en dragen het BENOR-merk. Met betrekking tot de hygrometrische krimp behoren zij tot de klasse epsilon 0,4. De lijmmortel bevat cement als bindmiddel, alsook specifieke vul- en toeslagstoffen. De druksterkte bedraagt minimum 12,5 N/mm2; de hechtsterkte bedraagt minimum 0,4 N/mm2.
gewapend beton:
ontwerp en uitvoering volgens NBN B 15-001, NBN B 15-103 (of EN 1992) en NBN B 15-004. Minimale dikte: 10 cm.
het beton beantwoordt aan de duurzaamheidseisen met betrekking tot blootstellingsklasse 5 b, wanneer de bewaarplaats niet afgesloten is, en 5 c, wanneer ze wel afgesloten is:
5 b (matig agressieve omgeving): W/C < 0,5; min. 300 kg cement/m3
5 c (sterk agressieve omgeving): W/C < 0,45: min. 300 kg cement/m3
het beton met betrekking tot blootstellingsklasse 5 b behoort minstens tot sterkteklasse C 25/30; dit met betrekking tot blootstellingsklasse 5 c minstens tot sterkteklasse C 30/37.
cement met een hoge sulfaatbestendigheid dient aangewend te worden.
in afgesloten bewaarplaatsen dient het beton bedekt te worden met een zuurbestendige coating. Men kan ook opteren voor een verdikking van de betondekking met 1 cm.
```

### flemish-vlarem-ii-1995 p-2503894e3898e48b4f663c7d (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
het beton dient nabehandeld te worden zoals voorgeschreven in hoofdstuk 10.6 van NBN B 15-001.
het beton moet drager zijn van het merk van overeenkomstigheid BENOR.
De aansluiting tussen de grondplaat en de opstaande muren is met een bepleistering op een aan beide delen vastgemaakt roestvrij versterkingsnet of een andere gelijkwaardige methode dichtgemaakt.
Binnen de beschermingszones mogen alleen mestkelders met bodem en opstaande muren uit gewapend beton overeenkomstig de hoger vermelde normen en voorschriften worden opgericht.
Een duurzame verbinding tussen de grondplaat en de opstaande muren wordt verwezenlijkt door een aangepaste wapening.
```

### flemish-vlarem-ii-1995 p-9c3e08af0a2cc7b4008aedf3 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§3. Afwerking
In geval van metselwerk wordt aan beide zijden een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een mestdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag. De afwerking moet bestand zijn tegen sulfaten en is in afgesloten bewaarplaatsen zuurbestendig.
In geval van metselwerk van kalkzandsteen met mortel van categorie M3 of met lijmmortel, wordt enkel aan de buitenzijde een cementpleister aangebracht welke ofwel door zijn dikte en samenstelling een waterdichtheid verzekert ofwel voorzien wordt van een speciale afdichtingslaag
In geval van stortbeton zal het al dan niet aanbrengen van een afdichtingslaag (2 tot 6 mm) afhangen van de aanwezigheid van zichtbare scheuren en hun risico van mestdoorlatendheid.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-d2886907eabd4cafa052d4e6 (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§4. Leidingen
Doorvoeringen van leidingen en voorzieningen voor behandeling van de meststoffen door de constructie moeten steeds zodanig zijn uitgevoerd dat:
geen lekken kunnen optreden;
doorgevoerde onderdelen steeds gemonteerd en gedemonteerd kunnen worden, tenzij deze onderdelen een verwachte levensduur hebben die tenminste gelijk is aan deze van de opslagplaats.
In geval van andere materialen en uitvoeringen dient de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond.
HOOFDSTUK II REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN MESTSILO'S
```

### flemish-vlarem-ii-1995 p-e7ab73393f9f0c9301736f07 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§1. Levensduur
De constructie van een mestsilo of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor betonnen, stalen of houten constructies;
10 jaar voor folieconstructies voor binnenafdichtingsfolies;
10 jaar voor overige constructies.
```

### flemish-vlarem-ii-1995 p-08f2b25721432773b2510f40 (context by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38)

```text
§ 8. In geval uit het onderzoek van de in § 5 bedoelde waarnemingsbuizen of de gelijkwaardige controlevoorzieningen, of uit andere waarnemingen blijkt dat de mestdichtheid van de stallen of mestopslagplaatsen niet meer is verzekerd, treft de exploitant de nodige maatregelen om deze mestdichtheid zo vlug mogelijk te herstellen. De uitvoering van de herstelling dient geattesteerd door een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur (richting boerderijbouwkunde) of een bio-ingenieur in de landbouwkunde (landelijke genie).
```

### flemish-vlarem-ii-1995 p-9046add945185ef6c345ae03 (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38, lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
§ 9. Voorwaarden met betrekking tot bestaande mest­opslagplaat­sen.
1° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor vaste mest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.9.2.2. § 1, 2 en 4.
2° Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden moeten de bestaande opslagplaatsen voor mengmest vanaf 1 januari 1998 voldoen aan de bepalingen van artikel 5.28.2.3. § 2 b) tot en met f).
```

### flemish-vlarem-ii-1995 p-e4be754619e4d6dc77cb3d6c (cited by lk-6cc5b67b-96ed-443c-874b-6c01e3328b38, lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.2. (vanaf 2019-10-01)
Het is verboden een inrichting als bedoeld in artikel 5.28.4.1. te exploiteren die aan een van de volgende voorwaarden voldoet:
1° ze ligt geheel of gedeeltelijk in een waterwingebied, in een beschermingszone I, II of III of in een woongebied;
2° ze ligt op minder dan 100 meter afstand van een woongebied.
Het eerste lid geldt niet voor inrichtingen die al vergund zijn voor de opslag van dierlijke mest (rubriek 28.2 van de indelingslijst) of gedeelten ervan als vermeld in artikel 1.1.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-da0bde13ea778195a906182b (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
a) het type van de in- of uitwendige bescherming tegen corrosie die aangebracht zal worden, samen met de technische richtlijnen hieromtrent;
b) de oppervlaktetoestand van de houder voor de bekleding aangebracht is;
c) de compatibiliteit van de uitwendige bescherming met de kathodische bescherming (als dat van toepassing is);
d) de methode waarop de kwaliteit van aanhechting en de dikte van de bekleding wordt onderzocht;
14° de mogelijke wijzen van verankering van de houder boven of onder de grond (als dat van toepassing is);
15° de naam van de derde partijen die bepaalde productiestappen (inclusief kwaliteitscontroles als dat van toepassing is) uitvoeren. Een geschreven instructie/procedure, opgesteld door de derde partij, wordt bijgevoegd;
16° een overzicht en beschrijving van alle testen en de resultaten van de controles, uitgevoerd volgens de normvereisten;
17° een voorbeeld van de kenplaat volgens punt 4.3;
18° een kopie van het model van de handleiding in het Nederlands, die ten minste de volgende informatie bevat:
a) het verslag van de keuring door de deskundige;
b) de transport-, plaatsings-, montage- en onderhoudsvoorschriften;
c) een peiltabel;
d) het constructieplan.
Het uitvoeringsdossier wordt door de deskundige geëvalueerd. Deze evaluatie kan supplementaire eisen bevatten.
2.2. Controle op de bouw
Na de goedkeuring van het uitvoeringsdossier gaat de deskundige op de plaats van constructie over tot de controle op de bouw volgens het voorgelegde dossier.
De controle op de bouw omvat ten minste de volgende controles van de houder:
1° de visuele controle;
2° de controle van de onderzoeken en proeven en de eigen metingen volgens de constructiecode (als dat van toepassing is);
3° de controle van de materiaalcertificaten;
```

### flemish-vlarem-ii-1995 p-b963a2e0f165614e34f7f6c2 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
4° de controle van de lasmaterialen en lasserskwalificaties;
5° de diktemetingen;
6° de maatcontrole (met onder meer ovaliteit, peaking, bending, aansluitingen);
7° de dichtheidscontrole (of eventueel weerstandsproef);
8° voor houders met een bekleding: de oppervlaktetoestand van de houder vóór de bekleding is aangebracht;
9° voor houders met een bekleding: de toestand van de bekleding (hechting, gladheid, visueel aspect, diëlektrische metingen, controle van de instructie op conformiteit met de technische documentatie van de constructeur);
10° de kenplaat volgens punt 4.3.
De deskundige stelt een gedetailleerd verslag op dat alle informatie bevat over de controles, de resultaten van de door de deskundige uitgevoerde metingen en controles, de locatie en de datum van de uitgevoerde controles, de eigen controles van de constructeur en het geldigheidsgebied van de houder. Die metingen en controles zijn traceerbaar. Het verslag wordt ondertekend door de deskundige. Het verslag van de deskundige geldt als verklaring van conformiteit van de houder.
2.3. Bijkomende bepalingen
2.3.1. De controle op de bouw na wijziging van bestemming van een gebouwde houder
Als een houder oorspronkelijk niet ingedeeld was en geen controle op de gebouwde houder onderging bij de constructie of er geen controle op de bouw is aangevraagd voor een ingedeelde houder en als de exploitant die wil inzetten als ingedeelde
houder of als de noodzakelijke documenten ontbreken, kan de deskundige alsnog overgaan tot een controle op de bouw conform een code van goede praktijk.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2. Als het uitvoeringsdossier onvolledig is, is het aan de deskundige om te oordelen of de verkregen informatie volstaat om de houder te beoordelen.
Als een houder een controle op de bouw ondergaat ten gevolge van vulling met een andere vloeistof dan die waarvoor hij is ontworpen, zal die controle uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
Na een dergelijke controle op de bouw wordt een verslag opgesteld met de goedkeuring of de afkeuring van de houder. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw. Als de constructeur niet bekend is, zorgt de exploitant zelf voor een kenplaat conform de eisen onder punt 4.3, met uitzondering van een verwijzing naar de naam en het merkteken van de constructeur.
2.3.2. Controle op de bouw van een herstelling of wijziging aan de constructie van een houder
Elke herstelling of wijziging aan de houder wordt voorgelegd aan de deskundige die bepaalt of die herstelling of wijziging aanleiding geeft tot een nieuwe controle op de bouw. De bevindingen worden schriftelijk meegedeeld aan de constructeur of de exploitant.
Belangrijke wijzigingen zijn onder meer het vervangen van een gedeelte van een houder vanwege corrosie, het toevoegen van mangat(en), het toevoegen van aansluitingen, het toevoegen van gaswasser, het aanpassen van essentiële constructieonderdelen.
De controle op de bouw zal uitgevoerd worden zoals aangegeven onder punt 2.1 en 2.2.
De houder zal voorzien worden van een bijkomende kenplaat conform de eisen onder punt 4.3 en verwijzing naar de controle op de bouw.
```

### flemish-vlarem-ii-1995 p-724aea24b1ab0d0541fd04fe (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
2.3.3. De controle op de bouw van op de werf gebouwde of geassembleerde houder
De controle op de bouw behelst een volledig bouwtoezicht tijdens de constructie volgens de bepalingen van de gevolgde constructiecode. Daarnaast wordt het uitvoeringsdossier samengesteld en de controle op de bouw uitgevoerd zoals aangegeven onder punt 2.1 en 2.2. Een finaal dichtheidsonderzoek op de werf volgens de gebruikte constructiecode, na voltooiing van de constructie, maakt deel uit van de controle op de bouw. De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
2.3.4. Houders die ingevoerd zijn in het Vlaamse Gewest
Indien de exploitant gebruik maakt van een ingevoerde houder, voldoet deze aan de bepalingen van deze bijlage.
Het uitvoeringsdossier wordt samengesteld en de controle op de bouw wordt uitgevoerd zoals aangegeven onder punt 2.1 en 2.2.
De goedgekeurde houder wordt voorzien van een nieuwe kenplaat conform de eisen onder punt 4.3 met een verwijzing naar de controle op de bouw.
Alle documenten die bestemd zijn voor de exploitant (de handleiding en de kenplaat volgens punt 4.3), worden in het Nederlands opgesteld. De andere elementen in het uitvoeringsdossier worden aangeleverd in het Nederlands, Frans, Engels of Duits.
Alle verslagen van controles van afzonderlijk gebouwde houders worden opgesteld in het Nederlands. Het is toegestaan vertalingen daarvan te maken. Vertalingen zijn altijd ondergeschikt aan de Nederlandstalige brontekst.
3. Controle van in serie gebouwde houders
De controle van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
3.1. De initiële controle van een prototypehouder
3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van de prototypehouder Per model bevat het uitvoeringsdossier ten minste het volgende:
1° de naam en het adres van de constructielocatie;
2° het geldigheidsgebied van het model van de houder waarvoor de aanvraag ingediend wordt:
a) de gekozen constructiecode;
b) het type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, het type bodem en dak, het type ondersteuning, boven- of ondergronds);
c) de toegelaten totale afmetingen;
d) het minimale / maximale nominale waterinhoudsvermogen;
e) het materiaal;
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-82218606-e5ee-41c9-b3c4-20c4777db0cd, lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-00f16439f7fb449d4b3385dc (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§6. In tankenparken met bestaande houders, vermeld in paragraaf 1, die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
```

### flemish-vlarem-ii-1995 p-1e168ef950382a312c910573 (cited by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
§7. Voor bovengrondse houders waarvoor de opslag van brandbare vloeistoffen op 1 juni 2015 was vergund, of waarvoor vóór 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was voor 1 juni 2015 en waarvoor de opslag van brandbare vloeistoffen vanaf 1 juni 2015 ingedeeld is in rubriek 6.4 en vanaf deze datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-20f73b464d0338049121fa9c (context by lk-83637f00-8b4d-4643-96f6-e080808f3ffc)

```text
ART. 5.6.2.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-67783ff8494ce5fe1851413a (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART. 5.17.4.1.10. (vanaf 2022-11-26)
...
```

### flemish-vlarem-ii-1995 p-23f61801eb71a4811de05018 (cited by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.1. (vanaf 2022-11-26)
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in de rubriek 28.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-5d2dcf858fe6ee34cbc8ace2 (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART. 5.32.7.1.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.7 van de indelingslijst, die zijn ondergebracht in een gesloten lokaal.
Voor de toepassing van de bepalingen van deze afdeling worden de schietstanden ingedeeld in de volgende zes categorieën:
1° categorie A1: de schietstanden, ingedeeld in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 5000 joule;
2° categorie A2: de schietstanden, ingedeeld in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 2500 joule;
3° categorie B: de schietstanden ingedeeld, in rubriek 32.7.2°, c), van de indelingslijst, waar op doel geschoten wordt met korte of lange vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 800 joule;
4° categorie C: de schietstanden, ingedeeld in rubriek 32.7.2°, b), van de indelingslijst, waar op doel geschoten wordt met lange of korte vuurwapens en munitie en waarbij de kinetische energie van de kogel, gemeten op 1 meter van de loopmonding, kleiner is dan of gelijk is aan 250 joule;
5° categorie D: de schietstanden, ingedeeld in rubriek 32.7.1°, c), en rubriek 32.7.1°, b), van de indelingslijst, waar er geschoten wordt met kruisbogen en/of op doel geschoten wordt met niet-vuurwapens waarbij de kinetische energie van het projectiel, gemeten op 1 meter van de loopmonding groter is dan 50 joule;
6° categorie E: de schietstanden, ingedeeld in rubriek 32.7.2°, a), van de indelingslijst, waarbij geschoten wordt met vuurwapens die uitsluitend met hagelpatronen werken.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-f025b51c22ab46692c19b9b9 (context by lk-8c9f5827-9a0f-4278-add2-c74dfd976e08)

```text
ART 5.28.4.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-642a4a98d289d9215498b0fa (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§6. In tankenparken met bestaande houders zoals vermeld in paragraaf 1 die niet beschikken over een vloeistofdichte inkuiping en die gelegen zijn buiten een waterwingebied of een beschermingszone, worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12.
```

### flemish-vlarem-ii-1995 p-5a4d8e12a56114b773aeb567 (cited by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
§7. Voor bovengrondse houders waarvoor de opslag van gevaarlijke producten op 1 juni 2015 was vergund, of waarvoor vòòr 1 juni 2015 een vergunningsaanvraag of mededeling kleine verandering is ingediend, met als voorwerp rubriek 17.2 of rubriek 17.3 van de indelingslijst zoals deze van toepassing was vòòr 1 juni 2015 en waarvoor de opslag van gevaarlijke producten vanaf 1 juni 2015 ingedeeld is in de gewijzigde rubrieken 17.2 of 17.3 van de indelingslijst en vanaf die datum aan strengere voorwaarden worden onderworpen, gelden, met behoud van de toepassing van de bijzondere voorwaarden, die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, ten aanzien van de strengere voorwaarden dezelfde overgangsbepalingen als voor de houders zoals vermeld in paragraaf 1.
In afwijking hiervan moeten de houders die in deze paragraaf vermeld worden en die geen deel uitmaken van een tankenpark blijven voldoen aan artikel 5.17.3.1, 5.17.3.6, 5.17.3.7 en 5.17.3.8 zoals van toepassing voor 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-c62cb2d4d53722322bac7b4d (context by lk-a5850cbb-ad45-44a6-af90-f556432e671d)

```text
ART. 5.17.4.4.1.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-b4ff82f1-106e-40c3-b94a-0bd0558a6479)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-bdc475b9562c224d0e22ab6a (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 4. ...
```

### flemish-vlarem-ii-1995 p-94066e064927facce81dce4f (cited by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§5. In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die afvalstoffen worden aanvaard die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke afvalstoffen opgeslagen en verwerkt kunnen worden, is de vergunning beperkt tot de afvalstoffen die in de aanvraag zijn vermeld.
In de inrichting voor de opslag en verwerking van afvalstoffen mogen alleen die behandelingen worden uitgevoerd waarvoor de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit niet bepaald is welke behandelingen kunnen worden toegepast, is de vergunning beperkt tot de behandelingen die in de aanvraag zijn vermeld.
De exploitant is verantwoordelijk voor de aanvaarding van de afvalstoffen. De aanvaarding van de afvalstoffen gebeurt op basis van de door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toegelaten afvalstoffen en steunt op de technische verwerkbaarheid van de afvalstoffen in de inrichting en, indien nodig en relevant, op regelmatige afvalstoffenanalyses en/of -testen.
De exploitant controleert de aangevoerde afvalstoffen op hun herkomst, oorsprong, aard en hoeveelheid. Elke vracht dient minstens visueel genspecteerd. Bij vaststelling van non-conformiteiten moet de exploitant handelen volgens een interne non-conformiteitsprocedure. De exploitant bevestigt elke aanvaarde aflevering van afvalstoffen schriftelijk. In geval van stortplaatsen stelt de exploitant, onverminderd het bepaalde in Verordening (EEG) nr. 259/93, de toezichthoudende overheid onverwijld in kennis van een weigering afvalstoffen op zijn stortplaats te aanvaarden.
```

### flemish-vlarem-ii-1995 p-37ffb3f522f0759e42209a97 (cited by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 6. De hoeveelheid aangevoerde, verwerkte, opgeslagen en afgevoerde afvalstoffen moet kunnen worden getotaliseerd. Op vraag van de toezichthouder moeten de totalen op basis van de rubrieknummers van de afvalstoffencatalogus binnen de kortste tijd kunnen worden meegedeeld.
```

### flemish-vlarem-ii-1995 p-7d21b8fc42adfd3671fcf844 (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
ART. 2.2.4.2.1. (vanaf 2022-04-11)
Met het oog op de uitvoering van de doelstelling, bedoeld in artikel 2.2.4.1.1, zorgt het bestuur voor:
1° het opstellen van lijsten met de agglomeraties, belangrijke wegen, belangrijke spoorwegen en belangrijke luchthavens;
2° het opstellen of laten opstellen van geluidsbelastingskaarten en strategische geluidsbelastingskaarten;
3° het opstellen van de geluidsactieplannen;
4° het in overweging nemen van en desgevallend voorstellen van beperkingsmaatregelen aan de Vlaamse Regering of andere autoriteiten en instanties, vermeld in bijlage 2.2.4.7 in geval van overschrijding van de toepasselijke drempelwaarden voor omgevingslawaai;
5° de samenwerking met de andere gewesten en de buurlanden voor de zones die grenzen aan hun grondgebied;
6° de raadpleging van het publiek over de voorgestelde geluidsactieplannen.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-cf30352b-e25c-4d92-8649-5199f0769c4a)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

