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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-998c645f-8679-4893-ae9b-40f341935d1b

- inputSha256: `25490524b8edcab21885dc6f5a3e304d5b99e2c01879c7d47e7398a47e3209e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8715f897616a558e7d5273fd (cited), flemish-vlarem-ii-1995/p-adee974d881f76337baa10bc (cited), flemish-vlarem-ii-1995/p-711b080b97a75dabf60a47c5 (cited), flemish-vlarem-ii-1995/p-3458083146227f9fa471b1ee (cited), flemish-vlarem-ii-1995/p-3f631e0c1fc312888cde6236 (context), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-998c645f-8679-4893-ae9b-40f341935d1b","kind":"obligation","title":"VLAREM II annex 5.28, chapter IV (version from 1 October 2019): covers on slurry stores; headed 'recommendations', but art. 5.28.2.3, § 2, b) and art. 5.28.4.3, § 2 require the cover to follow chapter IV or another code of good practice accepted by the Environment department","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"20 jaar voor een betonnen, metalen en houten afdekking;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store fully covered; the builder of the cover carries out the code.","evidenceIds":["e7","e8","e10","e9","e11"]},"action":{"text":"Unless another code of good practice accepted by the Environment department is used, make the cover according to chapter IV: fit it fully to the edges of the store, give a fixed non-floating cover at least two manholes of 600 x 600 mm, put a removable grid in manholes and openings above 200 x 200 mm against falls, and prevent gas build-up under one-piece floating covers.","evidenceIds":["e2","e3","e4","e5","e10","e11"]},"conditions":[{"text":"Chapter IV is headed 'recommendations', but art. 5.28.2.3, § 2, b) (slurry stores, subrubric 28.2) and art. 5.28.4.3, § 2, second paragraph (other liquid fertilisers, rubric 28.4) require the cover to be made according to chapter 4 or another code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e6","e7","e8","e10","e9","e11"]},{"text":"Manhole and grid rules apply to fixed non-floating covers.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For stores of effluents with a low ammoniacal-nitrogen content from manure-treatment or manure-processing installations, the environmental permit may depart from the covering rule.","evidenceIds":["e12"]},{"text":"Another code of good practice may replace chapter IV if the Environment department competent for the environmental permit accepts it.","evidenceIds":["e10","e11"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"timing":[{"text":"For stores of other liquid fertilisers in installations permitted before 1 October 2019, the art. 5.28.4.3, § 2 obligations apply from 1 October 2022.","evidenceIds":["e13"]}],"quantities":[{"text":"Minimum service life 20 years for concrete, metal and timber covers.","evidenceIds":["e1"]},{"text":"At least two manholes of at least 600 x 600 mm.","evidenceIds":["e3"]}],"limitations":["How chapter IV binds: it is headed 'Aanbevelingen' (recommendations) and has no force of its own. The articles make it the default code: the cover must follow chapter 4 'of enige andere code van goede praktijk' accepted by the Environment department. So its items bind an operator who has no other accepted code; they are neither a mere recommendation nor the only lawful design. Art. 5.28.2.3, § 9 applies § 2, b) to slurry stores that already existed from 1 January 1998. A contractor is bound only through the operator's order.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9cd28853-c75b-4549-afb9-80cfaa43d862

- inputSha256: `4d477cd34860cbdae41ac5bc3804e5135299eb188bb839f94c11915d741b3575`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9ad4c0e03def92fc80a4129 (context), flemish-vlarem-ii-1995/p-e40b3557afd0d58a870c6e6c (cited), flemish-vlarem-ii-1995/p-db9ae63b00a7360ee7fd3eb8 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-ff39217d0905ae791997a65a (context), flemish-vlarem-ii-1995/p-33cbefc39387747fd40c7c27 (cited), flemish-vlarem-ii-1995/p-16cd58c776c10ba4dccb326a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9cd28853-c75b-4549-afb9-80cfaa43d862","kind":"obligation","title":"VLAREM II art. 4.1.2.1 § 1 (version from 23 February 2017): the operator must, as a normally careful person, always apply the best available techniques to protect people and the environment, both in treating emissions and in source measures (production techniques, raw materials, energy), taking into account the criteria of annex 3.3; the duty also covers changes to classified installations and activities that are not themselves subject to a permit or notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"BIJLAGE 3.3. (vanaf 2026-11-03)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval;"}],"actor":{"text":"The operator (exploitant) of a classified installation or activity.","evidenceIds":["e1","e5"]},"action":{"text":"Always applies the best available techniques (BBT) to protect people and the environment, in emission treatment and in source measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"BAT is determined taking into account the criteria of annex 3.3 (version from 3 November 2026), among them low-waste techniques, less hazardous substances, recovery and recycling, the time needed to switch to a better technique, and the consumption of raw materials, water and resources, re-use and decarbonisation.","evidenceIds":["e3","e6","e7","e8","e9"]},{"text":"The duty also applies to changes to classified installations and to activities that are not themselves subject to a permit or notification.","evidenceIds":["e4"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-e40b3557afd0d58a870c6e6c; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.2.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.2.1 and art. 3.1.1 (both from 23 February 2017) and of annex 3.3 (from 3 November 2026) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.2.1 or art. 3.1.1. Annex 3.3 in the version from 3 November 2026 is the result of art. 43 of the industrial-emissions decree: it replaced point 2° (now 'minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen'), point 9° (now including water, resource efficiency, re-use and decarbonisation) and point 10° (now including biodiversity), inserted digital tools in point 5° and human health in point 11°; quotes e7 and e8 therefore show wording that applies only from 3 November 2026, while point 3° (e9) is unchanged. Art. 3 of the same decree reinserts art. 1.2.2.2, under which the Flemish minister may allow a temporary deviation of at most thirty months from, among others, art. 4.1.2.1 § 1 to test emerging techniques; that exception is not quoted here and is unlikely to concern a construction company. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 193 (p-e18544ee845983c37a204d39) replaces 'van bijlage 18 van titel I van het VLAREM' by 'van bijlage 3.3' in art. 4.1.2.1 § 1 (quote e3) and 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 2, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 3.3 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.2.1 were not traced in the archive, so that wording still rests on Codex.","Scope follows art. 3.1.1 § 1: parts 3 to 5 apply to classified installations or activities; the phrase 'activities that are not themselves subject to a permit or notification' is read here as activities of such an installation; this reading was not verified. Phase 2 (9 December 2026): annex 3.3 (twelve criteria, p-33cbefc39387747fd40c7c27) was read; its version applies only from 3 November 2026; what changed then is set out in the force limitation (round 3). § 2 of the article was not read.","For Flie: an open, general duty; nothing for Flie to compute. It may justify keeping the company's own environmental measures as documents.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8

- inputSha256: `ec475da61284a8ec93cd6633b5a74d593e0eb5cde21721f3efd36f495214ab3b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fd25ec58702a07f81cbcd5ef (context), flemish-vlarem-ii-1995/p-f4aec2381511715f1ff53368 (cited), flemish-vlarem-ii-1995/p-7e631734c5de845c07153c18 (cited), flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8","kind":"obligation","title":"VLAREM II arts. 4.1.3.2 and 4.1.3.3, nuisance: the operator of a classified installation takes, as a normally careful person, all necessary measures not to cause nuisance to the neighbourhood by odour, smoke, dust, noise, vibration, non-ionising radiation, light and the like, and when nuisance occurs takes the necessary measures immediately to remedy it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4aec2381511715f1ff53368","versionStart":"2013-09-20","quote":"treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e631734c5de845c07153c18","versionStart":"2013-09-20","quote":"Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen."}],"actor":{"text":"The operator of a classified installation or activity in Flanders.","evidenceIds":["e1","e2"]},"action":{"text":"Prevents nuisance to the neighbourhood and, when nuisance occurs, immediately takes the measures needed to remedy it.","evidenceIds":["e1","e2"]},"timing":[{"text":"Immediately once nuisance occurs.","evidenceIds":["e2"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-7e631734c5de845c07153c18; context passages p-f4aec2381511715f1ff53368.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 4.1.3.2 and 4.1.3.3, both from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","Art. 4.1.3.2 (context passage p-f4aec2381511715f1ff53368, same version) applies without prejudice to art. 4.1.2.1 (best available techniques, not read). Art. 4.1.3.4 (assigned passage p-854f1cd9bdea3018ad6722f7) is shown as '...' (no text) in this version. Specific noise standards are in chapter 4.5 (now archived; art. 4.5.1.1 § 1, version from 26 November 2022, makes the operator limit noise at the source and its transfer using best available techniques; arts. 4.5.3.1 and 4.5.4.1 are proposed in lk-1e9b9015 and lk-6e554dd8) and in sectoral chapters.","For Flie: a nuisance complaint about a depot or site installation could be recorded as an incident with the measures taken and their time; Flie must not judge whether a nuisance exists.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9f96830e-4058-4c61-adb4-f1f971ec429d

- inputSha256: `a3ed3cde4c37ab10a98dff17aa9944f4c386fa7ac376aa1a2f4bbf902c206788`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eb88769fff4a1e5d194881d9 (context), flemish-vlarem-ii-1995/p-1d4e18456919c84f890816a4 (cited), flemish-vlarem-ii-1995/p-1cda99383119161eb8159d99 (cited), flemish-vlarem-ii-1995/p-36fccfbded8b75a318dcee6c (context), flemish-vlarem-ii-1995/p-29eaa3b43345d0b0294f3119 (context), flemish-vlarem-ii-1995/p-71a92fa3d8172b7163529041 (cited), flemish-vlarem-ii-1995/p-01d658f061977259ea56b412 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f96830e-4058-4c61-adb4-f1f971ec429d","kind":"obligation","title":"VLAREM II art. 5.2.1.5 §§ 1, 2 and 5: unless the environmental permit provides otherwise, a waste-processing installation has at its entrance a sign of at least 1 m² naming the installation, the operator with address and telephone, 'vergund tot ...', opening hours, the supervising authority and the fire brigade number (not when it only processes waste from its own activities); it is closed to unauthorised persons with a fence of about two metres and gates locked outside opening hours; and a green screen at least 5 m wide of native shrubs and trees runs along its edges","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d4e18456919c84f890816a4","versionStart":"2019-10-01","quote":"1° de aard van de inrichting;\n2° de naam, het adres en het telefoonnummer van de exploitant;\n3° de vervaldatum van de vergunning: \"vergund tot ...\";\n4° de normale openingsuren;\n5° het adres en het telefoonnummer van de toezichthoudende overheid;\n6° bij brand of onheil: telefoonnummer brandweer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a92fa3d8172b7163529041","versionStart":"2019-10-01","quote":"Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1cda99383119161eb8159d99","versionStart":"2019-10-01","quote":"De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."}],"actor":{"text":"Operator of an installation for the processing of waste classified under rubric 2 of the classification list (chapter 5.2, general provisions of section 5.2.1).","evidenceIds":["e1","e3","e5","e8"]},"action":{"text":"Place an entrance sign with the listed particulars, fence the installation and lock its gates outside opening hours, keep the truck entrance wide enough for safe traffic, and plant a green screen along the edges.","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Gates are open only under supervision of the operator or an authorised representative.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise for the sign, the fence and the green screen.","evidenceIds":["e1","e3","e5"]},{"text":"No sign is required when the installation only processes waste from the operator's own activities.","evidenceIds":["e1"]},{"text":"Section 5.2.1 does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list.","evidenceIds":["e9"]},{"text":"The conditions on fitting-out and infrastructure do not apply to the storage of waste, with a view to its regular removal, in the installation where the waste is produced.","evidenceIds":["e10"]}],"timing":[{"text":"For a new installation the green screen is planted as soon as the building works allow and the planting season has begun, or, without building works, in the first planting season after operation starts.","evidenceIds":["e6"]}],"quantities":[{"text":"Sign of at least 1 m²; fence about two metres high; green screen at least 5 m wide.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Art. 5.2.2.1.4 § 3 (in this batch) disapplies § 2 and § 5 for mini recycling parks; other subsections of chapter 5.2 may contain further derogations that were not all read.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03): rubric 2.2.2, h) is the storage and mechanical treatment of waste from one specific construction and demolition site or road work, with at least 50% reused at the place of origin and at most one year of operation, so such a temporary site installation falls outside section 5.2.1 and under subsection 5.2.2.4bis. The heading of rubric 2 also says that provisional storage and sorting of waste at its place of production, with a view to organised regular removal, is not a waste-processing installation, and that for a producer who normally works at external locations the business seat counts as the place of production. A contractor's yard that stores, sorts or crushes waste beyond this (for example rubric 2.2.1 or 2.2.2, a) to g)) is covered; the classification of a given yard was not checked.","That art. 5.2.1.5 belongs to the conditions on 'inrichting en infrastructuur' named in art. 5.2.1.1 § 3 follows from the archive's table of contents, where arts. 5.2.1.4 and 5.2.1.5 stand under that heading; § 3 itself lists no article numbers.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa

- inputSha256: `e1220af867efa5824275a3665f58021507fbc351a9b5416665ce012eba697219`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (cited), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa","kind":"obligation","title":"VLAREM II art. 6.5.2.2 (private heating-oil storage, above-ground tanks, version from 1 January 2025): tanks are placed in or above a bund, except double-walled tanks and prefabricated constructions of art. 6.5.2.1 with a permanent leak-detection system meeting annex 5.17.3; the bund contains only the tank and its fittings, only operating pipes pass through it and only above the level reached when it holds the tanks' full nominal capacity, rainwater is removed regularly without pollution, and the bund must always be able to hold the tanks' total maximum content","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"ART. 6.5.2.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"De houders dienen in of boven een inkuiping geplaatst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c038979db98f02370a19dbc","versionStart":"2025-01-01","quote":"Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Owner or user of a private above-ground heating-oil storage installation, and its installer.","evidenceIds":["e2","e6"]},"action":{"text":"Places the tanks in or above a bund that contains only the tank and fittings and can always hold the total maximum content of the tanks in it.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Only the pipes needed to operate the tank may pass through the bund, above the level reached if the bund held the tanks' total nominal content.","evidenceIds":["e4"]},{"text":"Rainwater that can collect in the bund is removed regularly without polluting the environment.","evidenceIds":["e5"]}],"exceptions":[{"text":"Double-walled tanks and prefabricated constructions referred to in art. 6.5.2.1 need no bund if they have a permanent leak-detection system meeting annex 5.17.3.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.2.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The admissible above-ground tank types (art. 6.5.2.1) are covered by lk-910f502f-5d67-4930-a03c-85dcdc6a481b.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9ffc0684-fd0c-4a10-bae5-292064a064e5

- inputSha256: `3522bd7364a914288db44f5dfb2233c61d6a206ee6e391a12c361b48de4d171b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context), flemish-vlarem-ii-1995/p-bfe8dc70fffdc298a6196367 (cited), flemish-vlarem-ii-1995/p-ffea21c4d6ecc23a912af8b6 (cited), flemish-vlarem-ii-1995/p-a9d58308e31938b5d26883c2 (cited), flemish-vlarem-ii-1995/p-a42832eb7d0ba2c6af4cd9d1 (cited), flemish-vlarem-ii-1995/p-9e2521cb198e07ef999e8b63 (cited), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (cited), flemish-vlarem-ii-1995/p-b8685eeb55de17fb2d2ed40d (context), flemish-vlarem-ii-1995/p-5bc4d086a961c963c02852d6 (cited), flemish-vlarem-ii-1995/p-ae73106a0ead3f8fcaf584de (cited), flemish-vlarem-ii-1995/p-bf9610b2484b7f64d96050c4 (context), flemish-vlarem-ii-1995/p-012134435d7e24cba1f99a22 (context), flemish-vlarem-ii-1995/p-35c8dbd653b321e47cb0392e (cited), flemish-vlarem-ii-1995/p-54d653da8be10204fbb416a2 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ffc0684-fd0c-4a10-bae5-292064a064e5","kind":"obligation","title":"Environmental expert's certificate for gas installations and stores (VLAREM II art. 5.17.3.1.9 and art. 5.16.1.9): the certificate lists the checks and tests the expert performed, states unambiguously whether the installation meets the sectoral and special permit conditions and whether its layout or use endangers its proper operation, says for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply, and sets the date of the next examination; the installation may be used only if the certificate shows safe operation or shortcomings are being remedied within the term; the operator keeps each certificate until that of the second following examination is available; any repair, modification or welding on a gas tank subject to expert examinations needs the expert's prior written consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bfe8dc70fffdc298a6196367","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffea21c4d6ecc23a912af8b6","versionStart":"2015-06-01","quote":"6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9d58308e31938b5d26883c2","versionStart":"2015-06-01","quote":"§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a42832eb7d0ba2c6af4cd9d1","versionStart":"2015-06-01","quote":"mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e2521cb198e07ef999e8b63","versionStart":"2015-06-01","quote":"§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bc4d086a961c963c02852d6","versionStart":"2014-10-04","quote":"ART. 5.16.1.9. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae73106a0ead3f8fcaf584de","versionStart":"2014-10-04","quote":"a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35c8dbd653b321e47cb0392e","versionStart":"2014-10-04","quote":"moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0431ce45c05a7db852e35005","versionStart":"2015-06-01","quote":"wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011."}],"actor":{"text":"The operator of a store of dangerous gases (section 5.17.3) or of a gas-handling installation (chapter 5.16), and the environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e9"]},"action":{"text":"Uses the installation only on a certificate of the expert that shows proper and safe operation (or with shortcomings remedied within the term set), keeps the certificates, and obtains the expert's prior written consent for repairs, modifications or welding on a gas tank.","evidenceIds":["e7","e6","e8"]},"conditions":[{"text":"The certificate details the checks and tests the expert performed and the findings, states unambiguously whether the installation meets the sectoral conditions, special permit conditions and other safety requirements, and for any shortcoming whether it may be used, by when it must be remedied and which interim precautions apply.","evidenceIds":["e2","e3","e10","e4"]}],"timing":[{"text":"The certificate sets the term within which the installation must be examined again, within the maximum terms of the section.","evidenceIds":["e5"]},{"text":"Certificates are kept available to the inspector at least until the certificate of the second following similar examination is available.","evidenceIds":["e6"]},{"text":"For installations permitted or notified on 1 January 2009 that needed no certificate under the rules of 1 January 2008, the first examination was due by 1 January 2011 (art. 5.16.1.9 § 5; the same rule is in art. 5.17.3.1.9 § 5).","evidenceIds":["e11","e12"]},{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.16.1.9) and 1 June 2015 (art. 5.17.3.1.9).","evidenceIds":["e1","e9"]}],"limitations":["Research packages rq-79be8929fe8c0dcc36e3318e1e4949e9, rq-11ba9efd1e2caf6fe4afb1700dad08a3 (flemish-vlarem-ii-1995). Assigned passages p-35c8dbd653b321e47cb0392e, p-5bc4d086a961c963c02852d6, p-ae73106a0ead3f8fcaf584de, p-bfe8dc70fffdc298a6196367, p-ffea21c4d6ecc23a912af8b6; context passages p-9e2521cb198e07ef999e8b63, p-a42832eb7d0ba2c6af4cd9d1, p-a9d58308e31938b5d26883c2.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.9 (from 4 October 2014) and art. 5.17.3.1.9 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.9 §§ 2-5 are context passages (p-a9d58308e31938b5d26883c2, p-a42832eb7d0ba2c6af4cd9d1, p-9e2521cb198e07ef999e8b63, p-0431ce45c05a7db852e35005), not assigned to this batch; the parallel paragraphs of art. 5.16.1.9 §§ 2-4 were read. Phase 2: the content and maximum terms of the examinations (art. 5.17.3.1.8, version from 23 February 2017: at least every five years, six for vacuum-insulated tanks, LPG tanks up to 13,000 l external only, internal every twenty years above 13,000 l) are now in lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5; the LPG repair procedure and the expert's consent for modifications and welding (art. 5.17.3.3.12) are in lk-1e041aa8-6be6-4be1-8f17-9cb781c4da8a.","For Flie: the welding consent matters to a contractor's workers: welding on a gas tank subject to expert examination needs the expert's prior written consent. A work order for such a job could ask the office to attach that consent before work starts, as advice and never as a block. Certificates with their next-examination date can be stored as depot documents.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a055e6b9-683b-4583-9f2b-67a887388519

- inputSha256: `58a4b0bf51c4f53be5f393d3f40c7c357cc2eac95ff21c397fe21a207cb617a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a055e6b9-683b-4583-9f2b-67a887388519","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 1.2 (version from 3 November 2026): a store of more than 5000 kg of bitumen (aardpek), tar, asphalt, pitch and similar substances is a class 2 installation with VLAREBO letter A; temporary storage on a building site (bouwplaats) is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A"}],"actor":{"text":"A road-works or roofing contractor storing bitumen, tar, asphalt or pitch at a yard or on a building site.","evidenceIds":["e3"]},"action":{"text":"Treats a store of more than 5000 kg of such substances as a class 2 installation (VLAREBO A), but temporary storage on a building site as not classified.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The stored quantity exceeds 5000 kg.","evidenceIds":["e3"]}],"exceptions":[{"text":"Temporary storage on a building site is not classified.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 5000 kg.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","'Temporary' is not defined in this rubric; the DABM definition of temporary installations linked to a construction site (at most one year, lk-52700450-…) may guide it but its application here was not verified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07

- inputSha256: `5c69aca2c833ce9f390b7ef292a9ea6b8ff31948eaeaae640c546f2916648c86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd4d0620b084098af773fd9c (context), flemish-vlarem-ii-1995/p-a259ad0f5685d821a2f4d40b (cited), flemish-vlarem-ii-1995/p-9817acd3612c8f5e50231748 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07","kind":"obligation","title":"VLAREM II art. 6.5.4.3 (private heating-oil tanks, chapter 6.5): within one month of installing the storage installation, the recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances fixes a clearly legible, indelible green plate on the tank with its recognition number, the installation date and, for underground tanks, the latest date of the next inspection; without the plate, filling or having the tank filled is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"- zijn erkenningsnummer;\n- de datum van de plaatsing van de opslaginstallatie;\n- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a259ad0f5685d821a2f4d40b","versionStart":"2016-09-05","quote":"Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld."}],"actor":{"text":"The recognised technician or an environmental expert in the discipline of containers for gases or hazardous substances.","evidenceIds":["e1"]},"action":{"text":"Fix a clearly legible and indelible green plate on the tank showing the listed data.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg (art. 6.5.1.1, version from 1 January 2025).","evidenceIds":["e4"]},{"text":"A storage installation newly installed under chapter 6.5.","evidenceIds":["e1"]}],"timing":[{"text":"Within one month after the installation of the storage installation.","evidenceIds":["e1"]}],"quantities":[{"text":"Plate data: the technician's recognition number, the installation date and, for an underground tank, the latest date of the next inspection.","evidenceIds":["e2"]},{"text":"If the plate is missing, filling the tank or having it filled is prohibited; art. 6.5.1.5 (version from 1 January 2025) repeats that a tank with a red plate or without a plate cannot be filled.","evidenceIds":["e3","e5"]}],"limitations":["Chapter 6.5 was read at the review of 10 December 2026 (arts. 6.5.1.1 to 6.5.4.4; most articles have versions from 1 January 2025, art. 6.5.4.3 from 5 September 2016). The installation is placed under the supervision of the recognised technician or environmental expert, who also draws up the certificate (arts. 6.5.4.1 and 6.5.4.4). Which VLAREL recognition 'erkende technicus' means and the inspection intervals of the later articles are not claimed here.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a4b54a91-956c-4319-a413-b105d73b75c4

- inputSha256: `33573d9318feede6fc34e2a3204881bedb145c5212cde38f38a5bbcef07b21c9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3074215f617b90ae0bdd7641 (context), flemish-vlarem-ii-1995/p-e189e1e9e5f391b78cd6a01d (cited), flemish-vlarem-ii-1995/p-89f7035e1410b6e3a3ecc445 (cited), flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4b54a91-956c-4319-a413-b105d73b75c4","kind":"obligation","title":"VLAREM II art. 5.16.4.4.9 (LPG refuelling stations, checks): the station may not be put into service before the operator holds a report from an environmental expert in the discipline pressure equipment or gas and dangerous-substance containers showing that it meets VLAREM II; the check is renewed at least every five years and after every important modification of the installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e189e1e9e5f391b78cd6a01d","versionStart":"2019-10-01","quote":"De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89f7035e1410b6e3a3ecc445","versionStart":"2019-10-01","quote":"Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties."}],"actor":{"text":"Operator of an LPG refuelling station.","evidenceIds":["e1"]},"action":{"text":"Obtain, before commissioning, a report of a recognised environmental expert (discipline pressure equipment, or containers for gases or dangerous substances) showing compliance; have the compliance check renewed periodically and after important modifications.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The expert bases the report on own examinations or on relevant certificates drawn up by an expert that the operator can produce.","evidenceIds":["e2"]}],"timing":[{"text":"Before the station is put into service.","evidenceIds":["e1"]},{"text":"Renewed at least every five years.","evidenceIds":["e3"]},{"text":"After every important modification of the installations concerned.","evidenceIds":["e4"]}],"quantities":[{"text":"Five-year maximum interval between checks.","evidenceIds":["e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","What counts as an 'important modification' is not defined in the passage. Expert recognition rules are in VLAREL (not checked). A company could track these dates for its own station, but the passage does not make the station the company's responsibility unless the company is the operator.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5

- inputSha256: `cad3d0b48ce68e5bb09e85def3bf92f9fb312f785ab028b1cdd42fc8e8da3dba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (cited), flemish-vlarem-ii-1995/p-b9f61c82ddf76f187b9da439 (cited), flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (cited), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.7 (storage of flammable liquids, rubric 6.4): the operator of a class 1 installation keeps a register or alternative information carrier with at least the nature and quantities of the stored flammable liquids, kept so that the quantities present can be determined at any moment, and holds it on site for the supervisor for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2299fb3f49a03d011abafa7","versionStart":"2015-06-01","quote":"§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-572f98e7f93f53e03073c68a","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.7. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a class 1 installation storing flammable liquids.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps a register or alternative information carrier of the nature and quantities of stored flammable liquids and keeps it on site available to the supervisor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only for an installation classified in class 1.","evidenceIds":["e1"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The data must allow the quantities present to be determined at any moment; the register is held on site for at least one month.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Retention on site: at least 1 month.","evidenceIds":["e3"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-572f98e7f93f53e03073c68a, p-c2299fb3f49a03d011abafa7; context passage p-b9f61c82ddf76f187b9da439.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Whether the one-month period means the register covers at least the last month or must be kept for one month after each entry is not stated; the reading was not checked against guidance.","The text says 'een inrichting, die ingedeeld is in klasse 1' and does not say whether that is the class of the rubric 6.4 store alone (more than 5,000,000 l, which is unusual for a small construction company) or the class of the classified installation as a whole, which can be class 1 because of another rubric; this was not settled. For Flie: if a company keeps a fuel stock list in Flie it remains the company's own record; Flie must not claim it satisfies this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-8715f897616a558e7d5273fd (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§6. Gebruik
Foliebassins en mestzakken mogen niet gebruikt worden voor de opslag van mengmest afkomstig van gevogelte.
Het gebruik van mixers om de inhoud van het foliebassin te mengen, is slechts toegelaten indien de mixer voorzien is van een beschermkooi.
HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN
```

### flemish-vlarem-ii-1995 p-adee974d881f76337baa10bc (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Algemeen
Levensduur
Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor een betonnen, metalen en houten afdekking;
10 jaar voor een folieconstructie;
10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
10 jaar voor overige types afdekking.
Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten. Openingen in de afdekking moeten tot een minimum beperkt zijn.
```

### flemish-vlarem-ii-1995 p-711b080b97a75dabf60a47c5 (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. Niet-drijvende afdekkingen
Een niet-drijvende afdekking moet bestand zijn tegen het agressieve milieu onder de afdekking.
Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn en voorzien van een voldoende draagkrachtig en duurzaam deksel, dat tegen verschuiven is beveiligd. De mangaten dienen eensdeels zo dicht mogelijk te zijn aangebracht bij een plaats waar reparatiewerkzaamheden te verwachten zijn en anderdeels zo functioneel mogelijk te zijn gesitueerd, om ventilatie vóór betreding mogelijk te maken. Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen.
De ruimte boven de mengmest of de vloeibare andere meststoffen in een opslagplaats met een niet-drijvende afdekking moet in open verbinding staan met de buitenlucht, zowel op het hoogste punt van afdekking als op één of meer plaatsen langs de rand van de opslagplaats. Mangaten mogen hiervoor dienen.
```

### flemish-vlarem-ii-1995 p-3458083146227f9fa471b1ee (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§3. Drijvende afdekkingen
Bij een afdekking met polystyreenplaten of een andere uit delen bestaande drijvende afdekking moeten de afdekkende delen aaneensluitend liggen.
In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen.
Een drijvende afdekking moet bij het vullen en ledigen van de opslagplaats vrij langs de wand kunnen bewegen.
HOOFDSTUK V REGELS VAN GOED VAKMANSCHAP VOOR OPSLAG, VULLEN EN LOSSEN VAN MINERALE MESTSTOFFEN IN GESLOTEN SILO'S IN OPEN LUCHT
```

### flemish-vlarem-ii-1995 p-3f631e0c1fc312888cde6236 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§1. Constructieve vereisten
Alle silo's voor minerale meststoffen zijn vervaardigd uit metaal, beton of kunststof (al of niet met glasvezel versterkt polyester) of soortgelijke materialen.
De silo wordt geplaatst op een betonnen funderingsplaat.
De silo's zijn stevig verankerd op deze betonnen plaat.
De silo's zijn voorzien van een vulsysteem.
De silo's zijn voorzien van een ontluchtingspijp zodat bij aftappen geen onderdruk kan ontstaan.
De silo's zijn voorzien van een veilig toegangsluik of mangat dat bovenaan hermetisch kan worden afgesloten.
De silo's zijn brandveilig opgesteld.
De silo's die buiten staan zijn voorzien van een zonreflecterende laag als beschutting tegen de inwerking van de zonnestralen.
De silo's zijn voorzien van een degelijke afsluitklep:
goed bereikbaar;
gemakkelijk hanteerbaar om zonder probleem het openen en sluiten te waarborgen.
```

### flemish-vlarem-ii-1995 p-2c556eeecbebdf4e631b0135 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§5. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming moet de constructie van een foliebassin en van een mestzak zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-998c645f-8679-4893-ae9b-40f341935d1b)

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

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-998c645f-8679-4893-ae9b-40f341935d1b)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-f9ad4c0e03def92fc80a4129 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 4.1.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e40b3557afd0d58a870c6e6c (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu, en dit zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer). Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen. Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn.
```

### flemish-vlarem-ii-1995 p-db9ae63b00a7360ee7fd3eb8 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-ff39217d0905ae791997a65a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
SG | 700 | 700
g) | primers | WG | 50 | 30
SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
SG | 500 | 200
```

### flemish-vlarem-ii-1995 p-33cbefc39387747fd40c7c27 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
washprimers | 780
d) | aflakken | alle types | 420
e) | apeciale aflakken | alle types | 840
(*) Met uitzondering van subcategorie a) moet het watergehalte van het gebruiksklare product buiten beschouwing worden gelaten.
noot C:
(niet opgenomen: grafiek)
BIJLAGE 1.1.2. (vanaf 2026-11-03)
...
BIJLAGE 3.3. (vanaf 2026-11-03)
BIJLAGE 3.3. - Criteria voor de bepaling van de beste beschikbare technieken
Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen; 3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval; 4° | vergelijkbare processen, apparaten of exploitatiemethoden die met succes op industriële schaal zijn beproefd; 5° | de vooruitgang van de techniek en de ontwikkeling, met inbegrip van digitale hulpmiddelen, van de wetenschappelijke kennis; 6° | de aard, de effecten en de omvang van de emissies in kwestie; 7° | de data van ingebruikneming van de nieuwe of bestaande installaties of inrichtingen; 8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie; 10° | de noodzaak de gevolgen van de emissies en de risico's voor het milieu, met inbegrip van de biodiversiteit, te voorkomen of tot een minimum te beperken; 11° | de noodzaak om ongevallen te voorkomen en de gevolgen daarvan voor het milieu en de menselijke gezondheid te beperken; 12° | informatie die gepubliceerd is door publiekrechtelijke internationale organisaties.
BIJLAGE 5.3.2. 4 (vanaf 2026-11-03)
4. Chloor (fabricatie van, door elektrolyse, door het kwik- of het diafragmaprocedé, met inbegrip van de voorbereiding en de zuivering van de pekel voor de fabricatie van chloor) (inrichtingen, vermeld in rubriek 7.11 van de indelingslijst): a) lozing in oppervlaktewater:
```

### flemish-vlarem-ii-1995 p-16cd58c776c10ba4dccb326a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 150,0 | mg/l
bezinkbare stoffen | 0,5 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 3,0 | mg/l
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
BZV | 25,0 | mg O2/l
vrije chloor | 1,0 | mg/l
AOX | 2,0 | mg Cl/l
hexachloorbenzeen (HCB):
maandgemiddelde | 1,5 | mg/l
daggemiddelde | 3,0 | mg/l
kwik
- in de pekelstroom:
- totaal kwik als daggemiddelde | 0,50 | g/ton geïnstalleerde Cl-productiecapaciteit
- in het totaal afvalwater
- bestaande bedrijven:
- maandgemiddelde | 0,05 | mg/l
- daggemiddelde | 0,20 | mg/l
```

### flemish-vlarem-ii-1995 p-fd25ec58702a07f81cbcd5ef (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 2.15.0.1. (vanaf 2013-09-20)
Overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) wordt de Europese Commissie door de bevoegde overheidsorganen, ieder voor wat hun bevoegdheid betreft, via de geëigende kanalen op de hoogte gebracht over de gevraagde informatie conform artikel 72 van deze richtlijn, met behoud van de toepassing van hoofdstuk 2.11.
```

### flemish-vlarem-ii-1995 p-f4aec2381511715f1ff53368 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.2. (vanaf 2013-09-20)
Met behoud van de toepassing van artikel 4.1.2.1. treft de exploitant als normaal zorgvuldig persoon alle nodige maatregelen om de buurt niet te hinderen door geur, rook, stof, geluid, trillingen, niet-ioniserende stralingen, licht en dergelijke meer.
```

### flemish-vlarem-ii-1995 p-7e631734c5de845c07153c18 (cited by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.3. (vanaf 2013-09-20)
Bij hinder moet de exploitant onmiddellijk de nodige maatregelen treffen om die toestand te verhelpen.
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-9f2bf62c-de9b-4ac3-9cab-ac167b283eb8)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-eb88769fff4a1e5d194881d9 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-1d4e18456919c84f890816a4 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 1. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en behalve in het geval dat in de inrichting uitsluitend afvalstoffen afkomstig van de eigen bedrijfsactiviteiten worden verwerkt, wordt bij de ingang van de inrichting een uithangbord van minstens 1 m² grootte aangebracht waarop duidelijk leesbaar volgende vermeldingen voorkomen:
1° de aard van de inrichting;
2° de naam, het adres en het telefoonnummer van de exploitant;
3° de vervaldatum van de vergunning: "vergund tot ...";
4° de normale openingsuren;
5° het adres en het telefoonnummer van de toezichthoudende overheid;
6° bij brand of onheil: telefoonnummer brandweer.
```

### flemish-vlarem-ii-1995 p-1cda99383119161eb8159d99 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 2. De inrichting dient ontoegankelijk te zijn voor onbevoegden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt de inrichting omheind met een stevige en voldoende ongeveer twee meter hoge afsluiting. Alle toegangswegen tot de inrichting worden met een poort afgesloten. De in- en uitrit voor vrachtwagens is voldoende breed om geen gevaarlijke verkeerssituaties te creëren noch op het terrein, noch op de openbare weg. De poorten worden enkel open gehouden onder toezicht van de exploitant of zijn bevoegde afgevaardigde. Buiten de normale openingsuren worden de poorten op slot gehouden.
```

### flemish-vlarem-ii-1995 p-36fccfbded8b75a318dcee6c (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 3. Voldoende parkeerruimte voor voertuigen wordt aangelegd.
```

### flemish-vlarem-ii-1995 p-29eaa3b43345d0b0294f3119 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 4. De breedte, de stabiliteit en het onderhoud van de wegenis is zodanig dat een veilig verkeer wordt gewaarborgd bij alle weersomstandigheden.
```

### flemish-vlarem-ii-1995 p-71a92fa3d8172b7163529041 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 5. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt langsheen de randen van de inrichting een groenscherm van minstens 5m breedte aangelegd. Het groenscherm bestaat uit streekeigen laag- en hoogstammige dichtgroeiende gewassen. De exploitant neemt de nodige maatregelen om zo snel mogelijk een efficiënt groenscherm te bekomen. -Voor nieuwe inrichtingen wordt het groenscherm aangeplant zodra de bouwwerken dat toelaten en het plantseizoen is aangebroken. Indien geen bouwwerken worden uitgevoerd , wordt het groenscherm aangeplant in het eerste plantseizoen dat bij de aanvang van de uitbating aansluit.
```

### flemish-vlarem-ii-1995 p-01d658f061977259ea56b412 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-9f96830e-4058-4c61-adb4-f1f971ec429d)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-9fdbc1e4-c8e1-4a7a-938d-db983321bffa, lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-bfe8dc70fffdc298a6196367 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.1.9. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ffea21c4d6ecc23a912af8b6 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§1. Het attest, vermeld in artikel 5.17.3.1.8, bevat:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat:
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van deze afdeling , aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort: of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in deze afdeling.
```

### flemish-vlarem-ii-1995 p-a9d58308e31938b5d26883c2 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§2. De exploitant houdt elk door deze afdeling voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-a42832eb7d0ba2c6af4cd9d1 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§3. Als volgens deze afdeling onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist zijn, mogen de desbetreffende installaties slechts in gebruik genomen of verder worden gebruikt indien uit het attest blijkt dat de goede en veilige werking van de installatie is gewaarborgd of indien, wanneer tekorten werden vastgesteld, de nodige maatregelen worden getroffen om de vastgestelde tekorten binnen de in het attest vastgestelde termijn te verhelpen en de in het attest vastgestelde nodige voorzorgsmaatregelen zijn getroffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen.
```

### flemish-vlarem-ii-1995 p-9e2521cb198e07ef999e8b63 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens deze afdeling aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-b8685eeb55de17fb2d2ed40d (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.7. (vanaf 2015-06-01)
...
```

### flemish-vlarem-ii-1995 p-5bc4d086a961c963c02852d6 (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.1.9. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-ae73106a0ead3f8fcaf584de (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 1. Het attest, vermeld in artikel 5.16.1.8, bevat :
1° de gedetailleerde opgave van de gedane controles en beproevingen, die de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen zelf heeft uitgevoerd alsmede van de hierbij gedane relevante vaststellingen;
2° in het geval hij beslist heeft een drukweerstandsproef uit te voeren, de motivatie van deze beslissing;
3° het ondubbelzinnige besluit dat :
a) de installatie wel of niet voldoet aan de sectorale voorwaarden van hoofdstuk 5.16 van titel II van het Vlarem, aan de bijzondere vergunningsvoorwaarden alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen;
b) de goede werking van de installatie wel of niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
4° bij een tekort : of de installatie al dan niet in werking mag gesteld werden en zo ja binnen welke termijn deze tekorten moeten verholpen worden en welke voorzorgsmaatregelen de exploitant dient te treffen om ondertussen een aanvaardbaar veiligheidspeil te waarborgen;
5° bij het ontbreken van een gebruiksaanwijzing, een opsomming van de vereiste veiligheidsvoorzieningen en onderhoudshandelingen;
6° de termijn waarbinnen de inrichting aan een nieuw onderzoek moet onderworpen worden om in dienst te mogen blijven met in acht name van de maximumtermijnen vastgesteld in dit hoofdstuk.
```

### flemish-vlarem-ii-1995 p-bf9610b2484b7f64d96050c4 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 2. De exploitant houdt elk door dit hoofdstuk voorgeschreven attest van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen ter inzage van de toezichthouders en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-012134435d7e24cba1f99a22 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 4. Voor elke herstelling, het aanbrengen van iedere wijziging aan het reservoir en het lassen van bijhorigheden op een gasreservoir, die volgens dit hoofdstuk aan onderzoeken door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen is onderworpen, is de voorafgaande schriftelijke toestemming vereist van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Deze milieudeskundige deelt de veiligheidsmaatregelen, die vereist zijn bij deze handelingen, schriftelijk aan de exploitant mee.
```

### flemish-vlarem-ii-1995 p-35c8dbd653b321e47cb0392e (cited by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
§ 5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, moet het door dit hoofdstuk voorgeschreven onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal zijn uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen : met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in dit hoofdstuk vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-54d653da8be10204fbb416a2 (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.16.2.1.2. (vanaf 2014-10-04)
Dampen, nevels en afgassen, met uitzondering van zuurstofgas, worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (context by lk-9ffc0684-fd0c-4a10-bae5-292064a064e5)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-a259ad0f5685d821a2f4d40b (cited by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.5.4.3. (vanaf 2016-09-05)
Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :
- zijn erkenningsnummer;
- de datum van de plaatsing van de opslaginstallatie;
- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-9817acd3612c8f5e50231748 (context by lk-a4721de7-c408-44a5-b7f1-ba6fb2b17a07)

```text
ART. 6.8.0. (vanaf 2016-09-05)
...
```

### flemish-vlarem-ii-1995 p-3074215f617b90ae0bdd7641 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.9. (vanaf 2019-10-01)
Controles
```

### flemish-vlarem-ii-1995 p-e189e1e9e5f391b78cd6a01d (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 1. Het bevoorradingsstation mag niet in dienst genomen worden alvorens de exploitant in het bezit is van een verslag afgele­verd door een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat het bevoorradingsstation vol­doet aan de voor­schriften van dit reglement. De er­kende milieudes­kundige stelt dit verslag op aan de hand van onderzoe­kin­gen die hij zelf uitvoert of aan de hand van relevante, door een deskundi­ge opge­stelde attes­ten, die de exploi­tant kan voorleg­gen.
```

### flemish-vlarem-ii-1995 p-89f7035e1410b6e3a3ecc445 (cited by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
§ 2. De controle op de naleving van onderhavige voor­schriften door een erkend milieudeskundige wordt tenminste vijfjaarlijks her­nieuwd. Er dient eveneens een controle plaats te vinden na elke be­langrijke wijzi­ging van de betrokken installa­ties.
```

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-a4b54a91-956c-4319-a413-b105d73b75c4)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b9f61c82ddf76f187b9da439 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

