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
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-5e88b252-3e1f-437a-9957-8d23cd37c313

- inputSha256: `48c52b1b407755a120942928ec49d146493e99ffed414421dbda47c4303bf377`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6062f4fe35b8a4bbcd18f141 (context), flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (cited), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e88b252-3e1f-437a-9957-8d23cd37c313","kind":"deadline","title":"VLAREM II art. 4.1.6.3 (version from 23 February 2017): without prejudice to other rules and conditions, installations or parts that the operator has definitively taken out of service must, within 36 months of being taken out of use, be adapted so that environmental damage or nuisance is excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation who definitively takes installations or parts out of service.","evidenceIds":["e2","e3"]},"action":{"text":"Adapts the decommissioned installations or parts so that environmental damage or nuisance is excluded.","evidenceIds":["e2"]},"conditions":[{"text":"Other legal provisions, VLAREM II conditions and special permit conditions apply without prejudice (for example specific rules for tanks taken out of use).","evidenceIds":["e1"]}],"timing":[{"text":"Within 36 months after the installation or part is taken out of use.","evidenceIds":["e2"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-8fd9bf1f5938e6455e0a5c59; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.3 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.3 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.3 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.3 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 201 (p-766450e24a151cd65042b7d8) only replaces 'milieuvergunningsvoorwaarden' by 'bijzondere milieuvoorwaarden'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Sector rules of the same decree set more specific duties, for example for tanks: arts. 5.6.1.2.13, § 3 and 5.6.1.3.19, § 3 (flammable-liquid tanks, underground and above-ground) and arts. 5.17.4.2.13, § 3 and 5.17.4.3.21, § 3 (dangerous-liquid tanks), all in their versions from 1 January 2025 (p-3d65297ed886fe814c21c2b9, p-c277a5d3b6437fbc31e032ca, p-31b3bc72f222f22882ba606f, p-03e73f6c3f5f174fa8148992), require a definitively decommissioned tank to be emptied, cleaned and removed within 36 months, with the alternative and the expert's or recognised fuel-oil technician's certificate those paragraphs set; they were read for this example and are not claimed here.","For Flie: if the office records that a yard installation (for example a fuel tank) is taken out of service, Flie could show the 36-month date as an office reminder, labelled as the office's own unvalidated reading.","LR5 improvement 2026-12-23: the sector-rule limitation now names the 36-month tank decommissioning rules of arts. 5.6.1.2.13, 5.6.1.3.19, 5.17.4.2.13 and 5.17.4.3.21, § 3 as examples, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a

- inputSha256: `1735b23ad882abe114f8b5f18a51bb0ff23484ecb7161040629fc28cc62a6969`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (context), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (context), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph 6° and second and third subparagraphs (storage of flammable liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispensing filling zones lie on the installation's own site, are load-bearing and liquid-resistant, with a fixed liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight filling zones at the dispenser and collection of spilled liquids; the permit may allow equivalent measures, and 6° does not apply to storage solely for heating buildings or to class 3 storage of flammable liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;\nf) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;\nd) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"}],"actor":{"text":"Operator of a classified storage of flammable liquids with tanker filling or a dispensing installation.","evidenceIds":["e1","e2"]},"action":{"text":"Places the tanker standing place, filling and emptying points and dispenser filling zones on the site, load-bearing and resistant, and equips them to collect and remove leaked liquids and limit fire spread.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"Points c) and d): where the filling and emptying points of the fixed tanks lie outside the bund and outside the fixed liquid-tight zone, the zone around them has a fixed liquid-tight provision, and any pipe couplings between the tanker and those points outside the bund and the zone have a liquid-tight provision.","evidenceIds":["e13"]},{"text":"Point g): the operator determines the capacity and layout of the collection system according to the properties of the stored products and the manner and frequency of loading, and takes the necessary additional measures to protect people and the environment, taking account of annex 5.17.7.","evidenceIds":["e14"]}],"exceptions":[{"text":"The environmental permit may allow equivalent provisions or measures.","evidenceIds":["e5"]},{"text":"Point 6° does not apply to storage solely for heating buildings or to storage of flammable liquids classified in class 3.","evidenceIds":["e5"]},{"text":"Tanks newly classified from 1 June 2015: for underground (art. 5.6.1.2.12, § 1, version from 1 January 2025) and above-ground (art. 5.6.1.3.18, § 1, version from 23 February 2017) tanks holding flammable liquids that were not classified before 1 June 2015 and are classified in rubric 6.4 from that date, the section's provisions on the construction and installation of the tanks, the associated pipes, the filling point and the filling place ('de vulplaats'; above-ground also the bund) do not apply. Whether the standing place and zones of 6° are 'de vulplaats' in that sense is not settled by the text and is not concluded here.","evidenceIds":["e7","e9"]},{"text":"When such a tank is replaced, the new tank meets all rules of the section except the distance and prohibition rules and the separation distances (art. 5.6.1.2.12, § 4; art. 5.6.1.3.18, § 2).","evidenceIds":["e8","e10"]},{"text":"Existing tanks (as defined in arts. 5.6.1.2.11, § 1 and 5.6.1.3.17, § 1): the distance and prohibition rules and the section's provisions on the construction and installation of the tanks, the associated pipes and the filling point do not apply (art. 5.6.1.2.11, § 2; art. 5.6.1.3.17, § 2). Whether this reaches the filling-place equipment of 6° is an unresolved interpretation; the filling place itself is not named there.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 January 2025; for tanks newly classified from 1 June 2015 and for existing tanks see the exceptions.","evidenceIds":["e1"]}],"quantities":[{"text":"Fixed liquid-tight zone of at least 8 m² above which the tanker pumps and connections must be, when filling fixed tanks.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); art. 5.6.1.1.10 is shown in its version 'vanaf 2025-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of art. 5.6.1.1.10 and of arts. 5.6.1.2.11 and 5.6.1.2.12 (from 1 January 2025), 5.6.1.3.17 (from 1 October 2019) and 5.6.1.3.18 (from 23 February 2017), word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read.","Section 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, older version, read as context); whether a contractor's diesel tank at a depot is classified, and in which class, depends on VLAREM I thresholds not checked here.","Points b) to g) of 6° are now stated (b), e) and f) in the action and quotations, c), d) and g) as conditions); point a) gives the 8 m² zone.","Transitional rules read in section 5.6.1: arts. 5.6.1.2.11 and 5.6.1.3.17 (existing tanks) and arts. 5.6.1.2.12 and 5.6.1.3.18 (tanks newly classified from 1 June 2015; their §§ 6 and 7 extend the same transitional rules, for stricter conditions, to tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3). Art. 3.2.3.3 (version from 5 September 2016, read) applied art. 5.6.1.1.10 to existing storage from 1 June 2018 under the earlier CLP adaptation; it is historical context, not stated as a current exception.","LR5 improvement 2026-12-23: the 'no transition found' timing note is replaced by the transitional exemptions of arts. 5.6.1.2.12, § 1 and 5.6.1.3.18, § 1 (tanks newly classified from 1 June 2015: filling place and filling point rules do not apply; replacement tanks must comply) and the existing-tank rule of arts. 5.6.1.2.11, § 2 and 5.6.1.3.17, § 2 (filling point), with their reach over 6° stated as unresolved; points c), d) and g) added; force updated to the 13 December 2026 Codex copy, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58

- inputSha256: `eb36c3a0ee97a8c5afccbf1977e373c8d7446f19d3ddfedd36c72331f4a78f79`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context), flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (cited), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58","kind":"obligation","title":"VLAREM II art. 4.1.5.3 (version from 20 September 2013), failure of treatment equipment or exceeded standards: if an installation's treatment equipment fails through a malfunction or any other cause, or emission or immission standards are exceeded for any other reason, the operator informs the supervisor (toezichthouder, defined in art. 1.1.2) without delay; the same duty is set at decree level by DABM art. 3.7.1 § 3 (lk-badedae7-b018-4624-a48a-2e3dcc9012b4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-807c9b4f2b37d04fbf5e4f9e","versionStart":"2013-09-20","quote":"Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"\"toezichthouder\" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;"}],"actor":{"text":"The operator of a classified installation in Flanders.","evidenceIds":["e1"]},"action":{"text":"Informs the supervising authority (toezichthouder).","evidenceIds":["e1"]},"conditions":[{"text":"Treatment equipment fails for any reason, or emission or immission standards are exceeded for any other reason.","evidenceIds":["e1"]},{"text":"The supervising authority (toezichthouder) is the person appointed as supervisor under title XVI of the decree of 5 April 1995 on general provisions of environmental policy (DABM) (art. 1.1.2).","evidenceIds":["e2"]}],"timing":[{"text":"Without delay (onverwijld).","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-807c9b4f2b37d04fbf5e4f9e.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.5.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","'Toezichthouder' is defined in art. 1.1.2 by reference to title XVI of the DABM (now cited as a condition); who is appointed, and how to reach them, is set under the DABM and its implementing decree, not read. Sectoral chapters may set their own reporting rules (for example art. 5.2.3bis.4.12 for biomass incineration in this batch).","For Flie: example, an oil separator or a settling tank at a depot or wash bay that fails; Flie could hold a contact and a 'reported at' time in an incident record but must not send the report.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Parallel decree-level rule: DABM art. 3.7.1 § 3 (version from 23 February 2017) sets the same duty for installations and activities and is stated in lk-badedae7-b018-4624-a48a-2e3dcc9012b4; that record is the one to use for the duty itself. This record holds only the VLAREM II provision, which repeats it almost word for word ('toezichthouder' instead of 'bevoegde toezichthouder', 'inrichting' without 'of activiteit'), and the art. 1.1.2 definition of 'toezichthouder'. The two provisions can be amended separately; neither text says which prevails, and no conflict between them was found.","LR5 improvement 2026-12-23: title and limitation now name the decree-level duplicate lk-badedae7 (DABM art. 3.7.1 § 3) as the record to use for the duty and narrow this record to the VLAREM II provision and the 'toezichthouder' definition; a merge was not made because lk-badedae7 is outside this package, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502

- inputSha256: `559c3fcfd1ecb6b96c407cf0205b5c312e1cf23e613681deb6cc4c6ee9d5c0e1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4df04e4cd69152610309d09e (cited), flemish-vlarem-ii-1995/p-38a324f8aa802bc1163b60f1 (cited), flemish-vlarem-ii-1995/p-7058f639a69dc8efcec5e4f7 (cited), flemish-vlarem-ii-1995/p-feecf6cd7d4c7a614dffcf97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (cited), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-1af4b221f689e8b9c6dcb498 (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502","kind":"obligation","title":"Flemish VLAREM II arts. 5.2.1.1 and 5.2.1.3 (installations for the processing of waste, rubric 2): the operator has at the start of activities a work plan, by type of installation, covering operation, the organisation of waste supply, processing and removal, a plan of the storage and treatment areas, processing when the installation is out of service, the drainage plan and the measures to deal with malfunctions or undesired side effects and to prevent nuisance; the work plan must bear the approval of the supervising authority, which follows it up; the conditions on acceptance of waste, the work plan and facilities do not apply to storage of waste, pending its regular removal, in the installation where it is produced; the general section does not apply to rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;\n2° de organisatie van de aanvoer van de afvalstoffen;\n3° de organisatie van de verwerking van de aangevoerde afvalstoffen;\n4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.\n5° de organisatie van de afvoer van de afvalstoffen;\n6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;\n7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;\n8° de maatregelen voor het opvangen van storingen of ongewenste neveneffecten en het voorkomen van hinder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7058f639a69dc8efcec5e4f7","versionStart":"2013-09-20","quote":"§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df04e4cd69152610309d09e","versionStart":"2013-09-20","quote":"ART. 5.2.1.3. (vanaf 2013-09-20)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-d962927103e28698ba772ae8","versionId":"1553161","versionStart":"2026-11-03","quote":"2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:\n2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A\n2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f3a8665f4e0fdefa9d18311","versionStart":"2014-10-04","quote":"§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net)."}],"actor":{"text":"The operator of a waste processing installation classified under rubric 2.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"Has a work plan from the start of activities, containing according to the type of installation the eight elements of art. 5.2.1.3, § 1 (operating manual; organisation of supply, processing and removal of waste; plan of the storage and treatment area; processing when the installation is out of service; drainage plan; measures to deal with malfunctions or undesired side effects and to prevent nuisance), and obtains the supervising authority's approval of it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations under rubric 2 of the classification list; the work plan content depends on the type of installation.","evidenceIds":["e1","e4"]},{"text":"The excluded rubrics are: 2.2.2 h), waste from one specific construction and demolition site or road works, at least 50 % reused after treatment at the place where it arose, the installation operating at most one year and within 1,000 m of the road works or on the site parcel or an adjoining parcel (class 3); and 2.3.2 f) and 2.3.3 b), residual liquids from filling and cleaning pesticide application equipment.","evidenceIds":["e9","e10","e11"]},{"text":"The chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees (art. 5.2.1.1, § 2).","evidenceIds":["e13"]},{"text":"The general operating conditions are supplemented, according to the type of installation, by sections 5.2.2 (storage and treatment), 5.2.3 (incineration), 5.2.4 (landfills) and 5.2.5 (mono-landfills for dredging spoil) (art. 5.2.1.1, § 4).","evidenceIds":["e14"]},{"text":"Context: rubric 2.2.2 a) (inert waste) is class 2 up to 1,000 m³ storage capacity and class 1 above; it is quoted only to show how rubric 2 classes installations, not as part of the work-plan rule.","evidenceIds":["e12"]}],"exceptions":[{"text":"The acceptance, work-plan and facility conditions do not apply to storage of waste, pending its regular removal, in the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"The general section 5.2.1 does not apply to installations under rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b).","evidenceIds":["e6"]}],"timing":[{"text":"The work plan must exist at the start of activities.","evidenceIds":["e1"]}],"limitations":["Research package rq-be9938c633aacf797b491b4f53749297 (art. 5.2.1.3) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (art. 5.2.1.1) (flemish-vlarem-ii-1995). Assigned passages p-4df04e4cd69152610309d09e, p-7058f639a69dc8efcec5e4f7, p-35ade0d11276f3da02893ce9, p-5df3a91da09e0d979d427f31; context passages p-38a324f8aa802bc1163b60f1, p-577faf214a349a9bf2fde6ea, p-516a3862efc1c268a557b9e6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.2.1.1 (version from 4 October 2014) and art. 5.2.1.3 (version from 20 September 2013) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Related records: art. 5.2.1.8 (notice before the start of operation, insurance, permits and register at the installation) is stated in lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967, lk-1092ff93-de3f-4628-9dae-57cba45d6352, lk-061d26a7-f566-4256-8da1-4f08c1e81c6a, lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a and lk-6920ef08-db52-4e52-8b30-ff63560f004e, successors of the split record lk-120df18c-37da-4568-8a69-ca33f7962ca9.","Phase-2 follow-up: rubric 2 (annex 1, Codex article versions 1553161 and 1553162 from 3 November 2026, no later or announced version on 9 December 2026) is now quoted for the excluded sub-rubrics and for inert waste. The general exceptions in the rubric 2 heading (storage at the place of production, including the company seat for producers working at external locations) are proposed in lk-d6c12e1c-9674-46c8-829e-599379e9cec3. Specific sub-sections may restrict the work plan content (see lk-7016b71a-2f4a-42a2-af92-000000000039). Whether a particular crusher or sorting installation is classified is not concluded.","For Flie: the § 3 exclusion means a contractor's own temporary waste storage at the place where the waste arises, pending regular removal, is outside these conditions; a company that runs a classified crushing or sorting installation keeps its approved work plan as its own document, and Flie may hold it as a permit attachment (ADR 0036).","LR5 improvement 2026-12-23: art. 5.2.1.3, § 1, 8° (measures to deal with malfunctions or undesired side effects and to prevent nuisance) added to the title, quotation e2 and action; art. 5.2.1.1, §§ 2 and 4 added as conditions; the rubric 2.2.2 a) classes moved from quantities to context; cross-reference to the split record lk-120df18c replaced by its successors, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-76bd7e3a-4248-47d2-8ec3-4581a917598c

- inputSha256: `b60fa799e1d319ba9a7b79e6ffc4538b725ad3bedaa9e3bd1a575eb2390fe5f7`
- dependencyDigests: `{}`
- passages: flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-aab14f4acf0f5304824a15c7 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-f9cefbd18e93a914646d70d0 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-7ae35afb6a4c23ccab2f15de (context), flemish-unnavigable-watercourses-act-1967-12-28/p-3b5b94350d786823fee390cb (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-f74188696ddc3e9eb3beb0f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76bd7e3a-4248-47d2-8ec3-4581a917598c","kind":"obligation","title":"Law of 28 December 1967 on unnavigable watercourses, art. 12 (Codex Vlaanderen version from 20 July 2024): persons other than the competent water manager may carry out improvement works (inrichtingswerken) or other works on, over or under an unnavigable watercourse only after obtaining an authorisation (machtiging) of the competent water manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen."},{"id":"e5","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;"},{"id":"e6","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt."},{"id":"e7","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:"},{"id":"e8","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid."},{"id":"e9","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid."},{"id":"e10","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e11","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid."},{"id":"e12","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;"},{"id":"e13","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder."},{"id":"e14","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"1° de provincie;\n2° de gemeente, polder of watering;\n3° het betrokken publiek;"}],"actor":{"text":"Anyone other than the competent water manager who carries out works on, over or under an unnavigable watercourse, for example a construction company working on a bank, culvert or crossing.","evidenceIds":["e1"]},"action":{"text":"Must obtain an authorisation of the competent water manager before carrying out the works; the water manager supervises the execution against the authorisation and permits.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The works are improvement works (works to construct or change the bed, bank, course, or water-retaining and water-control structures on or along the watercourse) or other works on, over or under the watercourse.","evidenceIds":["e1","e5"]},{"text":"An unnavigable watercourse is a river or brook not classified as navigable, downstream of the point where its catchment area is at least 100 hectares (plus watercourses classified under arts. 4 and 4bis).","evidenceIds":["e6","e12"]},{"text":"The works must not hinder the approved river basin management plans and must be compatible with the objectives of art. 1.2.2 of the Integrated Water Policy Decree; the authorisation may impose conditions to bring the works in line with those requirements.","evidenceIds":["e2","e10"]}],"exceptions":[{"text":"A favourable advice of the competent water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as authorisation, provided any conditions of that advice are imposed in the permit; where the authorisation is integrated in the environmental permit for urban-development acts, the appeal to the Flemish Government under art. 19 lapses. The deemed authorisation through a favourable advice does not affect art. 9, § 2, or the precarious right of use of the water manager's domain (art. 12, § 1, fourth subparagraph).","evidenceIds":["e3","e9","e13"]}],"timing":[{"text":"The applicant for the authorisation may appeal to the Flemish Government within sixty days from the third day after the decision was sent or otherwise came to their knowledge; the province, the municipality, polder or watering and the public concerned may also appeal (art. 19).","evidenceIds":["e7","e8","e11","e14"]}],"quantities":[{"text":"Catchment area of at least 100 hectares for a watercourse to be unnavigable in the sense of the law; appeal within sixty days.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the law of 28 December 1967 on unnavigable watercourses (flemish-unnavigable-watercourses-act-1967-12-28, SHA-256 8fe7bd30…); art. 12 is quoted in its version from 20 July 2024, art. 1 from 26 September 2022 and art. 19 from 15 June 2024. Later amendments were not checked.","Art. 14 of the law, which art. 35, § 9 of the Environmental Permit Government Decree still names together with art. 12, is shown without text in the version from 29 June 2019, and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; see the art. 35, § 9 proposition (lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d).","Who is the competent water manager of a given watercourse (Flemish Environment Agency, province, municipality, polder or watering), the classification of the watercourse and the separate authorisation for public ditches under art. 23ter, § 2 were not worked out here. Navigable waterways and the ban on works in the five-metre strip under other rules are outside this proposition.","For Flie: whether a job needs this authorisation depends on facts Flie cannot verify. Flie may at most record the company's own note that an authorisation or integrated advice exists for a site, as unvalidated office data.","LR5 improvement 2026-12-23: added the reservation of art. 12, § 1, fourth subparagraph (e13), which the Opus reviews of packages lp-76ebe38e3b498343bdcee9c0 and lp-6a98f951f92a63f3366e6dcf found missing, and the other appellants of art. 19 (e14). What art. 9, § 2 provides was not read. The art. 19 appeal stays in this record as the remedy against the authorisation decision; a separate record for it was not made.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-877bd244-2801-473f-9ea2-90a3044c44db

- inputSha256: `cf5efc11ee6072c716a544c10eedcac4aacb80017853c35fab9a44a46ff90b5c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (context), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (cited), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (cited), flemish-vlarem-ii-1995/p-13fec7f716bb24aa71f305ab (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context), flemish-vlarem-ii-1995/p-d088c7e86d113785730a343c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-877bd244-2801-473f-9ea2-90a3044c44db","kind":"definition","title":"VLAREM II annex 4.4.7.1 (version from 1 October 2019), used by art. 4.4.7.2.1: dust-sensitivity categories for sand and other bulk materials","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47a5a6205711e214ab9e730b","versionStart":"2019-10-01","quote":"5. ingedeeld op basis van meting met Lundgrenmethode"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aae6ff484820d53a326d2261","versionStart":"2019-10-01","quote":"Zand | fijn zand | SC2\n| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"}],"actor":{"text":"Operators handling or storing dust-sensitive bulk materials subject to article 4.4.7.2.1.","evidenceIds":["e1"]},"action":{"text":"Annex 4.4.7.1 assigns each listed product a dust-sensitivity category (SC1, SC2, SC3) used by article 4.4.7.2.1; for example fine sand and coarse sand (including concrete, masonry and filter sand for the concrete-mortar and concrete-products industry) are SC2, play sand (coarse sand, 2.5% moisture) and silver sand at 2.0% moisture are SC2 and silver sand at 3.8% moisture is SC3.","evidenceIds":["e1","e11","e2","e3","e4"]},"conditions":[{"text":"Art. 4.4.7.2.1 classes dusty substances through annex 4.4.7.1 into SC1 (dust-sensitive, not wettable), SC2 (dust-sensitive, wettable) and SC3 (hardly dust-sensitive).","evidenceIds":["e6","e7"]},{"text":"The category of some products depends on the stated moisture content.","evidenceIds":["e3","e4"]},{"text":"Rows marked with footnote 5 were classified on the basis of a measurement with the Lundgren method.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Art. 4.4.7.2.1 (stated as its own rule in lk-ed48f3df-2489-4fbc-9cb6-2043bab37615): from 1 January 2014 the operator itself determines the category, by comparison with the annex or a specific test, in two cases only: (1°) a listed substance whose physico-chemical properties during its whole stay on the site are constantly ('voortdurend') such that it belongs in another category, the operator keeping the category and its reasons available to the supervising authority; (2°) a substance not listed, for which the operator records the category and its reasons and keeps them available to the supervisor. On the wording, a merely temporary difference in properties is not enough to depart from the annex category of a listed substance.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Silver sand: SC2 at 2.0% moisture, SC3 at 3.8% moisture.","evidenceIds":["e3","e4"]}],"limitations":["Only the heading and the final table rows (sand types to sulphur, and the footnotes) are in this package; the rows for cement, gravel, clay, rubble (puin), masonry rubble and recycled granulates are in neighbouring passages outside this batch and may be covered by another batch.","Art. 4.4.7.2.1 (version from 1 October 2019) is now read for what the categories mean; the measures attached to each category (arts. 4.4.7.2.2 and following) and which installations section 4.4.7 covers were not read, so the category alone does not establish which measures apply on a building site. The register entry is the environmental permit conditions (REG-21d350fa).","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.4.7.2.1 and annex 4.4.7.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","The operator's duties under art. 4.4.7.2.1 (recording the category before goods are received and taking measures when received goods turn out to belong to another category) are not repeated here; see lk-ed48f3df-2489-4fbc-9cb6-2043bab37615.","LR5 improvement 2026-12-23: the operator's own classification is narrowed to the two cases of art. 4.4.7.2.1, 1° and 2°, now quoted (e9, e10), with the 'voortdurend' condition for listed substances and a cross-reference to lk-ed48f3df; fine and coarse sand rows added (e11), after an initial review by GPT (chatgpt-p1020-20261214-2105) and two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7

- inputSha256: `572275114ca4caf7311220876755bd6a79a9b853c0d348bc4d1bb0f3c05f290b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-afcaf3bf92bf3bfb83e0bbef (context), flemish-vlarem-ii-1995/p-36009889948c072c96281874 (cited), flemish-vlarem-ii-1995/p-1ceb0f7949bf00cb15f622ca (cited), flemish-vlarem-ii-1995/p-da0278e595518f6e219a7467 (cited), flemish-vlarem-ii-1995/p-27f82285e1fd336095734bd5 (context), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (cited), flemish-vlarem-ii-1995/p-8841802ee237c48a06bbc856 (context), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (context), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (cited), flemish-vlarem-ii-1995/p-1ed75e5ee943caa77491675e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7","kind":"obligation","title":"VLAREM II annex 5.17.6 (pits for underground tanks): a pit (groeve) may be built of reinforced concrete, fibre concrete, sprayed concrete, brick masonry or concrete-block masonry, designed for earth and groundwater pressure, the tank load and roof loads under the applicable standards, made watertight and liquid-tight, and built according to the annex or an equivalent code of good practice accepted by an environmental expert in the discipline of containers for gases or hazardous substances or a competent expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36009889948c072c96281874","versionStart":"2017-02-23","quote":"BIJLAGE 5.17.6. (vanaf 2017-02-23)\n1. MATERIALEN\nDe volgende materialen mogen voor de bouw van een groeve worden aangewend:\n- gewapend beton;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"- vezelbeton;\n- spuitbeton;\n- metselwerk in baksteen;\n- metselwerk in betonblokken.\n2. STABILITEIT\nBij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:\n- de optredende gronddrukken en grondwaterdrukken;\n- de lastverdeling van de tank op de groeve;\n- de daklasten"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"3. WATERDICHTHEID VAN DE GROEVE"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da0278e595518f6e219a7467","versionStart":"2017-02-23","quote":"De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ceb0f7949bf00cb15f622ca","versionStart":"2017-02-23","quote":"De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4875976d2ba53a0357235c5","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffcd7dc2ffd53049c7630b34","versionStart":"2025-01-01","quote":"§3. De groeve wordt gebouwd volgens bijlage 5.17.6."}],"actor":{"text":"Whoever builds a pit for an underground tank under art. 5.6.1.2.5, § 3 (flammable liquids) or art. 5.17.4.2.5, § 3 (hazardous products); the annex itself names no actor.","evidenceIds":["e1","e4","e9","e10"]},"action":{"text":"Build the pit according to annex 5.17.6 or an equivalent accepted code of good practice.","evidenceIds":["e4"]},"conditions":[{"text":"Permitted materials: reinforced concrete, fibre concrete, sprayed concrete, brick masonry, concrete-block masonry.","evidenceIds":["e1","e2"]},{"text":"The design accounts for earth and groundwater pressures, the tank load on the pit and roof loads; calculation and sizing follow the applicable standards.","evidenceIds":["e2","e8"]},{"text":"Watertightness can be ensured under the rules of the named technical specifications for private building works (section 3); for liquid-tightness the sealing system chosen must resist the products stored in the tank (section 4).","evidenceIds":["e3","e5","e6"]},{"text":"If the pit of a metal tank is filled with sand, earth or another material, a competent corrosion bureau must confirm that the fill is 'little corrosive', holds nothing that can damage the wall or its coating, or is inert (section 6).","evidenceIds":["e7"]}],"exceptions":[{"text":"An equivalent code of good practice accepted by a recognised environmental expert or a competent expert.","evidenceIds":["e4"]}],"limitations":["Arts. 5.6.1.2.5, § 3 and 5.17.4.2.5, § 3 (versions from 1 January 2025) make the annex binding; their other paragraphs on pits are in lk-00644a0d-4d82-4941-a9f3-4796cd90a2e7 (art. 5.6.1.2.5) and lk-0b77502a-857e-4527-bca9-97f3298afdb3 (art. 5.17.4.2.5), successors of the split record lk-e18bbe8f-3139-486c-87ef-d8a9a42c1ff2. Section 5 of the annex (a recommendation) and the rest of section 6 (fill for thermosetting-plastic tanks; filling is mandatory for group 1 hazardous liquids unless the permit says otherwise) are not claimed here. The mechanical article label of these passages ('Art. 5.60.4') is wrong: the text is annex 5.17.6.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-23: cross-reference to the split record lk-e18bbe8f replaced by its successors, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8f0471c2-10cd-4495-aada-9e140a4ccad0

- inputSha256: `f5457335e0fcdaf1d8376f146ec332bb7ea5d6489ebbef95cc4ddde515af917a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f0471c2-10cd-4495-aada-9e140a4ccad0","kind":"obligation","title":"VLAREL art. 53/6, 10° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): before drilling starts, a recognised drilling company informs the client in writing, digitally or not, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy; for classified installations at least, where applicable, VLAREM II chapters 4.1, 5.53 and 5.55 and chapter 2 of title IV of the Integrated Water Policy Decree; for non-classified installations at least VLAREM II section 6.9.1 and, where applicable, that chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)); its client is the recipient of the information, not a duty-holder.","evidenceIds":["e1"]},"action":{"text":"Inform its client in writing (digital or not), before the start of drilling, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy.","evidenceIds":["e1"]},"conditions":[{"text":"For classified installations: at least VLAREM II chapters 4.1, 5.53 and 5.55 and title IV, chapter 2 of the Integrated Water Policy Decree, where applicable.","evidenceIds":["e2"]},{"text":"For non-classified installations: at least VLAREM II section 6.9.1 and, where applicable, that decree chapter.","evidenceIds":["e3"]},{"text":"The minister may lay down further rules on the content of this information duty.","evidenceIds":["e4"]}],"timing":[{"text":"Before the start of the drilling works.","evidenceIds":["e1"]}],"limitations":["Whether the minister has laid down further rules was not checked.","A main contractor that hires a recognised drilling company for site dewatering is the 'client' here; the text does not say who keeps the written information.","A work-order attachment in Flie could hold this written information, but Flie must not generate legal content claiming it satisfies the duty.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): point 10° with its three subparagraphs keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the actor is now the recognised drilling company alone; point 10° puts the duty on it ('informeert de klant', e1) and names the client only as the recipient.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-998c645f-8679-4893-ae9b-40f341935d1b

- inputSha256: `b562820321a8f65b1ed4eb2c07791a4d03d3e37e2cd43898c2adf4b4666d9fb3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8715f897616a558e7d5273fd (cited), flemish-vlarem-ii-1995/p-adee974d881f76337baa10bc (cited), flemish-vlarem-ii-1995/p-711b080b97a75dabf60a47c5 (cited), flemish-vlarem-ii-1995/p-3458083146227f9fa471b1ee (cited), flemish-vlarem-ii-1995/p-3f631e0c1fc312888cde6236 (context), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-998c645f-8679-4893-ae9b-40f341935d1b","kind":"obligation","title":"VLAREM II annex 5.28, chapter IV (version from 1 October 2019): covers on slurry stores; headed 'recommendations', but art. 5.28.2.3, § 2, b) and art. 5.28.4.3, § 2 require the cover to follow chapter IV or another code of good practice accepted by the Environment department","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"20 jaar voor een betonnen, metalen en houten afdekking;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet drijvende vaste afdekking moet voorzien zijn van ten minste twee mangaten. Een mangat moet ten minste 600 mm x 600 mm groot zijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Openingen van meer dan 200 mm x 200 mm en mangaten moeten van een extra uitneembaar rooster, (gaas-)constructie, of een hieraan gelijkwaardige constructie zijn voorzien om het naar binnen vallen van personen te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"In een uit één deel bestaande drijvende afdekking moeten voorzieningen zijn aangebracht om ophoping van gas onder de afdekking te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"10 jaar voor een folieconstructie;\n10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;\n10 jaar voor overige types afdekking."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-adee974d881f76337baa10bc","versionStart":"2019-10-01","quote":"Openingen in de afdekking moeten tot een minimum beperkt zijn."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"Een niet-drijvende afdekking moet bestand zijn tegen het agressieve milieu onder de afdekking."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"en voorzien van een voldoende draagkrachtig en duurzaam deksel, dat tegen verschuiven is beveiligd."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-711b080b97a75dabf60a47c5","versionStart":"2019-10-01","quote":"De ruimte boven de mengmest of de vloeibare andere meststoffen in een opslagplaats met een niet-drijvende afdekking moet in open verbinding staan met de buitenlucht, zowel op het hoogste punt van afdekking als op één of meer plaatsen langs de rand van de opslagplaats. Mangaten mogen hiervoor dienen."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"Bij een afdekking met polystyreenplaten of een andere uit delen bestaande drijvende afdekking moeten de afdekkende delen aaneensluitend liggen."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3458083146227f9fa471b1ee","versionStart":"2019-10-01","quote":"Een drijvende afdekking moet bij het vullen en ledigen van de opslagplaats vrij langs de wand kunnen bewegen."}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store fully covered; the builder of the cover carries out the code.","evidenceIds":["e7","e8","e10","e9","e11"]},"action":{"text":"Unless another code of good practice accepted by the Environment department is used, make the cover according to chapter IV: § 1, a minimum service life under normal use (20 years for concrete, metal and timber covers, 10 years for foil constructions, flat or corrugated fibre-cement or plastic sheets and other types), fitted fully on or against the edges of the store, with openings kept to a minimum; § 2, a non-floating cover resistant to the aggressive environment under it, a fixed non-floating cover with at least two manholes of at least 600 x 600 mm with a sufficiently load-bearing, durable lid secured against shifting, a removable grid in manholes and openings above 200 x 200 mm against falls, and the space above the contents in open connection with the outside air at the highest point and along the edge (manholes may serve); § 3, floating covers made of parts (such as polystyrene sheets) lying edge to edge, gas build-up prevented under one-piece floating covers, and floating covers able to move freely along the wall when the store is filled and emptied.","evidenceIds":["e2","e3","e4","e5","e10","e11","e15","e16","e17","e18","e19","e20","e21","e22"]},"conditions":[{"text":"Chapter IV is headed 'recommendations', but art. 5.28.2.3, § 2, b) (slurry stores, subrubric 28.2) and art. 5.28.4.3, § 2, second paragraph (other liquid fertilisers, rubric 28.4) require the cover to be made according to chapter 4 or another code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e6","e7","e8","e10","e9","e11"]},{"text":"The manhole and grid rules apply to fixed non-floating covers; the open connection with the outside air applies to stores with a non-floating cover; the edge-to-edge and free-movement rules apply to floating covers.","evidenceIds":["e3","e4","e20","e21","e22"]}],"exceptions":[{"text":"For stores of effluents with a low ammoniacal-nitrogen content from manure-treatment or manure-processing installations, the environmental permit may depart from the covering rule.","evidenceIds":["e12"]},{"text":"Another code of good practice may replace chapter IV if the Environment department competent for the environmental permit accepts it.","evidenceIds":["e10","e11"]},{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e14"]}],"timing":[{"text":"For stores of other liquid fertilisers in installations permitted before 1 October 2019, the art. 5.28.4.3, § 2 obligations apply from 1 October 2022.","evidenceIds":["e13"]}],"quantities":[{"text":"Minimum service life under normal use: 20 years for concrete, metal and timber covers; 10 years for foil constructions, for covers of flat or corrugated fibre-cement or plastic sheets and for other cover types.","evidenceIds":["e1","e15","e16"]},{"text":"At least two manholes of at least 600 x 600 mm.","evidenceIds":["e3"]}],"limitations":["How chapter IV binds: it is headed 'Aanbevelingen' (recommendations) and has no force of its own. The articles make it the default code: the cover must follow chapter 4 'of enige andere code van goede praktijk' accepted by the Environment department. So its items bind an operator who has no other accepted code; they are neither a mere recommendation nor the only lawful design. Art. 5.28.2.3, § 9 applies § 2, b) to slurry stores that already existed from 1 January 1998. A contractor is bound only through the operator's order.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.28.2.1 (from 4 October 2014), 5.28.2.3 and 5.28.4.3 (from 1 October 2019) and annex 5.28 (from 1 October 2019) with an open end date and no later or future version (table of contents, p-4ca6e91538f6df65f8d0892a, p-c85ce9b974f873c84cb0892e and p-1a170d9bc834beacaab8865e), and its text of those articles and of chapter IV of annex 5.28 is identical to the copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1), the action now covers all of chapter IV (the 10-year service lives, openings kept to a minimum, resistance to the aggressive environment, the manhole lid, the open connection with the outside air, edge-to-edge floating parts and free movement along the wall), with quotations, and the force note was updated to the Codex copy of 13 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-9cd28853-c75b-4549-afb9-80cfaa43d862

- inputSha256: `e4874e7304cf04dc1a827a0d5d8a399ec364bdab4e64c1bd6c66b6cd4c54502a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9ad4c0e03def92fc80a4129 (context), flemish-vlarem-ii-1995/p-e40b3557afd0d58a870c6e6c (cited), flemish-vlarem-ii-1995/p-db9ae63b00a7360ee7fd3eb8 (cited), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-ff39217d0905ae791997a65a (context), flemish-vlarem-ii-1995/p-33cbefc39387747fd40c7c27 (cited), flemish-vlarem-ii-1995/p-16cd58c776c10ba4dccb326a (context), flemish-vlarem-ii-1995/p-ca933ea9347462e77eff681d (context), flemish-vlarem-ii-1995/p-228c51de6098f1e0fd848cdf (context), flemish-vlarem-ii-1995/p-aedfe179f8a73d4d1123c944 (cited), flemish-vlarem-ii-1995/p-fb3e4cefc34015ef418b0465 (cited), flemish-vlarem-ii-1995/p-baaa61046b65d93ef8cb6dfd (cited), flemish-vlarem-ii-1995/p-9a6a3818e255d324f48c3f76 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9cd28853-c75b-4549-afb9-80cfaa43d862","kind":"obligation","title":"VLAREM II art. 4.1.2.1 § 1 (version from 23 February 2017): the operator must, as a normally careful person, always apply the best available techniques to protect people and the environment, both in treating emissions and in source measures (production techniques, raw materials, energy), taking into account the criteria of annex 3.3; the duty also covers changes to classified installations and activities that are not themselves subject to a permit or notification; under § 2, compliance with the conditions of VLAREM II and/or the environmental permit for the classified installation or activity is deemed to correspond to that duty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"BIJLAGE 3.3. (vanaf 2026-11-03)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db9ae63b00a7360ee7fd3eb8","versionStart":"2017-02-23","quote":"§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aedfe179f8a73d4d1123c944","versionStart":"2026-11-03","quote":"ART. 1.2.2.2. (vanaf 2026-11-03)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"§1. Met behoud van de toepassing van artikel 3.3.0.3, eerste lid, 3°, kan de Vlaamse minister voor het testen van technieken in opkomst een tijdelijke afwijking toestaan van:\n1° de emissiegrenswaarden die in dit besluit en in titel III van het VLAREM van 16 mei 2014 vastgesteld zijn;\n2° de eisen, vermeld in artikel 3.3.0.3, eerste lid, 2°, en artikel 4.1.2.1, §1, van dit besluit;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"De afwijking wordt verleend voor een bepaalde duur van maximaal dertig maanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"Als de bepalingen waarop de afwijking betrekking heeft, zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt de afwijking ook voor die vergunningsvoorwaarden."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baaa61046b65d93ef8cb6dfd","versionStart":"2026-11-03","quote":"§2. Onder voorbehoud van de toepassing van artikel 1.3, 1.4, 1.5 en 1.7 van titel III van het VLAREM van 16 mei 2014 wordt voor de afwijkingsaanvraag, vermeld in paragraaf 1, de procedure voor de individuele afwijkingen die door minister worden toegestaan, vermeld in afdeling 1.2.2ter, op overeenkomstige wijze toegepast."}],"actor":{"text":"The operator (exploitant) of a classified installation or activity.","evidenceIds":["e1","e5"]},"action":{"text":"Always applies the best available techniques (BBT) to protect people and the environment, in emission treatment and in source measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"BAT is determined taking into account the criteria of annex 3.3 (version from 3 November 2026), among them low-waste techniques, less hazardous substances, recovery and recycling, the time needed to switch to a better technique, and the consumption of raw materials, water and resources, re-use and decarbonisation.","evidenceIds":["e3","e6","e7","e8","e9"]},{"text":"The duty also applies to changes to classified installations and to activities that are not themselves subject to a permit or notification.","evidenceIds":["e4"]},{"text":"Under § 2, compliance with the conditions of VLAREM II and/or of the environmental permit for the operation of the classified installation or activity is deemed to correspond to the § 1 duty.","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 1.2.2.2 (version from 3 November 2026): to test emerging techniques the Flemish minister may grant a temporary deviation from, among others, the requirements of art. 4.1.2.1, § 1, for a fixed period of at most thirty months; where the provisions concerned are imposed in the environmental permit, the deviation also covers those permit conditions; the application follows, by analogy, the procedure for individual deviations granted by the minister in section 1.2.2ter, subject to arts. 1.3, 1.4, 1.5 and 1.7 of title III of VLAREM. The deviation exists only if granted; it is not automatic.","evidenceIds":["e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-e40b3557afd0d58a870c6e6c; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.2.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.1.2.1 (from 23 February 2017), annex 3.3 (from 3 November 2026) and art. 1.2.2.2 (from 3 November 2026) with an open end date and no later or future version (table of contents, p-18c14cfacdb68cc3b1a6acc3, p-c6ed2e8f673db96cc620f99a and p-1b8727fdec500ac650c1f445), and its text of arts. 4.1.2.1 and 1.2.2.2 is identical to the archived copy quoted here. Earlier, the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), showed the versions quoted here of art. 4.1.2.1 and art. 3.1.1 (both from 23 February 2017) and of annex 3.3 (from 3 November 2026) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.2.1 or art. 3.1.1. Annex 3.3 in the version from 3 November 2026 is the result of art. 43 of the industrial-emissions decree: it replaced point 2° (now 'minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen'), point 9° (now including water, resource efficiency, re-use and decarbonisation) and point 10° (now including biodiversity), inserted digital tools in point 5° and human health in point 11°; quotes e7 and e8 therefore show wording that applies only from 3 November 2026, while point 3° (e9) is unchanged. Art. 3 of the same decree reinserts art. 1.2.2.2, under which the Flemish minister may allow a temporary deviation of at most thirty months from, among others, art. 4.1.2.1 § 1 to test emerging techniques; that exception is now stated with quotations and is unlikely to concern a construction company. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 193 (p-e18544ee845983c37a204d39) replaces 'van bijlage 18 van titel I van het VLAREM' by 'van bijlage 3.3' in art. 4.1.2.1 § 1 (quote e3) and 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 2, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 3.3 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.2.1 were not traced in the archive, so that wording still rests on Codex.","Scope follows art. 3.1.1 § 1: parts 3 to 5 apply to classified installations or activities; the phrase 'activities that are not themselves subject to a permit or notification' is read here as activities of such an installation; this reading was not verified. Phase 2 (9 December 2026): annex 3.3 (twelve criteria, p-33cbefc39387747fd40c7c27) was read; its version applies only from 3 November 2026; what changed then is set out in the force limitation (round 3). § 2 of the article (version from 23 February 2017) was read and is stated as a condition: compliance with the conditions of VLAREM II and/or the permit is deemed to correspond to the § 1 duty; what an operator must show beyond those conditions is not settled by the text.","For Flie: an open, general duty; nothing for Flie to compute. It may justify keeping the company's own environmental measures as documents.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) and a GPT-6.2 review (chatgpt-p1020-20261214-2105 f1), added the deeming rule of art. 4.1.2.1, § 2 as a condition and the ministerial deviation of art. 1.2.2.2 as an exception, both quoted from the archived text, and updated the force note to the Codex copy of 13 December 2026. The word 'always' (steeds) in § 1 stays, now read together with § 2.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a4759219-47fb-4299-8358-b44829055791

- inputSha256: `59cd2eee2fe757df92bf86b619aa17e8540eee607c0d6c4fc95b6bb2d6f834ed`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-3ed3dea76d348b6f0c5c7558 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-fc8093fe6b05dd74f405721c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-22ee60a43792c562e2ed25ea (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6668cd77f0620334ac99112c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4759219-47fb-4299-8358-b44829055791","kind":"prohibition","title":"Flemish traffic regulation art. 7 (from 1 June 2027): it is prohibited to throw, place, leave behind or drop objects or substances on the public road","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-fc8093fe6b05dd74f405721c","quote":"Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."}],"actor":{"text":"Any road user, including a contractor's staff and vehicles leaving a site; rail vehicles that use the public road are outside the decree.","evidenceIds":["e1","e2"]},"action":{"text":"Does not throw, place, leave or drop objects or substances (for example materials, debris or mud) on the public road.","evidenceIds":["e1"]},"exceptions":[{"text":"Rail vehicles that use the public road are outside the scope of the Flemish traffic regulation (art. 1, second subparagraph).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The examples (materials, debris, mud) are illustrations, not words of the article. Placing materials or containers on the road with a municipal occupation permit is governed by other rules (municipal police regulations, not read); whether such a permit lifts this prohibition was not examined.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2). That royal decree is archived as public-road-code-royal-decree-2024; its definitions (art. 2), including that of the public road, were not read for this record.","LR5 improvement 2026-12-23: corrected the limitation that said the royal decree of 3 June 2024 was not archived, and added the art. 1 exclusion of rail vehicles (e2). The federal Code, art. 7, § 3 (public-road-code-royal-decree-2024, passage p-ada8952f5234015ac3ef38e4, lk-7b7d082d-fbab-44af-8479-800fb6efc718) prohibits hindering or endangering traffic by throwing, placing, leaving or dropping objects, litter or substances on the public road; the Flemish art. 7 prohibits the act itself without that hindrance condition. They overlap but are not duplicates, and how the two apply together is not settled here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-6062f4fe35b8a4bbcd18f141 (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313, lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313, lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313, lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-1995 p-4df04e4cd69152610309d09e (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.3. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-38a324f8aa802bc1163b60f1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:
1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;
2° de organisatie van de aanvoer van de afvalstoffen;
3° de organisatie van de verwerking van de aangevoerde afvalstoffen;
4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.
5° de organisatie van de afvoer van de afvalstoffen;
6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;
7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;
8° de maatregelen voor het opvangen van storingen of ongewenste neveneffecten en het voorkomen van hinder.
```

### flemish-vlarem-ii-1995 p-7058f639a69dc8efcec5e4f7 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-feecf6cd7d4c7a614dffcf97 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.2.2. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1af4b221f689e8b9c6dcb498 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
```

### flemish-vlarem-ii-1995 p-0c0d1f93bc57422230b0fa66 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.1 en 4.5.6.3 in bijlage 4.5.6 bij dit reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-aab14f4acf0f5304824a15c7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f9cefbd18e93a914646d70d0 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
In onderhavige wet wordt verstaan onder:
1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt. Dit punt wordt de oorsprong van de waterloop genoemd. Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;
2. Waterbekken: de oppervlakte van het geheel van de gronden waarvan de waterafvoer door de waterloop wordt verzekerd stroomopwaarts van een bepaald punt.
3. kunstmatige waterloop: een door de mens gegraven waterloop die gezien zijn functie ingedeeld wordt bij de onbevaarbare waterlopen;
4. bedding van een onbevaarbare waterloop of gracht: de oppervlakte die gevormd wordt door de bodem van de waterloop of gracht en de beide taluds;
5. beheer van waterlopen: het geheel van maatregelen die tot doel hebben bij te dragen tot het behalen van de milieudoelstellingen, vermeld in artikel 1.7.2.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, met inbegrip van het kwantiteitsbeheer en met inachtneming van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het voormelde decreet;
6. talud: een strook land van een onbevaarbare waterloop of gracht vanaf de bodem van de bedding tot aan het begin van het omgevende maaiveld of de kruin van de berm;
7. betrokken publiek: elke natuurlijke persoon of rechtspersoon, die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;
9. onderhoud: de maatregelen, vermeld in artikel 6;
10. Vlaamse Milieumaatschappij: het intern verzelfstandigd agentschap, vermeld in artikel 10.2.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11. gracht: een afvoerweg tot afscheiding, tot afwatering of tot ontwatering van hemelwater, drainagewater, bemalingswater en in voorkomend geval ook effluentwater uit een waterzuiveringsinstallatie, of water afkomstig uit een overstort, die niet bij de waterwegen en ook niet bij de onbevaarbare waterlopen is ingedeeld;
12. publieke gracht: een gracht die omwille van het algemeen belang door de gemeente, polder of watering beheerd wordt en als dusdanig wordt aangeduid;
13. constructie: constructie zoals gedefinieerd in artikel 4.1.1, 3°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7ae35afb6a4c23ccab2f15de (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De Vlaamse Regering stelt nadere regels vast die het onttrekken van water uit onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten verbieden of nader regelen. Daartoe bepaalt de Vlaamse Regering ten minste de modaliteiten voor het capteren en de omstandigheden waarin de onttrekking van water uit de onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten niet toegelaten is en voor tijdelijke maatregelen in periodes van droogte en waterschaarste.
De nadere regels, vermeld in het eerste lid, kunnen procedures omvatten die volledig of gedeeltelijk elektronisch verlopen. Daarbij kunnen persoonsgegevens verwerkt worden, alsook geografische gegevens die kunnen leiden tot de identificatie van natuurlijke personen. Die gegevens worden verwerkt conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens. De persoonsgegevens en geografische gegevens zijn de identificatiegegevens van de aanvrager, de hoeveelheid water die onttrokken zal worden en de locatie van de onttrekking.
De waterbeheerders, vermeld in artikel 7, eerste lid, worden aangewezen als verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de gegevens, vermeld in het tweede lid, als die gegevens betrekking hebben op de waterlopen en publieke grachten onder hun beheer. Enkel hun personeel betrokken bij de regeling rond wateronttrekkingen heeft toegang tot de vermelde gegevens.
De persoonsgegevens, vermeld in het tweede lid, worden verwerkt om de onttrekking te kunnen reguleren met het oog op het halen van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, en om de heffing te kunnen vestigen als vermeld in artikel 4.2.4.2 van het voormelde decreet. De geografische gegevens worden verwerkt om bij waterschaarste en droogte maatregelen te kunnen nemen in het kader van de droogtecommissie en het provinciale droogteoverleg, alsook om de controle op de verplichte aangifte en de correctheid daarvan te kunnen uitvoeren.
De bewaartermijn van de persoonsgegevens, vermeld in het tweede lid, is zes jaar na de ontvangst ervan. De bewaartermijn van de geografische gegevens, vermeld in het tweede lid, is tien jaar na de ontvangst ervan.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-3b5b94350d786823fee390cb (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De beslissingen die genomen worden met toepassing van artikel 3, § 1, artikel 4, § 1 en § 2, en artikel 4bis, § 1 en § 4, worden voorafgegaan door een openbaar onderzoek in de betrokken gemeenten. De Vlaamse Regering kan nadere regels over het openbaar onderzoek bepalen inzake de procedurele voorschriften die nageleefd moeten worden bij het voeren van het openbaar onderzoek.
Naast het bestuurlijk toezicht, uitgeoefend op de provincie conform artikel 241 tot en met 253 van het Provinciedecreet van 9 december 2005 en op de gemeente conform artikel 326 tot en met 335 van het decreet van 22 december 2017 over het lokaal bestuur, kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid.
Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:
1° de provincie;
2° de gemeente, polder of watering;
3° het betrokken publiek;
4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid.
Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f74188696ddc3e9eb3beb0f7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. De gemeente kan het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
In hun werkingsgebied kunnen polders en wateringen het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
Dergelijke gracht wordt aangeduid als een publieke gracht.
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-13fec7f716bb24aa71f305ab (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Dit deel beslaat alle gevaarlijke stoffen die onder de gevarencategorieën, vermeld in kolom 1, vallen:
kolom 1 | kolom 2 | kolom 3
gevarencategorieën overeenkomstig Verordening (EG) nr. 1272/2008 | drempelwaarden (in ton) van toepassing voor :
VLAREM-rubriek 17.2.1 | VLAREM-rubriek 17.2.2
rubriek „H” - GEZONDHEIDSGEVAREN
H1 ACUUT TOXISCH categorie 1, alle blootstellingsroutes | 5 | 20
H2 ACUUT TOXISCH - | categorie 2, alle blootstellingsroutes - | categorie 3, inademingsblootstellingsroute (zie noot 7) | 50 | 200
H3 SPECIFIEKE DOELORGAANTOXICITEIT (SPECIFIC TARGET ORGAN TOXICITY, STOT) — EENMALIGE BLOOTSTELLING STOT SE Categorie 1 | 50 | 200
Rubriek „P” — FYSISCHE GEVAREN
P1a ONTPLOFBARE STOFFEN (zie aantekening 8) - | instabiele ontplofbare stoffen, of - | ontplofbare stoffen van subklasse 1.1, 1.2, 1.3, 1.5 of 1.6, of - | stoffen of mengsels met explosieve eigenschappen volgens methode A.14 van Verordening (EG) nr. 440/2008 (zie aantekening 9) die niet behoren tot de gevarenklassen organische peroxiden of zelfontledende stoffen en mengsels | 10 | 50
P1b ONTPLOFBARE STOFFEN (zie aantekening 8) ontplofbare stoffen van subklasse 1.4 (zie aantekening 10) | 50 | 200
P2 ONTVLAMBARE GASSEN ontvlambare gassen van categorie 1 of 2 | 10 | 50
P3a ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die ontvlambare gassen van categorie 1 of 2 of ontvlambare vloeistoffen van categorie 1 bevatten | 150 (netto) | 500 (netto)
P3b ONTVLAMBARE AEROSOLEN (zie aantekening 11.1) „ontvlambare” aerosolen van categorie 1 of 2, die geen ontvlambare gassen van categorie 1 of 2, noch ontvlambare vloeistoffen van categorie 1 bevatten (zie aantekening 11.2) | 5000 (netto) | 50.000 (netto)
P4 OXIDERENDE GASSEN oxiderende gassen van categorie 1 | 50 | 200
P5a ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 1 of - | ontvlambare vloeistoffen van categorie 2 of 3 die bij een temperatuur hoger dan hun kookpunt worden gehouden, of — overige vloeistoffen met een vlampunt ≤ 60 °C, die bij een temperatuur hoger dan hun kookpunt worden gehouden (zie aantekening 12) | 10 | 50
P5b ONTVLAMBARE VLOEISTOFFEN - | ontvlambare vloeistoffen van categorie 2 of 3, waarbij bijzondere procescondities, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen doen ontstaan, of - | overige vloeistoffen met een vlampunt ≤ 60 °C, waarbij bijzondere verwerkingsomstandigheden, zoals een hoge druk of hoge temperatuur, gevaren voor zware ongevallen kunnen geven (zie aantekening 12) | 50 | 200
P5c ONTVLAMBARE VLOEISTOFFEN ontvlambare vloeistoffen van categorie 2 of 3 die niet onder P5a en P5b vallen | 5000 | 50.000
P6a ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type A of B of organische peroxiden van type A of B | 10 | 50
P6b ZELFONTLEDENDE STOFFEN EN MENGSELS en ORGANISCHE PEROXIDEN zelfontledende stoffen en mengsels van type C, D, E of F of organische peroxiden van type C, D, E of F | 50 | 200
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (context by lk-877bd244-2801-473f-9ea2-90a3044c44db)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-afcaf3bf92bf3bfb83e0bbef (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal koper | 4,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal lood | 1,0 | 0,50
totaal nikkel | 5,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
totaal tin | | 0,50
totaal zilver | | 0,10
totaal zink | 7,0 | 0,50, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 2,0
cadmium :
galvanotechniek :
totaal cadmium | 0,60 | v.g.t.g.
totaal cadmium maandgemiddelde | 0,12
som metalen :
Cu+Ni+Zn+Cr+Pb | 15,0
(*) Op de datum van inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
c) Met behoud van de toepassing van de voorwaarden vermeld in dit artikel, gelden voor de inrichtingen, vermeld in rubriek 29.5.5 en 29.5.7, de volgende voorwaarden, tot en met 31 december 2018. Vanaf 1 januari 2019 gelden alleen de voorwaarden, vermeld in punt a) en b) :
o Afvalwaterstromen worden gescheiden overeenkomstig de noodzakelijke behandeling zodat een slibsamenstelling wordt verkregen waaruit de metalen gerecupereerd kunnen worden. De behandeling wordt uitgevoerd in batchreactoren.
o Cadmium- en kwikhoudende afvalwaterstromen worden afzonderlijk behandeld en bemonsterd. De maximumconcentraties in die afvalwaterstromen zijn :
totaal cadmium | 0,2 | mg/l
totaal kwik | 0,05 | mg/l
o Voor lozing in de openbare riolering of in oppervlaktewater wordt het afvalwater behandeld zodat de concentraties van de volgende substanties de volgende gehalten niet overschrijden :
```

### flemish-vlarem-ii-1995 p-36009889948c072c96281874 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
totaal chroom | 0,5 | mg/l
totaal chroom (VI) | 0,1 | mg Cr/l
totaal koper | 0,5 | mg/l
totaal lood | 0,5 | mg/l
totaal nikkel | 0,5 | mg/l
totaal zink | 0,5 | mg/l
vrij cyanide | 0,2 | mg/l
som van vluchtige organische halogeenverbindingen, matig vluchtige organische halogeenverbindingen | 0,1 | mg Cl/l
Die gehalten worden bereikt zonder enige vorm van verdunning.
Inrichtingen met een kleine metaalvracht (dat is een vracht waarbij het effluent van de afvalwaterbehandelingsinstallatie een som van totaal chroom, totaal koper, totaal lood, totaal nikkel en totaal zink bevat die kleiner is dan 200 gram per dag), mogen na motivatie door de vergunningverlenende overheid maximaal de volgende gehalten aan totaal chroom, totaal koper, totaal nikkel en totaal zink lozen :
totaal chroom | 2,0 | mg/l
totaal koper | 2,0 | mg/l
totaal nikkel | 2,0 | mg/l
totaal zink | 2,0 | mg/l
o Afvalwater van processen waar vluchtige gehalogeneerde verbindingen worden gebruikt, zoals bij vetten en ontvetten, wordt afzonderlijk behandeld en mag de volgende gehalten niet overschrijden :
som van trichlooretheen, tetrachlooretheen en dichloormethaan | 0,1 | mg Cl/l
BIJLAGE 5.17.6. (vanaf 2017-02-23)
1. MATERIALEN
De volgende materialen mogen voor de bouw van een groeve worden aangewend:
- gewapend beton;
```

### flemish-vlarem-ii-1995 p-1ceb0f7949bf00cb15f622ca (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
- vezelbeton;
- spuitbeton;
- metselwerk in baksteen;
- metselwerk in betonblokken.
2. STABILITEIT
Bij het ontwerp van de groeve en de onderdelen waaruit zij bestaat, dient tekening gehouden met volgende belastingen:
- de optredende gronddrukken en grondwaterdrukken;
- de lastverdeling van de tank op de groeve;
- de daklasten
De berekening en de dimensionering gebeurt in overeenkomst met de hiervoor geldende normen.
3. WATERDICHTHEID VAN DE GROEVE
De waterdichtheid van de groeve kan verzekerd worden volgens de regels beschreven in hoofdstuk 6.5 van aflevering 6 van de Technische Voorschriften van het Algemeen Bestek voor de uitvoering van Privé-Bouwwerken.
4. VLOEISTOFDICHTHEID
Ten einde de vloeistofdichtheid van de groeve te verzekeren dient het sub 3 gekozen dichtheidssysteem bestand te zijn tegen de in de tank opgeslagen produkten.
5. AANBEVELING
Onverminderd de boven vermelde voorschriften kan men zich inspireren op de Regels van goed vakmanschap voor het bouwen van opslagplaatsen voor mengmest in bijlage 4, hoofdstuk I.
6. OPVULING VAN DE GROEVE
Indien bij metalen houders, de groeve wordt opgevuld met zand, aarde of een andere materiaal dan moet door een bevoegd corrosiebureau worden bevestigd dat de aangebrachte grond “weinig corrosief” is, geen bestanddelen bevat die kunnen leiden tot een mechanische beschadiging van de wand of van een corrosiewerende buitenbekleding, of dat het materiaal inert is t.o.v. de houder, zijn bekleding, de opgeslagen vloeistof en het materiaal van de wanden en vloeren. Zo mag de eventuele opvulgrond geen as, gepollueerde of zure grond, steenafval, organisch afval of hoge zoutconcentraties bevatten. De opvulling van de groeve is verplicht voor de opslag van gevaarlijke vloeistoffen van groep 1, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor houders van thermohardende kunststoffen dient er op gelet dat het aanvulmateriaal geen elementen bevat elke kunnen aanleiding geven tot mechanische beschadiging van de wand, of dat het materiaal inert is t.o.v. de opgeslagen vloeistof en het materiaal van de wanden en vloeren.
7. CODES VAN GOEDE PRAKTIJK
```

### flemish-vlarem-ii-1995 p-da0278e595518f6e219a7467 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
De groeve wordt gebouwd overeenkomstig de bepalingen van deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 2
Criteria voor de indeling van genetisch gemodificeerde micro-organismen en organismen in risicoklasse 1
A. Micro-organismen
B. Dieren
C. Genetisch gemodificeerde micro-organismen
Een genetisch gemodificeerd micro-organismen wordt ondergebracht in risicoklasse 1 als aan al de volgende criteria voldaan is.
i) Het ouder- of gastheermicro-organisme mag niet pathogeen zijn voor de mens, voor dieren of planten.
ii) De vector en het insert moeten van die aard zijn dat ze het genetisch gemodificeerde micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan verwekken bij de mens, bij dieren of planten of een negatief effect kan hebben op het leefmilieu.
Voor de interpretatie van deze drie vooropgestelde criteria worden de hiernavolgende richtsnoeren gebruikt.
1° De criteria i) tot en met ii) hebben betrekking op immunocompetente mensen en gezonde dieren of planten.
2° Met betrekking tot criterium i) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het ouder- of gastheermicro-organisme schadelijke effecten kan hebben op het leefmilieu of een ziekte kan verwekken bij dier- of plantensoorten, moet het leefmilieu in acht genomen worden dat vermoedelijk wordt blootgesteld aan dit GGM.
b) Niet-virulente stammen van erkende pathogene soorten kunnen beschouwd worden als onwaarschijnlijk voor het veroorzaken van ziekten en dus voldoen aan criterium i). In dat geval moet aan minstens een van de volgende voorwaarden voldaan zijn:
1) de niet-virulente stam heeft een voorgeschiedenis van een vaststaand veilig gebruik in het laboratorium en/of in de industrie en geen negatieve impact heeft op de gezondheid van de mens, van dier- en plantensoorten;
2) de stam is op irreversibele wijze deficiënt in genetisch materiaal dat de virulentie bepaalt, of draagt stabiele mutaties die de virulentie voldoende verminderen.
Als het niet essentieel is alle virulentiedeterminanten te verwijderen van een pathogeen, moet speciale aandacht besteed worden aan genen die voor toxines coderen en aan virulentiedeterminanten die gecodeerd worden door plasmiden of fagen. In deze omstandigheden is een beoordeling geval per geval noodzakelijk.
c) De gastheer- of ouderstam/cellijn mag geen bekende contaminerende biologische agentia bevatten (symbionten, mycoplasmen, virussen, viroïden, enz.) die potentieel schadelijk zijn.
3° Met betrekking tot criterium ii), worden de hieronder opgesomde richtsnoeren nageleefd.
```

### flemish-vlarem-ii-1995 p-27f82285e1fd336095734bd5 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
a) De vector/het insert mag geen genen bevatten die coderen voor een actief eiwit of transcript (bijvoorbeeld virulentiedeterminanten, toxines, enz.) in een hoeveelheid of in een zodanige vorm dat dit het genetisch gemodificeerd micro-organisme belast met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten. In ieder geval, als de vector/het insert sequenties bevat die schadelijke eigenschappen tot expressie kunnen brengen in sommige micro-organismen, maar die het micro-organisme niet belasten met een fenotype dat rechtstreeks of onrechtstreeks een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten of negatieve effecten kan hebben op het leefmilieu, mag de vector/ het insert niet zelfoverdraagbaar zijn en moet deze/dit moeilijk te mobiliseren zijn.
b) Bij activiteiten op grote schaal moeten de volgende punten in acht genomen worden:
1) vectoren mogen niet zelfoverdraagbaar zijn, noch bestaan uit functionele overdraagbare sequenties. Zij moeten weinig mibiliseerbaar zijn;
2) om te beslissen of een vector/insert het genetisch gemodificeerd micro-organisme belast met een fenotype dat een ziekte kan veroorzaken bij de mens, bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, is het belangrijk om ervoor te zorgen dat de vector of het insert goed gekarakeriseerd is of dat de grootte ervan zo veel mogelijk beperkt blijft tot de genetische sequenties die noodzakelijk zijn voor het uitoefenen van de nagestreefde functie.
4° Met betrekking tot criterium iii) worden de hieronder opgesomde richtsnoeren nageleefd.
a) Om te beslissen of het genetisch gemodificeerd micro-organisme een ziekte kan veroorzaken bij dier- of plantensoorten, of negatieve effecten kan hebben op het leefmilieu, moet het leefmilieu in acht genomen worden dat vermoedelijk blootgesteld kan worden aan het GGM.
b) Bij activiteiten op grote schaal moeten, naast criterium iii), ook de volgende punten in acht genomen worden:
1) het genetisch gemodificeerd micro-organisme mag geen resistentiemerkers overdragen op micro-organismen of organismen, als dergelijke overdracht de ziektebehandeling zou benadelen;
2) het genetisch gemodificeerd mircro-organisme moet in de inrichting even veilig zijn als het gastheer- of oudermicro-organisme of organisme, of eigenschappen bezitten die zijn overleving en genenoverdracht beperken;
3) het genetisch gemodificeerd micro-organisme mag niet sporulerend zijn of zijn sporulatiemechanisme moet zodanig gewijzigd zijn dat zijn sporulatiecapaciteit maximaal beperkt is of zijn sporulatiefrequentie tot een minimum beperkt is.
c) Andere GGM’s die ondergebracht kunnen worden in risicoklasse 1, op voorwaarde dat zij geen negatieve effecten hebben op het leefmilieu en voldoen aan de vereisten van punt i), zijn de micro-organismen die opgebouwd zijn uitgaande van één enkel prokaryoot gastheerorganisme (met inbegrip van zijn eigen plasmiden, springende genen en virussen), of uitgaande van één enkel eukaryoot gastheerorganisme (met inbegrip van zijn chloroplasten, mitochondria, plasmiden, maar met uitsluiting van virussen), of volledig bestaan uit genensequenties afkomstig van verschillende soorten die deze sequenties uitwisselen via bekende fysiologische processen. Vooraleer te beslissen of deze GGM’s ondergebracht kunnen worden in risicoklasse 1, moet nagegaan worden of zij vrijgesteld kunnen worden van het huidige besluit op grond van de bepalingen van bijlage 1.5.1.1.B, punt 4), rekening houdend met het feit dat zelfkloning beantwoordt aan het verwijderen van een nucleïnzuur uit een cel of organisme, gevolgd door herinbrengen van hetzelfde nucleïnezuur of een gedeelte ervan - met of zonder enzymatische, scheikundige of mechanische stap - in dezelfde cel (of cellijn) of in cellen van fylogenetisch nauwverwante soorten die op natuurlijke wijze genetisch materiaal uitwisselen met de donorsoorten.
B Transgene dieren
Deze criteria worden bepaald door de technisch deskundige.
C Transgene planten
Deze criteria worden bepaald door de technisch deskundige.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.3 (vanaf 2017-02-23)
Deel 4
Referentielijsten en biologische risicoklassen van bepaalde micro-organismen en organismen (inclusief taxonomische synoniemen) als zodanig of als donor of recipiënt van genen bestemd voor ingeperkt gebruik in het laboratorium
Inhoudsopgave
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8841802ee237c48a06bbc856 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (cited by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-1ed75e5ee943caa77491675e (context by lk-891a6e0f-3ada-4667-88f5-aa5f16fddae7)

```text
§4. In het laagste punt van de groeve worden de nodige voorzieningen aangebracht om eventuele lekvloeistof of water te kunnen vaststellen en verwijderen.
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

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

### flemish-vlarem-ii-1995 p-db9ae63b00a7360ee7fd3eb8 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1.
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

### flemish-vlarem-ii-1995 p-ca933ea9347462e77eff681d (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 4.1.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-228c51de6098f1e0fd848cdf (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-vlarem-ii-1995 p-aedfe179f8a73d4d1123c944 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 1.2.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-fb3e4cefc34015ef418b0465 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§1. Met behoud van de toepassing van artikel 3.3.0.3, eerste lid, 3°, kan de Vlaamse minister voor het testen van technieken in opkomst een tijdelijke afwijking toestaan van:
1° de emissiegrenswaarden die in dit besluit en in titel III van het VLAREM van 16 mei 2014 vastgesteld zijn;
2° de eisen, vermeld in artikel 3.3.0.3, eerste lid, 2°, en artikel 4.1.2.1, §1, van dit besluit;
3° artikel 1.8, 4°, 1.9, 5°, en 2.1.1, 1° en 2°, van titel III van het VLAREM van 16 mei 2014.
De afwijking wordt verleend voor een bepaalde duur van maximaal dertig maanden.
Als de bepalingen waarop de afwijking betrekking heeft, zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt de afwijking ook voor die vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995 p-baaa61046b65d93ef8cb6dfd (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§2. Onder voorbehoud van de toepassing van artikel 1.3, 1.4, 1.5 en 1.7 van titel III van het VLAREM van 16 mei 2014 wordt voor de afwijkingsaanvraag, vermeld in paragraaf 1, de procedure voor de individuele afwijkingen die door minister worden toegestaan, vermeld in afdeling 1.2.2ter, op overeenkomstige wijze toegepast.
```

### flemish-vlarem-ii-1995 p-9a6a3818e255d324f48c3f76 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART 1.2.3bis.1. (vanaf 2026-11-03)
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-3ed3dea76d348b6f0c5c7558 (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 6. De bevelen van de bevoegde personen, de aanwijzingen van de signaalgevers, de verkeerstekens en de verkeersregels, volgen dezelfde hiërarchie als vermeld in artikel 6 van het koninklijk besluit van 3 juni 2024.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-fc8093fe6b05dd74f405721c (cited by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen.
Afdeling 2. - Snelheidsbeperkingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-22ee60a43792c562e2ed25ea (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 8. Buiten de bebouwde kom is de snelheid beperkt tot:
1° 120 km/u, op de openbare wegen die verdeeld zijn in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, als de rijrichtingen anders dan door wegmarkeringen gescheiden zijn;
2° 70 km/u, op de andere openbare wegen dan de openbare wegen, vermeld in punt 1°.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6668cd77f0620334ac99112c (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (cited by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

