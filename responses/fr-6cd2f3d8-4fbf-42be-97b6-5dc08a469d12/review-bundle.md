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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 4a307a8d53511cb19265449725d05e976f7f1abd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 4a307a8d53511cb19265449725d05e976f7f1abd"
 }
]
```

## lk-2459b341-61ec-4221-8c61-a9434a0eebd4

- inputSha256: `e365c51ff7b3154771131dae3d4bea4d8168086ed24b1f3f8562d0a3fcc3fd5d`
- dependencyDigests: `{"lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc": "a7c30f866dbc8c5e102990f681e988540085f303b457b768ef2025ade4d5fa54", "lk-2541596a-90ac-40be-9dcc-7a7965d1447b": "882a427d23862c43e29f87d0e6b06059b5315d7d3f77caa764c6fe08e43f5219", "lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "3633196b173b79746d486042591695a46ba45b9c71a7565f9f26ebc70436cc1f"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (context), flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (context), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (cited), flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd8809d6ece6341821f83a76 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-275e49bd8df7f0ca815c6177 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-fd06f9bf5107679ef9915583 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (context), flemish-vlarem-ii-1995/p-4ca95e4b528db1cb908b71a8 (context), flemish-vlarem-ii-1995/p-301a03a32f49c17ef70950bb (cited), flemish-vlarem-ii-1995/p-0fde12de262059c55b807190 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2459b341-61ec-4221-8c61-a9434a0eebd4","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 2° (class 1 installations for building materials and mineral products): no operation with business buildings or storage areas less than 100 m from a residential area; not for existing installations, and a permit may deviate for installations of subrubrics 20.3.5, 30.2.1° and 30.9","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-440a23799222a08235b5ab85","quote":"[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dceb3596d9425eb3e4682ad","quote":"[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5bc786d2a6a49d8e08f51174","versionStart":"2026-12-12","quote":"- \"gebied\" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"1) wonen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-301a03a32f49c17ef70950bb","quote":"[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e1"]},"action":{"text":"Do not operate the installation if its business buildings or storage areas lie less than 100 m from a residential area (woongebied).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e1"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"Residential area ('woongebied'): art. 1.1.2 defines 'gebied', unless specified otherwise, as an area of the regional plans, of the general or special land-use plans, of a designation category such as 'wonen' in a spatial implementation plan, or of a valid subdivision permit. It equates the areas of those later plans and permits with the corresponding regional-plan areas.","evidenceIds":["e16","e17","e18","e19"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e4","e5"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e6"]},{"text":"For the installations of section 5.30.1 (subrubrics 20.3.5, 30.2.1° and 30.9) the distance rule applies unless the permit provides otherwise (art. 5.30.1.2). The section heading speaks only of ceramic products, but subrubric 30.2.1° (annex 1, version from 3 November 2026) also names objects of clay, gypsum, concrete and similar materials.","evidenceIds":["e7","e8","e22","e23"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e10","e11"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e12","e13","e14","e15"]},{"text":"The Flemish minister may allow an individual deviation from the environmental conditions of VLAREM II by a reasoned decision (art. 1.2.2.1 § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e20","e21"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e9"]}],"quantities":[{"text":"Less than 100 m from a residential area is prohibited (strict: exactly 100 m is allowed).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from the spatial plans and subdivision permits that art. 1.1.2 ('gebied') refers to; these were not read. For a spatial implementation plan without a designation category, art. 1.1.2 looks at a comparable main use, but its equation clause does not name that case.","VLAREM II, as archived, does not define 'inplantingsregels'. That this prohibition is a siting rule is a reading of its content (it depends only on the location and distance of the installation), not a statement of the text. The conditions for an individual deviation (arts. 1.2.2.1 to 1.2.2ter.3) are not worked out here.","Art. 5.30.1.2 is also the subject of lk-6dceb359-6d94-45eb-be46-82adb8d51c00. The location rule of point 1° is the separate record lk-a6750baf-7438-4b82-93de-b90df731c9ab.","Section 5.30.1 also names subrubric 20.3.5, which § 1 of art. 5.30.0.2 does not list; whether class 1 is then still required is not settled by the text. Nor does it settle whether the heading limits the section to ceramic products, or whether art. 5.30.1.2, which declares the distance rule applicable unless the permit provides otherwise, is a condition that sets the siting exemptions of part 3 aside.","LR5 improvement 2026-12-23: split from lk-7016b71a-2f4a-42a2-af92-000000000024; § 2 exception, chapter exclusions and the permit deviation for ceramic products added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-23: exceptions for acquired rights to operate and changes (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2) and for individual deviations (art. 1.2.2.1), and the definition of areas (art. 1.1.2) added; title and permit deviation follow the subrubrics of art. 5.30.1.1 instead of the heading.","LR5 improvement 2026-12-25: the dependency on the split record lk-4183d9ab-3497-4013-acc8-fed04e61e406 was replaced by dependencies on its successors lk-2541596a-90ac-40be-9dcc-7a7965d1447b (art. 3.1.1 § 5, first paragraph) and lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc (second paragraph); two earlier limitation lines were restated to describe only the change made.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e2"],"note":"Atomic successor: art. 5.30.0.2 § 1, 2° (distance)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e6"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."},{"type":"DEPENDS_ON","target":"lk-2541596a-90ac-40be-9dcc-7a7965d1447b","evidenceIds":["e10"],"note":"The siting exemption for new installations with an acquired right to operate (art. 3.1.1 § 5, first paragraph) is stated in the target."},{"type":"DEPENDS_ON","target":"lk-24ad7dc6-5ad9-4c3f-874e-0957289cb3cc","evidenceIds":["e11"],"note":"The siting exemption for further changes where the siting rules apply only because the classification list or the plans changed (art. 3.1.1 § 5, second paragraph) is stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e24","e5","e16","e17","e18","e19"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 1.1.2 (definitions), the latest version start among the quoted passages. The archived text gives art. 5.30.0.2 no start date; there, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93

- inputSha256: `9cf85231a379b061e670fc8100ec3631ff3566d365be47436bd42a68a7dd86fa`
- dependencyDigests: `{"lk-718fea07-0cac-4ef0-92d0-582f1ce95273": "a685c7f11395c1e14b681f88d836d9a810e715af6c01dba390db37a77fddcb4c"}`
- passages: brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-dae1a769b48a1d947ffd58bf (cited), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (context), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a6b82fa335a36bfda09cac26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93","kind":"exception","title":"Brussels low-emission zone, registration of vehicles with a foreign number plate (decree of 25 January 2018, art. 9, third paragraph): the request is made on paper in case of a technical problem or any other impediment to electronic communication, and the regularisation takes place on the spot when the vehicle is stopped by a mobile check","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren"},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e7","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat"},{"id":"e15","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e16","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>"}],"actor":{"text":"Whoever requests the registration of a vehicle with a foreign number plate under art. 9. Art. 9 does not say who must register; it names only the driver, for late registration.","evidenceIds":["e8","e2"]},"action":{"text":"Makes the registration request on paper instead of on the electronic form in case of a technical problem or any other impediment to electronic communication. When the vehicle is stopped by a mobile check, the regularisation takes place on the spot.","evidenceIds":["e4","e5","e15"]},"conditions":[{"text":"The registration is the one art. 9 requires for vehicles with a foreign number plate, normally requested on an electronic form before the vehicle drives in the zone or, if that was impossible, at the latest on the fifth day after. That duty, its time limits and the countries whose plates need no registration are stated in lk-718fea07-0cac-4ef0-92d0-582f1ce95273.","evidenceIds":["e8","e1","e2"]},{"text":"Paper: there is a technical problem or any other impediment to electronic communication.","evidenceIds":["e4","e15"]},{"text":"On the spot: the vehicle is stopped by a mobile check.","evidenceIds":["e5","e15"]}],"timing":[{"text":"When stopped by a mobile check, the regularisation takes place on the spot, during that check.","evidenceIds":["e5","e15"]},{"text":"Both sentences were inserted by art. 6, b) of the decree of 14 March 2024, which takes effect on the day of publication in the Belgian Official Gazette, 26 March 2024.","evidenceIds":["e6","e7","e16"]}],"limitations":["Sources: archived Brussels decree of 14 March 2024 (NUMAC 2024002730), which amends the decree of 25 January 2018, and the archived Justel consolidation of that decree up to 9 July 2026, which prints both sentences unchanged. In the decree of 17 September 2026, chapter 21 (arts. 29 and 30) amends only arts. 1, 2°, and 7 of the decree, not art. 9. Other later amendments and the French text were not checked.","The text does not say what 'deze regularisatie' covers beyond the preceding sentences of the paragraph, nor how a paper request is made or where it is sent.","The whole of art. 9, with the supporting documents, the five-year validity and the fine, is in lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6.","LR5 improvement 2026-12-25: narrowed to the paper request and the on-the-spot regularisation of art. 9, third paragraph. The duty to register before entry, the fifth-day limit, the exempt countries and the change of authority to Atlas.brussels are stated in lk-718fea07-0cac-4ef0-92d0-582f1ce95273, on which this record depends.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-718fea07-0cac-4ef0-92d0-582f1ce95273","evidenceIds":["e1"],"note":"Paper and on-the-spot are alternatives for the registration request that the first sentence of art. 9, third paragraph, requires on an electronic form before entry; the target states that duty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-26","evidenceIds":["e6","e7","e16"],"note":"Art. 8 of the decree of 14 March 2024: its art. 6, b), which replaced the third paragraph of art. 9 and contains both sentences, takes effect on the day of publication, 26 March 2024 (Justel note 4 under art. 9)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2e8a6068-877a-4b31-9d1f-92be269b39e1

- inputSha256: `28051223f32d82be857bbf30e65fc54004bb6af072b5477758c6a99c58632f97`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8d9f5c361efa5e4b5b131b6d (context), flemish-permit-free-acts-decree-2010-07-16/p-f9d51ed3810aca06b209473a (cited), flemish-permit-free-acts-decree-2010-07-16/p-e586142a503bf3c9bab36661 (cited), flemish-permit-free-acts-decree-2010-07-16/p-999d1597d3f5001aec0d828a (context), flemish-permit-free-acts-decree-2010-07-16/p-8480e827bb4a07e1d8e9a372 (cited), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","kind":"exception","title":"Permit-free acts decree arts. 4.1 to 4.4 (Justel text updated to 26 November 2026): in industrial areas in the broad sense, outside port areas, no urban-development permit is needed for constructions (not buildings or pavements) serving the existing industry, within 30 m of a mainly permitted building, at most 10 m high and 200 m² per project zone, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries; for pavements serving the existing industry where a special plan of aanleg or spatial implementation plan exists, within 30 m of a permitted building, a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone, at least 10 m from residential areas and from spatially vulnerable areas other than park areas and 3 m from boundaries; and for single-storey buildings of the function industry where such a plan exists, within 30 m of a permitted building, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from boundaries, at most 10 m high and 100 m² per project zone (and a ground area of at most 100 % of the already permitted ground area of the buildings), with a fire load below 350 MJ/m², fire compartmentation kept or 5 m from other buildings, and emergency access not reduced; all only if not in front of the building line, not in ecological network zones, without deforestation, not contrary to planning rules and with rainwater kept on the property","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"1� het betreft geen gebouwen of verhardingen;\n2� de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) tien meter in overige gebieden;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;\n6� de constructies liggen op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"2� voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"4� [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;\n5� de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"1� het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"4� in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) ��n bouwlaag en tien meter in overige gebieden;\n8� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;\n9� de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"1� ze zijn gelegen in een industriegebied in de ruime zin;\n2� ze liggen niet voor de rooilijn;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"4� ze gaan niet gepaard met een ontbossing;\n5� ze zijn niet strijdig met stedenbouwkundige voorschriften.]1\n[2 \"6� het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"1� de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"2� voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"5� [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"6� het gebouw ligt op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"3� ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"}],"actor":{"text":"Company operating in an industrial area in the broad sense (for example a contractor's own yard or workshop) and the builder it hires.","evidenceIds":["e1","e9","e13"]},"action":{"text":"May place constructions, lay pavements or erect small industrial buildings without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e6","e9"]},"conditions":[{"text":"Constructions: not buildings or pavements, serving the existing industry, within 30 m of the mainly permitted or deemed-permitted building, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, emergency access not reduced.","evidenceIds":["e1","e2","e4","e21"]},{"text":"Pavements: serving the existing industry, a special plan of aanleg or spatial implementation plan exists for the place, within 30 m of a mainly permitted or deemed-permitted building, at least 10 m from residential and spatially vulnerable areas (other than park areas) and 3 m from all plot boundaries.","evidenceIds":["e5","e7","e14","e15"]},{"text":"Buildings: function industry and business related to the existing activity, not an operator's dwelling; a special plan of aanleg or spatial implementation plan exists for the place; within 30 m of a mainly permitted or deemed-permitted building; at least 30 m from residential and spatially vulnerable areas (other than park areas) and 5 m from all plot boundaries; ground area (grondoppervlakte) at most 100 % of the already permitted ground area of the buildings; fire compartmentation rules stay applicable when attached, otherwise at least 5 m from other buildings; emergency access not reduced.","evidenceIds":["e8","e9","e11","e16","e17","e18","e19"]},{"text":"All: in an industrial area in the broad sense, not in front of the building line, not in a zone of the ecological infrastructure network designated in a management plan or species protection programme, without deforestation, not contrary to planning rules, rainwater not drained off the property (art. 4.4).","evidenceIds":["e12","e13","e20"]}],"quantities":[{"text":"Outside port areas: constructions at most 10 m high and 200 m² per project zone; pavements a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone; buildings one storey and at most 10 m, at most 100 m² per project zone, fire load below 350 MJ/m².","evidenceIds":["e3","e4","e6","e7","e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Port-area values (delineated sea-port areas: 50 m radius, 20 m height, 300 or 500 m²) were read but are not detailed. 'Project zone' is defined in art. 1.1 (p-5e852954790032a399c3d2f7, outside this batch, read as context).","Whether a contractor's yard activities are classified installations needing an environmental permit for operation is a separate question not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: arts. 4.1, 4.2 and 4.3, each read with art. 4.4, are also stated in the ACTIVE atomic records lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3), which also give the delimited seaport values; use those records. Corrected against the archived text: the 100 % limits of arts. 4.2, 4°, and 4.3, 5°, concern ground area (grondoppervlakte), not floor area, and the 30 m and 10 m setbacks of arts. 4.1, 6°, a), and 4.2, 5°, a), apply to residential areas and to spatially vulnerable areas other than park areas.","LR5 improvement 2026-12-25: merged into lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3); kept as history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"MERGED","reason":"Duplicate: arts. 4.1, 4.2 and 4.3 of the permit-free acts decree, each read with art. 4.4, are stated with the delimited seaport values in lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1, constructions), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2, paving) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3, buildings), from the Codex versions of 1 March 2026. This record is kept as history.","successorIds":["lk-c17b50d2-b4b1-440b-9288-16437ee1fc81","lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6","lk-31630df3-35b1-4391-8b50-b49eca2651cb"]}}
```

## lk-31630df3-35b1-4391-8b50-b49eca2651cb

- inputSha256: `a67e56cbff0349c00f78bc1b2df071159b9bdbb603ab2b9dc317dc29d0879049`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-ab72ed32d0f32333ec24c9df (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-879a98e88594a328ef0a3509 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-92d55bac1fbdc708b1472888 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f1c9df09dc7c27a731adbca0 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8e3f595eda68056d833c6729 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-427aa42350050312011d13eb (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-1b31f84009fb70ee965ea7ef (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31630df3-35b1-4391-8b50-b49eca2651cb","kind":"exception","title":"Permit-free acts decree art. 4.3 (chapter 4, acts in industrial areas; point 5° as replaced from 1 March 2026), read with art. 4.4: no environmental permit for urban-development acts is needed to erect a building with the function industry and business, related to the existing industry and business and not a company dwelling, where a special land-use plan or spatial implementation plan exists for the place, within 50 m of a mainly permitted or deemed-permitted building in a delimited seaport area (elsewhere 30 m), keeping fire-compartment conditions when attached to an existing building and otherwise at least 5 m from other buildings, with an exempted ground area of at most 100% of the already permitted building area and at most 500 m² per project zone in a delimited seaport area (elsewhere 100 m²), at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, of one storey and at most 20 m high in a delimited seaport area (elsewhere 10 m), without reducing access for emergency vehicles, with a fire load below 350 MJ/m², and only if the art. 4.4 conditions are met (industrial area in the broad sense, not in front of the building line, not in an ecological infrastructure zone, no deforestation, no conflict with urban-development rules, rainwater kept on site); the general exclusions of arts. 1.2 to 1.6 apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"vijf meter van alle perceelsgrenzen;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"bouwlaag en tien meter in overige gebieden;"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-038645ef0d7587a8a7c16a23","versionId":"1539369","versionStart":"2026-03-01","quote":"de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e16","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-92d55bac1fbdc708b1472888","versionId":"1539334","versionStart":"2026-03-01","quote":"In artikel 4.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt punt 5° vervangen door wat volgt:"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn gelegen in een industriegebied in de ruime zin;"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet voor de rooilijn;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze gaan niet gepaard met een ontbossing;"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein."},{"id":"e24","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;"},{"id":"e25","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;"},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-1b31f84009fb70ee965ea7ef","versionId":"1539331","versionStart":"2026-03-01","quote":"projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere"},{"id":"e28","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e29","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg,"},{"id":"e30","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e31","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen"},{"id":"e32","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;"},{"id":"e33","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."},{"id":"e34","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden"}],"actor":{"text":"Art. 4.3 names no actor: whoever erects such a building or has it erected, such as an industrial company and the contractor building for it.","evidenceIds":["e1"]},"action":{"text":"May erect such a building without an environmental permit for urban-development acts if all conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building has the function industry and business, is related to the existing industry and business and is not a company dwelling; a special land-use plan or spatial implementation plan exists for the place.","evidenceIds":["e2","e3"]},{"text":"It is erected within 50 m of a mainly permitted or deemed-permitted building in a delimited seaport area, or within 30 m of such a building in other areas.","evidenceIds":["e4","e5"]},{"text":"If attached to an existing, permitted or deemed-permitted building, the fire-compartment conditions continue to apply; otherwise it stands at least 5 m from other buildings.","evidenceIds":["e6"]},{"text":"The exempted ground area is at most 100% of the already permitted ground area of the buildings and at most 500 m² per project zone in a delimited seaport area, 100 m² per project zone elsewhere (point 5° as replaced from 1 March 2026).","evidenceIds":["e7","e8","e9","e16"]},{"text":"It lies at least 30 m from a residential area in the broad sense (any area designated for the building of residential dwellings, even if subject to special conditions, art. 1.1, 14°) and from a spatially vulnerable area other than a park area, and at least 5 m from all plot boundaries.","evidenceIds":["e10","e11","e34"]},{"text":"It has one storey and is at most 20 m high in a delimited seaport area, 10 m elsewhere.","evidenceIds":["e12","e13"]},{"text":"Access for emergency vehicles, including fire engines, is not reduced, and the fire load of the building is less than 350 MJ/m².","evidenceIds":["e14","e15"]},{"text":"Art. 4.4: the exemption applies only if the acts lie in an industrial area in the broad sense (any area designated for industry and business, art. 1.1, 5°), not in front of the building line, not in a zone of the network for ecological infrastructure designated in a management plan or species protection programme under arts. 50septies or 51 of the Nature Conservation Decree of 21 October 1997, involve no deforestation, do not conflict with urban-development regulations, and the rainwater falling on the constructions is not drained from the site.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e25"]},{"text":"Definitions (art. 1.1, version from 1 March 2026): a delimited seaport area is the area within the limits of the seaports of Ostend, Zeebrugge, Ghent and Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the Seaports Decree of 2 March 1999; a project zone is the spatially determinable area that, given the nature and size of the exempted act, is functionally and objectively necessary for carrying it out.","evidenceIds":["e24","e26"]}],"exceptions":[{"text":"General provisions of chapter 1: the decree applies without prejudice to other rules, in particular on protected monuments, townscapes, cultural-historical landscapes, archaeological sites and archaeology (art. 1.2); only for acts that do not conflict with regional, provincial or municipal urban-development regulations or with express conditions of environmental permits for urban-development acts (art. 1.3), or with municipal spatial implementation plans, special land-use plans and subdivision permits less than fifteen years old not on the municipal list (art. 1.4).","evidenceIds":["e27","e28","e29"]},{"text":"The decree does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up (art. 1.5), nor to acts wholly or partly in the 5 m strip from the top of the bank of classified watercourses or their bed, in the easement zone along ditches of general interest, or in a delimited riparian zone, unless carried out by, for or with the approval or authorisation of the manager of the watercourse or ditch (art. 1.6, from 1 January 2025).","evidenceIds":["e30","e31","e32"]}],"timing":[{"text":"Article version in force from 1 March 2026: point 5° was replaced by art. 8 of the amending decree of 6 February 2026, which entered into force on 1 March 2026 (its art. 27). Art. 4.4 in its version from 24 August 2024.","evidenceIds":["e16","e33","e17"]}],"quantities":[{"text":"Delimited seaport area: within 50 m, one storey and at most 20 m high, at most 500 m² per project zone. Elsewhere: within 30 m, one storey and at most 10 m high, at most 100 m² per project zone. In both cases at most 100% of the already permitted building area. Distances: at least 30 m from residential and spatially vulnerable areas (not park areas), 5 m from plot boundaries, 5 m from other buildings unless attached. Fire load below 350 MJ/m².","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e15"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor states art. 4.3 (buildings) in full with art. 4.4 and the general exclusions; the original held only the 500 m² seaport ceiling. The old seaport notification conditions (for example the fire-load class A statement printed in the Omgevingsvergunningsbesluit forms) are not the same as art. 4.3. Quotations checked against the archived texts.","Fire-compartment conditions referred to in point 4° are set by other rules (fire-safety regulations), not archived for this record.","Source: Codex Vlaanderen consolidation of the Flemish government decree of 16 July 2010 on urban-development acts that need no environmental permit (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…; no future article versions listed); the archived Justel text (flemish-permit-free-acts-decree-2010-07-16, updated to 26 November 2026) shows the same wording of arts. 4.1 to 4.4. The amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) has no transitional article; its art. 27 sets 1 March 2026. The wording of the replaced point before 1 March 2026 is not stated here.","Whether a site lies in an industrial area in the broad sense, a delimited seaport area, a residential area in the broad sense or a spatially vulnerable area depends on the applicable land-use plans and seaport delimitation, which are not archived. 'Woongebied in de ruime zin' is defined in art. 1.1, 14° (stated in the distance condition); 'ruimtelijk kwetsbaar gebied' is not defined in art. 1.1 of this decree, and which definition applies to it is not established here. Municipal and provincial urban-development regulations are not archived.","Per the report to the government on the amending decree (explanation, not operative text), the seaport rules of old art. 5 of the notification decree, repealed from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df), were dropped and this article was slightly extended instead.","For Flie: whether specific works are permit-free is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","LR5 improvement 2026-12-25: the definition of 'woongebied in de ruime zin' in art. 1.1, 14° (version from 1 March 2026) was quoted and added to the distance condition, and the limitation that called the term undefined was corrected; lk-2e8a6068-877a-4b31-9d1f-92be269b39e1, which stated arts. 4.1 to 4.3 together, is merged into this record for art. 4.3; the first limitation line was restated to describe only the split and its content.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e8"],"note":"Atomic successor: permit-free acts decree art. 4.3 (buildings in industrial areas, including delimited seaport areas)."},{"type":"MERGED_FROM","target":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","evidenceIds":["e2"],"note":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1 stated arts. 4.1, 4.2 and 4.3 together (Justel text, without the seaport values); its art. 4.3 part (buildings) is held in this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e24","e25","e26","e33","e34"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3, Art. 8, Art. 1.1, Art. 27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6

- inputSha256: `8b8c43f49eac3b53cfa0a052be87cbbd0c627d411dc3795d2f77dba15dfc39f8`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-038645ef0d7587a8a7c16a23 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-9017d4728cff0c6b69a9ab3b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-879a98e88594a328ef0a3509 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-92d55bac1fbdc708b1472888 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8e3f595eda68056d833c6729 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-427aa42350050312011d13eb (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-1b31f84009fb70ee965ea7ef (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6","kind":"exception","title":"Permit-free acts decree art. 4.2 (chapter 4, acts in industrial areas; point 4° as replaced from 1 March 2026), read with art. 4.4: no environmental permit for urban-development acts is needed to lay paving that serves the existing industry and business where a special land-use plan or spatial implementation plan exists for the place, within 50 m of a mainly permitted or deemed-permitted building or paving in a delimited seaport area (elsewhere 30 m of a building), with an exempted ground area of at most 100% of the already permitted paved area and at most 500 m² per project zone in a delimited seaport area (elsewhere 200 m²), at least 10 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 3 m from all plot boundaries, and only if the art. 4.4 conditions are met (industrial area in the broad sense, not in front of the building line, not in an ecological infrastructure zone, no deforestation, no conflict with urban-development rules, rainwater kept on site); the general exclusions of arts. 1.2 to 1.6 apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-930218ccc00746b9a41c570e","versionId":"1539368","versionStart":"2026-03-01","quote":"drie meter van alle perceelsgrenzen;"},{"id":"e11","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-879a98e88594a328ef0a3509","versionId":"1539333","versionStart":"2026-03-01","quote":"In artikel 4.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 4° vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn gelegen in een industriegebied in de ruime zin;"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet voor de rooilijn;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze gaan niet gepaard met een ontbossing;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein."},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-1b31f84009fb70ee965ea7ef","versionId":"1539331","versionStart":"2026-03-01","quote":"projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e24","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg,"},{"id":"e25","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;"},{"id":"e28","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."},{"id":"e29","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden"}],"actor":{"text":"Art. 4.2 names no actor: whoever lays such paving or has it laid, such as an industrial company and the contractor working for it.","evidenceIds":["e1"]},"action":{"text":"May lay paving serving the existing industry and business without an environmental permit for urban-development acts if all conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The paving serves the existing industry and business, and a special land-use plan or spatial implementation plan exists for the place.","evidenceIds":["e2","e3"]},{"text":"It is laid within 50 m of a mainly permitted or deemed-permitted building or paving in a delimited seaport area, or within 30 m of a mainly permitted or deemed-permitted building in other areas.","evidenceIds":["e4","e5"]},{"text":"The exempted ground area is at most 100% of the already permitted paved ground area and at most 500 m² per project zone in a delimited seaport area, 200 m² per project zone elsewhere (point 4° as replaced from 1 March 2026).","evidenceIds":["e6","e7","e8","e11"]},{"text":"The paving lies at least 10 m from a residential area in the broad sense (any area designated for the building of residential dwellings, even if subject to special conditions, art. 1.1, 14°) and from a spatially vulnerable area other than a park area, and at least 3 m from all plot boundaries.","evidenceIds":["e9","e10","e29"]},{"text":"Art. 4.4: the exemption applies only if the acts lie in an industrial area in the broad sense (any area designated for industry and business, art. 1.1, 5°), not in front of the building line, not in a zone of the network for ecological infrastructure designated in a management plan or species protection programme under arts. 50septies or 51 of the Nature Conservation Decree of 21 October 1997, involve no deforestation, do not conflict with urban-development regulations, and the rainwater falling on the constructions is not drained from the site.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e20"]},{"text":"Definitions (art. 1.1, version from 1 March 2026): a delimited seaport area is the area within the limits of the seaports of Ostend, Zeebrugge, Ghent and Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the Seaports Decree of 2 March 1999; a project zone is the spatially determinable area that, given the nature and size of the exempted act, is functionally and objectively necessary for carrying it out.","evidenceIds":["e19","e21"]}],"exceptions":[{"text":"General provisions of chapter 1: the decree applies without prejudice to other rules, in particular on protected monuments, townscapes, cultural-historical landscapes, archaeological sites and archaeology (art. 1.2); only for acts that do not conflict with regional, provincial or municipal urban-development regulations or with express conditions of environmental permits for urban-development acts (art. 1.3), or with municipal spatial implementation plans, special land-use plans and subdivision permits less than fifteen years old not on the municipal list (art. 1.4).","evidenceIds":["e22","e23","e24"]},{"text":"The decree does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up (art. 1.5), nor to acts wholly or partly in the 5 m strip from the top of the bank of classified watercourses or their bed, in the easement zone along ditches of general interest, or in a delimited riparian zone, unless carried out by, for or with the approval or authorisation of the manager of the watercourse or ditch (art. 1.6, from 1 January 2025).","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Article version in force from 1 March 2026: point 4° was replaced by art. 7 of the amending decree of 6 February 2026, which entered into force on 1 March 2026 (its art. 27). Art. 4.4 in its version from 24 August 2024.","evidenceIds":["e11","e28","e12"]}],"quantities":[{"text":"Delimited seaport area: within 50 m, at most 500 m² per project zone. Elsewhere: within 30 m, at most 200 m² per project zone. In both cases at most 100% of the already permitted paved area. Distances: at least 10 m from residential and spatially vulnerable areas (not park areas), 3 m from plot boundaries.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor states art. 4.2 (paving) in full with art. 4.4 and the general exclusions; the original held only the 500 m² seaport ceiling. Quotations checked against the archived texts.","Source: Codex Vlaanderen consolidation of the Flemish government decree of 16 July 2010 on urban-development acts that need no environmental permit (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…; no future article versions listed); the archived Justel text (flemish-permit-free-acts-decree-2010-07-16, updated to 26 November 2026) shows the same wording of arts. 4.1 to 4.4. The amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) has no transitional article; its art. 27 sets 1 March 2026. The wording of the replaced point before 1 March 2026 is not stated here.","Whether a site lies in an industrial area in the broad sense, a delimited seaport area, a residential area in the broad sense or a spatially vulnerable area depends on the applicable land-use plans and seaport delimitation, which are not archived. 'Woongebied in de ruime zin' is defined in art. 1.1, 14° (stated in the distance condition); 'ruimtelijk kwetsbaar gebied' is not defined in art. 1.1 of this decree, and which definition applies to it is not established here. Municipal and provincial urban-development regulations are not archived.","Per the report to the government on the amending decree (explanation, not operative text), the seaport rules of old art. 5 of the notification decree, repealed from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df), were dropped and this article was slightly extended instead.","For Flie: whether specific works are permit-free is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","LR5 improvement 2026-12-25: the definition of 'woongebied in de ruime zin' in art. 1.1, 14° (version from 1 March 2026) was quoted and added to the distance condition, and the limitation that called the term undefined was corrected; lk-2e8a6068-877a-4b31-9d1f-92be269b39e1, which stated arts. 4.1 to 4.3 together, is merged into this record for art. 4.2; the first limitation line was restated to describe only the split and its content.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e7"],"note":"Atomic successor: permit-free acts decree art. 4.2 (paving in industrial areas, including delimited seaport areas)."},{"type":"MERGED_FROM","target":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","evidenceIds":["e2"],"note":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1 stated arts. 4.1, 4.2 and 4.3 together (Justel text, without the seaport values); its art. 4.2 part (paving) is held in this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e19","e20","e21","e28","e29"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2, Art. 7, Art. 1.1, Art. 27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000155

- inputSha256: `019d06fe564b38fed522074a3a507dcedf61ab0a625a68351c9cb74f9c6cb77e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-2510ef56fbb5f0e7413d5038 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d7f5f77d3bf5b5c91dd2382 (cited), ovam-vlarem-i-annex1-2015-05-31/p-797c8e3014281e32db41252c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000155","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.8 gypsum processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d7f5f77d3bf5b5c91dd2382","quote":"20.3.8. Het drogen of calcineren van gips 1 Yk A J A\nof het produceren van gipsplaten\nen andere gipsproducten waarbij\nverbrandingseenheden met een\ntotaal nominaal thermisch\ningangsvermogen van meer dan\n20 MW worden gebruikt"}],"actor":{"text":"Annex I names no party: the row classifies an installation of historical rubric 20.3.8 whose operation began before 1 June 2015. Who must carry out the investigation follows from the Soil Decree and VLAREBO, not quoted here.","evidenceIds":["e1","e2"]},"action":{"text":"Annex I lists the drying or calcining of gypsum, or the production of plasterboard and other gypsum products, using combustion units with a total nominal thermal input of more than 20 MW, as a risk installation of category A.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation began before 1 June 2015 (art. 21, first paragraph, 1°). For operation begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not this row; that column was not read.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities as in DABM art. 5.1.1, 11°; mobile or movable installations or activities as in DABM art. 5.1.1, 10°; the use of waste for a functional hard surface on top of existing soil where the waste is clearly distinguishable from the soil material; installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Annex I footnote 4 applies correspondingly the explanations, remarks and exceptions stated in the description of the matching rubric of the VLAREM I list of 31 May 2015. In the archived unofficial consolidation of that list, the description of rubric 20.3.8 contains none; the row's remarks column (Bemerkingen) shows the symbol 'Yk'. Footnote 4 does not say whether what the list attaches to such column symbols also applies; that stays unknown.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Category A (Annex I legend): exploratory soil investigation compulsory on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e9"]}],"quantities":[{"text":"Above 20 MW.","evidenceIds":["e1"]}],"limitations":["Check the actual site facts, subsequent activities and supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes. DABM art. 5.1.1, 10° and 11° (meaning of mobile and temporary installations) was not read.","Unreviewed research on the archived Annex I classification. The VLAREM I list of 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Same rule in another record: ACTIVE record lk-889cc951-4068-4c77-9e38-0c8090998d9d states the same Annex I rubric 20.3.8 category A row from the Annex I table version 1356683, which reads word for word as the per-rubric item quoted here (version 1540441). Count the rule once.","LR5 improvement 2026-12-25: actor and action restated (Annex I classifies the installation and names no party); the footnote 4 exception now distinguishes the rubric description, which has no remark, from the 'Yk' symbol in the remarks column, whose effect stays unknown.","LR5 improvement 2026-12-25: the start-date split and the exclusions now rest on art. 21, first and second paragraphs (version from 12 February 2024), quoted as evidence, instead of an unquoted applicability note and an agency explanation; the category A legend and Annex I footnote 4, with the rubric 20.3.8 entry of the unofficial VLAREM I consolidation of 31 May 2015, were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e2"],"note":"Latest start among the quoted passages: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions, is archived in the version from 12 February 2024. The per-rubric item quoted for row 20.3.8 is archived in the version from 1 February 2016, so the classification probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7eee3320-826f-4df0-a9ef-25df005c4baa

- inputSha256: `c74ea76fd69613a67330137d4c249dc6cb76a26918bc370a191b69ba65b04f34`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (cited), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (context), flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (cited), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7eee3320-826f-4df0-a9ef-25df005c4baa","kind":"obligation","title":"Flemish Energiebesluit art. 6.4.1/6, § 3, first and second paragraphs (from 1 July 2022): the premiums of art. 6.4.1/1, first paragraph, 2°, 3° and 4°, count as one category of works and can only be applied for in one and the same premium application; the same holds for the premiums of art. 6.4.1/5, first paragraph, 2°, 3° and 4°","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e7e35217be8bdd125da67a49","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-e7e35217be8bdd125da67a49","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."}],"actor":{"text":"The investor who applies for a Flemish energy premium of art. 6.4.1/1 or 6.4.1/5.","evidenceIds":["e1","e2"]},"action":{"text":"Must apply in one and the same premium application for the premiums of art. 6.4.1/1, first paragraph, 2°, 3° and 4°, which count as one category of works; likewise for the premiums of art. 6.4.1/5, first paragraph, 2°, 3° and 4°.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The two sentences read the same in the 2022 wording put in by art. 23 of the decree of 4 February 2022 (in force 1 July 2022, art. 50, 2°), in publisher version 1527401 of art. 6.4.1/6 (1 July 2025 to 31 December 2026) and in version 1545978 (from 1 January 2027; art. 69 of the decree of 29 May 2026).","evidenceIds":["e5","e6","e7","e8","e1","e2","e3","e4","e9"]}],"limitations":["Sources: archived Codex Vlaanderen consolidation of the Energy Decision of 19 November 2010 (flemish-energy-decree-2010, versions 1527401 and 1545978 of art. 6.4.1/6) and the archived consolidated text of the Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums (flemish-single-desk-premiums-decree-2022-02-04, art. 23 and art. 50). The versions of art. 6.4.1/6 between 1 July 2022 and 30 June 2025 are not archived.","Which works art. 6.4.1/1, first paragraph, 2°, 3° and 4°, and art. 6.4.1/5, first paragraph, 2°, 3° and 4°, name is not stated here; those points may read differently in different versions and were not compared.","The five-year and ten-year bars on a new application for the same category of works (§ 3, third and fourth paragraphs) are separate rules, stated in lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684 and lk-8048817a-c9b4-48ef-9994-c50111bec685 (five years) and lk-8dd7889d-af6a-4fb1-a544-18723cc51335 and lk-bff6e9cc-5066-4ff8-b42b-7573220947cd (ten years).","The premium is requested by the investor, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Under art. 46 of the decree of 4 February 2022, premiums requested from the electricity distribution system operators before 1 July 2022 stay under the earlier wording of arts. 6.4.1 to 6.4.1/9.","LR5 improvement 2026-12-25: new record for § 3, first and second paragraphs, of art. 6.4.1/6, taken over from lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 (merged), with the 2025 and 2027 versions of the Energy Decision quoted next to the 2022 wording.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"MERGED_FROM","target":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250","evidenceIds":["e5","e6"],"note":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 stated the grouping of works of § 3, first and second paragraphs, together with the five-year and ten-year bars; the grouping of works is held in this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5","e6","e7","e8"],"note":"Entry into force of the decree of 4 February 2022 (art. 50, 2°); its art. 23, which replaces art. 6.4.1/6 of the Energy Decision with these sentences, is not among the exceptions there."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts: the sentences read the same in the versions from 1 July 2025 and 1 January 2027. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684

- inputSha256: `204df8e640d975a36700028d4adeefa8e84a50702cbcbc912b1f2d13373b6415`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (cited), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (cited), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684","kind":"prohibition","title":"Flemish Energiebesluit: Five-year repeat energy premium restriction (1 July 2022 to 31 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e7e35217be8bdd125da67a49","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"}],"actor":{"text":"Same investor","evidenceIds":["e1"]},"action":{"text":"Cannot request another premium for the same building and same awarded work category under the listed provisions within five years from the granted application's date","evidenceIds":["e1"]},"timing":[{"text":"This record covers the wording from 1 July 2022 up to and including 31 December 2026. The sentence reads the same in art. 6.4.1/6, § 3, third paragraph, version 1545978, which applies from 1 January 2027 (art. 69 of the decree of 29 May 2026 brings its arts. 17, 18 and 26 into force on that date); the rule continues unchanged from that date and is stated for that version by lk-8048817a-c9b4-48ef-9994-c50111bec685.","evidenceIds":["e5","e6"]},{"text":"The premiums of art. 6.4.1/5 (non-residential buildings) can be applied for until 28 February 2026 at the latest; no new application under that article is possible since then, so for those premiums the five-year bar only concerns applications granted on requests filed by that date.","evidenceIds":["e2"]},{"text":"Art. 6.4.1/1 (version from 1 January 2026) sets premium amounts only for applications filed before 1 July 2025 and from 1 July 2025 up to and including 28 February 2026; it contains no amount for later individual applications.","evidenceIds":["e3"]},{"text":"Not closed for every case: art. 6.4.1/2, § 2, third paragraph, 1° applies the art. 6.4.1/1, § 2 premiums to applications filed from 1 March 2026 by an association of co-owners for investments in the common parts of residential buildings (capped at 40% of eligible costs, without an m2 cap); the archived text gives no end date for this. Whether such an application counts as a premium 'vermeld in artikel 6.4.1/1' for the five-year bar is not settled by the text and stays unknown.","evidenceIds":["e4","e1"]}],"limitations":["Publisher version 1527401, recorded period 2025-07-01T00:00:00 to 2026-12-31T00:00:00; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","The quoted version is replaced on 1 January 2027 by version 1545978, which repeats the sentence word for word; that version is stated by lk-8048817a-c9b4-48ef-9994-c50111bec685, so this record ends on 31 December 2026. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.","Art. 66 of the decree of 29 May 2026 (p-1ba85ef08a11d2f6708239f4) keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027. The five-year bar names only premiums of arts. 6.4.1/1 and 6.4.1/5, and its wording is the same in both versions, so art. 66 does not change this rule or extend this record beyond 31 December 2026.","The third paragraph of § 3 reads identically in art. 6.4.1/6, version 1545978, from 1 January 2027 (e5); art. 18 of the decree of 29 May 2026 (p-cb907779d5159db7e3920032) amends only § 5, first paragraph, of art. 6.4.1/6.","LR5 improvement 2026-12-17 (package lp-1b65025d4d4b5c09c97f4087): added the closing date of 28 February 2026 for art. 6.4.1/5 premiums, the art. 6.4.1/1 amount periods, and the continuing art. 6.4.1/2, § 2 route for associations of co-owners from 1 March 2026 (so the end of new applications is stated only for art. 6.4.1/5 and individual art. 6.4.1/1 applications); noted that the 2027 version of § 3 is unchanged. Network-operator practice and the single-desk procedure were not checked.","The same sentence was put in § 3 when art. 23 of the decree of 4 February 2022 replaced art. 6.4.1/6 (p-4acd3ff82dcc79a686f5f91f, e7), in force from 1 July 2022 (art. 50, 2°, of that decree, e8 and e9). The versions of art. 6.4.1/6 between 1 July 2022 and 30 June 2025 are not archived, so a change to § 3 in that period and its reversal cannot be excluded. Under art. 46 of that decree, premiums requested from the electricity distribution system operators before 1 July 2022 stay under the earlier wording of arts. 6.4.1 to 6.4.1/9.","LR5 improvement 2026-12-25 (package lp-a52f0b0782b98e1fd8c1fd34): this record ends on 31 December 2026 (applicationUntil KNOWN 2027-01-01, exclusive), since version 1545978 from 1 January 2027 is stated by lk-8048817a-c9b4-48ef-9994-c50111bec685. The version 1545978 quotation and art. 69 of the decree of 29 May 2026 were added as evidence for the end date, and applicationFrom is now the start of the quoted version 1527401 (1 July 2025) instead of the start of the context articles (1 January 2026).","LR5 improvement 2026-12-25 (package lp-d0b8edc960b3863d230ab9b0): the two preceding limitation lines were restated to describe only the legal content, the cross-references and the change made; the rule, evidence, timing and dates are unchanged.","LR5 improvement 2026-12-25: lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 is merged into this record for the five-year bar; this record now starts on 1 July 2022 with the 2022 wording of § 3 (art. 23 and art. 50, 2°, of the decree of 4 February 2022, quoted as e7 to e9), and the cross-reference line was replaced by a statement of that origin and of the unarchived versions between 2022 and 2025. The grouping of works of § 3, first and second paragraphs, is stated in lk-7eee3320-826f-4df0-a9ef-25df005c4baa."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e7","e8","e9"],"note":"Start of art. 6.4.1/6, § 3, third paragraph, in the wording put in by art. 23 of the decree of 4 February 2022 (e7), which entered into force on 1 July 2022 (its art. 50, 2°; art. 23 is not among the exceptions there). Publisher version 1527401 (from 1 July 2025, e1) has the same sentence; the versions between 2022 and 2025 are not archived. The context articles quoted in the timing items are versions from 1 January 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6"],"note":"Exclusive, for this version. From 1 January 2027 version 1545978 repeats the sentence word for word (e5, e6); the rule continues and is stated for that version by lk-8048817a-c9b4-48ef-9994-c50111bec685."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"MERGED_FROM","target":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250","evidenceIds":["e7"],"note":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 stated this five-year bar in the 2022 wording of § 3 (art. 23 of the decree of 4 February 2022) together with the ten-year bar and the grouping of works; its five-year bar is held in this record."}]}
```

## lk-c17b50d2-b4b1-440b-9288-16437ee1fc81

- inputSha256: `1171211d8a6330a0ecc66c46ef851155563938f19f0f9de187d3b56ce44efb29`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16-codex/p-73566ae9256c5c4618935a55 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-774b07d9e24996c05c6ddb79 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-930218ccc00746b9a41c570e (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-96fa612104af220317177dd4 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-9017d4728cff0c6b69a9ab3b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-879a98e88594a328ef0a3509 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-ba59975285746dbdc3d93c41 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-8e3f595eda68056d833c6729 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-427aa42350050312011d13eb (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-1b31f84009fb70ee965ea7ef (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-b1ff0ae8d1443e6018721a46 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-01f3451f37685cba5383ab62 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-d7a4fccf269555d4f8f83cd0 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-03c47f66de1acf65fdf8a19a (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-f0429990d80e1b406a810b27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-0c8063a1ad7f92270adf7575 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-90a8f0e2cc1c29fb75a168d7 (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-d79192081c539466771db15e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-66fb8ed275e13f9eb47e4e27 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-45fa62d45d468a32cb9e75ae (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-8ad178910dd10b6d4d08324b (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-bdb6328e58f4f655ae2c666b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-e5b9988c96211d03e3368f6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c17b50d2-b4b1-440b-9288-16437ee1fc81","kind":"exception","title":"Permit-free acts decree art. 4.1 (chapter 4, acts in industrial areas; point 5° as replaced from 1 March 2026), read with art. 4.4: no environmental permit for urban-development acts is needed to place constructions that are not buildings or paving and serve the existing industry and business, within 50 m of the mainly permitted or deemed-permitted building or paving concerned in a delimited seaport area (elsewhere 30 m of the building), at most 20 m high in a delimited seaport area (elsewhere 10 m), with a total exempted area of at most 300 m² per project zone in a delimited seaport area (elsewhere 200 m²), at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, without reducing access for emergency vehicles, and only if the art. 4.4 conditions are met (industrial area in the broad sense, not in front of the building line, not in an ecological infrastructure zone, no deforestation, no conflict with urban-development rules, rainwater kept on site); the general exclusions of arts. 1.2 to 1.6 apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"het betreft geen gebouwen of verhardingen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"twintig meter als ze liggen binnen een afgebakend zeehavengebied;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"tien meter in overige gebieden;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"vijf meter van alle perceelsgrenzen;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-774b07d9e24996c05c6ddb79","versionId":"1539367","versionStart":"2026-03-01","quote":"de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e13","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-9017d4728cff0c6b69a9ab3b","versionId":"1539332","versionStart":"2026-03-01","quote":"In artikel 4.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 7 juni 2024, wordt punt 5° vervangen door wat volgt:"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn gelegen in een industriegebied in de ruime zin;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet voor de rooilijn;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze gaan niet gepaard met een ontbossing;"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-a6815242aed29e097b6ef95e","versionId":"1512641","versionStart":"2024-08-24","quote":"het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein."},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;"},{"id":"e22","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;"},{"id":"e23","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-1b31f84009fb70ee965ea7ef","versionId":"1539331","versionStart":"2026-03-01","quote":"projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken"},{"id":"e24","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-d7a4fccf269555d4f8f83cd0","versionId":"1278933","versionStart":"2016-06-01","quote":"De bepalingen van dit besluit zijn van toepassing, onverminderd andere"},{"id":"e25","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-03c47f66de1acf65fdf8a19a","versionId":"1285442","versionStart":"2017-02-23","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen."},{"id":"e26","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-90a8f0e2cc1c29fb75a168d7","versionId":"1354741","versionStart":"2018-11-22","quote":"De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg,"},{"id":"e27","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-0c8063a1ad7f92270adf7575","versionId":"1299054","versionStart":"2016-09-29","quote":"zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt."},{"id":"e28","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"De bepalingen van dit besluit zijn niet van toepassing op handelingen"},{"id":"e29","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-ba59975285746dbdc3d93c41","versionId":"1512635","versionStart":"2025-01-01","quote":"een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;"},{"id":"e30","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-bdb6328e58f4f655ae2c666b","versionId":"1539354","versionStart":"2026-03-01","quote":"Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026."},{"id":"e31","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-427aa42350050312011d13eb","versionId":"1539331","versionStart":"2026-03-01","quote":"woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden"}],"actor":{"text":"Art. 4.1 names no actor: whoever places such constructions or has them placed, such as an industrial company and the contractor building for it.","evidenceIds":["e1"]},"action":{"text":"May place constructions (not buildings or paving) serving the existing industry and business without an environmental permit for urban-development acts if all conditions are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The constructions are not buildings or paving and serve the existing industry and business.","evidenceIds":["e2","e3"]},{"text":"They are placed within 50 m of the mainly permitted or deemed-permitted building or paving concerned in a delimited seaport area, or within 30 m of the mainly permitted or deemed-permitted building concerned in other areas.","evidenceIds":["e4","e5"]},{"text":"They are at most 20 m high in a delimited seaport area, 10 m elsewhere.","evidenceIds":["e6","e7"]},{"text":"The total area of exempted constructions is at most 300 m² per project zone in a delimited seaport area and 200 m² per project zone elsewhere (point 5° as replaced from 1 March 2026).","evidenceIds":["e8","e9","e13"]},{"text":"They lie at least 30 m from a residential area in the broad sense (any area designated for the building of residential dwellings, even if subject to special conditions, art. 1.1, 14°) and from a spatially vulnerable area other than a park area, and at least 5 m from all plot boundaries.","evidenceIds":["e10","e11","e31"]},{"text":"Access for emergency vehicles, including fire engines, is not reduced.","evidenceIds":["e12"]},{"text":"Art. 4.4: the exemption applies only if the acts lie in an industrial area in the broad sense (any area designated for industry and business, art. 1.1, 5°), not in front of the building line, not in a zone of the network for ecological infrastructure designated in a management plan or species protection programme under arts. 50septies or 51 of the Nature Conservation Decree of 21 October 1997, involve no deforestation, do not conflict with urban-development regulations, and the rainwater falling on the constructions is not drained from the site.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e22"]},{"text":"Definitions (art. 1.1, version from 1 March 2026): a delimited seaport area is the area within the limits of the seaports of Ostend, Zeebrugge, Ghent and Antwerp as delimited in a spatial implementation plan or, failing that, under art. 3 of the Seaports Decree of 2 March 1999; a project zone is the spatially determinable area that, given the nature and size of the exempted act, is functionally and objectively necessary for carrying it out.","evidenceIds":["e21","e23"]}],"exceptions":[{"text":"General provisions of chapter 1: the decree applies without prejudice to other rules, in particular on protected monuments, townscapes, cultural-historical landscapes, archaeological sites and archaeology (art. 1.2); only for acts that do not conflict with regional, provincial or municipal urban-development regulations or with express conditions of environmental permits for urban-development acts (art. 1.3), or with municipal spatial implementation plans, special land-use plans and subdivision permits less than fifteen years old not on the municipal list (art. 1.4).","evidenceIds":["e24","e25","e26"]},{"text":"The decree does not apply to acts for which an environmental impact report, an appropriate assessment or a mobility study must be drawn up (art. 1.5), nor to acts wholly or partly in the 5 m strip from the top of the bank of classified watercourses or their bed, in the easement zone along ditches of general interest, or in a delimited riparian zone, unless carried out by, for or with the approval or authorisation of the manager of the watercourse or ditch (art. 1.6, from 1 January 2025).","evidenceIds":["e27","e28","e29"]}],"timing":[{"text":"Article version in force from 1 March 2026: point 5° was replaced by art. 6 of the amending decree of 6 February 2026, which entered into force on 1 March 2026 (its art. 27). Art. 4.4 in its version from 24 August 2024.","evidenceIds":["e13","e30","e14"]}],"quantities":[{"text":"Delimited seaport area: within 50 m, at most 20 m high, at most 300 m² per project zone. Elsewhere: within 30 m, at most 10 m high, at most 200 m² per project zone. Distances: at least 30 m from residential and spatially vulnerable areas (not park areas), 5 m from plot boundaries.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["LR5 improvement 2026-12-17: split from lk-72979cee-72b3-41bc-a522-72c4120461fc, which joined the repeal by the decree of 6 February 2026 with independently amendable rules of the permit-free acts decree (the architect condition of arts. 2.1 and 3.1, 2° and 4°, held in lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3, and the seaport ceilings of arts. 4.1 to 4.3). This successor states art. 4.1 (constructions) in full with art. 4.4 and the general exclusions; the original held only the 300 m² seaport ceiling. Quotations checked against the archived texts.","Source: Codex Vlaanderen consolidation of the Flemish government decree of 16 July 2010 on urban-development acts that need no environmental permit (flemish-permit-free-acts-decree-2010-07-16-codex, SHA-256 ce0e2a74…; no future article versions listed); the archived Justel text (flemish-permit-free-acts-decree-2010-07-16, updated to 26 November 2026) shows the same wording of arts. 4.1 to 4.4. The amending decree of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) has no transitional article; its art. 27 sets 1 March 2026. The wording of the replaced point before 1 March 2026 is not stated here.","Whether a site lies in an industrial area in the broad sense, a delimited seaport area, a residential area in the broad sense or a spatially vulnerable area depends on the applicable land-use plans and seaport delimitation, which are not archived. 'Woongebied in de ruime zin' is defined in art. 1.1, 14° (stated in the distance condition); 'ruimtelijk kwetsbaar gebied' is not defined in art. 1.1 of this decree, and which definition applies to it is not established here. Municipal and provincial urban-development regulations are not archived.","Per the report to the government on the amending decree (explanation, not operative text), the seaport rules of old art. 5 of the notification decree, repealed from 1 March 2026 (see lk-25165a94-d2ef-4f27-bdb1-3edc581a73df), were dropped and this article was slightly extended instead.","For Flie: whether specific works are permit-free is a question for the client and its architect; Flie may at most record the company's own assessment for a site as unvalidated office data.","LR5 improvement 2026-12-25: the definition of 'woongebied in de ruime zin' in art. 1.1, 14° (version from 1 March 2026) was quoted and added to the distance condition, and the limitation that called the term undefined was corrected; lk-2e8a6068-877a-4b31-9d1f-92be269b39e1, which stated arts. 4.1 to 4.3 together, is merged into this record for art. 4.1; the first limitation line was restated to describe only the split and its content.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-72979cee-72b3-41bc-a522-72c4120461fc","evidenceIds":["e8"],"note":"Atomic successor: permit-free acts decree art. 4.1 (constructions in industrial areas, including delimited seaport areas)."},{"type":"MERGED_FROM","target":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","evidenceIds":["e2"],"note":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1 stated arts. 4.1, 4.2 and 4.3 together (Justel text, without the seaport values); its art. 4.1 part (constructions) is held in this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e21","e22","e23","e30","e31"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.1, Art. 6, Art. 1.1, Art. 27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14

- inputSha256: `e615537f99fb52d85bb211d0e9cf1f2da42ca0acafa0d8b976ce5ba84d3aa0b6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (cited), flemish-vlarem-ii-1995/p-f53da3fd24974226d29faaa6 (cited), flemish-vlarem-ii-1995/p-c4674998e6944cee176d40a0 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc7b579358dae258c084c1e4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4d38640b17427e9fd6422636 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2e998f5edcc1c6773802f5e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a8ec35d3877c3b7909ff38d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8996307ce7db0cae8f6acaeb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5d82c21d3cd4aba7aaa4223c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 3 (Part 4, general environmental conditions for classified installations, version from 1 March 2009): when asbestos-containing material of the kinds listed in § 2, 1° to 3° is demolished or removed, fibre spread and exposure of persons are prevented by wetting or fixing the material, removing the elements one by one (preferably by hand, with hand tools or, as a last resort, slow-turning tools), not throwing and not breaking the materials and storing them in closed packaging; no minors may be present during the works and a P3 or equivalent dust mask is used","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"1° bevochtigen of fixeren van het materiaal;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"3° de materialen niet gooien;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"4° de materialen niet breken;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"5° de materialen opslaan in gesloten verpakkingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7cb7e8966a0b862be6a544d","versionStart":"2009-03-01","quote":"§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7cb7e8966a0b862be6a544d","versionStart":"2009-03-01","quote":"1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;\n3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7cb7e8966a0b862be6a544d","versionStart":"2009-03-01","quote":"Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4d38640b17427e9fd6422636","quote":"4.7.0.1. (01/03/2009 - ...)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-8996307ce7db0cae8f6acaeb","versionStart":"2009-03-01","quote":"§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :"}],"actor":{"text":"Whoever demolishes or removes asbestos-containing material of the kinds listed in § 2, 1° to 3° within a classified installation or activity, to which Part 4 applies (art. 3.1.1, § 1); the paragraph is impersonal and names no specific actor.","evidenceIds":["e1","e9","e10"]},"action":{"text":"Prevent fibre spread and exposure of persons to asbestos fibres by taking all five measures: (1) wetting or fixing the material; (2) removing the elements one by one, preferably by hand, using hand tools or, as a last resort, slow-turning tools; (3) not throwing the materials; (4) not breaking the materials; (5) storing the materials in closed packaging.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope: art. 4.7.0.1 sits in Part 4 of VLAREM II, general environmental conditions for classified installations; Parts 3, 4 and 5 apply to classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Trigger: the demolition and removal of asbestos-containing material referred to in § 2, 1°, 2° and 3°, that is applications removable by simple handling (for example easy unscrewing): (1°) undamaged bonded asbestos, or bonded asbestos without visible free fibres, whose removal does not change its condition; (2°) damaged bonded asbestos, or bonded asbestos with visible free fibres, in an outdoor application without third parties present, if its removal does not change its condition; (3°) asbestos-containing cords, seals or gaskets, brake linings and similar materials.","evidenceIds":["e1","e13","e14"]},{"text":"Other asbestos applications may only be removed by specialised companies (§ 2, last subparagraph); § 3 does not state the measures for them.","evidenceIds":["e15"]},{"text":"No minors may be present during the works.","evidenceIds":["e7"]},{"text":"A P3 or equivalent dust mask is used for personal protection against exposure.","evidenceIds":["e8"]}],"timing":[{"text":"During the demolition and removal works. Article version from 1 March 2009, still listed without an end date in the Codex copy of 13 December 2026.","evidenceIds":["e1","e12","e16","e17"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…). The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 4.7.0.1 as (01/03/2009 - ...) in its table of contents, with no later or future version, and holds the same wording of §§ 2 and 3. Later amendments and the authentic Belgian Official Gazette text were not verified. No transitional rule for existing situations is written in art. 4.7.0.1.","For non-classified installations, art. 6.4.0.1, § 3 (Part 6) has the same measures (with 'gesloten verpakking' in the singular); it is stated in lk-771179e8-347f-4706-88ff-8105fa664222. Whether works fall under a classified installation or activity is a fact for the permit or notification; Flie must not decide it.","Federal law is separate and not replaced: for employers whose workers work with asbestos, the codex on well-being at work, book VI, title 3, sets its own conditions (demolition and removal by recognised undertakings except simple operations, lk-2dc94770-8b07-43a6-ae27-e8f03239941e; conditions for simple handlings, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b). This regional environmental rule gives no permission under that federal law, and the two were not compared here.","Related: art. 4.7.0.1, § 5 bans high-speed mechanical tools, high-pressure water cleaners and air compressors for asbestos work (lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15). § 4 (asbestos applications are stored separately and not mixed with other demolition waste) is not stated here.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately.","LR5 improvement 2026-12-25: title, actor and conditions now cite art. 4.7.0.1, § 3, state the Part 4 classified-installation scope (art. 3.1.1, § 1) and the § 2, 1° to 3° materials that trigger the measures, and list each measure separately; legalValidity added from the archived versions.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e9","e10","e11","e12"],"note":"Later than strictly necessary. Latest start among the quoted parts: art. 3.1.1, § 1, on the scope of Parts 3 to 5, is archived in the version from 23 February 2017. Art. 4.7.0.1 is archived in the version from 1 March 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, including the Codex copy of 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f8974110-ec62-46e8-80b9-dbe599716ce6

- inputSha256: `2a64ae8cfe6bf9a02dc15625fdea4cb77ea0f5e18b8ed6985b2093b87c994653`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8974110-ec62-46e8-80b9-dbe599716ce6","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 2, first to fourth subparagraphs (dewatering of subrubric 53.2, version from 8 April 2025): the net volume of dewatering water extracted is limited as far as possible or returned underground with best available techniques, through return wells in the aquifer it was taken from or an infiltration facility (well, basin or ditch), without causing flooding for third parties; unless the permit states otherwise, returned water meets the groundwater quality standards for undesirable and toxic substances and pH, otherwise the VLAREBO groundwater guide value or, for hazardous substances, the reporting limit; water with a conductivity above 1600 µS/cm at 20 °C may only be returned into groundwater with the same or a higher conductivity, and water with more than 250 mg/l chloride only into groundwater with the same or a higher chloride concentration; for existing installations or activities a new, stricter value of the second subparagraph applies eighteen months after its publication","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:\n1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;\n2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;\n3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;\n2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for carrying out works or laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification. The paragraph is worded in the passive and names no addressee.","evidenceIds":["e1","e3","e8"]},"action":{"text":"Limits the net extracted volume as far as possible or returns it underground using best available techniques, via return wells in the aquifer it came from or an infiltration facility, without causing flooding for third parties.","evidenceIds":["e3"]},"conditions":[{"text":"Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for carrying out works or laying utilities, both including returning dewatering water to the ground and useful use of up to 5000 m³ of dewatering water a year. The classes of subrubric 53.2 are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","evidenceIds":["e1","e8"]},{"text":"Returned water meets (1) the groundwater quality standards of art. 2.4.1.1 § 2 for undesirable and toxic substances and pH, (2) otherwise the guide value of annex II of the VLAREBO decree of 14 December 2007, (3) for hazardous substances without such values, the reporting limit of the reference method (unless the permit states otherwise).","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may state otherwise, both for the quality standards of returned water and for the conductivity and chloride rule.","evidenceIds":["e4","e7"]},{"text":"Outside protection zone type III, rubric 53 exception d does not classify a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up. Such a dewatering is not an activity of subrubric 53.2, so art. 5.53.6.1.3 does not apply to it directly. The flows of rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2), not the flow of a single pump or well.","evidenceIds":["e1","e9","e10","e11"]}],"timing":[{"text":"For existing classified installations or activities, a new, stricter value as referred to in the second subparagraph (the quality standards, guide values and reporting limits of points 1° to 3°) applies after eighteen months, counted from the date of publication of the new values. Existing installations or activities are those that are permitted, acknowledged (akte genomen) or notified, or for which an application for an environmental permit for operating the classified installation or activity was filed, before the publication of the new value. The transition does not concern the conductivity and chloride rule of the third subparagraph.","evidenceIds":["e6"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Unless the permit states otherwise, dewatering water with a conductivity at 20 °C above 1600 µS/cm may only be returned underground if the receiving groundwater has the same or a higher conductivity.","evidenceIds":["e5","e7"]},{"text":"Unless the permit states otherwise, dewatering water with a chloride concentration above 250 mg/l may only be returned underground if the receiving groundwater has the same or a higher chloride concentration. This applies independently of the conductivity rule: water exceeding both values must meet both comparisons.","evidenceIds":["e5","e7"]}],"limitations":["Force: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.53.6.1.3 in its version 'vanaf 2025-04-08'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.53.6.1.1 and art. 5.53.6.1.3 as (08/04/2025 - ...) in its table of contents, with no later or future version, and contains art. 5.53.6.1.1 and § 2, first to fourth subparagraphs, unchanged. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Subrubric 53.2 and rubric 53 exception d are quoted from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 of VLAREM II, from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); the quoted wording occurs unchanged in the following version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, passage p-2401220003f4a1da2fe91e35). Whether a site lies in protection zone type III, the pumped volumes and the lowering are facts of the dewatering and the permit or notification; Flie must not infer them.","Dewatering that is not classified falls under art. 6.9.1.4 (Part 6, version from 8 April 2025), which imposes the order of the cascade (§ 3) but does not repeat the quality, conductivity and chloride rules of this paragraph; art. 6.2.2.1.2, § 5 makes the discharge of dewatering water depend on the cascade (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e). This record does not state that § 2 applies directly to non-classified dewatering.","The step order of the cascade is in art. 5.53.6.1.3 § 1 (lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c). The fifth to eighth subparagraphs of § 2 are stated in lk-133bf969-52cb-4844-9488-978c0debe0c4 and lk-9f5264aa-2a73-4ac6-ab45-c54c44d44654.","Art. 2.4.1.1, § 2 and annex II of the VLAREBO decree of 14 December 2007, to which the second subparagraph refers, were not read for this record; no numerical quality value is stated, and Flie must not conclude that returned water complies.","LR5 improvement 2026-12-25: the subrubric 53.2 scope and rubric 53 exception d are now quoted from annex 1 of VLAREM II, replacing the statement that the rubric is in VLAREM I and was not checked; the conductivity and chloride rules are stated as two independent conditions; the eighteen-month transition is limited to new stricter values of the second subparagraph and gives the defined category of existing installations or activities; currency checked in the 13 December 2026 Codex copy and legalValidity added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e8","e9","e10","e11"],"note":"Latest start among the quoted parts: the annex 1 version of rubric 53 is archived from 3 November 2026. Art. 5.53.6.1.1 and art. 5.53.6.1.3, § 2 are archived in the version from 8 April 2025; whether the quoted annex wording already applied before 3 November 2026 is not established by the quotations of this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification and exception d are stated in the target."}]}
```

## lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250

- inputSha256: `38c7e2e79afa4cf9596f355351e7f3c2272f3c0b008a9cb8c22b744504119175`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250","kind":"prohibition","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 3 in its 2022 wording): no new application for the same category of works on the same building for five or ten years; certain works form one category and go in one application","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e3"]},"action":{"text":"Cannot apply again for a premium for the same category of works on the same building during the waiting period.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The works of art. 6.4.1/1, first paragraph, 2°, 3° and 4° count as one category and can be applied for only in one application; the same holds for those of art. 6.4.1/5, first paragraph, 2°, 3° and 4°.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Five years from the application date of a granted premium of art. 6.4.1/1 or 6.4.1/5.","evidenceIds":["e3"]},{"text":"Ten years from the application date of a granted premium of art. 6.4.1/1/1 or 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","The waiting periods read the same in the archived Energy Decision (version from 1 July 2025).","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the waiting periods and the grouping of works.","LR5 improvement 2026-12-25: merged into lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684 (five-year bar) and lk-7eee3320-826f-4df0-a9ef-25df005c4baa (grouping of works); e4 now quotes the whole ten-year sentence; kept as history.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the waiting periods and the grouping of works."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5","e6"],"note":"Start of the Flemish Government Decree of 4 February 2022 (Art. 50, 2°). Its Art. 23, which replaces Art. 6.4.1/6 of the Energy Decision, is not among the exceptions. Requests filed before that date follow the older text (Art. 46)."},"applicationUntil":{"status":"UNKNOWN","note":"The end of the 2022 wording is not established. The archived Energy Decision keeps the same words in § 3 of Art. 6.4.1/6 in its versions of 1 July 2025 and 1 January 2027. Later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"MERGED","reason":"Duplicate: the five-year bar of art. 6.4.1/6, § 3, third paragraph, is stated by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684 (1 July 2022 to 31 December 2026) and lk-8048817a-c9b4-48ef-9994-c50111bec685 (from 1 January 2027), and the ten-year bar of the fourth paragraph by lk-8dd7889d-af6a-4fb1-a544-18723cc51335 (from 1 July 2025) and lk-bff6e9cc-5066-4ff8-b42b-7573220947cd (from 1 January 2027); the grouping of works of the first and second paragraphs continues in lk-7eee3320-826f-4df0-a9ef-25df005c4baa. This record is kept as history.","successorIds":["lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684","lk-7eee3320-826f-4df0-a9ef-25df005c4baa"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cbc7c775456b8f2dc64fc11f (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
5.30.0.2.
5.30.0.2. (... - ...)
5.30.0.3.
5.30.0.3. (19/04/2013 - ...)
5.30.0.4.
5.30.0.4. (02/10/2014 - ...)
5.30.0.5.
5.30.0.5. (19/04/2013 - ...)
5.30.0.6.
5.30.0.6. (04/10/2014 - ...)
5.30.0.7.
5.30.0.7. (23/02/2017 - ...)
5.30.0.7bis.
5.30.0.7bis. (05/09/2016 - ...)
5.30.0.8.
5.30.0.8. (31/03/2012 - ...)
[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]
5.30.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2a88a5a66c2f693425aeb5a2 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.30.1.1. (... - ...)
5.30.1.2.
5.30.1.2. (... - ...)
5.30.1.3.
5.30.1.3. (01/10/2019 - ...)
5.30.1.4.
5.30.1.4. (31/03/2012 - ...)
[Afdeling 5.30.2. Asfaltbetoncentrales (verv. BVR 16 mei 2014, art. 318, I: 4 oktober 2014)]
5.30.2.1.
5.30.2.1. (04/10/2014 - ...)
5.30.2.2.
5.30.2.2. (05/09/2016 - ...)
5.30.2.3.
5.30.2.3. (05/09/2016 - ...)
5.30.2.4.
5.30.2.4. (04/10/2014 - ...)
5.30.2.5.
5.30.2.5. (04/10/2014 - ...)
5.30.2.6.
5.30.2.6. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5bc786d2a6a49d8e08f51174 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 2 worden eveneens als nieuwe inrichtingen beschouwd, en dit voor wat de subrubriek 3.4. en 3.6.3. van de indelingslijst betreft, de hierna aangegeven ingedeelde inrichtingen die niet in werking waren op de erbij vermelde data, of waarvan de verwerkingscapaciteit sinds die data voor de desbetreffende stoffen met meer dan 100 % is vergroot:
- op 27 maart 1982, voor lozingen van kwik, zoals bedoeld in Richtlijn 82/176/EEG;
- op 24 oktober 1983, voor lozingen van cadmium, zoals bedoeld in Richtlijn 83/513/EEG;
- op 17 maart 1984, voor lozingen van kwik, zoals bedoeld in Richtlijn 84/156/EEG;
- op 17 oktober 1984, voor lozingen van hexachloorcyclohexaan (HCH), zoals bedoeld in Richtlijn 84/491/EEG;
- op 4 juli 1987, voor lozingen van tetrachloorkoolstof, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van DDT, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van 2,3,4,5,6-pentachloorfenol-l-hydroxy-benzeen en haar zouten (PCP), zoals be-doeld in Richtlijn 86/280/EEG;
- op 25 juni 1989, voor lozingen van aldrin, dieldrin, endrin en isodrin, zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbenzeen (HCB), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbutadieen (HCBD), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van chloroform, zoals bedoeld in Richtlijn 88/347/EEG;
- "de de subentiteit van het departement, bevoegd voor geluidshinder, bevoegd voor geluidshinder" : de subentiteit van het departement, bevoegd voor geluidshinder;
- "de afdeling, bevoegd voor het internationaal milieubeleid" : de subentiteit van het departement, bevoegd voor het internationaal beleid;
- "de Vlaamse minister" : de Vlaamse minister, bevoegd voor het leefmilieu;
- "de afdeling, bevoegd voor erkenningen" : de afdeling milieu, bevoegd voor de omgevingsvergunning : de afdeling binnen het Departement LNE van de Vlaamse overheid die bevoegd is voor de omgevingsvergunning;
- "gebied" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :
a) een gebied, bepaald in de gewestplannen, met bestemmingsvoorschriften als vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, en de ermee vergelijkbare gebieden;
b) een gebied, bepaald in de algemene of bijzondere plannen van aanleg;
c) als er een categorie van gebiedsaanduiding voor een gebied is aangegeven in de gewestelijke, provinciale of gemeentelijke ruimtelijke uitvoeringsplannen, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening een van de volgende categorieën van gebiedsaanduiding :
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd8809d6ece6341821f83a76 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-275e49bd8df7f0ca815c6177 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4b1778db45aaf2278b98e1 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 1.2.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-34030665bb225dc0df366df5 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft.
In zoverre de bepalingen waarop de afwijking betrekking heeft tevens zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt ze ook voor deze vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3770b179f1c045d1e83b1efb (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§ 2. De afwijking, vermeld in het eerste lid, is geldig tot een van de volgende gevallen zich voordoet :
1° de geldigheidsduur van de omgevingsvergunning waarop ze betrekking heeft verstrijkt;
2° als de afwijking voor een beperkte termijn is verleend : bij het verstrijken van die termijn;
3° als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, als gevolg van :
a) een evaluatie als vermeld in artikel 1.4.1.1 of 1.4.2.1, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
b) een verzoek of ambtshalve initiatief tot bijstelling van het voorwerp of de duur van de omgevingsvergunning, vermeld in artikel 83 van het decreet van 25 april 2014, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
4° de voorwaarden waarvan afwijking is verleend, worden opgeheven of vervangen door andere voorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a2927a31bad7d07e3db97ef (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 1.2.2ter.2. (vanaf 2017-02-23)
De afdeling Milieu, bevoegd voor de omgevingsvergunning, onderzoekt de ontvankelijkheid en volledigheid van de afwijkingsaanvraag.
Bij het onderzoek naar de ontvankelijkheid en volledigheid wordt nagegaan of de afwijkingsaanvraag de gegevens, vermeld in artikel. 1.2.2ter.1, § 2, bevat.
Als de afwijkingsaanvraag onvolledig is, vraagt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de aanvrager met een beveiligde zending de ontbrekende gegevens of documenten binnen een termijn van dertig dagen, die ingaat op de dag na de datum van de verzending van het volledigheidsverzoek, bij de aanvraag te voegen.
Het resultaat van het onderzoek naar de ontvankelijkheid en volledigheid van de afwijkingsaanvraag wordt met een beveiligde zending meegedeeld aan de aanvrager binnen een termijn van dertig dagen, die ingaat vanaf de dag na de datum waarop de aanvraag is ingediend of vanaf de dag na de datum waarop de ontbrekende gegevens en documenten zijn ontvangen.
Als de aanvrager nalaat de ontbrekende gegevens of documenten, vermeld in het derde lid, binnen de termijn van dertig dagen bij de afwijkingsaanvraag te voegen, wordt de afwijkingsaanvraag van rechtswege als onvolledig beschouwd.
Als de afwijkingsaanvraag onontvankelijk of onvolledig is, wordt de procedure definitief stopgezet.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9fd31ffcfaa296b934e1f92 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 1.2.2ter.3. (vanaf 2017-02-23)
Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels en voor afwijkingsaanvragen als vermeld in artikel 1.4 van titel III van het VLAREM, zal de afdeling Milieu, bevoegd voor de omgevingsvergunning, op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de aanvraag ontvankelijk en volledig is, de aanvraag ter beschikking stellen van de betrokken gemeente, met de opdracht om een openbaar onderzoek in te stellen.
Voor de organisatie van het openbaar onderzoek zijn de bepalingen van titel 3, hoofdstuk 5, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning van overeenkomstige toepassing, waarbij :
1° de vergunningsaanvraag of de aanvraag tot omgevingsvergunning moet worden gelezen als de afwijkingsaanvraag;
2° de vergunningsaanvrager moet worden gelezen als de aanvrager van de afwijkingsaanvraag.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bfee2d0b8d5db9062645182e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 1.2.2ter.4. (vanaf 2017-02-23)
Op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is, stelt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de afwijkingsaanvraag ter beschikking van de GOVC, vermeld in artikel 40 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, brengt aan de GOVC advies uit binnen een termijn van zestig dagen vanaf de dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is. De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan als ze dat noodzakelijk acht, het advies inwinnen van de adviesinstanties, vermeld in artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als de aanvrager bij het indienen van de afwijkingsaanvraag vraagt om gehoord te worden, wordt hij gehoord door de GOVC.
De GOVC brengt op basis van het aanvraagdossier, het advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en, in voorkomend geval, de adviezen die deze afdeling heeft ingewonnen, een advies uit binnen een termijn van negentig dagen vanaf de dag na de datum waarop de afwijkingsaanvraag aan haar ter beschikking is gesteld.
Voor de toepassing van dit artikel zetelen in de GOVC naast de personen, vermeld in artikel 40, § 1, 1° tot en met 4°, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, de adviesinstanties die over de afwijkingsaanvraag een advies hebben uitgebracht.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-fd06f9bf5107679ef9915583 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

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

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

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

### flemish-vlarem-ii-1995 p-4ca95e4b528db1cb908b71a8 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-301a03a32f49c17ef70950bb (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.30.0.2.
5.30.0.2. (... - ...)
5.30.0.3.
5.30.0.3. (19/04/2013 - ...)
5.30.0.4.
5.30.0.4. (02/10/2014 - ...)
5.30.0.5.
5.30.0.5. (19/04/2013 - ...)
5.30.0.6.
5.30.0.6. (04/10/2014 - ...)
5.30.0.7.
5.30.0.7. (23/02/2017 - ...)
5.30.0.7bis.
5.30.0.7bis. (05/09/2016 - ...)
5.30.0.8.
5.30.0.8. (31/03/2012 - ...)
[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]
5.30.1.1.
5.30.1.1. (... - ...)
5.30.1.2.
```

### flemish-vlarem-ii-1995 p-0fde12de262059c55b807190 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
5.30.1.2. (... - ...)
5.30.1.3.
5.30.1.3. (01/10/2019 - ...)
5.30.1.4.
5.30.1.4. (31/03/2012 - ...)
[Afdeling 5.30.2. Asfaltbetoncentrales (verv. BVR 16 mei 2014, art. 318, I: 4 oktober 2014)]
5.30.2.1.
5.30.2.1. (04/10/2014 - ...)
5.30.2.2.
5.30.2.2. (05/09/2016 - ...)
5.30.2.3.
5.30.2.3. (05/09/2016 - ...)
5.30.2.4.
5.30.2.4. (04/10/2014 - ...)
5.30.2.5.
5.30.2.5. (04/10/2014 - ...)
5.30.2.6.
5.30.2.6. (23/02/2017 - ...)
5.30.2.7.
5.30.2.7. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-dae1a769b48a1d947ffd58bf (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 6. In artikel 9 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° " opgeheven;
b) het derde lid wordt vervangen als volgt:
"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Inhoudstafel
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a6b82fa335a36bfda09cac26 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 10.De in artikel 3.2.20 van het Wetboek bedoelde contractuele of statutaire personeelsleden zijn de personeelsleden die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek.
[1 Voor de mobiele controle zijn de contractuele of statutaire personeelsleden bedoeld in artikel 3.2.20 van het Wetboek de personeelsleden van Brussel Mobiliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek]1
----------
(1)<BESL 2022-06-30/02, art. 6, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Eedaflegging
```

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-236bb62c07b42eac8ea5d508 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.1.[1 [2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw [3 of de betrokken hoofdzakelijk]3 vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° [4 de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2016-07-15/42, art. 10, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 668, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8d9f5c361efa5e4b5b131b6d (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(3)<BVR 2024-06-07/26, art. 7, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 6, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-f9d51ed3810aca06b209473a (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.2.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2017-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 10, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 7, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e586142a503bf3c9bab36661 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
```

### flemish-permit-free-acts-decree-2010-07-16 p-999d1597d3f5001aec0d828a (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 11, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 8, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8480e827bb4a07e1d8e9a372 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.4.[1 De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.]1
[2 "6° het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 13, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2023-02-10/14, art. 15, 019; Inwerkingtreding : 02-10-2023>
(3)<BVR 2024-06-07/26, art. 8, 021; Inwerkingtreding : 24-08-2024>
HOOFDSTUK 5. [1 - Land- en tuinbouw]1
----------
(1)<BVR 2014-01-17/15, art. 4, 004; Inwerkingtreding : 28-02-2014>
[1 Art. 5.1.][1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
[2 1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of [5 wordt niet afgevoerd van het eigen terrein]5;
c) de constructies zijn niet gelegen in [4 een van de volgende gebieden:
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-930218ccc00746b9a41c570e (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-038645ef0d7587a8a7c16a23 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ab72ed32d0f32333ec24c9df (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of wordt niet afgevoerd van het eigen terrein;
c) de constructies zijn niet gelegen in een van de volgende gebieden:
1) ...;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen;
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;
4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-879a98e88594a328ef0a3509 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
In artikel 4.2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 4° vervangen door wat volgt:
“4° de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-92d55bac1fbdc708b1472888 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6)

```text
In artikel 4.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt punt 5° vervangen door wat volgt:
“5° de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f1c9df09dc7c27a731adbca0 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb)

```text
In artikel 5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, wordt punt 3° wordt vervangen door wat volgt:
“3° schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd;”.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-ba59975285746dbdc3d93c41 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De bepalingen van dit besluit zijn niet van toepassing op handelingen die volledig of gedeeltelijk zijn gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen, alsook in de bedding van deze waterlopen;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
3° een afgebakende oeverzone als vermeld in artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
In afwijking van het eerste lid, is dit besluit van toepassing op handelingen, uitgevoerd door“, in opdracht van of na goedkeuring of machtiging van de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-a6815242aed29e097b6ef95e (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.
6° het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-19f86fb107ea7c7278daba5d (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde;
3° het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;
4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-8e3f595eda68056d833c6729 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze handelingen niet voor komen op bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-427aa42350050312011d13eb (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
3°/0. baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;
3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
3°/2 gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben. Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en bedrijvigheid, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° ...;
8° open afsluiting : afsluiting in draad of draadgaas;
8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn of voorgevellijnen van het hoofdgebouw ligt;
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-1b31f84009fb70ee965ea7ef (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-b1ff0ae8d1443e6018721a46 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° de handelingen, vermeld in artikel 2.1, 1° tot en met 5°, 8° tot en met 9°, 11° tot en met 14° en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van de betrokken hoofdzakelijk vergunde of vergund geachte residentiële woning of bedrijfswoning;
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° ...
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-01f3451f37685cba5383ab62 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d7a4fccf269555d4f8f83cd0 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De bepalingen van dit besluit zijn van toepassing, onverminderd andere regelgeving, inzonderheid de regelgeving inzake beschermde monumenten, beschermde stads- en dorpsgezichten, cultuurhistorische landschappen en archeologische sites, waarvoor een apart systeem van toelatingen geldt, en de regelgeving inzake archeologie.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-03c47f66de1acf65fdf8a19a (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gewestelijke, provinciale of gemeentelijke stedenbouwkundige verordeningen, of met de uitdrukkelijke voorwaarden van omgevingsvergunningen voor stedenbouwkundige handelingen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-f0429990d80e1b406a810b27 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de tijdelijke plaatsing van constructies, met uitzondering van publiciteitsinrichtingen, op voorwaarde dat aan de volgende voorwaarden voldaan is :
1° op hetzelfde goed wordt een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar niet overschreden. Op de eerste dag van de plaatsing van de constructie begint de periode van dertig dagen te lopen, ongeacht of de constructie de volle dertig dagen geplaatst blijft. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° de plaatsing gebeurt niet in een ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied;
3° de constructies brengen de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° de plaatsing gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-0c8063a1ad7f92270adf7575 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-90a8f0e2cc1c29fb75a168d7 (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De bepalingen van dit besluit zijn van toepassing, voor zover deze handelingen niet strijdig zijn met de voorschriften van gemeentelijke ruimtelijke uitvoeringsplannen, bijzondere plannen van aanleg, minder dan vijftien jaar oude verkavelingsvergunningen of minder dan vijftien jaar oude omgevingsvergunningen voor het verkavelen van gronden die niet opgenomen zijn in de gemeentelijke lijst, opgemaakt in toepassing van artikel 4.4.1, § 3 van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-d79192081c539466771db15e (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-66fb8ed275e13f9eb47e4e27 (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-45fa62d45d468a32cb9e75ae (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Voor de toepassing van dit artikel zijn de definities, vermeld in artikel 2 van de Publiciteitsverordening van 12 mei 2023, van toepassing.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig om de volgende handelingen uit te voeren, voor zover de handelingen voldoen aan de voorwaarden, vermeld in artikel 5, 6, 7 en 8 van de Publiciteitsverordening van 12 mei 2023:
1° het plaatsen of aanbrengen van niet-lichtgevende zaakgebonden publiciteitsinrichtingen aan een vergund of vergund geacht gebouw, met een totale oppervlakte van maximaal 4 vierkante meter per zaak;
2° het plaatsen of aanbrengen van publiciteitsinrichtingen op straatmeubilair dat geplaatst is door of in opdracht van een overheid, of op nutsvoorzieningen die behoren tot het openbaar domein, op voorwaarde dat de publiciteitsboodschap maximaal de helft van de oppervlakte of tijd inneemt;
3° het plaatsen of aanbrengen van publiciteitsinrichtingen die voortvloeien uit wettelijke of reglementaire bepalingen;
4° het plaatsen of aanbrengen van publiciteitsinrichtingen die alleen informatie van de overheid bevatten of die deel uitmaken van sensibiliseringscampagnes van de overheid;
5° het plaatsen of aanbrengen van publiciteitsinrichtingen door of in opdracht van een overheid met het oog op politieke affichage of affichage voor activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard;
6° het plaatsen of aanbrengen van publiciteitsinrichtingen voor verkiezingen van het Europees, Federaal of Vlaams Parlement, of voor provincie-, gemeente- of districtsraadsverkiezingen als de voorwaarden van het Lokaal en Provinciaal Kiesdecreet van 8 juli 2011 vervuld zijn;
7° het plaatsen of aanbrengen van publiciteitsinrichtingen op een onroerend goed, waarbij wordt bekendgemaakt dat dat goed te koop of te huur is als al de volgende voorwaarden vervuld zijn:
a) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per onroerend goed;
b) de publiciteitsinrichting wordt uiterlijk veertien dagen na de verhuring of verkoop verwijderd;
8° het plaatsen of aanbrengen van publiciteitsinrichtingen waarmee het publiek geïnformeerd wordt over tijdelijke en kleinschalige activiteiten van sociale, culturele, pedagogische, caritatieve, levensbeschouwelijke, sportieve en recreatieve aard als al de volgende voorwaarden vervuld zijn:
a) de publiciteitsinrichting wordt niet geplaatst of aangebracht op plaatsen waar de publiciteitsboodschap herkenbaar is vanaf autosnelwegen;
b) de publiciteitsinrichting wordt geplaatst of aangebracht in de gemeente waar de activiteit plaatsvindt of in de omliggende gemeenten;
c) de activiteit wordt georganiseerd door een niet-commerciële organisator;
d) de totale maximale oppervlakte bedraagt niet meer dan vier vierkante meter per bord;
e) er wordt maximaal een bord per perceel geplaatst of, bij percelen die een straatbreedte van meer dan vijftig lopende meter hebben, maximaal een bord per begonnen vijftig lopende meter aan de straat;
f) eventuele vermeldingen van sponsors bedragen maximaal een derde van de totale oppervlakte;
g) de publiciteitsinrichting wordt maximaal zestig dagen voor het begin van de activiteit geplaatst of aangebracht en wordt uiterlijk veertien dagen na de activiteit verwijderd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-8ad178910dd10b6d4d08324b (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
In artikel 23, §1, van het besluit van de Vlaamse Regering van 7 mei 2021 tot uitvoering van diverse bepalingen uit de wet van 28 december 1967 betreffende de onbevaarbare waterlopen en tot wijziging van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft het toezicht op de naleving van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, wordt het eerste lid opgeheven.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-bdb6328e58f4f655ae2c666b (cited by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Artikel 72 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening en dit besluit treden in werking op 1 maart 2026.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-e5b9988c96211d03e3368f6b (context by lk-31630df3-35b1-4391-8b50-b49eca2651cb, lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-774b07d9e24996c05c6ddb79 (cited by lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw of de betrokken hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-9017d4728cff0c6b69a9ab3b (cited by lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6, lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
In artikel 4.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 7 juni 2024, wordt punt 5° vervangen door wat volgt:
“5° de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a);”.
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
a) minder dan 10.000 ton eindproducten O
b) 10.000 ton eindproducten en meer A
2° voor remvoeringen, met een jaarproductie van:
a) minder dan 25 ton eindproducten O
b) 25 ton eindproducten en meer A
3° alsmede- voor andere toepassingsmogelijkheden van asbest- met een gebruik van:
a) minder dan 100 ton per jaar O
b) 100 ton per jaar en meer A
20.3.4. De fabricage van glas:
1° de fabricage van glas, met inbegrip van installaties voor de fabricage van glasvezels,
met een smeltcapaciteit per dag van:
a) 4 ton tot en met 20 ton O
b) meer dan 20 ton A
2° installaties voor het vervaardigen en behandelen van glas (met inbegrip van glasvezels) met een productie-capaciteit van 30.000 ton per jaar of meer. A
20.3.5. Het fabriceren van keramische producten door middel van verhitting, met name dakpannen, bakstenen, vuurvaste stenen, tegels, aardewerk of porselein met:
a) een totaal geïnstalleerde drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 100 kW tot en met 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
3° a) meer dan 1.000 kW als de inrichting volledig in een industriegebied ligt A
b) meer dan 500 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt A
```

### flemish-vlarebo-2007 p-9307f8c796479e4404f603f6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
b) een productiecapaciteit in gewicht van meer dan 75 ton per dag A
c) een ovencapaciteit van meer dan 4 m3 en met een plaatsingsdichtheid per oven van meer dan 300 kg/m3 A
20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de productie van alkenen, alkeenderivaten, monomeren en polymeren, niet begrepen in rubriek 7.3):
1° met een productiecapaciteit van minder dan 10 ton per jaar A, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.2. Chemische inrichtingen voor de fabricage van organische tussenproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.4.3. Inrichtingen voor de fabricage van anorganische chemische basisproducten, niet begrepen in rubriek 7:
1° met een productiecapaciteit van minder dan 10 ton per jaar B, I
2° met een productiecapaciteit van 10 ton per jaar of meer B, I
20.5. Diverse industrieën: Inrichtingen voor de chemische fabricage van papierpap met een productiecapaciteit van:
1° 1.000 ton tot en met 25.000 ton per jaar B
2° meer dan 25.000 ton per jaar B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
```

### flemish-vlarebo-2007 p-c3c879e7379c29d925ec6f5b (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Bijlage II
```

### ovam-vlarem-i-annex1-2015-05-31 p-2510ef56fbb5f0e7413d5038 (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
een industriegebied ligt
b) meer dan 100 kW tot 2 A A
en met 500 kW als de
inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
3° a) meer dan 1.000 kW als 1 N,M A P J A
de inrichting volledig in
een industriegebied ligt
b) meer dan 500 kW als 1 N,M A P J A
de inrichting volledig of
gedeeltelijk in een
ander gebied dan een
industriegebied ligt
b) een productiecapaciteit in 1 M,X,Yk A P J,R A,S
gewicht van meer dan 75 ton
per dag
c) een ovencapaciteit van meer 1 M,X A P J,R A,S
dan 4 m3 en met een
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d7f5f77d3bf5b5c91dd2382 (cited by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
plaatsingsdichtheid per oven
van meer dan 300 kg/m 3
20.3.6. Het smelten van minerale stoffen,
met inbegrip van installaties voor
de fabricage van mineraalvezels
met een smeltcapaciteit per dag
van :
1° 10 ton tot en met 20 ton 2
2° meer dan 20 ton 1 M,X A P J,R
20.3.7. De fabricage van koolstof (harde 1 X B E J,R
gebrande steenkool) of
elektrografiet door verbranding of
grafitisering
20.3.8. Het drogen of calcineren van gips 1 Yk A J A
of het produceren van gipsplaten
en andere gipsproducten waarbij
verbrandingseenheden met een
totaal nominaal thermisch
ingangsvermogen van meer dan
20 MW worden gebruikt
```

### ovam-vlarem-i-annex1-2015-05-31 p-797c8e3014281e32db41252c (context by lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Rubriek 20.4. Chemische industrie (zie ook rubriek 7)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 96/199
kingen nator verslag
20.4. Chemische industrie (zie ook rubriek 7)
20.4.1. Chemische inrichtingen voor de
productie van alkenen,
alkeenderivaten, monomeren en
polymeren, niet begrepen in
rubriek 7.3):
1° met een productiecapaciteit 2 A
van minder dan 10 ton per
jaar
2° met een productiecapaciteit 1 G,M A P J B
van 10 ton per jaar of meer
20.4.2. Chemische inrichtingen voor de
fabricage van organische
tussenproducten, niet begrepen
in rubriek 7:
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (cited by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-062ea6898ae290ef6a331717 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (cited by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-7eee3320-826f-4df0-a9ef-25df005c4baa, lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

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

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
...
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-73566ae9256c5c4618935a55 (context by lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° de handelingen, vermeld in artikel 3.1, 1° tot en met 5° en 7°/2 tot en met 13°, worden volledig uitgevoerd binnen een straal van 30 meter van het betrokken hoofdzakelijk vergund of vergund geacht gebouw;
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
3° ...;
4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-96fa612104af220317177dd4 (context by lk-c17b50d2-b4b1-440b-9288-16437ee1fc81)

```text
In artikel 3.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 3.1, 1° tot 5°” vervangen door de zinsnede “artikel 3.1, 1° tot en met 5°”;
2° er wordt een punt 4° toegevoegd, dat luidt als volgt:
“4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn.”.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-f53da3fd24974226d29faaa6 (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakkingen.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-c4674998e6944cee176d40a0 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-4844d8152bb0904ece1d735b (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 3. De informatie die is opgenomen in een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit die de indelingsrubriek 2.3.11 omvat, met uitzondering van wat betrekking heeft op het inert afval, afval uit de winning, de behandeling en de opslag van turf en het niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van categorie A, en met uitzondering van de afvalvoorzieningen vermeld in artikel 5.2.6.10.1, § 3, wordt beschikbaar gesteld aan de bevoegde nationale en communautaire statistische autoriteiten als dat voor statistische doeleinden wordt verlangd. Gevoelige informatie van louter commerciële aard, zoals informatie over zakelijke relaties en kostencomponenten en de omvang van economische mineralenreserves, wordt niet openbaar gemaakt.
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc7b579358dae258c084c1e4 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
4.5.7.1.2.
4.5.7.1.2. (05/09/2016 - ...)
[ Laden en lossen van goederen bij inrichtingen met een overdekte laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.3.
4.5.7.1.3. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een inpandige laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.4.
4.5.7.1.4. (05/09/2016 - ...)
[Manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.5.
4.5.7.1.5. (05/09/2016 - ...)
HOOFDSTUK 4.6. BEHEERSING VAN HINDER DOOR LICHT
4.6.0.1.
4.6.0.1. (... - ...)
4.6.0.2.
4.6.0.2. (... - ...)
4.6.0.3.
4.6.0.3. (... - ...)
4.6.0.4.
4.6.0.4. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4d38640b17427e9fd6422636 (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
4.6.0.5.
4.6.0.5. (01/10/2019 - ...)
HOOFDSTUK 4.7. BEHEERSING VAN ASBEST
4.7.0.1.
4.7.0.1. (01/03/2009 - ...)
4.7.0.2.
4.7.0.2. (... - ...)
4.7.0.3.
4.7.0.3. (01/10/2019 - ...)
[HOOFDSTUK 4.8. ...]
4.8.0.1.
4.8.0.1. (... - ...)
4.8.0.2.
4.8.0.2. (... - ...)
4.8.0.3.
4.8.0.3. (... - ...)
4.8.0.4.
4.8.0.4. (... - ...)
[HOOFDSTUK 4.9 ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
[Afdeling 4.9.1. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2e998f5edcc1c6773802f5e1 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
4.9.1.1.
4.9.1.1. (23/12/2022 - ...)
4.9.1.2.
4.9.1.2. (23/12/2022 - ...)
4.9.1.3.
4.9.1.3. (23/12/2022 - ...)
[Afdeling 4.9.2. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.2.1.
4.9.2.1. (23/12/2022 - ...)
4.9.2.2.
4.9.2.2. (23/12/2022 - ...)
[Afdeling 4.9.3. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.3.1.
4.9.3.1. (23/12/2022 - ...)
4.9.3.2.
4.9.3.2. (23/12/2022 - ...)
4.9.3.3.
4.9.3.3. (23/12/2022 - ...)
4.9.3.4.
4.9.3.4. (23/12/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a8ec35d3877c3b7909ff38d (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8996307ce7db0cae8f6acaeb (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakkingen.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5d82c21d3cd4aba7aaa4223c (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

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

