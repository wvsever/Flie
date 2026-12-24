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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-c3a006e8-ae94-428e-9469-85c41e2e846c

- inputSha256: `c17d81262e983647865fe465a3f5ae4a22f5b0079a00c3147072eaddc14c6688`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (cited), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (cited), flemish-vlarel-2010/p-838bfd55a70c736453870119 (cited), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (cited), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context), flemish-vlarel-2010/p-22dbcad7970e3eeb73072530 (cited), flemish-vlarel-2010/p-895d00158733ce28b7a9a7f1 (cited), flemish-vlarel-2010/p-67247f086065dca14690e3ed (cited), flemish-vlarel-2010/p-3e94edd49a4a8fa500f0f6fc (context), flemish-vlarel-2010/p-3dad9bd69c68bfa71ab9d39d (context), flemish-vlarel-2010/p-05ca564b477692740f383bdc (context), flemish-vlarel-2010/p-299cc69857e00108a6372012 (cited), flemish-vlarel-2010/p-8b8dd39db440c2b699a22c88 (cited), flemish-vlarel-2010/p-e71c015e562c06a16c163820 (context), flemish-vlarel-2010/p-f2b5304d36a608f087734456 (cited), flemish-vlarel-2010/p-00d07ed4a213e557406e873b (cited), flemish-vlarel-2010/p-8fac6c71bf06a5331fd62132 (cited), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (cited), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-c92d628ecb95fd10fc84e843 (cited), flemish-vlarel-2010/p-a1783c31a444c6e256d03d1e (cited), flemish-vlarel-2010/p-d3e2c0b2088ecfe8d0048d03 (cited), flemish-vlarel-2010/p-79cff4229780f473ec515fbb (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-59b06e74dbfee9427c9cc544 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3e6d1224b7c2e4595cb14930 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (context), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a006e8-ae94-428e-9469-85c41e2e846c","kind":"financial","title":"VLAREL art. 54/1, §§ 2 to 6, with annex 18, B, and art. 54/2 (art. 54/1 and annex 18: versions from 2 March 2025 to 31 December 2026 and from 1 January 2027, with the same base amounts; art. 54/2: wording from 3 May 2013): holders of the recognitions listed below pay a yearly supervision fee by 31 May, starting the year after the proof of recognition or the recognition was obtained; annex 18, B gives base amounts that art. 54/2, § 1 adjusts every year to the health index (index of October of the previous year over the October 2010 index of 113.46, base year 2004, rounded to a whole number), and the indexed amounts are published yearly on the competent division's website: base 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians and the airco-energy expert, 30 euro listed for vehicle air-conditioning technicians (whose recognition art. 54/1, § 4, 6° exempts from the fees), 100 euro for a drilling company's first discipline plus 25 euro per additional discipline, and 100 euro for a refrigeration or fire-protection company; training centres and inspection bodies pay no fee","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-bf2368ed913f4ad41ded6ba7","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-838bfd55a70c736453870119","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro\nb) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f18698fe15aea237113d4cd9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex op basis van de volgende formule :\nretributiebedrag x het nieuwe indexcijfer / het basisindexcijfer."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"Het nieuwe indexcijfer is de gezondheidsindex van de maand oktober van het voorgaande jaar, en het basisindexcijfer is de gezondheidsindex van oktober 2010, namelijk 113,46 met het jaar 2004 als basisjaar. De retributiebedragen worden afgerond op een geheel getal."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-67247f086065dca14690e3ed","versionStart":"2013-05-03","quote":"§ 2. De geïndexeerde retributiebedragen worden jaarlijks gepubliceerd op de website van de bevoegde afdeling, uiterlijk vijftien dagen voorafgaand aan het jaar waarvoor de retributiebedragen gelden."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-1ffdbd49b3cf6a7806733f38","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:\n1° de opleidingscentra, vermeld in artikel 6, 4° ;\n2° de keuringsinstellingen, vermeld in artikel 6, 8°."},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-22dbcad7970e3eeb73072530","versionStart":"2013-05-03","quote":"ART. 54/2. (vanaf 2013-05-03)"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-f2b5304d36a608f087734456","versionStart":"2027-01-01","quote":"BIJLAGE 18. (vanaf 2027-01-01)"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-8fac6c71bf06a5331fd62132","versionStart":"2027-01-01","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e24","sourceId":"flemish-vlarel-2010","passageId":"p-00d07ed4a213e557406e873b","versionStart":"2027-01-01","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e25","sourceId":"flemish-vlarel-2010","passageId":"p-8fac6c71bf06a5331fd62132","versionStart":"2027-01-01","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro"},{"id":"e26","sourceId":"flemish-vlarel-2010","passageId":"p-eeeb36bf7260f9a9679f5e85","versionStart":"2027-01-01","quote":"b) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e27","sourceId":"flemish-vlarel-2010","passageId":"p-c92d628ecb95fd10fc84e843","versionStart":"2027-01-01","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :\n1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;\n2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;\n3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);\n4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.\n5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;\n6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);\n7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);\n8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°."},{"id":"e28","sourceId":"flemish-vlarel-2010","passageId":"p-a1783c31a444c6e256d03d1e","versionStart":"2027-01-01","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e29","sourceId":"flemish-vlarel-2010","passageId":"p-d3e2c0b2088ecfe8d0048d03","versionStart":"2027-01-01","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."},{"id":"e30","sourceId":"flemish-vlarel-2010","passageId":"p-8b8dd39db440c2b699a22c88","versionStart":"2027-01-01","quote":"§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:\n1° de opleidingscentra, vermeld in artikel 6, 4° ;\n2° de keuringsinstellingen, vermeld in artikel 6, 8°."},{"id":"e31","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3016bfd2fa006a2eabd3c424","versionStart":"2027-01-01","quote":"wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”."},{"id":"e32","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3e6d1224b7c2e4595cb14930","versionStart":"2027-01-01","quote":"worden in punt B in de tabel de volgende rijen opgeheven:\n“\nmilieucoördinatoren en milieuverificateurs\n- milieucoördinatoren | 50 euro\n- milieuverificateurs | 50 euro\n”."},{"id":"e33","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e34","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.\n5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;\n6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e35","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"},{"id":"e36","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :\na) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;\nb) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;"}],"actor":{"text":"Holders of the VLAREL recognitions named in the quantities (the listed technicians, the airco-energy expert, drilling, refrigeration and fire-protection companies), including persons recognised by right; annex 18, B has further rows (for example environmental experts, laboratories and soil remediation experts) that are not restated here.","evidenceIds":["e1","e2","e4","e5","e6","e19","e20","e23","e24","e25","e26"]},"action":{"text":"Pay the yearly supervision fee into the fund for recognitions by 31 May of each year.","evidenceIds":["e1","e2","e3","e19","e20","e21"]},"conditions":[{"text":"Persons recognised by right pay no application fee (art. 54/1, § 5, 1°), only the yearly supervision fee.","evidenceIds":["e8","e28"]}],"exceptions":[{"text":"Art. 54/1, § 4, 6° says the fees of §§ 1 and 2 do not apply to the recognition as vehicle air-conditioning technician, although annex 18, B still lists 30 euro for that category; how the two fit together is not settled by the text.","evidenceIds":["e11","e12","e4","e27","e23"]},{"text":"The fees also do not apply to the extension of a gaseous-fuel technician's recognition with module GII (art. 54/1, § 4, 4°) or of a refrigeration technician's recognition with another category (§ 4, 5°).","evidenceIds":["e34","e27"]},{"text":"In exceptional cases the head of the competent division or that person's deputy may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e13","e29"]},{"text":"The fees of art. 54/1, §§ 1 and 2 do not apply to recognitions as training centre (art. 6, 4°) or inspection body (art. 6, 8°) (art. 54/1, § 3).","evidenceIds":["e17","e30"]}],"timing":[{"text":"Yearly by 31 May, from the year after the proof of recognition was obtained, for persons recognised by right under the points of art. 32, § 2 listed in art. 54/1, § 2, 1°: of the recognitions named here, the technicians other than the vehicle air-conditioning technician, the airco-energy expert, and refrigeration and fire-protection companies certified in another Belgian region or an EEA state; also for technicians recognised by right on an equivalent title (art. 32, § 1).","evidenceIds":["e2","e20","e35","e36"]},{"text":"Yearly by 31 May, from the year after the recognition was granted, in the other cases named here: drilling companies, fire-protection companies recognised by decision, and refrigeration companies recognised by right because they meet art. 25/4 (art. 32, § 2, 12°, a), which art. 54/1, § 2, 1° does not list).","evidenceIds":["e3","e21","e35","e36"]},{"text":"From 1 January 2027 art. 54/1, § 2, 1° no longer lists points 5° and 15° of art. 32, § 2, and annex 18, B no longer has the rows for environmental coordinators and verifiers (50 euro each). The recognitions named here, their base amounts and their due dates do not change.","evidenceIds":["e31","e32","e33","e22"]},{"text":"The indexed amounts are published on the competent division's website at the latest fifteen days before the year for which they apply (art. 54/2, § 2).","evidenceIds":["e16"]}],"quantities":[{"text":"Base amounts per year (annex 18, B, the same until 31 December 2026 and from 1 January 2027): 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians; 30 euro listed for vehicle air-conditioning technicians (but see the exception of art. 54/1, § 4, 6°).","evidenceIds":["e4","e23","e22"]},{"text":"Base amount per year (annex 18, B, the same until 31 December 2026 and from 1 January 2027): 25 euro for the airco-energy expert.","evidenceIds":["e5","e24","e22"]},{"text":"Base amounts per year (annex 18, B, the same until 31 December 2026 and from 1 January 2027): drilling company 100 euro for a first discipline plus 25 euro per additional discipline; refrigeration company 100 euro; fire-protection company 100 euro.","evidenceIds":["e6","e25","e26","e22"]},{"text":"Every year the base amounts are multiplied by the health index of October of the previous year and divided by the base index of October 2010 (113.46, base year 2004), and rounded to a whole number (art. 54/2, § 1, version from 3 May 2013); the amount due in a given year is that indexed amount.","evidenceIds":["e14","e15","e18"]}],"limitations":["The indexed amounts published on the competent division's website (art. 54/2, § 2) are not archived and the health index figures were not read, so the amount actually due in a given year is unknown here.","The application fee table (annex 18, A) and the application procedure are not covered here.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. The extraction files annex 18 in its version to 31 December 2026 under 'Art. 58/5' and in its version from 1 January 2027 under 'Art. 97'; the headings 'BIJLAGE 18' in the text show the annex and its dates. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The archive shows art. 54/2 only in its version from 3 May 2013 (e18). That a refrigeration company under art. 32, § 2, 12°, a) falls under the remaining category of art. 54/1, § 2, 3° follows from the list in § 2, 1°; what counts as the grant of the recognition for a company recognised by right is not stated in the text.","Suspension and lapse by right of a recognition whose fee stays unpaid after a formal notice (art. 55, § 2/2) is stated in lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6.","Split on 23 December 2026 from the compound record lk-47315b62-9bf3-4f48-9df3-9829e368f487; this record states the fee duty with its due dates, the art. 54/1, §§ 3, 4 and 6 limits and the yearly indexation of art. 54/2. The original keeps its text and history.","LR7 improvement 2026-12-24: added the versions of art. 54/1 and annex 18 from 1 January 2027 and the amending arts. 58 and 64 as evidence (the recognitions and amounts named here are unchanged), corrected the first fee year of refrigeration companies recognised under art. 32, § 2, 12°, a), and added the exempted extensions of art. 54/1, § 4, 4° and 5°.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","evidenceIds":["e1","e4"],"note":"Successor for the yearly supervision fee of art. 54/1, § 2, with annex 18, B and the indexation of art. 54/2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e1","e2","e4"],"note":"Start of the archived version of art. 54/1 and annex 18 that is quoted; an earlier version may have applied before this date. The version from 1 January 2027 keeps the rule for the recognitions named here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions quoted from 1 January 2027 and the other quoted versions have no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088

- inputSha256: `4ebc3d7c3bbde405fa90f7a7e867a3a9fdd347558debe5371eeb4eefa0a0b55c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-50dc06c0a5bf03a117b989af (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (cited), flemish-vlarem-ii-1995/p-aa8a2f03cb23065d2cd62f5a (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4db1db6bd81d71a385fdb6b (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-fcbe9ecd1fb5d2229cbb1f0a (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-0d40bdfad6eadde8b8581959 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (in force; version from 12 December 2026): the groundwater lowering for a dewatering (verlaging van het grondwaterpeil bij een bemaling) is the minimum lowering needed to carry out the intended work, set at 0.5 metre below the intended excavation level of the construction pit or trench","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1fa3e0a0ec8802f8a57443a8","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a97b8d51be813ee378a00cc","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-fcbe9ecd1fb5d2229cbb1f0a","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"}],"actor":{"text":"A contractor planning or running a construction dewatering for a pit or trench.","evidenceIds":["e2"]},"action":{"text":"Takes as the groundwater lowering of a dewatering the minimum lowering needed for the intended work, fixed at 0.5 m below the intended excavation level of the construction pit or trench.","evidenceIds":["e2"]},"timing":[{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the definition reads the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"0.5 metre below the intended excavation level.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of this wording is not known from the archive: the oldest archived consolidated version of art. 1.1.2 starts on 3 November 2026 and already contains it, and the decree that produced that version (art. 2 of the Flemish Government decree of 1 October 2026 on industrial emissions) does not touch it, so it is older than 3 November 2026.","Definition only; how the lowering is controlled and limited per construction phase is in the construction-dewatering articles (lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6 and lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20).","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definition is unchanged), removed the statement that no later version was archived, and stated that the start date of the wording is unknown.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived version (from 3 November 2026) already contains the wording; the decree that introduced it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e

- inputSha256: `bd9088c712ef20df05cb0804f47732bb13e39c7fb78a700ab966db57a00ae58f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c87ef202e8b4fb634a02091b (context), flemish-vlarem-ii-1995/p-16ec04da7077d9d30eb5bc61 (cited), flemish-vlarem-ii-1995/p-73311c40a16757695ec79d4e (context), flemish-vlarem-ii-1995/p-1cb871ffc6e03d921bd686c8 (context), flemish-vlarem-ii-1995/p-f9043ceaf177874cb2486cca (cited), flemish-vlarem-ii-1995/p-b7651dceecb09734a2f2faaf (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a20e17146897f3385715580f (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-ccb5be770b50f645bfb711cf (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-4af8284df3b3ec39e170b5ec (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-78c36ca3ad3c462831795d53 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8d5df6f6945b2819d80efba0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d3524b370c5e6e90d916bc14 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e","kind":"obligation","title":"VLAREM II art. 2.5.2.2.4 (historical wording until 10 December 2026): reference measurement methods and criteria of annex 2.5.3.6, parts A and C, had to be used for air quality measurements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16ec04da7077d9d30eb5bc61","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"De referentiemeetmethoden en -criteria, vermeld in bijlage 2.5.3.6, delen A en C, worden toegepast."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16ec04da7077d9d30eb5bc61","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"Onder de voorwaarden, vermeld in bijlage 2.5.3.6, deel B, mogen andere meetmethoden worden gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9043ceaf177874cb2486cca","versionStart":"2021-01-01","versionEnd":"2026-12-10","quote":"1° de Vlaamse Milieumaatschappij is belast met :\na) de beoordeling van de luchtkwaliteit;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16ec04da7077d9d30eb5bc61","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"ART. 2.5.2.2.4. (vanaf 2011-02-24 tot 2026-12-10)"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-ccb5be770b50f645bfb711cf","versionStart":"2026-12-11","quote":"Artikel 2.5.2.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-8d5df6f6945b2819d80efba0","versionStart":"2026-12-11","quote":"§1. De Vlaamse Milieumaatschappij stelt ten minste één monitoringsupersite op een stedelijkeachtergrondlocatie in op het grondgebied van het Vlaams Gewest."},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e3"]},"action":{"text":"Apply the reference measurement methods and criteria of annex 2.5.3.6, parts A and C.","evidenceIds":["e1"]},"exceptions":[{"text":"Other measurement methods could be used under the conditions of annex 2.5.3.6, part B.","evidenceIds":["e2"]}],"timing":[{"text":"This wording applied from 24 February 2011 until 10 December 2026 inclusive; article 10 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.4 with effect from 11 December 2026.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Historical text of VLAREM II art. 2.5.2.2.4. The article does not list the pollutants; they follow from annex 2.5.3.6. From 11 December 2026 art. 2.5.2.2.4 deals with monitoring supersites and the rule on reference methods stands in art. 2.5.2.2.5, first paragraph, with a new annex 2.5.3.6 (points A and C; other methods under points B, C and D); no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 24 February 2011 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 10 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.4. Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-24","evidenceIds":["e4"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e5","e6","e7"],"note":"Exclusive end: the last day of application was 10 December 2026."},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e3","e5"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-275e6e10-d026-4b3e-810c-476d7523afe4

- inputSha256: `4af56899dcc5d871d92b9e3d8b1533ba16bc8ddeb6e3db1ff36e2aa075309e6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-50dc06c0a5bf03a117b989af (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (cited), flemish-vlarem-ii-1995/p-aa8a2f03cb23065d2cd62f5a (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4db1db6bd81d71a385fdb6b (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-fcbe9ecd1fb5d2229cbb1f0a (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-60d06efefe89d51c62490fb8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5813ef3351198ca1c416a8a7 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-aff5cef37fbb1b3a0e5c659e (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-b3d0e7642539d3cdb9b3ad8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-317a5c62677a3d15c8110b0e (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0f93af6baf201848a2fac4c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-275e6e10-d026-4b3e-810c-476d7523afe4","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (wording from 8 April 2025): potentially polluted dewatering water is dewatering water pumped from one or more filters or extraction points wholly or partly on, or less than twenty metres from, a parcel that is a risk ground under the Soil Decree (unless a decree soil investigation was done for that risk activity), for which a decree soil investigation under VLAREBO was carried out, where a damage incident under the Soil Decree occurred, or on at least part of which the authorities imposed conditions or restrictions on groundwater use because of suspected or proven pollution","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:\nbemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:\n1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1fa3e0a0ec8802f8a57443a8","versionId":"1533300","versionStart":"2026-12-12","quote":"4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a97b8d51be813ee378a00cc","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:\nbemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:\n1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-e4db1db6bd81d71a385fdb6b","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:\nbemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:\n1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5813ef3351198ca1c416a8a7","quote":"g) tussen de definitie “indirecte lozing in grondwater” en de definitie “watervoerende laag” wordt de volgende definitie ingevoegd:\n“potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-317a5c62677a3d15c8110b0e","quote":"Aanvullend wordt gesteld dat bemalingswater ook beschouwd wordt als potentieel verontreinigd bemalingswater als het afkomstig is van een perceel waarop door de overheid beperkende maatregelen of voorwaarden op het gebruik van grondwater afgekondigd werden omwille van de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen. Dit zijn bijvoorbeeld de no regret zones die omwille van het vermoedelijk of aangetoond voorkomen van PFAS zijn vastgesteld."}],"actor":{"text":"A contractor or client running a construction dewatering, who must know whether its dewatering water counts as potentially polluted.","evidenceIds":["e2"]},"action":{"text":"Treats dewatering water as potentially polluted when it comes from at least one filter or extraction point located wholly or partly on, or less than 20 m from, a parcel meeting at least one of the four listed conditions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"At least one of four conditions is met. 1° The parcel is a risk ground under the Soil Decree of 27 October 2006, unless a decree soil investigation under VLAREBO was done for the relevant risk activity. 2° A decree soil investigation under VLAREBO was carried out for the parcel. 3° A damage incident under the Soil Decree occurred on the parcel. 4° On at least part of the parcel the authorities imposed conditions or restrictive measures on groundwater use because of suspected or proven pollution.","evidenceIds":["e2","e3"]},{"text":"The report to the Flemish Government gives the PFAS 'no regret' zones as an example of condition 4°.","evidenceIds":["e8"]}],"timing":[{"text":"The definition was inserted in art. 1.1.2 by art. 1, 1°, g), of the decree of 21 June 2024 and has applied since 8 April 2025, the date set by the ministerial decree of 30 September 2024.","evidenceIds":["e6","e7"]},{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the definition reads the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"Distance criterion: less than twenty metres from the parcel.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Condition 1° has an exception for a parcel on which a decree soil investigation was done for the risk activity, but condition 2° covers every parcel for which such an investigation was carried out. On the wording, the exception therefore does not take an investigated parcel out of the definition; this is this record's reading, and the text does not explain it.","The definition matters for rubric 3.8: exceptions c) and d) of that rubric apply only to dewatering water other than potentially polluted dewatering water (lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506). The construction-dewatering rules on prior analysis list the parcels themselves (lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c). Whether a parcel is a risk ground or has a soil investigation must be checked with OVAM data; Flie should not decide it.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definition is unchanged), added the start date of 8 April 2025 with the inserting decree and its commencement decree, removed the statement that no later version was archived, separated the four conditions, and stated how conditions 1° and 2° overlap.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e6","e7"],"note":"Date on which art. 1, 1°, of the decree of 21 June 2024, which inserted the definition, entered into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-5ba14699-20d4-469f-a63d-efc4c9e62d01

- inputSha256: `43ee4dd7f7fd9694cb807a9e195412400b50e2ed54c13909c0148feac1719342`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (cited), flemish-vlarem-ii-1995/p-f88ae51e03585023c3812fad (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-1995/p-68a90e5bd7b0f406d3a89a29 (context), flemish-vlarem-ii-1995/p-f8f47978db8b1af2bb3208cb (cited), flemish-vlarem-ii-1995/p-e65287e7ce3b922544909e40 (context), flemish-vlarem-ii-1995/p-680388bc5760e080ee60e1e8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5ba14699-20d4-469f-a63d-efc4c9e62d01","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 2 (historical, repealed from 11 December 2026): measurement of arsenic, cadmium, nickel and benzo(a)pyrene was mandatory in zones and agglomerations with levels between the lower and upper assessment thresholds or above the upper threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ba1469920d4069f263defc4","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ba1469920d4069f263defc4","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"1° zones en agglomeraties waar de niveaus tussen de bovenste en de onderste beoordelingsdrempel liggen, en"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ba1469920d4069f263defc4","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"2° andere zones en agglomeraties waar de niveaus de bovenste beoordelingsdrempel overschrijden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ba1469920d4069f263defc4","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"De metingen kunnen worden aangevuld met modellen die een adequaat niveau van informatie over de luchtkwaliteit bieden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e9","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8f47978db8b1af2bb3208cb","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 6. Voor arseen, cadmium, nikkel en benzo(a)pyreen in de lucht gelden de bovenste en onderste beoordelingsdrempels vermeld in bijlage 2.5.8.2, deel I."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f88ae51e03585023c3812fad","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 3. Er kan een combinatie van metingen, inclusief indicatieve metingen overeenkomstig bijlage 2.5.8.4, deel I, en modellen worden gebruikt om de luchtkwaliteit te beoordelen in zones en agglomeraties waar de niveaus gedurende een representatieve periode tussen de bovenste en onderste beoordelingsdrempel liggen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-680388bc5760e080ee60e1e8","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"mag voor het beoordelen van de niveaus uitsluitend gebruik worden gemaakt van modellen of technieken op basis van objectieve ramingen."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e5"]},"action":{"text":"Measure arsenic, cadmium, nickel and benzo(a)pyrene in the ambient air according to the criteria of § 7 in the zones and agglomerations concerned.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The levels in the zone or agglomeration were between the upper and the lower assessment threshold, or exceeded the upper assessment threshold; for these four pollutants the thresholds are those of annex 2.5.8.2, part I (§ 6).","evidenceIds":["e2","e3","e10"]},{"text":"The measurements could be supplemented with models that gave an adequate level of information on the air quality.","evidenceIds":["e4"]},{"text":"Where the levels over a representative period were between the two thresholds, a combination of measurements, including indicative measurements, and models could be used (§ 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Where the levels were below the lower assessment threshold, models or techniques based on objective estimates alone could be used (§ 4).","evidenceIds":["e12"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. From 11 December 2026 the assessment of these pollutants is governed by art. 2.5.2.2.1 (a single assessment threshold per pollutant in annex 2.5.3.2 instead of an upper and a lower one) and art. 2.5.2.2.2, §§ 2 to 6; no record of that is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e6"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e6","e7","e8","e9"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e7","e9"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e5","e7"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-625912cd-4b0b-4bbe-b714-0373543b2915

- inputSha256: `f07ec7d3aae6224e99130eea36b9971f2538f8443d8a67868b8eb79694ce8604`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bf639296fe836e07187147e4 (context), flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (cited), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (context), flemish-vlarem-ii-1995/p-a6095c54b1d3c577f84a0f3e (context), flemish-vlarem-ii-1995/p-29ef62cf009e5fb0154e2a48 (cited), flemish-vlarem-ii-1995/p-f05bc8c5bcf13fcc8a2e2ad3 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-165bbbd3b992ea8cd80b89f4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-a32bfc223e58beb42af41ae2 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-dd8575d1d4ebe918bf573f67 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-52c5abe688130700aa098461 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b7d0adeac1d8b24afb47b304 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-80fa7baf20ca4e7ed82abae6 (context), flemish-vlarem-ii-1995/p-3c1e8bd4bdbcdd4258699a30 (context), flemish-vlarem-ii-1995/p-a7197fdedc92d22b81146ef8 (cited), flemish-vlarem-ii-1995/p-b9b1b7e9c4548b44cc37abce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-625912cd-4b0b-4bbe-b714-0373543b2915","kind":"exception","title":"VLAREM II art. 4.4.6.1.3 (historical wording until 11 December 2026): parts under negative pressure, sources in pipes under 12.7 mm, compression fittings and technically tight equipment were excluded from the measurement and control programme for fugitive VOC emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2b6ca071fde00c9550f4e97","versionStart":"2009-03-01","versionEnd":"2026-12-11","quote":"Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2b6ca071fde00c9550f4e97","versionStart":"2009-03-01","versionEnd":"2026-12-11","quote":"1° onderdelen op onderdruk;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2b6ca071fde00c9550f4e97","versionStart":"2009-03-01","versionEnd":"2026-12-11","quote":"2° bronnen in leidingen met een diameter kleiner dan 0,5\" (12,7 mm) en knelfittingen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2b6ca071fde00c9550f4e97","versionStart":"2009-03-01","versionEnd":"2026-12-11","quote":"3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-29ef62cf009e5fb0154e2a48","versionStart":"2019-10-01","versionEnd":"2026-12-11","quote":"§ 1. De exploitant past een meet- en beheersprogramma toe om de fugitieve emissies van de inrichting te bepalen en te beperken."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2b6ca071fde00c9550f4e97","versionStart":"2009-03-01","versionEnd":"2026-12-11","quote":"ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)"},{"id":"e7","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-a32bfc223e58beb42af41ae2","versionStart":"2026-12-12","quote":"In artikel 4.4.6.1.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:\n1° in punt 1° wordt het woord “onderdelen” vervangen door het woord “apparaten”;\n2° in punt 2° worden de woorden “en knelfittingen” opgeheven;\n3° punt 3° wordt opgeheven."},{"id":"e8","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b7d0adeac1d8b24afb47b304","versionStart":"2026-12-12","quote":"1° apparaten op onderdruk;\n2° bronnen in leidingen met een diameter kleiner dan 0,5\" (12,7 mm);\n3° ..."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7197fdedc92d22b81146ef8","versionStart":"2019-10-01","versionEnd":"2026-12-11","quote":"(Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.)"}],"actor":{"text":"Operator of an establishment that had to apply the measurement and control programme of subsection 4.4.6.2","evidenceIds":["e5"]},"action":{"text":"Was not required to include the listed equipment in the measurement and control programme of subsection 4.4.6.2 for fugitive VOC emissions.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Excluded: parts under negative pressure (1°).","evidenceIds":["e2"]},{"text":"Excluded: sources in pipes with a diameter below 0.5 inch (12.7 mm), and compression fittings (2°).","evidenceIds":["e3"]},{"text":"Excluded: technically tight equipment as defined in chapter IV of annex 4.4.6 (3°).","evidenceIds":["e4"]},{"text":"The listed equipment also did not have to be counted when testing the emission threshold for the programme (annex 4.4.6, chapter I, 1°).","evidenceIds":["e10"]}],"timing":[{"text":"This wording applied from 1 March 2009 until 11 December 2026 inclusive; art. 6 of the Flemish decree of 12 September 2025 changed the list with effect from 12 December 2026.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Pipe diameter below 0.5 inch (12.7 mm).","evidenceIds":["e3"]}],"limitations":["Each listed item was excluded on its own; the text gives no diameter for the compression fittings. Section 4.4.6 applied only above the emission thresholds of art. 4.4.6.1.1 (until 11 December 2026: more than 10 tonnes of fugitive VOC a year, or more than 2 tonnes of VOC with certain hazard statements), with its own exclusions. The definition of technically tight equipment in annex 4.4.6, chapter IV, was not quoted here; its archived version starts on 1 October 2019 and earlier versions were not checked.","The start date is the version date given by the consolidated text (Codex Vlaanderen). The decree of 12 September 2025 has no transitional rule for its art. 6. Not relevant to a construction site as such. No executable rule.","LR7 improvement 2026-12-24: split from lk-d2b6ca07-1fde-40c9-a50f-4e97c9e62d0f for the wording until 11 December 2026; operator named as actor, end date and annex rule added."],"lifecycle":{"state":"HISTORICAL","reason":"The list of excluded equipment was changed from 12 December 2026 by art. 6 of the Flemish decree of 12 September 2025; the current list is in lk-aa0e8d9d-038d-4a5b-afd1-f018f9518fb5."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e6"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e6","e7","e8","e9"],"note":"Exclusive end: the last day of application was 11 December 2026."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d2b6ca07-1fde-40c9-a50f-4e97c9e62d0f","evidenceIds":["e1","e6"],"note":"Wording until 11 December 2026."}],"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Operator of an establishment within section 4.4.6 of VLAREM II"],"activities":["Measurement and control of fugitive VOC emissions"],"evidenceIds":["e1","e5"],"limits":"Historical. Only establishments above the emission thresholds of art. 4.4.6.1.1; not a rule for construction work as such."},"authorityType":"LEGISLATION"}
```

## lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04

- inputSha256: `6ca8fbede23b2f41cdc09e942975302c6b1bb4211540ecd6cfeb17f5ca2e3ac3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-680388bc5760e080ee60e1e8 (context), flemish-vlarem-ii-1995/p-68a90e5bd7b0f406d3a89a29 (cited), flemish-vlarem-ii-1995/p-f8f47978db8b1af2bb3208cb (context), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (cited), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-1995/p-b1e126b27e67b820ceeb786f (context), flemish-vlarem-ii-1995/p-9642efeb90cb5f3c0ad844b8 (cited), flemish-vlarem-ii-1995/p-5643bdb8cbc6e065d9db0004 (context), flemish-vlarem-ii-1995/p-f88ae51e03585023c3812fad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 5 (historical, repealed from 11 December 2026): where pollutants had to be measured, the measurements were made at fixed points, continuously or by random sampling, in sufficient number to establish the levels","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-68a90e5bd7b0f406d3a89a29","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 5. Als verontreinigende stoffen moeten worden gemeten, worden de metingen op vaste meetpunten verricht, hetzij continu, hetzij door middel van aselecte bemonstering. Het aantal metingen is groot genoeg om de niveaus te kunnen vaststellen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9642efeb90cb5f3c0ad844b8","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ba1469920d4069f263defc4","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :"}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e2"]},"action":{"text":"Make the measurements at fixed measuring points, either continuously or by random sampling, with enough measurements to establish the levels.","evidenceIds":["e1"]},"conditions":[{"text":"Pollutants had to be measured; § 2 of the article lists the zones and agglomerations where measurement was mandatory.","evidenceIds":["e1","e8"]},{"text":"The paragraph speaks of pollutants without naming them; the article concerns arsenic, cadmium, nickel and benzo(a)pyrene (§ 1) and, for the background measurements of § 9, also mercury and other polycyclic aromatic hydrocarbons.","evidenceIds":["e1","e2","e7"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. From 11 December 2026 art. 2.5.2.2.2, § 2, requires fixed measurements where the assessment thresholds are exceeded, and art. 1.1.2 defines fixed measurements as made during at least one calendar year at fixed locations, continuously or by random sampling; no record of that is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e6"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-73311c40-a167-4769-aec7-9d4ea7c49b2f

- inputSha256: `ec3f8bdc1f24a651a645e9431fcd19ee268f6e8465a0fb9dd8b2701bedeb4696`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-16ec04da7077d9d30eb5bc61 (context), flemish-vlarem-ii-1995/p-73311c40a16757695ec79d4e (cited), flemish-vlarem-ii-1995/p-bcdfee08d3b34c64508635d1 (context), flemish-vlarem-ii-1995/p-1cb871ffc6e03d921bd686c8 (context), flemish-vlarem-ii-1995/p-f9043ceaf177874cb2486cca (cited), flemish-vlarem-ii-1995/p-b7651dceecb09734a2f2faaf (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-15727a668bc7591a25becde1 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-5f288998137460ca642d8ab5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-e5997e0bd0f9d9c91e60f209 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-80769cddee569ef8013c4e73 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-11f6b2baf54f26195057cd46 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-108d548a523291a13eda401f (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73311c40-a167-4769-aec7-9d4ea7c49b2f","kind":"obligation","title":"VLAREM II art. 2.5.2.2.5 (historical wording until 10 December 2026): fixed ozone measurements were required in a zone or agglomeration where ozone exceeded the long-term objectives in one of the last five years of measurement","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73311c40a16757695ec79d4e","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"Als, in een zone of agglomeratie de ozonconcentraties tijdens één van de laatste vijf jaar van meting de langetermijndoelstellingen, vermeld in bijlage 2.5.3.7, deel C, hebben overschreden, worden vaste metingen uitgevoerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73311c40a16757695ec79d4e","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"Als er geen gegevens beschikbaar zijn over de laatste vijf jaar, of als daarover slechts gedeeltelijk gegevens beschikbaar zijn, kan de VMM ter beantwoording van de vraag of de langetermijndoelstellingen, vermeld in lid 1, gedurende die vijf jaar zijn overschreden, de resultaten van meetcampagnes van korte duur die zijn uitgevoerd op tijden en plaatsen waar de niveaus naar alle waarschijnlijkheid het hoogst waren, combineren met de gegevens uit emissie-inventarissen en modellering."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9043ceaf177874cb2486cca","versionStart":"2021-01-01","versionEnd":"2026-12-10","quote":"1° de Vlaamse Milieumaatschappij is belast met :\na) de beoordeling van de luchtkwaliteit;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73311c40a16757695ec79d4e","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"ART. 2.5.2.2.5. (vanaf 2011-02-24 tot 2026-12-10)"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-5f288998137460ca642d8ab5","versionStart":"2026-12-11","quote":"Artikel 2.5.2.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-11f6b2baf54f26195057cd46","versionStart":"2026-12-11","quote":"De referentiemeetmethoden, vermeld in punt A en C van bijlage 2.5.3.6, die bij dit besluit is gevoegd, worden toegepast."},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e3"]},"action":{"text":"Carry out fixed ozone measurements in the zone or agglomeration concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The ozone concentrations in the zone or agglomeration exceeded the long-term objectives of annex 2.5.3.7, part C, in one of the last five years of measurement.","evidenceIds":["e1"]},{"text":"If data for the last five years were missing or only partly available, VMM could decide whether the objectives had been exceeded by combining short measurement campaigns, held at the times and places where levels were probably highest, with data from emission inventories and modelling.","evidenceIds":["e2"]}],"timing":[{"text":"This wording applied from 24 February 2011 until 10 December 2026 inclusive; article 11 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.5 with effect from 11 December 2026.","evidenceIds":["e4","e5","e6","e7"]}],"quantities":[{"text":"Look-back period: five years; one year with an exceedance was enough.","evidenceIds":["e1"]}],"limitations":["Historical text of VLAREM II art. 2.5.2.2.5. From 11 December 2026 art. 2.5.2.2.5 deals with reference measurement methods. Ozone is then covered by art. 2.5.2.2.1 (zones classified by assessment thresholds; a threshold counts as exceeded if it was exceeded in at least three separate years of the previous five) and art. 2.5.2.2.2, §§ 2 and 4 (fixed measurements where the thresholds are exceeded). That is a different trigger; no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 24 February 2011 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 11 of the Flemish decree of 1 October 2026 replaced article 2.5.2.2.5. Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-24","evidenceIds":["e4"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e5","e6","e7"],"note":"Exclusive end: the last day of application was 10 December 2026."},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e3","e5"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-94f3d699-cff0-45df-a662-0277a7c49b2d

- inputSha256: `c157d6e523d76cb7428cbd2d55a90a09b03cba2b88cba083575eddec473ce420`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-984d1de241e73734893cbbf7 (context), flemish-vlarem-ii-1995/p-94f3d699cff0c5dff6620277 (cited), flemish-vlarem-ii-1995/p-060bfeaeecf26a77cdd8bba4 (context), flemish-vlarem-ii-1995/p-1cb871ffc6e03d921bd686c8 (context), flemish-vlarem-ii-1995/p-f9043ceaf177874cb2486cca (cited), flemish-vlarem-ii-1995/p-b7651dceecb09734a2f2faaf (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-bc6f62c03bef33fc49bfd653 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-aa5ab41587dbf7185810b639 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d1657535b7d67b65f1d40d5a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-84b1fd54bbd360bef7ef2a22 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b7d74fef301d46d7c72994e2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-45cfa3130d63dd57004a6819 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94f3d699-cff0-45df-a662-0277a7c49b2d","kind":"obligation","title":"VLAREM II art. 2.5.2.1.4 (historical wording until 10 December 2026): VMM divided the whole territory into zones and agglomerations, in all of which air quality assessment and management took place","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94f3d699cff0c5dff6620277","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"De Vlaamse Milieumaatschappij deelt het hele grondgebied in in zones en agglomeraties. In alle zones en agglomeraties vinden luchtkwaliteitsbeoordeling en luchtkwaliteitsbeheer plaats."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9043ceaf177874cb2486cca","versionStart":"2021-01-01","versionEnd":"2026-12-10","quote":"1° de Vlaamse Milieumaatschappij is belast met :\na) de beoordeling van de luchtkwaliteit;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94f3d699cff0c5dff6620277","versionStart":"2011-02-24","versionEnd":"2026-12-10","quote":"ART. 2.5.2.1.4. (vanaf 2011-02-24 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-aa5ab41587dbf7185810b639","versionStart":"2026-12-11","quote":"Artikel 2.5.2.1.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b7d74fef301d46d7c72994e2","versionStart":"2026-12-11","quote":"De Vlaamse Milieumaatschappij wijst voor het grondgebied van het Vlaams Gewest zones en territoriale eenheden voor gemiddelde blootstelling aan, ook op het niveau van agglomeraties als dat passend is om de luchtkwaliteit te beoordelen en te beheren."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency) for the division into zones and for the assessment; the quoted article names no actor for the management","evidenceIds":["e1","e2"]},"action":{"text":"Divide the whole territory into zones and agglomerations. Air quality assessment and air quality management took place in all of them.","evidenceIds":["e1"]},"timing":[{"text":"This wording applied from 24 February 2011 until 10 December 2026 inclusive; article 6 of the Flemish decree of 1 October 2026 replaced article 2.5.2.1.4 with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Historical text of VLAREM II art. 2.5.2.1.4. The article gives VMM the division into zones. Its second sentence names no actor for the assessment and the management: art. 2.5.2.1.3, § 1, gave VMM the assessment and the proposal of measures and plans, and the Flemish minister their submission to the Flemish Government. From 11 December 2026 the replaced art. 2.5.2.1.4 has VMM designate zones and average exposure territorial units; no record of it is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 24 February 2011 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 6 of the Flemish decree of 1 October 2026 replaced article 2.5.2.1.4. Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-02-24","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07

- inputSha256: `561541eb9a25492aac193dfd701d7b03f0dddb5e391abc8fa94778c0a8dba850`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b1e126b27e67b820ceeb786f (context), flemish-vlarem-ii-1995/p-9642efeb90cb5f3c0ad844b8 (cited), flemish-vlarem-ii-1995/p-5643bdb8cbc6e065d9db0004 (context), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (cited), flemish-vlarem-ii-1995/p-77d979216466d4be5f7825f1 (cited), flemish-vlarem-ii-1995/p-5ba1469920d4069f263defc4 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b5eccc219bc1d84c8d68e02 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-018674a62175db22b9194c5e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-01122f07750f2c9e22235b53 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07","kind":"obligation","title":"VLAREM II art. 2.5.7.2, § 9 (historical, repealed from 11 December 2026): background sampling point, regardless of concentration levels, for indicative measurement of arsenic, cadmium, total gaseous mercury, nickel, benzo(a)pyrene and other PAHs in the air and of the total deposition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9642efeb90cb5f3c0ad844b8","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77d979216466d4be5f7825f1","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b841231ef82b75dd3b26f5c","versionStart":"2007-03-16","versionEnd":"2026-12-10","quote":"ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-018674a62175db22b9194c5e","versionStart":"2026-12-11","quote":"ART. 2.5.7.2. (vanaf 2026-12-11)\n..."},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Vlaamse Milieumaatschappij (VMM, Flemish Environment Agency), the authority charged with assessing the air quality; the quoted sentence itself is passive and names no actor","evidenceIds":["e1","e2"]},"action":{"text":"Install a sampling point for background values for the indicative measurement of arsenic, cadmium, total gaseous mercury, nickel, benzo(a)pyrene and the other polycyclic aromatic hydrocarbons of § 8 in the ambient air, and of the total deposition of arsenic, cadmium, mercury, nickel, benzo(a)pyrene and the other polycyclic aromatic hydrocarbons of § 8.","evidenceIds":["e1"]},"conditions":[{"text":"The duty applied regardless of the concentration levels.","evidenceIds":["e1"]},{"text":"One or more shared stations covering neighbouring zones in adjoining countries were allowed by mutual agreement and according to guidelines of the European Commission, to reach the necessary spatial resolution.","evidenceIds":["e1"]},{"text":"The sampling points were selected so that geographical variation and long-term trends could be established; annex 2.5.8.3, parts I, II and III, applied.","evidenceIds":["e1"]},{"text":"Where useful, the monitoring had to be coordinated with the monitoring strategy and measurement programme of EMEP.","evidenceIds":["e1"]},{"text":"Measurement of particulate and gaseous divalent mercury was recommended, not required.","evidenceIds":["e1"]}],"timing":[{"text":"This wording applied from 16 March 2007 until 10 December 2026 inclusive; article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) with effect from 11 December 2026.","evidenceIds":["e3","e4","e5","e6"]}],"quantities":[{"text":"At least one measuring station.","evidenceIds":["e1"]},{"text":"Spatial resolution for shared stations: 1 station per 100,000 km².","evidenceIds":["e1"]}],"limitations":["Historical text of VLAREM II art. 2.5.7.2. From 11 December 2026 background measurements are governed by art. 2.5.2.2.4 (monitoring supersites) with annex 2.5.3.7, section 1; no record of that is made here.","The decree of 1 October 2026 contains no transitional rule for this article: its final provisions (arts. 42 and 43) only set the commencement date and charge the minister with its execution. The start date 16 March 2007 is the version date given by the consolidated text (Codex Vlaanderen); the original amending decree that introduced the article was not read.","Public authority duty or statement, not an obligation of a construction company or another operator. The annexes referred to were not assessed here. No executable rule; keep for historical retrieval only.","LR7 improvement 2026-12-24: marked as historical with the end date of 11 December 2026 (exclusive), the amending decree and the new article version added as evidence, and the title, actor, scope and conditions corrected against the whole article."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"From 11 December 2026 article 27 of the Flemish decree of 1 October 2026 repealed section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4). Kept for historical retrieval."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-03-16","evidenceIds":["e3"],"note":"Start of this article version in the consolidated text."},"applicationUntil":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4","e5","e6"],"note":"Exclusive end: the last day of application was 10 December 2026."},"repeal":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4","e6"]},"verifiedOn":"2026-12-24"},"applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Vlaamse Milieumaatschappij"],"activities":["Historical ambient air quality assessment"],"evidenceIds":["e1","e2","e4"],"limits":"Historical public authority rule only; not an obligation of a construction company or another operator."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-vlarel-2010 p-22dbcad7970e3eeb73072530 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 54/2. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-895d00158733ce28b7a9a7f1 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex op basis van de volgende formule :
retributiebedrag x het nieuwe indexcijfer / het basisindexcijfer.
Het nieuwe indexcijfer is de gezondheidsindex van de maand oktober van het voorgaande jaar, en het basisindexcijfer is de gezondheidsindex van oktober 2010, namelijk 113,46 met het jaar 2004 als basisjaar. De retributiebedragen worden afgerond op een geheel getal.
```

### flemish-vlarel-2010 p-67247f086065dca14690e3ed (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. De geïndexeerde retributiebedragen worden jaarlijks gepubliceerd op de website van de bevoegde afdeling, uiterlijk vijftien dagen voorafgaand aan het jaar waarvoor de retributiebedragen gelden.
```

### flemish-vlarel-2010 p-3e94edd49a4a8fa500f0f6fc (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 56. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-3dad9bd69c68bfa71ab9d39d (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 24/2. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 6, 4°, g) :
1° de cursussen en de examens organiseren, waarvan het programma minstens beantwoordt aan de voorwaarden, vermeld in bijlage 17, die bij dit besluit is gevoegd;
2° over in de materie onderlegde docenten beschikken die de graad van master of een daarmee gelijkgeschakelde graad bezitten, of die meer dan vijf jaar ervaring hebben in het lesdomein in kwestie;
3° over een opvolgingscommissie beschikken die de organisatie en de programma-inhoud van de cursussen bewaakt.
```

### flemish-vlarel-2010 p-05ca564b477692740f383bdc (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-299cc69857e00108a6372012 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-8b8dd39db440c2b699a22c88 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-e71c015e562c06a16c163820 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 96. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-f2b5304d36a608f087734456 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 97. (vanaf 2027-01-01)
...
BIJLAGE 18. (vanaf 2027-01-01)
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
```

### flemish-vlarel-2010 p-00d07ed4a213e557406e873b (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
a) type 1 | 250 euro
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
```

### flemish-vlarel-2010 p-8fac6c71bf06a5331fd62132 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
b) indien erkend als MER-deskundige | 25 euro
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
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 100 euro
```

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-c92d628ecb95fd10fc84e843 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-a1783c31a444c6e256d03d1e (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-d3e2c0b2088ecfe8d0048d03 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-79cff4229780f473ec515fbb (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 55. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ebd2c53ff3e35551fd2835fa (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 56. (vanaf 2027-01-01)
In hoofdstuk 8, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3016bfd2fa006a2eabd3c424 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 58. (vanaf 2027-01-01)
In artikel 54/1, §2, eerste lid, 1°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-450c9af4a634cdc988605120 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 59. (vanaf 2027-01-01)
In artikel 55, §2/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019 worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;
2° het derde en het vierde lid worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-59b06e74dbfee9427c9cc544 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
Artikel 94, 96 en 97 van hetzelfde besluit worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3e6d1224b7c2e4595cb14930 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 64. (vanaf 2027-01-01)
In bijlage 18 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaams Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, worden in punt B in de tabel de volgende rijen opgeheven:
“
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° ...
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° ...
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-29d2d7beb1c19ebd1607500f (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1fa3e0a0ec8802f8a57443a8 (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-50dc06c0a5bf03a117b989af (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
4° "strandwater" : de oppervlaktewateren, gelegen aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
5° "stroomgebied" : een gebied vanwaar al het over het oppervlak lopende water via een reeks stromen, rivieren en eventueel meren door één riviermond, estuarium of delta in zee stroomt;
6° "permanent" : met betrekking tot een zwemverbod of een negatief zwemadvies, voor de duur van ten minste één volledig badseizoen;
7° "groot aantal" : met betrekking tot zwemmers, een aantal dat op het ogenblik van de aanduiding als zwemwater, overeenkomstig de bepalingen van dit besluit, groot wordt geacht, met name gelet op tendensen uit het verleden of op de beschikbare infrastructuur of faciliteiten, dan wel op de maatregelen die getroffen zijn ter bevordering van het zwemmen;
8° "verontreiniging" : de aanwezigheid van microbiologische besmetting of van andere organismen of afval, die de zwemwaterkwaliteit aantast en een risico voor de gezondheid van de zwemmers inhoudt, vermeld in artikel 2.3.7.5.2, 2.3.7.5.3 en 2.3.7.5.4 en in artikel 1, § 1, kolom A van deel II van bijlage 2.3.3;
9° "badseizoen" : de periode waarin grote aantallen zwemmers kunnen worden verwacht;
10° "beheersmaatregelen" : de volgende maatregelen die met betrekking tot zwemwater worden genomen :
a) vaststelling en actualisering van een zwemwaterprofiel;
b) vaststelling van een tijdschema voor controle;
c) controle van het zwemwater;
d) beoordeling van de zwemwaterkwaliteit;
e) indeling van het zwemwater;
f) een beschrijving en beoordeling van oorzaken van verontreiniging die het zwemwater kunnen aantasten en schade toebrengen aan de gezondheid van de zwemmers;
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-1995 p-aa8a2f03cb23065d2cd62f5a (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-e4db1db6bd81d71a385fdb6b (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-fcbe9ecd1fb5d2229cbb1f0a (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-0d40bdfad6eadde8b8581959 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
4° "strandwater" : de oppervlaktewateren, gelegen aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
5° "stroomgebied" : een gebied vanwaar al het over het oppervlak lopende water via een reeks stromen, rivieren en eventueel meren door één riviermond, estuarium of delta in zee stroomt;
6° "permanent" : met betrekking tot een zwemverbod of een negatief zwemadvies, voor de duur van ten minste één volledig badseizoen;
7° "groot aantal" : met betrekking tot zwemmers, een aantal dat op het ogenblik van de aanduiding als zwemwater, overeenkomstig de bepalingen van dit besluit, groot wordt geacht, met name gelet op tendensen uit het verleden of op de beschikbare infrastructuur of faciliteiten, dan wel op de maatregelen die getroffen zijn ter bevordering van het zwemmen;
8° "verontreiniging" : de aanwezigheid van microbiologische besmetting of van andere organismen of afval, die de zwemwaterkwaliteit aantast en een risico voor de gezondheid van de zwemmers inhoudt, vermeld in artikel 2.3.7.5.2, 2.3.7.5.3 en 2.3.7.5.4 en in artikel 1, § 1, kolom A van deel II van bijlage 2.3.3;
9° "badseizoen" : de periode waarin grote aantallen zwemmers kunnen worden verwacht;
10° "beheersmaatregelen" : de volgende maatregelen die met betrekking tot zwemwater worden genomen :
a) vaststelling en actualisering van een zwemwaterprofiel;
b) vaststelling van een tijdschema voor controle;
c) controle van het zwemwater;
d) beoordeling van de zwemwaterkwaliteit;
e) indeling van het zwemwater;
f) een beschrijving en beoordeling van oorzaken van verontreiniging die het zwemwater kunnen aantasten en schade toebrengen aan de gezondheid van de zwemmers;
g) verstrekken van informatie aan het publiek;
h) uitvoering van maatregelen om blootstelling van zwemmers aan verontreiniging te voorkomen;
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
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

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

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

### flemish-vlarem-ii-1995 p-c87ef202e8b4fb634a02091b (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
§ 3. In zones en agglomeraties waar de gegevens van bemonsteringspunten voor vaste metingen worden aangevuld met door modellering of indicatieve metingen verkregen gegevens, mag het totale aantal bemonsteringspunten, vermeld in bijlage 2.5.3.5, deel A, met ten hoogste 50 % worden verminderd, als aan de volgende voorwaarden is voldaan :
1° de aanvullende methoden leveren voldoende gegevens op ter beoordeling van de luchtkwaliteit ten aanzien van grenswaarden of alarmdrempels, alsook adequate gegevens voor de bevolking;
2° het aantal op te richten bemonsteringspunten en de ruimtelijke resolutie van de andere technieken volstaan om de concentratie van de verontreinigende stof in kwestie vast te stellen overeenkomstig de gegevenskwaliteitsdoelstellingen, vermeld in bijlage 2.5.3.1, deel A, en maken beoordelingsresultaten mogelijk die voldoen aan de criteria, vermeld in bijlage 2.5.3.1, deel B.
De resultaten van modellering of indicatieve metingen worden in aanmerking genomen bij de beoordeling van de luchtkwaliteit ten opzichte van de grenswaarden.
```

### flemish-vlarem-ii-1995 p-16ec04da7077d9d30eb5bc61 (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART. 2.5.2.2.4. (vanaf 2011-02-24 tot 2026-12-10)
De referentiemeetmethoden en -criteria, vermeld in bijlage 2.5.3.6, delen A en C, worden toegepast.
Onder de voorwaarden, vermeld in bijlage 2.5.3.6, deel B, mogen andere meetmethoden worden gebruikt.
```

### flemish-vlarem-ii-1995 p-73311c40a16757695ec79d4e (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART. 2.5.2.2.5. (vanaf 2011-02-24 tot 2026-12-10)
Als, in een zone of agglomeratie de ozonconcentraties tijdens één van de laatste vijf jaar van meting de langetermijndoelstellingen, vermeld in bijlage 2.5.3.7, deel C, hebben overschreden, worden vaste metingen uitgevoerd.
Als er geen gegevens beschikbaar zijn over de laatste vijf jaar, of als daarover slechts gedeeltelijk gegevens beschikbaar zijn, kan de VMM ter beantwoording van de vraag of de langetermijndoelstellingen, vermeld in lid 1, gedurende die vijf jaar zijn overschreden, de resultaten van meetcampagnes van korte duur die zijn uitgevoerd op tijden en plaatsen waar de niveaus naar alle waarschijnlijkheid het hoogst waren, combineren met de gegevens uit emissie-inventarissen en modellering.
```

### flemish-vlarem-ii-1995 p-1cb871ffc6e03d921bd686c8 (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.1.3. (vanaf 2021-01-01 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-f9043ceaf177874cb2486cca (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
§ 1. De volgende instanties en organen zijn bevoegd voor de uitvoering van de afdeling 2.5.2 :
1° de Vlaamse Milieumaatschappij is belast met :
a) de beoordeling van de luchtkwaliteit;
b) het verzekeren van de nauwkeurigheid van de metingen;
c) de analyse van de beoordelingsmethoden;
d) de samenwerking met de andere lidstaten en de Europese Commissie rond beoordeling van de luchtkwaliteit en kwaliteitsborging van meetmethoden;
e) het voorstellen van maatregelen, luchtkwaliteitsplannen en kortetermijnactieplannen om de luchtkwaliteit te verbeteren aan de Vlaamse minister;
f) de samenwerking met de andere lidstaten en de Europese Commissie;
2° de Intergewestelijke Cel voor het Leefmilieu, vermeld in artikel 6 van de samenwerkingsovereenkomst tussen het Brusselse, Vlaamse en Waalse Gewest van 18 mei 1994 inzake het toezicht op emissies in de lucht en op de structurering van de gegevens, is belast met :
a) de coördinatie van de rapporteringen aan de Europese Commissie;
b) de coördinatie van eventuele door de Europese Commissie georganiseerde communautaire kwaliteitsborgingsprogramma's;
3° ...
4° de Vlaamse minister is belast met :
a) het voorleggen van maatregelen, luchtkwaliteitsplannen en kortetermijnactieplannen ter verbetering van de luchtkwaliteit aan de Vlaamse Regering;
b) de erkenning van de meetsystemen (methoden, apparaten, netwerken en laboratoria).
De bevoegde instanties en organen, vermeld in het eerste lid voldoen, indien van toepassing, aan de bepalingen van bijlage 2.5.3.1, deel C.
```

### flemish-vlarem-ii-1995 p-b7651dceecb09734a2f2faaf (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
§ 2. ....
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a20e17146897f3385715580f (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
ART 10. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-ccb5be770b50f645bfb711cf (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
Artikel 2.5.2.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.2.4. §1. De Vlaamse Milieumaatschappij stelt ten minste één monitoringsupersite op een stedelijkeachtergrondlocatie in op het grondgebied van het Vlaams Gewest.
De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of ruraleachtergrondlocaties in te stellen.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-4af8284df3b3ec39e170b5ec (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
§2. De locatie van monitoringsupersites wordt voor stedelijkeachtergrondlocaties en ruraleachtergrondlocaties bepaald conform punt B van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-78c36ca3ad3c462831795d53 (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
ART. 2.5.2.2.4. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8d5df6f6945b2819d80efba0 (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
§1. De Vlaamse Milieumaatschappij stelt ten minste één monitoringsupersite op een stedelijkeachtergrondlocatie in op het grondgebied van het Vlaams Gewest.
De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of ruraleachtergrondlocaties in te stellen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d3524b370c5e6e90d916bc14 (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e)

```text
§2. De locatie van monitoringsupersites wordt voor stedelijkeachtergrondlocaties en ruraleachtergrondlocaties bepaald conform punt B van bijlage 2.5.3.4, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-16ec04da-7077-49d3-aeb5-bc61a7c49b2e, lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-73311c40-a167-4769-aec7-9d4ea7c49b2f, lk-94f3d699-cff0-45df-a662-0277a7c49b2d, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-55b3df298cf7a2ab5c2b3516 (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-60d06efefe89d51c62490fb8 (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
ART 70. (vanaf 2024-10-06)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5813ef3351198ca1c416a8a7 (cited by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
ART 1. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 februari 2024, worden in DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (hoofdstuk 2.3, 4.2, 5.3 en 6.2 (oppervlaktewater) en 2.4, 4.3, 5.52, 5.53, 5.54, 5.55 en 6.9 (grondwater)) de volgende wijzigingen aangebracht:
1° onder “ALGEMEEN” worden de volgende wijzigingen aangebracht:
a) aan de definitie ““bemalingswater”: opgepompt grond- en bodemwater” worden de woorden “bij een bemaling” toegevoegd;
b) aan de definitie ““afvalwater”: het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen” wordt de zinsnede “, en water afkomstig van een drainering” toegevoegd;
c) tussen de definitie “afvalwater” en de definitie “bedrijfsafvalwater” wordt de volgende definitie ingevoegd:
“hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.”;
d) in de definitie ““bedrijfsafvalwater”: alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater of koelwater” worden de woorden “of koelwater” vervangen door de zinsnede “, koelwater of bemalingswater”;
e) de definitie ““directe lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater zonder doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
f) de definitie ““indirecte lozing in grondwater” : de inleiding van stoffen, vermeld in bijlage 2 B, die bij dit besluit is gevoegd, in het grondwater na doorsijpeling door bodem of ondergrond” wordt vervangen door de definitie “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater”;
g) tussen de definitie “indirecte lozing in grondwater” en de definitie “watervoerende laag” wordt de volgende definitie ingevoegd:
“potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;”;
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-aff5cef37fbb1b3a0e5c659e (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
2° onder “GRONDWATER” worden een punt 4° tot en met 16° toegevoegd, die luiden als volgt:
”4° nettodebiet of nettovolume: het volume opgepompt grond- of bemalingswater (al dan niet uitgedrukt per tijdseenheid), verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt;
5° drainering: het gravitair capteren en afvoeren van grond- of bodemwater via een ondergrondse constructie;
6° historische drainering: een drainering die is aangelegd voor 1 mei 1999. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als historische drainering beschouwd;
7° bestaande drainering: een drainering die uiterlijk op 7 oktober 2022 zowel aangelegd is als waarvan akte genomen is. Bij volledige vernieuwing van de ondergrondse constructie wordt die niet langer als bestaande drainering beschouwd;
8° nieuwe drainering: een drainering die na 7 oktober 2022 aangelegd is;
9° infiltratievoorziening: een voorziening voor de opvang van water die geledigd wordt door de insijpeling van het opgevangen water in de bodem en de ondergrond, waarbij het water in de infiltratievoorziening niet in permanente verbinding staat met oppervlaktewater;
10° proefbemaling: pompproef die specifiek voor een bemaling is;
11° proefpomping: putproef of pompproef;
12° pompproef: tijdelijke onttrekking uit een of meer putten, al dan niet gecombineerd met terugbrenging in de ondergrond, waarbij metingen van debiet, peil, kwaliteit of zettingen worden uitgevoerd om de geohydrologische karakteristieken van de ondergrond te bepalen;
13° putproef: tijdelijke onttrekking uit een individuele grondwaterwinning om de maximale capaciteit van een winningsput en het specifieke debiet te bepalen;
14° huishoudelijke doeleinden: gebruiksdoeleinden zoals die voorkomen bij normale huishoudelijke activiteiten bij particuliere wooneenheden;
15° kunstmatig aanvullen van grondwater: het doen toenemen van de hoeveelheid grondwater, al dan niet met de bedoeling om dat grondwater later terug te winnen, als gevolg van menselijke werkzaamheden die tot doel of gevolg hebben dat de natuurlijke aanvulling en infiltratie verhogen. Het kunstmatig aanvullen van grondwater is een actieve aanvulling waarbij een pomp, een installatie of ander materiaal wordt ingezet;
16° droogleggingsproject via regelbare constructie: ingrepen aan of de inzet van ondergrondse of bovengrondse regelbare constructies om een seizoensgebonden of permanente peilverlaging te realiseren. Onder regelbare constructies vallen beweegbare installaties waarmee het peil van een waterloop gestuurd wordt, zoals een pompgemaal of een stuw;”.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-b3d0e7642539d3cdb9b3ad8b (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
• Aanpassingen aan de indelingslijst:
o Rubriek 3.8 wordt aangepast, o.a. naar uitzonderingen, maar ook indeling.
o Uitzonderingen aan de rubriek 53 worden aangepast.
o Omschrijving van de rubriek 60 wordt verder verduidelijkt.
o Aanpassing aan de omschrijving van rubriek 64.
Het advies van de Raad van State van 4 januari 2024 heeft geleid tot enkele aanpassingen van het besluit en verdere onderbouwing in het verslag en de nota, die desgevallend bij de betreffende artikelen worden besproken (o.m. artikelen 1, 4, 11, 14, 20, 24, 25, 28, 37, 41, 43, 49, 55 en 61).
2 Artikelsgewijze bespreking
Hoofdstuk 1: Wijzigingen aan het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-317a5c62677a3d15c8110b0e (cited by lk-275e6e10-d026-4b3e-810c-476d7523afe4; excerpt; retrieve the complete passage with source.passages)

```text
[... 3430 characters before]
rug in de rubrieksomschrijving van de rubriek 52. Het normenkader is voor deze uitgesloten activiteiten zodanig verduidelijkt bij de respectievelijke rubrieken, nl. 64, 54, 53.2 en 53.5.
Potentieel verontreinigd bemalingswater wordt gedefinieerd. Potentieel verontreinigd bemalingswater is bemalingswater dat mogelijk in aanraking is gekomen met verontreinigende stoffen. Voor de definitie wordt verwezen naar de definities die opgenomen zijn in artikel 2 van het Bodemdecreet (verontreinigde gronden, risicogrond en schadegeval). Indien een geheel van bemalingsstrengen volledig of deels gelegen is op dergelijk perceel, wordt ervan uit gegaan dat het potentieel verontreinigd is. Daarnaast moet ook nagegaan worden of er binnen een afstand van 20 meter van deze strengen dergelijk perceel aanwezig is. Dit geldt zowel voor bemalingsstrengen die gelegen zijn op openbaar domein, als voor bemalingsstrengen die op kadastrale percelen gelegen zijn. De afstand van 20 meter betreft een veiligheidsmarge waardoor vb. bemalingen op openbaar domein de afstand tot de as van de weg overschrijden en potentieel verontreinigde locaties langsheen het openbaar domein gevat worden.
Een bemalingsproject kan zowel bemalingsstrengen hebben met een lozing van potentieel verontreinigd bemalingswater, als met de lozing van niet-potentieel verontreinigd bemalingswater. Het is immers de bedoeling om enkel dit deel van de lozingen te vatten waarvoor er een verhoogd risico is op het voorkomen van verontreiniging.
Aanvullend wordt gesteld dat bemalingswater ook beschouwd wordt als potentieel verontreinigd bemalingswater als het afkomstig is van een perceel waarop door de overheid beperkende maatregelen of voorwaarden op het gebruik van grondwater afgekondigd werden omwille van de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen. Dit zijn bijvoorbeeld de no regret zones die omwille van het vermoedelijk of aangetoond voorkomen van PFAS zijn vastgesteld. De afbakening van de no regret zones is raadpleegbaar op publieke websites zoals de PFAS-verkenner op de databank ondergrond vlaanderen (https://www.dov.vlaanderen.be/portaal/?module=pfasverkenner). Voor andere zorgwekkende stoffen kunnen gelijkaardige afbakeningen nodig blijken en daarom wordt de omschrijving niet beperkt tot enkel PFAS.
Definitie 4° tot en met 16° in het gewijzigde artikel zijn een verduidelijking bij de rubrieken 53.1, 53.2, 53.3 en 53.5 van de indelingslijst. Definitie 11° is een verduidelijking bij rubriek 53. Definitie 12° is een verduidelijking bij rubriek 54.
• Definitie ‘netto debiet of netto volume’: het netto debiet/volume is het verschil tussen het debiet dat onttrokken wordt en hetgeen terug in de ondergrond gebracht wordt. Het is dus een maat voor het debiet/volume dat finaal uit het grondwaterreservoir onttrokken wordt.
• Definitie ‘drainering’: momenteel is er geen definitie voor een drainering. Gelet op het effect dat draineringen hebben op het aanvullen van de grondwaterreserves is een duidelijke definitie vereist. In deze definitie wordt naast het capteren van grondwater, ook het capteren van bodemwater opgenomen. Een drainage die bodemwater capteert, neemt voeding weg van onderliggende watervoerende lagen en heeft dus ook een impact op het beheer van de grondwatervoorraden. Om hier via voorwaarden sturing aan te kunnen geven, is het vereist dat deze ondiepe draineringen mee gevat zijn in de definitie van drainering. In de definitie wordt 
[... 3091 characters after]
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0f93af6baf201848a2fac4c4 (context by lk-275e6e10-d026-4b3e-810c-476d7523afe4)

```text
• Definitie ‘Huishoudelijke doeleinden’:
De term “huishoudelijke doeleinden” wordt gebruikt in uitzondering b. bij rubriek 53. Een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt, is niet ingedeeld.
Grondwaterwinningen die deel uitmaken van een ingedeelde inrichting of activiteit (iioa) zijn in de regel ingedeeld en vallen niet onder de uitzondering b. bij rubriek 53 van de indelingslijst. Het gaat hier onder meer over het winnen van grondwater voor het sanitair/douche in een bedrijf, gebruik in de bedrijfsrefter, reinigen van kantoren, bedrijfsruimten en stallen.
Indien de iioa louter dient voor particulier gebruik (vb. een stookolietank voor de verwarming van de woning, een KWO bij een woning) valt de winning van grondwater die gebruikt wordt in het huishouden onder de uitzondering b. bij rubriek 53 (mits debiet < of = 150 m³).
Bij woningen met een gedeelde functie waar het grondwater deels gebruikt wordt voor huishoudelijke doeleinden in een commerciële context maar buiten de intrinsieke commerciële activiteit (vb. thuiskantoor waarbij klanten het toilet mogen gebruiken), valt dit grondwatergebruik onder de uitzondering b. bij rubriek 53 (mits debiet kleiner of gelijk aan 150 m³).
• Definitie ‘Kunstmatig aanvullen van grondwater’:
Een omschrijving van het kunstmatig aanvullen van grondwater is reeds terug te vinden in de “Handleiding onttrekken of kunstmatig aanvullen van grondwater”, van 24 september 2014, ter beschikking op de webpagina’s van het team MER van het departement Omgeving. Werken voor het kunstmatig aanvullen van grondwater zijn immers ook terug te vinden op de bijlages van het MER-besluit. De tekst uit de handleiding is als volgt: “Bij het kunstmatig aanvullen van grondwater neemt de hoeveelheid grondwater toe als gevolg van menselijke, niet-natuurlijke werkzaamheden die gericht zijn op het verhogen van het natuurlijk aanvullings- en infiltratievermogen van aquifers (i.e. watervoerende lagen of grondwaterlagen). Het kunstmatig aanvullen van grondwater is verder te interpreteren als een actieve aanvulling waarbij een pomp, een installatie of ander materiaal wordt ingezet.” Verder stelt de handleiding dat -indien er voor een activiteit geen aparte vergunning op basis van rubriek 54 wordt aangevraagd- deze activiteit niet getoetst dient te worden aan de project-m.e.r.-plicht voor het kunstmatig aanvullen van grondwater. Dit betekent dat infiltratievoorzieningen voor hemelwater zoals wadi’s en onder- en bovengrondse infiltratiebekkens, overstromingszones voor water- of natuurbeheer, vernattingsmaatregelen (bv. het plaatsen van een stuw in een waterloop) en retourbemalingen of –bevloeiingen niet project-m.e.r.-plichtig zijn op basis van de rubrieken m.b.t. het kunstmatig aanvullen van grondwater. Het toevoegen van een definitie verduidelijkt de reikwijdte van deze rubriek 54. Projecten als MAR (Managed Aquifer Recharge) en ASR (Aquifer Storage and Recovery) vallen onder deze definitie.
• Definitie “droogleggingsproject via regelbare constructie”: met deze definitie wordt meer duidelijkheid verschaft over de term “droogleggingsprojecten”. Deze term vindt zijn oorsprong in de Europese project-MER-richtlijn, maar is verder niet verduidelijkt in de interpretatiegids van de Europese Commissie. Om een eenduidige interpretatie mogelijk te maken, voegen we een definitie in. Voor het begrip regelbare constructie wordt dezelfde definitie als in artikel 3 van het Besluit van de Vlaamse Regering over het peilbeheer op onbevaarbare waterlopen en grachten gehanteerd.
```

### flemish-vlarem-ii-1995 p-77d979216466d4be5f7825f1 (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
§ 1. De Vlaamse Milieumaatschappij beoordeelt de luchtkwaliteit van arseen, cadmium, nikkel en benzo(a)pyreen op het gehele grondgebied.
```

### flemish-vlarem-ii-1995 p-5ba1469920d4069f263defc4 (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
§ 2. Meting overeenkomstig de criteria vermeld in § 7, is verplicht in de volgende zones :
1° zones en agglomeraties waar de niveaus tussen de bovenste en de onderste beoordelingsdrempel liggen, en
2° andere zones en agglomeraties waar de niveaus de bovenste beoordelingsdrempel overschrijden.
De metingen kunnen worden aangevuld met modellen die een adequaat niveau van informatie over de luchtkwaliteit bieden.
```

### flemish-vlarem-ii-1995 p-f88ae51e03585023c3812fad (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04)

```text
§ 3. Er kan een combinatie van metingen, inclusief indicatieve metingen overeenkomstig bijlage 2.5.8.4, deel I, en modellen worden gebruikt om de luchtkwaliteit te beoordelen in zones en agglomeraties waar de niveaus gedurende een representatieve periode tussen de bovenste en onderste beoordelingsdrempel liggen. Dit wordt vastgesteld volgens de bepalingen, vermeld in bijlage 2.5.8.2, deel II.
```

### flemish-vlarem-ii-1995 p-6b841231ef82b75dd3b26f5c (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1b5eccc219bc1d84c8d68e02 (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART. 2.5.7.1. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-018674a62175db22b9194c5e (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART. 2.5.7.2. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01122f07750f2c9e22235b53 (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
ART. 2.5.7.3. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995 p-68a90e5bd7b0f406d3a89a29 (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04)

```text
§ 5. Als verontreinigende stoffen moeten worden gemeten, worden de metingen op vaste meetpunten verricht, hetzij continu, hetzij door middel van aselecte bemonstering. Het aantal metingen is groot genoeg om de niveaus te kunnen vaststellen.
```

### flemish-vlarem-ii-1995 p-f8f47978db8b1af2bb3208cb (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04)

```text
§ 6. Voor arseen, cadmium, nikkel en benzo(a)pyreen in de lucht gelden de bovenste en onderste beoordelingsdrempels vermeld in bijlage 2.5.8.2, deel I. De indeling van elke zone of agglomeratie voor de toepassing van dit artikel wordt ten minste om de vijf jaar volgens de procedure vermeld in bijlage 2.5.8.2, deel II geëvalueerd. De indeling wordt eerder geëvalueerd als significante wijzigingen optreden in activiteiten die relevant zijn voor de concentraties van arseen, cadmium, nikkel en benzo(a)pyreen in de lucht.
```

### flemish-vlarem-ii-1995 p-e65287e7ce3b922544909e40 (context by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01)

```text
§ 7. De criteria voor de bepaling van de plaats van de monsternemingspunten waar de concentraties arseen, cadmium, nikkel en benzo(a)pyreen in de lucht worden gemeten om te beoordelen of de streefwaarden worden nageleefd, zijn vermeld in bijlage 2.5.8.3, deel I en II. Het minimumaantal monsternemingspunten voor vaste metingen van de concentraties van elke verontreinigende stof is vastgesteld in bijlage 2.5.8.3, deel IV. De monsternemingspunten worden geïnstalleerd in elke zone of agglomeratie waar metingen moeten worden uitgevoerd als vaste metingen de enige bron van gegevens zijn over de concentraties binnen die zone of agglomeratie.
```

### flemish-vlarem-ii-1995 p-680388bc5760e080ee60e1e8 (cited by lk-5ba14699-20d4-469f-a63d-efc4c9e62d01, lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04)

```text
§ 4. In zones en agglomeraties waar de niveaus onder de onderste beoordelingsdrempel liggen, vast te stellen volgens de bepalingen vermeld in bijlage 2.5.8.2, deel II, mag voor het beoordelen van de niveaus uitsluitend gebruik worden gemaakt van modellen of technieken op basis van objectieve ramingen.
```

### flemish-vlarem-ii-1995 p-bf639296fe836e07187147e4 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.1.6.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a6095c54b1d3c577f84a0f3e (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.4.6.2.1. (vanaf 2019-10-01 tot 2026-12-11)
```

### flemish-vlarem-ii-1995 p-29ef62cf009e5fb0154e2a48 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
§ 1. De exploitant past een meet- en beheersprogramma toe om de fugitieve emissies van de inrichting te bepalen en te beperken.
```

### flemish-vlarem-ii-1995 p-f05bc8c5bcf13fcc8a2e2ad3 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
§ 2. Als de inrichting uit verschillende productie-eenheden bestaat, kan het meet- en beheersprogramma worden toegepast per individuele productie-eenheid. In dat geval worden alle apparaten van de inrichting toegewezen aan een van de productie-eenheden.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-165bbbd3b992ea8cd80b89f4 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
Artikel 4.4.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 18 maart 2016, wordt vervangen door wat volgt:
“Art. 4.4.6.1.1. Met uitzondering van verticale bovengrondse vaste houders is deze afdeling van toepassing op proces- en op- en overslaginstallaties van al de volgende ingedeelde inrichtingen of activiteiten:
1° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 5 ton andere VOS dan de VOS die ingedeeld zijn als CMR 1A of 1B. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd;
2° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 1 ton als CMR 1A of 1B ingedeelde VOS. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd.
De bepalingen van deze afdeling zijn niet van toepassing op:
1° de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014 vallen;
2° de koelinstallaties, vermeld in rubriek 16.3 van de indelingslijst;
3° compressiestations op het aardgasvervoersnet, opslaginstallaties voor aardgas en LNG-installaties.”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-a32bfc223e58beb42af41ae2 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART 6. (vanaf 2026-12-12)
In artikel 4.4.6.1.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt het woord “onderdelen” vervangen door het woord “apparaten”;
2° in punt 2° worden de woorden “en knelfittingen” opgeheven;
3° punt 3° wordt opgeheven.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-dd8575d1d4ebe918bf573f67 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART 7. (vanaf 2026-12-12)
In subafdeling 4.4.6.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 15 mei 2014 en 3 mei 2019, wordt de zinsnede “NTA8399:2015” telkens vervangen door de zinsnede “EN 17628:2022”.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-52c5abe688130700aa098461 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.4.6.1.1. (vanaf 2026-12-12)
Met uitzondering van verticale bovengrondse vaste houders is deze afdeling van toepassing op proces- en op- en overslaginstallaties van al de volgende ingedeelde inrichtingen of activiteiten:
1° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 5 ton andere VOS dan de VOS die ingedeeld zijn als CMR 1A of 1B. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd;
2° elke ingedeelde inrichting of activiteit met een jaarlijkse fugitieve emissie van meer dan 1 ton als CMR 1A of 1B ingedeelde VOS. De jaarlijkse fugitieve emissie wordt berekend volgens de berekeningsmethode, vermeld in hoofdstuk I van bijlage 4.4.6, die bij dit besluit is gevoegd.
De bepalingen van deze afdeling zijn niet van toepassing op:
1° de activiteiten, vermeld in rubriek 59 van de indelingslijst, tenzij die activiteiten ook onder het toepassingsgebied van hoofdstuk 3.9 van titel III van het VLAREM van 16 mei 2014 vallen;
2° de koelinstallaties, vermeld in rubriek 16.3 van de indelingslijst;
3° compressiestations op het aardgasvervoersnet, opslaginstallaties voor aardgas en LNG-installaties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b7d0adeac1d8b24afb47b304 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.4.6.1.3. (vanaf 2026-12-12)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° apparaten op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm);
3° ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80fa7baf20ca4e7ed82abae6 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
ART. 4.4.6.2.3. (vanaf 2026-12-12)
```

### flemish-vlarem-ii-1995 p-3c1e8bd4bdbcdd4258699a30 (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
236 – 251 | 18
252 – 268 | 19
269 – 284 | 20
285 – 300 | 21
301 – 317 | 22
318 – 334 | 23
335 – 350 | 24
351 – 365 | 25
daarenboven mag het water van de monsters die niet aan de voorgeschreven emissiegrenswaarden voldoen, onder normale bedrijfsomstandigheden, niet méér afwijken van de voorgeschreven emissiegrenswaarden dan:
- 100 % voor BZV en CZV;
- 150 % voor het gehalte aan zwevende stoffen;
- 20% voor het daggemiddelde totaal stikstof
2° voor het gehalte aan totaal fosfor en het gehalte aan totaal stikstof moet het jaargemiddelde van de monsters voor elke parameter voldoen aan de voor de desbetreffende parameter voorgeschreven emissiegrenswaarde;
3° de controle op de naleving van het jaargemiddelde, vermeld in punt 2, en de minimum percentages van vermindering ten opzichte van de influentvracht van alle paramaters moet gebaseerd zijn op alle meetresultaten die in een kalenderjaar verkregen zijn, ongeacht de datum waarop de emissiegrenswaarden in werking treden. Voor gerenoveerde of nieuwgebouwde afvalwaterzuiveringsinstallaties zijn er meetresultaten beschikbaar van minimaal zes maanden.
4° voor de controle op de naleving van de emissiegrenswaarde van het daggemiddelde totaal stikstof, wordt voor de temperatuur een precisie van 0,5 °C toegepast.
5° voor de controle op de naleving van de emissiegrenswaarden, worden voor de parameters waarvoor voorwaarden worden vastgelegd in bijlage 5.3.1, de rapportagegrenzen toegepast zoals vermeld in artikel 4, §1, van bijlage 4.2.5.2.
```

### flemish-vlarem-ii-1995 p-a7197fdedc92d22b81146ef8 (cited by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
§ 2. Voor de toepassing van de bepalingen van § 1 worden extreme waarden voor de betrokken waterkwaliteit buiten beschouwing gelaten indien zij het resultaat zijn van ongebruikelike situaties, bv. Als gevolg van zware regenval.
BIJLAGE 4.4.6. (vanaf 2019-10-01 tot 2026-12-11)
Productiestroom
HOOFDSTUK I
TOETSING DREMPEL MEET - EN BEHEERSPROGRAMMA
Voor de toetsing aan de drempelwaarde, vermeld in artikel 4.4.6.1.1 van afdeling 4.4.6 moet de jaarlijkse fugitieve VOS-emissie van de inrichting als volgt ingeschat worden :
1° Bepaal per productstroom het aantal apparaten van elk type zoals weergegeven in tabel 1. Indien het aantal flenzen niet exact geteld wordt voor toetsing, mag dat aantal gelijkgesteld worden met viermaal het aantal overige apparaten. De overige apparaten moeten altijd exact geteld worden. (Apparaten als vermeld in artikel 4.4.6.1.3 hoeven niet meegerekend te worden.).
2° Bepaal voor elke productstroom het type : G of LL :
a) gasvormige productstromen (G) die bestaan uit meer dan 10 vol% organische stoffen (exclusief methaan) met een dampspanning groter dan 0,3 kPa bij 20 °C;
b) vloeibare productstromen die bestaan uit organische stoffen (exclusief methaan) waarvan de som van de concentraties van de individuele componenten, met een dampdruk groter dan 0,3 kPa bij 20 °C groter of gelijk is aan 20 gew% (LL).
3° Bepaal voor elke productstroom van het type G of LL de gemiddelde fractie organische stoffen (exclusief methaan) met een dampdruk groter dan 0,3 kPa bij 20 °C.
4° Bepaal per apparaat het jaarlijkse aantal werkingsuren.
Tabel 1
Productiestroom
Type apparaat | | Emissiefactor (1) (2) EF VOS (kg/uur,apparaat) | FA (% VOS) | N | Werkingsduur (h/j) | E VOS (kg)
Klep | G | 0,55597/0,0268
LL | 0,00403/0,0109
Pomp | LL | 0,0199/0,114
Compressor | G | 0,228/0,636
Veiligheidsklep | G LL | 0,104/0,16
```

### flemish-vlarem-ii-1995 p-b9b1b7e9c4548b44cc37abce (context by lk-625912cd-4b0b-4bbe-b714-0373543b2915)

```text
Flens/ Schroefdraad-verbinding | G en LL | 0,00183/0,00025
Open eind | G en LL | 0,0017/0,0023
Monsternamepunt | G en LL | 0,0150/0,0150
(1) SOCMI-emissiefactoren volgens EPA4-53/R95-017; vaste emissiefactoren volgens VDI 2440 zijn eveneens toegestaan.
(2) De tweede waarde geldt voor inrichtingen als vermeld in de rubrieken 1 en 20.1.2. van de indelingslijst
5° Bepaal de jaarlijkse fugitieve emissie van elke productstroom met behulp van onderstaande formule :
EVOS = FA x EFVOS x N x h/j
waarin :
EVOS = de jaarlijkse fugitieve VOS-emissie van alle apparaten in de productstroom voor een bepaald type apparaat (kg)
EFVOS = de emissiefactor : die moet in tabel 1 opgezocht worden en is afhankelijk van het type apparaat en de productstroom (kg/uur, apparaat)
FA = de gemiddelde fractie aan organische stoffen met een dampspanning groter dan 0,3 kPa bij 20 °C in de productstroom (gew%)
N = het aantal apparaten van een bepaald type in de productstroom.
6° De totale jaarlijkse fugitieve emissie van de inrichting wordt verkregen door de totale emissies van de individuele productstromen samen te tellen.
HOOFDSTUK II
MEETMETHODE VOOR FUGITIEVE EMISSIES
Een van de volgende meetmethoden kan gebruikt worden voor het meten van de fugitieve emissies :
1° de toepasselijke CEN norm, zodra die beschikbaar is;
2° de methode EPA-453/R-95-017 B Appendix F. Reference method 21 « Determination of Volatile Organic Compound Leaks »;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Naast de sub 1° en 2° beschreven meetmethoden kan de toezichthoudende overheid andere meettechnieken aanwenden als bewakingstechniek/controlemogelijkheid van het in subafdeling 4.4.6.2 beschreven meet- en beheersprogramma voor fugitieve emissies, zoals :
```

### flemish-vlarem-ii-1995 p-b1e126b27e67b820ceeb786f (context by lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
§ 8. Om de bijdrage van benzo(a)pyreen in de lucht te beoordelen, wordt gezorgd voor de monitoring van andere relevante polycyclische aromatische koolwaterstoffen op een beperkt aantal meetpunten. Die verbindingen omvatten ten minste benzo(a)antraceen, benzo(b)fluorantheen, benzo(j)fluorantheen, benzo(k)fluorantheen, indeno(1,2,3-cd)pyreen en dibenzo(a,h)antraceen. Meetpunten voor die polycyclische aromatische koolwaterstoffen worden op dezelfde locatie geplaatst als de monsternemingspunten voor benzo(a)pyreen en moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-9642efeb90cb5f3c0ad844b8 (cited by lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
§ 9. Ongeacht de concentratieniveaus moet voor achtergrondwaarden een monsternemingspunt worden geïnstalleerd voor de indicatieve meting in de lucht van arseen, cadmium, totaal gasvormig kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstofverbindingen, vermeld in § 8 en van de totale depositie van arseen, cadmium, kwik, nikkel, benzo(a)pyreen en de overige polycyclische aromatische koolwaterstoffen vermeld in § 8. Er wordt ten minste één meetstation geplaatst. Er mogen met onderlinge instemming en overeenkomstig richtsnoeren van de Europese Commissie, een of meer gemeenschappelijke meetstations geplaatst worden die naburige zones in aangrenzende landen bestrijken om de nodige ruimtelijke resolutie (1 station per 100.000 km2) te verkrijgen. De meting van tweewaardig kwik in deeltjes en als gas wordt aanbevolen. Waar dat nuttig is, moet de monitoring worden gecoördineerd met de monitoringstrategie en het meetprogramma van het Programma voor samenwerking inzake de bewaking en de evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (European Monitoring and Evaluation of Pollutants, EMEP). De monsternemingspunten voor die verontreinigende stoffen moeten zo worden geselecteerd dat geografische variatie en lange termijntendensen kunnen worden vastgesteld. Bijlage 2.5.8.3, delen I, II en III zijn van toepassing.
```

### flemish-vlarem-ii-1995 p-5643bdb8cbc6e065d9db0004 (context by lk-68a90e5b-d7b0-4406-b3a8-9a29b8d51c04, lk-9642efeb-90cb-4f3c-bad8-44b8b8d51c07)

```text
§ 10. Waar regionale patronen van de invloed op ecosystemen worden beoordeeld, kan het gebruik van bio-indicatoren worden overwogen.
```

### flemish-vlarem-ii-1995 p-bcdfee08d3b34c64508635d1 (context by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART. 2.5.2.2.6. (vanaf 2011-02-24 tot 2026-12-10)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-15727a668bc7591a25becde1 (context by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART 11. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-5f288998137460ca642d8ab5 (cited by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
Artikel 2.5.2.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.2.5. De referentiemeetmethoden, vermeld in punt A en C van bijlage 2.5.3.6, die bij dit besluit is gevoegd, worden toegepast. Onder de voorwaarden, vermeld in punt B, C en D van de voormelde bijlage, mogen echter andere meetmethoden worden gebruikt.
Er worden luchtkwaliteitsmodelleringstoepassingen gebruikt onder de voorwaarden, vermeld in punt E van bijlage 2.5.3.6, die bij dit besluit is gevoegd.
De gegevens om de luchtkwaliteit te beoordelen, voldoen aan de gegevenskwaliteitsdoelstellingen, vermeld in bijlage 2.5.3.5, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-e5997e0bd0f9d9c91e60f209 (context by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART 12. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80769cddee569ef8013c4e73 (context by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
§5. Als dat van toepassing is, wordt de monitoring gecoördineerd met de monitoringstrategie en het meetprogramma van het Samenwerkingsprogramma voor de bewaking en evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (EMEP), de onderzoeksinfrastructuur voor aerosolen, wolken en sporengassen (Actris) en de monitoring van de gevolgen van luchtverontreiniging op grond van artikel 2.10.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-11f6b2baf54f26195057cd46 (cited by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART. 2.5.2.2.5. (vanaf 2026-12-11)
De referentiemeetmethoden, vermeld in punt A en C van bijlage 2.5.3.6, die bij dit besluit is gevoegd, worden toegepast. Onder de voorwaarden, vermeld in punt B, C en D van de voormelde bijlage, mogen echter andere meetmethoden worden gebruikt.
Er worden luchtkwaliteitsmodelleringstoepassingen gebruikt onder de voorwaarden, vermeld in punt E van bijlage 2.5.3.6, die bij dit besluit is gevoegd.
De gegevens om de luchtkwaliteit te beoordelen, voldoen aan de gegevenskwaliteitsdoelstellingen, vermeld in bijlage 2.5.3.5, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-108d548a523291a13eda401f (context by lk-73311c40-a167-4769-aec7-9d4ea7c49b2f)

```text
ART. 2.5.2.2.6. (vanaf 2026-12-11)
...
```

### flemish-vlarem-ii-1995 p-984d1de241e73734893cbbf7 (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.1.2. (vanaf 2011-02-24 tot 2026-12-10)
Deze afdeling voorziet in maatregelen die erop gericht zijn :
1° doelstellingen voor de luchtkwaliteit te omschrijven en vast te stellen met als doel de schadelijke gevolgen voor de menselijke gezondheid en het milieu als geheel te vermijden, te voorkomen of te verminderen;
2° de luchtkwaliteit op basis van gemeenschappelijke methoden en criteria te beoordelen;
3° gegevens over de luchtkwaliteit te verkrijgen, om luchtverontreiniging en hinder te helpen bestrijden en de langetermijntrends en -verbeteringen die het gevolg zijn van maatregelen, te bewaken;
4° ervoor te zorgen dat de gegevens over de luchtkwaliteit aan de bevolking ter beschikking worden gesteld;
5° de goede luchtkwaliteit in stand te houden, en die in andere gevallen te verbeteren;
6° een verhoogde samenwerking tussen de lidstaten van de Europese Unie bij de vermindering van de luchtverontreiniging te bevorderen.
```

### flemish-vlarem-ii-1995 p-94f3d699cff0c5dff6620277 (cited by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.1.4. (vanaf 2011-02-24 tot 2026-12-10)
De Vlaamse Milieumaatschappij deelt het hele grondgebied in in zones en agglomeraties. In alle zones en agglomeraties vinden luchtkwaliteitsbeoordeling en luchtkwaliteitsbeheer plaats.
```

### flemish-vlarem-ii-1995 p-060bfeaeecf26a77cdd8bba4 (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.2.1. (vanaf 2011-02-24 tot 2026-12-10)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-bc6f62c03bef33fc49bfd653 (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART 6. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-aa5ab41587dbf7185810b639 (cited by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
Artikel 2.5.2.1.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Art. 2.5.2.1.4. De Vlaamse Milieumaatschappij wijst voor het grondgebied van het Vlaams Gewest zones en territoriale eenheden voor gemiddelde blootstelling aan, ook op het niveau van agglomeraties als dat passend is om de luchtkwaliteit te beoordelen en te beheren. In alle zones en territoriale eenheden voor gemiddelde blootstelling vinden luchtkwaliteitsbeoordeling en luchtkwaliteitsbeheer plaats.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d1657535b7d67b65f1d40d5a (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART 7. (vanaf 2026-12-11)
In artikel 2.5.2.2.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 en paragraaf 2 worden vervangen door wat volgt:
“§1. Voor zwaveldioxide, stikstofdioxide en stikstofoxiden, zwevende deeltjes (PM10 en PM2,5), benzeen, koolmonoxide, arseen, cadmium, lood, nikkel, benzo(a)pyreen en ozon in de lucht gelden de beoordelingsdrempels, vermeld in bijlage 2.5.3.2 die bij dit besluit is gevoegd.
Elke zone wordt op basis van de beoordelingsdrempels, vermeld in het eerste lid, ingedeeld.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-84b1fd54bbd360bef7ef2a22 (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
a) het vaststellen van luchtkwaliteitsplannen, routekaarten inzake luchtkwaliteit en kortetermijnactieplannen;
De bevoegde instanties en organen, vermeld in het eerste lid, voldoen, als dat van toepassing is, aan de bepalingen van deel F van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b7d74fef301d46d7c72994e2 (cited by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.1.4. (vanaf 2026-12-11)
De Vlaamse Milieumaatschappij wijst voor het grondgebied van het Vlaams Gewest zones en territoriale eenheden voor gemiddelde blootstelling aan, ook op het niveau van agglomeraties als dat passend is om de luchtkwaliteit te beoordelen en te beheren. In alle zones en territoriale eenheden voor gemiddelde blootstelling vinden luchtkwaliteitsbeoordeling en luchtkwaliteitsbeheer plaats.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-45cfa3130d63dd57004a6819 (context by lk-94f3d699-cff0-45df-a662-0277a7c49b2d)

```text
ART. 2.5.2.2.1. (vanaf 2026-12-11)
```

