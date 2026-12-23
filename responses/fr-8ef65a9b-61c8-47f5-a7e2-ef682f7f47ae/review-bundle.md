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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-47315b62-9bf3-4f48-9df3-9829e368f487

- inputSha256: `4139de120e242c1d7334baddaeeb8cb5c4ae076c8079d12175a0c926cd3628ed`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (cited), flemish-vlarel-2010/p-838bfd55a70c736453870119 (cited), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (cited), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","kind":"financial","title":"VLAREL art. 54/1, § 2, with annex 18, B, and art. 55, § 2/2 (wording from 2 March 2025; amounts unchanged in the version from 1 January 2027): holders of a recognition pay a yearly supervision fee by 31 May, starting the year after the proof of recognition or the recognition was obtained: 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians and the airco-energy expert, 30 euro listed for vehicle air-conditioning technicians (whose recognition art. 54/1, § 4, 6° exempts from the fees), 100 euro for a drilling company's first discipline plus 25 euro per additional discipline, and 100 euro for a refrigeration or fire-protection company; an unpaid fee suspends the recognition by right 30 days after a formal notice and makes it lapse 30 days later","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-bf2368ed913f4ad41ded6ba7","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-838bfd55a70c736453870119","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro\nb) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f18698fe15aea237113d4cd9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."}],"actor":{"text":"Holders of a VLAREL recognition, including technicians and companies recognised by right.","evidenceIds":["e1","e2"]},"action":{"text":"Pay the yearly supervision fee into the fund for recognitions by 31 May of each year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Persons recognised by right pay no application fee (art. 54/1, § 5, 1°), only the yearly supervision fee.","evidenceIds":["e8"]}],"exceptions":[{"text":"Art. 54/1, § 4, 6° says the fees of §§ 1 and 2 do not apply to the recognition as vehicle air-conditioning technician, although annex 18, B still lists 30 euro for that category; how the two fit together is not settled by the text.","evidenceIds":["e11","e12","e4"]},{"text":"In exceptional cases the head of the competent division may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e13"]}],"timing":[{"text":"For persons recognised by right: yearly from the year after the proof of recognition was obtained, by 31 May; in other cases (such as drilling companies) yearly from the year after the recognition was granted, by 31 May.","evidenceIds":["e2","e3"]},{"text":"If unpaid after a formal notice, the recognition is suspended by right from 30 days after the notice was sent until payment, and lapses by right if still unpaid 30 days after the suspension began.","evidenceIds":["e7"]}],"quantities":[{"text":"25 euro per year for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians; annex 18, B lists 30 euro for vehicle air-conditioning technicians (but see the exception of art. 54/1, § 4, 6°).","evidenceIds":["e4"]},{"text":"25 euro per year for the airco-energy expert.","evidenceIds":["e5"]},{"text":"Drilling company 100 euro per year for a first discipline plus 25 euro per additional discipline; refrigeration company 100 euro; fire-protection company 100 euro.","evidenceIds":["e6"]}],"limitations":["Art. 54/1 allows indexation of the amounts (art. 54/2, passage p-895d00158733ce28b7a9a7f1); the indexed amounts published each year were not checked.","The application fee table (annex 18, A) and fee procedure belong to part B, except the drilling and fire-protection company rows cited in other propositions.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03), whose only change is that § 2, 1° lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators); the technicians and companies named here stay in § 2, 1° and 3°, and §§ 4, 5 and 6 keep the same wording; the supervision-fee rows for the technicians, the airco-energy expert, drilling, refrigeration and fire-protection companies are unchanged in annex 18 from 1 January 2027 (passages p-f2b5304d36a608f087734456, p-00d07ed4a213e557406e873b, p-8fac6c71bf06a5331fd62132 and p-eeeb36bf7260f9a9679f5e85), which only drops the rows for environmental coordinators and verifiers; art. 55, § 2/2, keeps the same wording in the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are gone. No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: split into lk-c3a006e8-ae94-428e-9469-85c41e2e846c (supervision fee with the art. 54/2 indexation) and lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6 (art. 55, § 2/2). The statement here that art. 54/1 'allows' indexation was wrong: art. 54/2, § 1 requires the amounts to be adjusted every year.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the yearly supervision fee of art. 54/1, § 2 (annex 18, B) with the suspension and lapse rule of art. 55, § 2/2, and stating base amounts as amounts payable; two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf asked for the indexation of art. 54/2 and a split. Original meaning and history are kept.","successorIds":["lk-c3a006e8-ae94-428e-9469-85c41e2e846c","lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6"]}}
```

## lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f

- inputSha256: `e34292765bfce801c97cf9d880d02b0b45b8a621132ea74985b90fd207e93b19`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (cited), flemish-vlarem-ii-1995/p-d825012be23839c412b939f0 (context), flemish-vlarem-ii-1995/p-8790b82c208fcbcf94ab877b (cited), flemish-vlarem-ii-1995/p-79f175108f9c193f6e2fa49d (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-2cf67269a1f3f87ae385c2d6 (context), flemish-vlarem-ii-1995/p-05f5d7c050d8ee6026d81f8c (cited), flemish-vlarem-ii-1995/p-a611b130a66a7e094d9c46a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f","kind":"threshold","title":"VLAREM II art. 5.6.1.2.1, § 2 (underground tanks for flammable liquids, section 5.6.1, version from 1 June 2015): a tank stands at least 3 m from the boundaries of third-party parcels (at least 1 m for a tank that is not part of a dispensing installation), at least 2 m from basements and 0.75 m from walls of the operator's own buildings, and at least 0.5 m from other tanks; these distance rules do not apply to existing tanks (art. 5.6.1.2.11) or to tanks first classified in rubric 6.4 on 1 June 2015 (art. 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da569a922f88b1773fe8e3f6","versionStart":"2015-06-01","quote":"ART. 5.6.1.2.1. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"§2. De afstand tussen de houder en de grenzen van de percelen van derden bedraagt ten minste drie meter."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"De afstand tussen de houder en de kelderruimte van eigen bedrijfsgebouwen, bedraagt ten minste twee meter. De afstand tussen de houder en de muur van eigen bedrijfsgebouwen bedraagt ten minste 0,75 meter. De onderlinge afstand tussen de houders bedraagt ten minste 0,5 meter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8790b82c208fcbcf94ab877b","versionStart":"2015-06-01","quote":"De afstand tussen de houder voor brandbare vloeistoffen die geen deel uitmaken van een verdeelinstallatie, en de grenzen van de percelen van derden bedraagt ten minste 1 meter."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05f5d7c050d8ee6026d81f8c","versionStart":"2025-01-01","quote":"§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."}],"actor":{"text":"The operator of a classified storage of flammable liquids in underground tanks. § 2 is worded impersonally and names no addressee; a contractor placing such a tank carries it out in practice.","evidenceIds":["e2"]},"action":{"text":"Places underground tanks at the minimum distances.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The 1 m distance to third-party boundaries applies to a tank for flammable liquids that is not part of a dispensing installation; otherwise 3 m.","evidenceIds":["e2","e4"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1); subsection 5.6.1.2 concerns underground tanks. Rubric 6.4 covers 'brandbare vloeistoffen' (liquids without a CLP hazard pictogram, and liquid fuels without GHS02, with a flash point above 60 °C up to 250 °C) from a total storage capacity of 200 l; GHS02-labelled liquid fuels are classified under rubric 17.3 instead.","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules do not apply to them (art. 5.6.1.2.11, § 2). When such a tank is replaced, the new tank meets all rules of the decree except the separation distances (§ 6); the text does not say whether the distances of § 2 are separation distances.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Underground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date (art. 5.6.1.2.12, § 1): the distance and prohibition rules and the separation distances do not apply to them, nor to their replacement tanks (art. 5.6.1.2.12, §§ 1 and 4).","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum distances: 3 m (or 1 m) to third-party parcel boundaries, 2 m to basements of own buildings, 0.75 m to walls of own buildings, 0.5 m between tanks.","evidenceIds":["e2","e3","e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.2.1 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Classification thresholds are not restated here: rubric 6.4 is lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 lk-220d70e6-d147-496a-839b-95f0be4b5c32; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The rubric 17 counterpart of art. 5.6.1.2.1 is art. 5.17.4.2.1 (lk-76060f03-883a-4f24-96fe-74e1a75214ec and the split record lk-f7addf79-5743-4b09-b250-dbf2cb71dd60).","Art. 5.6.1.2.12, § 6 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015 that became subject to stricter conditions) was read but not claimed. The Codex consolidation of 13 December 2026 lists arts. 5.6.1.2.1 ('01/06/2015 - ...'), 5.6.1.2.11 and 5.6.1.2.12 ('01/01/2025 - ...') with no end date.","Art. 5.6.1.2.1 is split over lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b (§ 1), lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f (§ 2) and lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0 (§ 3).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","For Flie: a ground-works or installation contractor placing an underground tank could keep a placement checklist with these distances as the office's own template; Flie must not compute compliance from site plans.","LR5 improvement 2026-12-23: split from the compound record lk-5379f79a-2bd4-41c3-974c-2ca275a7f689, which a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable requirements of art. 5.6.1.2.1 (§ 1 protection, § 2 distances, § 3 uplift), and a blind Opus initial review (claude-w25-rev-a) found the existing-tank and 2015 transitional exceptions of arts. 5.6.1.2.11 and 5.6.1.2.12 missing; this record states § 2 (minimum distances) with the existing-tank and 2015 exceptions. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5379f79a-2bd4-41c3-974c-2ca275a7f689","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.2.1, § 2."}]}
```

## lk-665d775a-17cd-46af-8a23-a553b05a875a

- inputSha256: `602867a10758eeb93f1e5379555a58ee71c560aba7b089fc22b1a38af799145e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-665d775a-17cd-46af-8a23-a553b05a875a","kind":"obligation","title":"VLAREL art. 53/6, 7°, 8°, 9°, 12° and 13° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company works on classified installations only when the permit or acknowledged notification is available, notifies the start of all drilling and backfilling works in advance through the Databank Ondergrond Vlaanderen web application to the competent authority and the department, keeps for the supervisors an inventory of all works of the last five years (unique DOV code, drilling report, permit date or a statement that the installation is not classified), sends at least every two months an inventory of works with the drilling reports in DOV format, sends the dewatering flow-meter data of VLAREM II art. 5.53.6.1.2, § 2 within the set terms and sends the report of VLAREM II art. 5.53.6.6.1 within two months","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e6"]},"action":{"text":"Work on classified installations only with the permit or acknowledged notification in hand; notify the start of all drilling and backfilling in advance through the DOV web application; keep a five-year inventory for supervisors; report works at least every two months through DOV; submit the dewatering data and the art. 5.53.6.6.1 report through DOV.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The inventory gives, per work, the unique DOV code, a drilling report and the date of the permit or acknowledged notification, or a statement that the work concerned a non-classified installation.","evidenceIds":["e2"]},{"text":"Drilling reports are submitted digitally in the format set by DOV.","evidenceIds":["e3"]}],"timing":[{"text":"Start of all drilling and backfilling notified in advance (no minimum notice period in VLAREL; VLAREM II sets two days for some works).","evidenceIds":["e1"]},{"text":"Inventory kept for the last five years; DOV inventory at least every two months; dewatering data within the terms of VLAREM II art. 5.53.6.1.2, § 2; the art. 5.53.6.6.1 report within two months.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["The two-day prior notice for groundwater extractions and boreholes comes from VLAREM II (existing propositions lk-2a600532-88b4-42c4-bcb0-160650067ecc and lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f), not from VLAREL.","Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","What the art. 5.53.6.6.1 report is (fourth subparagraph) was not read here.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): points 7° to 10°, 12° and 13° keep the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: split into lk-a7efa27e-7c78-4477-b590-80aabb1616fc (7°, with its clause on the applicable environmental conditions), lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b (8°), lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71 (9°), lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722 (12°, with the terms and transitional exclusion of VLAREM II art. 5.53.6.1.2, § 2, and DEPENDS_ON lk-8a43afdf-d5d4-459a-b13d-1fb56916d123) and lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8 (13°, with VLAREM II art. 5.53.6.6.1, fourth subparagraph).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining five use requirements of art. 53/6 (7°, 8°, 9°, 12°, 13°) with different triggers and deadlines; two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf asked for a split. Original meaning and history are kept.","successorIds":["lk-a7efa27e-7c78-4477-b590-80aabb1616fc","lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b","lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71","lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722","lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8"]}}
```

## lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c

- inputSha256: `b68a9d7e2e95f336ed308d2d1c99b4ace0b8e3d5eebafc3bf5e1689deb0bf08b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c","kind":"prohibition","title":"VLAREM II art. 5.6.1.1.10, first subparagraph, 8° (storage of flammable liquids, section 5.6.1, version from 1 January 2025): a tank cannot be filled with a liquid other than the one it was designed for, unless an examination under annex 5.17.2 by an environmental expert in the discipline of containers for gases or hazardous substances, or by a competent expert, has proven both that the tank is suitable and that the installation meets the requirements of the decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."}],"actor":{"text":"Not named: 8° is worded impersonally ('een houder kan niet gevuld worden').","evidenceIds":["e2"]},"action":{"text":"Does not fill a tank with a liquid other than the one it was designed for.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Filling with another liquid is allowed only after an examination under annex 5.17.2 by an environmental expert in the discipline of containers for gases or hazardous substances, or by a competent expert, has proven both conditions: the tank is suitable, and the installation meets the requirements of the decree.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Annexes 5.17.2 and 5.17.7 were not read.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° and 5° lk-57e864a3-be7a-4044-aa87-54c59134ef8f, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-23: split from the compound record lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined independent filling, equipment, change-of-liquid and overfill-system construction duties of arts. 5.6.1.1.10 and 5.6.1.1.11; this record states the change-of-liquid rule of 8°. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.1.10, first subparagraph, 8°."}]}
```

## lk-6c041baa-495b-44fe-96e6-bedc11bee9af

- inputSha256: `1b4b149cbc768fb581189c4c1a6796d0a9afb02789530a6a49b8b2bc3bcb148a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c041baa-495b-44fe-96e6-bedc11bee9af","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 15.4 (version from 3 November 2026): a non-domestic installation for washing motor vehicles and their trailers is class 3 when it lies wholly in an industrial area; when it lies wholly or partly in another area it is class 3 if fewer than 10 motor vehicles and their trailers are washed a day and class 2 if 10 or more are washed a day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:\n1° | volledig gelegen in een industriegebied | 3\n2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:\na) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2"}],"actor":{"text":"The operator of a non-domestic installation for washing motor vehicles and their trailers, for example a wash bay at a contractor's depot.","evidenceIds":["e2"]},"action":{"text":"Classifies the washing installation under rubric 15.4 by the area in which it lies and, outside a wholly industrial area, by the number of vehicles and trailers washed a day.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Wholly in an industrial area: class 3.","evidenceIds":["e2"]},{"text":"Wholly or partly in another area: fewer than 10 motor vehicles and their trailers washed a day class 3; 10 or more a day class 2.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"10 motor vehicles and their trailers washed a day (fewer than 10 class 3; 10 and more class 2) outside a wholly industrial area.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. The rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 10 tot 15.6. (03/11/2026 - ...)' with no end date. The amending decree behind the version from 3 November 2026 and the authentic annex as published were not compared.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether an installation lies 'volledig' in an industrial area or 'volledig of gedeeltelijk' in another area follows the 'gebied' definition (companion proposition) and the zoning of the site, which Flie does not know. The rubric does not define 'niet-huishoudelijk'.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Parking (rubric 15.1) and workshops (rubrics 15.2 and 15.3) are separate records (lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be, lk-911b8950-ec86-4a6e-87b7-38646efaaec6).","LR5 improvement 2026-12-23: split from the compound record lk-4c823001-9cb7-413a-903b-32e3bfbb98e5, which blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined three independent classification rules of rubric 15 for different installations; this record states rubric 15.4 (washing installations). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","evidenceIds":["e1"],"note":"Atomic successor: rubric 15.4."}]}
```

## lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b

- inputSha256: `7ff1cbffc42e3e4a848bd8f6ed474c4d0b738846939d9f7bece78f4b80d4f37e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (cited), flemish-vlarem-ii-1995/p-d825012be23839c412b939f0 (cited), flemish-vlarem-ii-1995/p-8790b82c208fcbcf94ab877b (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b","kind":"obligation","title":"VLAREM II art. 5.6.1.2.1, § 1 (underground tanks for flammable liquids, section 5.6.1, version from 1 June 2015): the required measures are taken to protect the tanks as far as possible against mechanical damage and corrosion; whether this applies to existing tanks and to tanks first classified on 1 June 2015 is not settled by the text (arts. 5.6.1.2.11 and 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da569a922f88b1773fe8e3f6","versionStart":"2015-06-01","quote":"ART. 5.6.1.2.1. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d825012be23839c412b939f0","versionStart":"2015-06-01","quote":"§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."}],"actor":{"text":"Not named: § 1 is worded in the passive. The record reads it as a condition for the operator of the classified storage; a contractor placing the tank carries it out in practice.","evidenceIds":["e2"]},"action":{"text":"Takes the required measures to protect underground tanks as far as possible against mechanical damage and corrosion.","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1); subsection 5.6.1.2 concerns underground tanks. Rubric 6.4 covers 'brandbare vloeistoffen' (liquids without a CLP hazard pictogram, and liquid fuels without GHS02, with a flash point above 60 °C up to 250 °C) from a total storage capacity of 200 l; GHS02-labelled liquid fuels are classified under rubric 17.3 instead.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM) and underground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date (art. 5.6.1.2.12, § 1): the section's provisions on the construction and installation method of the tanks do not apply to them (art. 5.6.1.2.11, § 2; art. 5.6.1.2.12, § 1). The text does not say whether the protection measures of § 1 are such a provision; this record does not resolve it.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.2.1 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Classification thresholds are not restated here: rubric 6.4 is lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 lk-220d70e6-d147-496a-839b-95f0be4b5c32; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The rubric 17 counterpart of art. 5.6.1.2.1 is art. 5.17.4.2.1 (lk-76060f03-883a-4f24-96fe-74e1a75214ec and the split record lk-f7addf79-5743-4b09-b250-dbf2cb71dd60).","Art. 5.6.1.2.12, § 6 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015 that became subject to stricter conditions) was read but not claimed. The Codex consolidation of 13 December 2026 lists arts. 5.6.1.2.1 ('01/06/2015 - ...'), 5.6.1.2.11 and 5.6.1.2.12 ('01/01/2025 - ...') with no end date.","Art. 5.6.1.2.1 is split over lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b (§ 1), lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f (§ 2) and lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0 (§ 3).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-23: split from the compound record lk-5379f79a-2bd4-41c3-974c-2ca275a7f689, which a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable requirements of art. 5.6.1.2.1 (§ 1 protection, § 2 distances, § 3 uplift), and a blind Opus initial review (claude-w25-rev-a) found the existing-tank and 2015 transitional exceptions of arts. 5.6.1.2.11 and 5.6.1.2.12 missing; this record states § 1 (protection against mechanical damage and corrosion). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5379f79a-2bd4-41c3-974c-2ca275a7f689","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.2.1, § 1."}]}
```

## lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1

- inputSha256: `80cda6290dc585ac26ecde84cb6bd29474ac34c1b52630bca7fab7b8b1bbad86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1","kind":"obligation","title":"VLAREM II art. 6.5.1.5, second paragraph, second sentence (private heating-oil storage installations of chapter 6.5, version from 1 January 2025): before delivery, at the fuel supplier's request, the installation certificate or the certificate of the last periodic check is shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"ART. 6.5.1.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Not named: the sentence is worded in the passive ('wordt ... voorgelegd'). The fuel supplier only makes the request and is not the addressee; that the certificate is shown by the person responsible for using or maintaining the tank is this record's reading, not stated in the text.","evidenceIds":["e2"]},"action":{"text":"Shows the installation certificate or the certificate of the last periodic check before delivery when the fuel supplier asks for it.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg; the storage installation is the whole of fixed tank(s), overfill system, pipes, any bund and leak-detection system and all accessories up to the combustion installation, serving to heat a building used mainly as a dwelling (art. 6.5.1.1, first paragraph).","evidenceIds":["e3"]},{"text":"The duty arises only on the fuel supplier's request; the text does not make it a condition of the other filling rules of art. 6.5.1.5.","evidenceIds":["e2"]}],"timing":[{"text":"Before delivery.","evidenceIds":["e2"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 6.5.1.1, 6.5.1.5, 6.5.5.2 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists them as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Art. 6.5.7.1 (version from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, and the chapter's provisions on 'verbods- en/of afstandsregels' and on construction and installation methods do not apply to them, without prejudice to the other provisions of the chapter. The text does not list which provisions those are. This record does not treat the certificate rule as one of them; that reading is not settled by the text.","The certificate of the periodic control is issued under art. 6.5.5.2, § 1; where the installation certificate is regulated was not traced here.","LR5 improvement 2026-12-23: split from the compound record lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined separate duties of art. 6.5.1.5 with different triggers and the supplier as a co-actor, with the chapter scope only in the limitations; this record states the duty to show the certificate at the supplier's request. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344","evidenceIds":["e1"],"note":"Atomic successor: art. 6.5.1.5, second paragraph, second sentence."}]}
```

## lk-911b8950-ec86-4a6e-87b7-38646efaaec6

- inputSha256: `3a28502df0473c2bb1d907f2851a26078d5294e216637da74db557b5cc8aad0d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-911b8950-ec86-4a6e-87b7-38646efaaec6","kind":"threshold","title":"VLAREM II annex 1, classification list, rubrics 15.2 and 15.3 (version from 3 November 2026): a workshop for the inspection, repair and maintenance of motor vehicles (including bodywork) is class 3, but class 2 when it uses more than 10 inspection pits or lifts and lies wholly in an industrial area, or more than 4 when it lies wholly or partly in another area","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A\n15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A\n2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A"}],"actor":{"text":"The operator of a workshop for the inspection, repair and maintenance of motor vehicles, for example a contractor's own vehicle or machine workshop at a depot.","evidenceIds":["e2"]},"action":{"text":"Classifies the workshop under rubric 15.2 or 15.3 by the number of inspection pits or lifts used and the area in which it lies.","evidenceIds":["e2"]},"conditions":[{"text":"Rubric 15.3: class 2 with more than 10 inspection pits or lifts if the installation lies wholly in an industrial area, or more than 4 if it lies wholly or partly in another area.","evidenceIds":["e2"]},{"text":"Rubric 15.2: other workshops of this kind than those of rubric 15.3: class 3.","evidenceIds":["e2"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 10 pits or lifts (wholly in an industrial area) or more than 4 (wholly or partly elsewhere) for class 2.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. The rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 10 tot 15.6. (03/11/2026 - ...)' with no end date. The amending decree behind the version from 3 November 2026 and the authentic annex as published were not compared.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether an installation lies 'volledig' in an industrial area or 'volledig of gedeeltelijk' in another area follows the 'gebied' definition (companion proposition) and the zoning of the site, which Flie does not know.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Parking (rubric 15.1) and washing installations (rubric 15.4) are separate records (lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be, lk-6c041baa-495b-44fe-96e6-bedc11bee9af).","LR5 improvement 2026-12-23: split from the compound record lk-4c823001-9cb7-413a-903b-32e3bfbb98e5, which blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined three independent classification rules of rubric 15 for different installations; this record states rubrics 15.2 and 15.3 (workshops). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","evidenceIds":["e1"],"note":"Atomic successor: rubrics 15.2 and 15.3."}]}
```

## lk-c614948d-42b8-4803-b319-b4a13aa78f78

- inputSha256: `7ba0cc5313aaba031b046707a60f701a0035f4a4ac5f641eaa96800be8a4d0a1`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context), flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (cited), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","kind":"obligation","title":"VLAREL arts. 39/1 and 58/1, § 2 (wording from 1 January 2026 and 1 July 2024): a recognised airco-energy expert shows his equipment on request, carries out the inspection of VLAREM II art. 5.16.3.3, § 3, 4°, correctly, gives the operator of the building after each inspection a report with the result, recommendations for cost-effective improvement of the system's energy performance and, where relevant, an evaluation of earlier recommendations, keeps inspection data and reports for at least three years, keeps a list of the previous calendar year's inspections and follows a refresher every five years; inspection reports may be sampled by a designated inspection body","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f)."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e9"]},"action":{"text":"Show equipment on request; carry out and interpret the inspection correctly; after each inspection give the building operator a report with the result and recommendations; keep inspection data and reports; keep a yearly list of inspections; follow the five-yearly refresher.","evidenceIds":["e1","e8","e2","e5","e6"]},"conditions":[{"text":"The report contains the inspection result, recommendations for cost-effective improvement of the energy performance and, where applicable, an evaluation of the previous recommendations.","evidenceIds":["e3"]},{"text":"Under art. 58/1, § 2, the competent division may at any time have the inspections or the inspection reports checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of the yearly inspection reports is checked.","evidenceIds":["e10","e7"]}],"timing":[{"text":"Inspection data and reports are kept at least three years and available to the competent authority and the inspection body; the overview list covers the previous calendar year; refresher every five years.","evidenceIds":["e4","e5","e6"]}],"limitations":["The report goes to the 'exploitant van het gebouw' (operator of the building); a contractor doing the inspection on behalf of a client should check who that is in each case.","Lapse for a missed refresher is in art. 55, § 2 (separate proposition).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split into lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4 (39/1, 1° and 2°), lk-a1ef41bf-0f96-489a-ba68-5867006e620f (3°), lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4 (4° and 5°) and lk-f574fa51-cbd1-40d1-b654-136d5223491c (art. 58/1, § 2, which covers both the inspections and the reports). Point 6° and the last subparagraph of art. 39/1 are not restated in a successor because lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f states them; point 6° also requires passing the refresher exam.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the use requirements of art. 39/1, first subparagraph, 1° to 6° of the airco-energy expert with the supervisory power of the competent division in art. 58/1, § 2; two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf asked for a split. Original meaning and history are kept.","successorIds":["lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4","lk-a1ef41bf-0f96-489a-ba68-5867006e620f","lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4","lk-f574fa51-cbd1-40d1-b654-136d5223491c"]}}
```

## lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be

- inputSha256: `78c493985bc66d0b4fe3c05f5cb887900b5569aa349600b4923502c20afb6a0d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 15.1 (version from 3 November 2026): a covered or uncovered space where 3 to 25 motor vehicles or trailers other than passenger cars, mopeds, motorcycles or rail vehicles are parked is class 3, and one where more than 25 are parked is class 2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3\n2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2"}],"actor":{"text":"The operator of a covered or uncovered space where motor vehicles or trailers are parked, for example a contractor's yard for trucks, vans that are not passenger cars or machine trailers.","evidenceIds":["e3"]},"action":{"text":"Classifies the parking space under rubric 15.1 by the number of motor vehicles or trailers, other than passenger cars, mopeds, motorcycles and rail vehicles, that are parked there.","evidenceIds":["e3"]},"conditions":[{"text":"3 to 25 such vehicles or trailers: class 3; more than 25: class 2.","evidenceIds":["e3"]}],"exceptions":[{"text":"Passenger cars, mopeds, motorcycles and vehicles as defined in art. 3, 73°, of the rail code of 30 August 2013 do not count; the definitions of passenger car and of moped and motorcycle refer to the royal decrees of 15 March 1968 and 1 December 1975.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"3 and 25 vehicles or trailers (3 to 25 inclusive class 3; more than 25 class 2).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. The rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 10 tot 15.6. (03/11/2026 - ...)' with no end date. The amending decree behind the version from 3 November 2026 and the authentic annex as published were not compared.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether a van counts as a 'personenwagen' follows from the technical regulation of 15 March 1968, not read here.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Workshops (rubrics 15.2 and 15.3) and washing installations (rubric 15.4) are separate records (lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-6c041baa-495b-44fe-96e6-bedc11bee9af).","LR5 improvement 2026-12-23: split from the compound record lk-4c823001-9cb7-413a-903b-32e3bfbb98e5, which blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined three independent classification rules of rubric 15 for different installations; this record states rubric 15.1 (parking). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","evidenceIds":["e1"],"note":"Atomic successor: rubric 15.1."}]}
```

## lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0

- inputSha256: `1b6ab8a3cd3f53ca592ce616fd1dcad4f1726d59e7912f2e37b8fc8a302da626`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (cited), flemish-vlarem-ii-1995/p-d825012be23839c412b939f0 (context), flemish-vlarem-ii-1995/p-8790b82c208fcbcf94ab877b (context), flemish-vlarem-ii-1995/p-79f175108f9c193f6e2fa49d (cited), flemish-vlarem-ii-1995/p-5aa6d5319b61d86b85815926 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (cited), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0","kind":"obligation","title":"VLAREM II art. 5.6.1.2.1, § 3 (underground tanks for flammable liquids, section 5.6.1, version from 1 June 2015): where there is a risk of flooding or high water, the necessary provisions are made to prevent empty tanks from being lifted; whether this applies to existing tanks and to tanks first classified on 1 June 2015 is not settled by the text (arts. 5.6.1.2.11 and 5.6.1.2.12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da569a922f88b1773fe8e3f6","versionStart":"2015-06-01","quote":"ART. 5.6.1.2.1. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79f175108f9c193f6e2fa49d","versionStart":"2015-06-01","quote":"§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8b411ef5992fafcf2d2afc2","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.12. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."}],"actor":{"text":"Not named: § 3 is worded in the passive. The record reads it as a condition for the operator of the classified storage; a contractor placing the tank carries it out in practice.","evidenceIds":["e2"]},"action":{"text":"Makes the necessary provisions to prevent empty underground tanks from being lifted.","evidenceIds":["e2"]},"conditions":[{"text":"Only where there is a risk of flooding or high water.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1); subsection 5.6.1.2 concerns underground tanks. Rubric 6.4 covers 'brandbare vloeistoffen' (liquids without a CLP hazard pictogram, and liquid fuels without GHS02, with a flash point above 60 °C up to 250 °C) from a total storage capacity of 200 l; GHS02-labelled liquid fuels are classified under rubric 17.3 instead.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11, § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending, tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection, and tanks notified before 1 July 1993 under title I of VLAREM) and underground tanks not classified before 1 June 2015 and classified in rubric 6.4 from that date (art. 5.6.1.2.12, § 1): the section's provisions on the construction and installation method of the tanks do not apply to them (art. 5.6.1.2.11, § 2; art. 5.6.1.2.12, § 1). The text does not say whether the anti-uplift provisions of § 3 are such a provision; this record does not resolve it.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.2.1 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Classification thresholds are not restated here: rubric 6.4 is lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 lk-220d70e6-d147-496a-839b-95f0be4b5c32; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The rubric 17 counterpart of art. 5.6.1.2.1 is art. 5.17.4.2.1 (lk-76060f03-883a-4f24-96fe-74e1a75214ec and the split record lk-f7addf79-5743-4b09-b250-dbf2cb71dd60).","Art. 5.6.1.2.12, § 6 (tanks permitted under the former rubrics 17.2 or 17.3 before 1 June 2015 that became subject to stricter conditions) was read but not claimed. The Codex consolidation of 13 December 2026 lists arts. 5.6.1.2.1 ('01/06/2015 - ...'), 5.6.1.2.11 and 5.6.1.2.12 ('01/01/2025 - ...') with no end date.","Art. 5.6.1.2.1 is split over lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b (§ 1), lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f (§ 2) and lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0 (§ 3).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-23: split from the compound record lk-5379f79a-2bd4-41c3-974c-2ca275a7f689, which a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable requirements of art. 5.6.1.2.1 (§ 1 protection, § 2 distances, § 3 uplift), and a blind Opus initial review (claude-w25-rev-a) found the existing-tank and 2015 transitional exceptions of arts. 5.6.1.2.11 and 5.6.1.2.12 missing; this record states § 3 (anti-uplift provisions where there is a risk of flooding or high water). Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5379f79a-2bd4-41c3-974c-2ca275a7f689","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.2.1, § 3."}]}
```

## lk-e460f98a-b51e-4912-bf86-d08ea661c13b

- inputSha256: `7ac931d40a4595996249e2e68260858b8f5403e7dc33ec3560f5a0a3e5b91258`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (cited), flemish-vlarem-ii-1995/p-c6a3338c6e1a5a4193a5d705 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e460f98a-b51e-4912-bf86-d08ea661c13b","kind":"obligation","title":"VLAREM II art. 5.6.1.1.11 (storage of flammable liquids, section 5.6.1, version from 1 January 2025): the overfill system is manufactured under a code of good practice of annex 5.17.7; the construction of a separately built system is checked under that annex and the operator holds the report of that check; for series-built systems the check may be limited to one prototype test per model and the operator holds a declaration of conformity for each series-built system; every overfill system carries an identification plate under annex 5.17.7","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."}],"actor":{"text":"The operator (exploitant) holds the construction-check report or the declarations of conformity; manufacture, the construction check and the identification plate are worded in the passive and name no addressee.","evidenceIds":["e3","e4"]},"action":{"text":"Holds, for a separately built overfill system, the report of its construction check and, for each series-built system, a declaration of conformity; uses an overfill system manufactured under a code of good practice of annex 5.17.7 and carrying an identification plate.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Separately built system: construction check under annex 5.17.7, report held by the operator.","evidenceIds":["e3"]},{"text":"Series-built systems: the construction check may be limited to one prototype test per model under annex 5.17.7; the operator holds a declaration of conformity for each system.","evidenceIds":["e4"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Annexes 5.17.2 and 5.17.7 were not read.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° and 5° lk-57e864a3-be7a-4044-aa87-54c59134ef8f, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-23: split from the compound record lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined independent filling, equipment, change-of-liquid and overfill-system construction duties of arts. 5.6.1.1.10 and 5.6.1.1.11; this record states the overfill-system construction and documentation rules of art. 5.6.1.1.11. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.1.11."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
b) type 2 | 500 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 500 euro
b) per bijkomende discipline | 125 euro
- bedrijf voor brandbeveiligingsapparatuur | 500 euro
B. Retributie voor de uitoefening van het toezicht op de erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 100 euro
- milieudeskundige in de discipline bodemcorrosie | 100 euro
- milieudeskundige in de discipline geluid en trillingen | 100 euro
- MER-deskundige
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- VR-deskundige | 100 euro
- airco-energiedeskundige | 25 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 100 euro
b) indien erkend als MER-deskundige | 25 euro
```

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- deskundige overstromingsattest | 100 euro
technici
- technicus vloeibare brandstof | 25 euro
- technicus gasvormige brandstof | 25 euro
- technicus stookolietanks | 25 euro
- koeltechnicus | 25 euro
- technicus voor brandbeveiligingsapparatuur | 25 euro
- technicus voor elektrische schakelinrichtingen | 25 euro
- technicus voor apparatuur die oplosmiddelen bevat | 25 euro
- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. Als de procedure tot schorsing of opheffing van de registratie wordt stopgezet, worden de monsternemer en het erkende laboratorium waarvoor de monsternemer geregistreerd is, daarvan op de hoogte gebracht.
BIJLAGE 18. (vanaf 2025-03-02 tot 2026-12-31)
Retributies voor de behandeling van de aanvraag en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu
A. Retributie voor de behandeling van de aanvraag tot erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 500 euro
- milieudeskundige in de discipline bodemcorrosie | 500 euro
- milieudeskundige in de discipline geluid en trillingen | 500 euro
- MER-deskundige
a) voor een eerste discipline indien niet erkend als MER-coördinator | 500 euro
b) voor een eerste discipline indien erkend als MER-coördinator | 125 euro
c) per bijkomende discipline | 125 euro
- VR-deskundige | 500 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 500 euro
b) indien erkend als MER-deskundige | 125 euro
- deskundige overstromingsattest | 500 euro
bodemsaneringsdeskundigen
a) type 1 | 250 euro
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-d825012be23839c412b939f0 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-8790b82c208fcbcf94ab877b (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§2. De afstand tussen de houder en de grenzen van de percelen van derden bedraagt ten minste drie meter. De afstand tussen de houder en de kelderruimte van eigen bedrijfsgebouwen, bedraagt ten minste twee meter. De afstand tussen de houder en de muur van eigen bedrijfsgebouwen bedraagt ten minste 0,75 meter. De onderlinge afstand tussen de houders bedraagt ten minste 0,5 meter.
De afstand tussen de houder voor brandbare vloeistoffen die geen deel uitmaken van een verdeelinstallatie, en de grenzen van de percelen van derden bedraagt ten minste 1 meter.
```

### flemish-vlarem-ii-1995 p-79f175108f9c193f6e2fa49d (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§3. Bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat de ledige houders zouden worden opgelicht.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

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

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f, lk-6dfac03c-4727-41ac-8415-96dcd10a2d3b, lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-2cf67269a1f3f87ae385c2d6 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f)

```text
§3. Voor houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesusteem.
Het lekdetectiesysteem is evenmin verplicht voor houders, vermeld in paragraaf 1, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-05f5d7c050d8ee6026d81f8c (cited by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f)

```text
§4. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-a611b130a66a7e094d9c46a2 (context by lk-602fa25a-9235-4bd2-8c3b-b3f99a005e5f)

```text
§5. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.6.1.2.11, §1, tweede lid.
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-665d775a-17cd-46af-8a23-a553b05a875a)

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

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-665d775a-17cd-46af-8a23-a553b05a875a)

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

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-665d775a-17cd-46af-8a23-a553b05a875a)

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

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c, lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-febb129f11bede889110a7f2 (context by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
c) | in een agrarisch gebied :
1° met plaatsen voor 50 tot en met 400 gespeende dieren | 2
2° met plaatsen voor meer dan 400 gespeende dieren | 1 | | N
9.7. | Kleine zoogdieren Inrichtingen waarin konijnen, knaagdieren, katten, en dergelijke, andere dan deze ingedeeld in rubriek 9.1, 9.8 en 9.9, gefokt of gehouden worden: met inbegrip van: - de installatie(s) voor de bewerking of verwerking van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de installatie(s) voor de compostering van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest met groenafval afkomstig van de eigen inrichting en de bij de inrichting horende gronden.
a) | in een gebied ander dan woongebieden met landelijk karakter en agrarische gebieden:
1° | met plaatsen voor 20 tot en met 50 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 50 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 20 tot en met 100 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 100 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 20 tot en met 150 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 150 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
9.8. | Inrichtingen waarin pelsdieren worden gehouden, andere dan deze vermeld in rubriek 9.1 en 9.7 (vossen, marterachtigen, beverachtigen, chinchilla's en dergelijke): met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | 20 tot en met 300 dieren | 3
b) | meer dan 300 tot en met 5.000 dieren | 2 | | N
c) | meer dan 5000 dieren | 1 | | N
```

### flemish-vlarem-ii-1995 p-d5c6d60db8ebe82314cea22c (cited by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
9.9. | honden: inrichtingen waarin honden worden gehouden, inrichtingen voor het africhten van honden, hondenkennels en dergelijke:
1° | 5 tot en met 10 volwassen dieren | 3
2° | meer dan 10 volwassen dieren | 2 | | N
Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)
10. | Dranken
10.1. | mouterijen, bierbrouwerijen, alsook inrichtingen voor het bereiden van spuitwaters, frisdranken, alcoholische dranken of likeuren, cider, vruchtenwijn, schuimwijn, enzovoort, alsook drankconditioneringsbedrijven en bottelarijen, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.2. | spiritus- en gistfabrieken, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1 000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.3. | [...]
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (cited by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-6c041baa-495b-44fe-96e6-bedc11bee9af, lk-911b8950-ec86-4a6e-87b7-38646efaaec6, lk-d8f32e20-d3d9-42bd-af3f-99aa2b7c66be)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-6c041baa-495b-44fe-96e6-bedc11bee9af)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-7dd6d544-d4ea-49f9-be8f-9c408e1acce1)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART 39/1. (vanaf 2026-01-01)
De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;
3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem. Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;
4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is. Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;
5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;
6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f).
Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken.
```

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarem-ii-1995 p-5aa6d5319b61d86b85815926 (context by lk-dd1f31e0-18c8-4267-86b1-6c66f29a39c0)

```text
ART. 5.6.1.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (cited by lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c6a3338c6e1a5a4193a5d705 (context by lk-e460f98a-b51e-4912-bf86-d08ea661c13b)

```text
ART 5.6.1.1.14. (vanaf 2025-01-01)
Het permanente lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwde lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

