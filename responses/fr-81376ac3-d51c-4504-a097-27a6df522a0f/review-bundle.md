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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 }
]
```

## lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6

- inputSha256: `83fff8a2e5b2e20bbb16c8125191f7fbc8d69b11f61e33b30f46ad6040bb3cda`
- dependencyDigests: `{"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75": "7b6b623e42b0d0f4f0b5c7647073f6f0ed5c699a33a879f3d29c47c59193bbe1"}`
- passages: flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6","kind":"exception","title":"Energiebesluit art. 12.3.23 (expired transitional rule): until 1 January 2025 at the latest, an existing still-valid EPC for public buildings could be used for public buildings of at most 500 m2 to meet the art. 9.2.10/2 display duty (public buildings of at least 250 m2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"sourceId":"flemish-energy-decree-2010","id":"e4","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"User of a public building with a useful floor area of at least 250 m2 (the person bound by art. 9.2.10/2) and at most 500 m2; for the late-submission rule, also the energy expert who submits the EPC for public buildings.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Could use an existing, still valid EPC for public buildings (instead of a non-residential EPC) to meet the art. 9.2.10/2 duty to display the cover page of a valid non-residential EPC visibly to the public.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Public building with a useful floor area of at most 500 m2 (500 m2 included); the derogated duty itself applies only from 250 m2, so in practice the window concerned public buildings of 250 to 500 m2.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"The validity of the EPC for public buildings lapses when an EPC for non-residential buildings or an EPC for small non-residential buildings is drawn up.","evidenceIds":["e2"]}],"timing":[{"text":"Usable until 1 January 2025 at the latest; the window has ended and gives no current exemption.","evidenceIds":["e1"]},{"text":"If the measurements for the EPC for public buildings started before 1 January 2023, the energy expert could submit it until 1 February 2024 at the latest, and the user could use it under the conditions of the first and second paragraphs.","evidenceIds":["e3"]}],"limitations":["Archived article 12.3.23., publisher version 1431035; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired transitional use; no current exemption inferred.","LR5 improvement 2026-12-16: bound each element to its own paragraph, stated the art. 9.2.10/2 display duty it derogates from (user of a public building of at least 250 m2; linked by EXCEPTION_TO to lk-dedd4148-b177-461e-9a75-4565f64faa8e) and that the window concerned 250 to 500 m2 and ended on 1 January 2025. Art. 12.3.23 version 1431035 and art. 9.2.10/2 version 1483140 are the only archived versions; the article was not repealed but its window has expired.","LR5 improvement 2026-12-25: the EXCEPTION_TO relationship now targets lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, which states the user's display duty of art. 9.2.10/2, first paragraph; lk-dedd4148-b177-461e-9a75-4565f64faa8e, named in the 2026-12-16 line, is no longer active. Art. 9.2.10/2 is quoted (e4) only in its archived version 1483140 from 7 September 2023; any earlier wording, including for the period from 1 January 2023 (start of art. 12.3.23 version 1431035) to 6 September 2023, is not archived and stays unknown."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75","evidenceIds":["e1","e4"],"note":"Art. 12.3.23 opens 'In afwijking van artikel 9.2.10/2' and lets the existing EPC for public buildings be used 'om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2'; the target states the art. 9.2.10/2 duty of the user of a public building of at least 250 m2 to display the cover page of a valid non-residential EPC. Art. 12.3.23 does not say whether the owner's duty to give the user a copy (art. 9.2.10/2, second paragraph) is also met with the EPC for public buildings; that stays unknown."}]}
```

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `9d84990ef9fa6dfad961e1072f4a3df70efb3f86a4e3cf439af9003dc8245377`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-3a895d9d7bda447c0bc8624b (context), ovam-vlarem-i-annex1-2015-05-31/p-565e0ef37d511bcb2e0adaef (cited), ovam-vlarem-i-annex1-2015-05-31/p-9f103f083f4f5511ae688ffd (cited), ovam-vlarem-i-annex1-2015-05-31/p-626b9b8c9e23efdcd0881c59 (context), ovam-vlarem-i-annex1-2015-05-31/p-7da4c5088106141503cb3b75 (context), ovam-vlarem-i-annex1-2015-05-31/p-c7229b4b8a49cfd7132d585f (cited), ovam-vlarem-i-annex1-2015-05-31/p-2ebd3a08a1626ef4de84cc50 (context), ovam-vlarem-i-annex1-2015-05-31/p-d4f546441660eb8b76cc7482 (context), ovam-vlarem-i-annex1-2015-05-31/p-1d732ba02e9abf6219d0ab9d (cited), ovam-vlarem-i-annex1-2015-05-31/p-02cb8472bd944976513769f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-565e0ef37d511bcb2e0adaef","quote":"29.5.7. Ontvetten van metalen of\nvoorwerpen van metaal door\nmiddel van:\nOpmerkingen:\nDe inrichtingen voor het\nontvetten van metalen of\nvoorwerpen uit metaal met\norganische oplosmiddelen,"},{"id":"e33","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"vallend onder de toepassing van\nrubriek 15.5 en rubriek 19.8,\nzijn niet ingedeeld in\nonderhavige rubriek."},{"id":"e34","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-9f103f083f4f5511ae688ffd","quote":"De in deze rubriek vermelde\ngebieden betreffen de gebieden\nzoals bepaald door de\nstedenbouwkundige\nvoorschriften van een\ngoedgekeurd plan van aanleg,\neen ruimtelijk uitvoeringsplan of\neen behoorlijk vergunde, niet\nvervallen\nverkavelingsvergunning."},{"id":"e35","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c7229b4b8a49cfd7132d585f","quote":"Rubriek 15.5. Standaardgarages en -carrosseriebedrijven"},{"id":"e36","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-1d732ba02e9abf6219d0ab9d","quote":"Rubriek 19.8. Standaardhoutbewerkingsbedrijven"}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]},{"text":"The areas named in the row (industrial area, other area) are those set by the town-planning rules of an approved plan van aanleg, a ruimtelijk uitvoeringsplan or a validly granted, unexpired allotment permit (remark to rubric 29.5.7 of the VLAREM I list of 31 May 2015, applied by Annex I footnote 4; read in the unofficial consolidation of that list).","evidenceIds":["e24","e32","e34"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]},{"text":"Remark to rubric 29.5.7 of the VLAREM I list of 31 May 2015, applied by Annex I footnote 4 (read in the unofficial consolidation of that list): installations for degreasing metals or metal objects with organic solvents that fall under rubric 15.5 (standard garages and coachwork businesses) and rubric 19.8 (standard woodworking businesses) are not classified under this rubric. Such an installation is not classified by this row; the row of those rubrics, which is not stated here, must be checked instead.","evidenceIds":["e24","e32","e33","e35","e36"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check art. 61 (category B schedule, stated in lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived, so the remarks stated here from that consolidation are not checked against the authentic text. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019).","LR5 improvement 2026-12-25: added the remarks to rubric 29.5.7 of the VLAREM I list of 31 May 2015, which Annex I footnote 4 applies, as read in the archived unofficial consolidation: degreasing with organic solvents under rubrics 15.5 and 19.8 is not classified here, and the areas named are those of the listed planning instruments. The limitation on that list now says that only an unofficial consolidation is archived. The due-date limitation now points to art. 61 for category B."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e25","e27","e18"],"note":"Latest start among the quoted parts: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions stated as exceptions, is archived in the version from 12 February 2024. Annex I itself, with row 29.5.7, is archived in the version from 1 April 2019, so the classification probably applied earlier. The row concerns only installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7

- inputSha256: `4692dfa7924a323c2bd2526dd13d3dec17093a180f253c08af8729dacb1b6b23`
- dependencyDigests: `{"lk-89b6c972-59ea-4061-b6e9-07c0fcfc398e": "d3e9a47269b1202b6e4b01d38e3abbe61a5594a161cdb4e171c91c88b5129fa6", "lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692": "87d97b89568e1c1886b6173fa29016e3c22722a1b02a7f55a79edfaecd893881"}`
- passages: flemish-energy-decree-2010/p-ff72407916100d19db0fa09e (context), flemish-energy-decree-2010/p-42232b728cac8a4be0f86d76 (cited), flemish-energy-decree-2010/p-02183b57d97204c6c5b205ac (context), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context), flemish-energy-decree-2010/p-399cfd02e9f07ed9acdaea90 (cited), flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (cited), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context), flemish-energy-decree-2010/p-6335e5fb2627cd1a69946534 (context), flemish-energy-decree-2010/p-f95007a6ebb61a4c924a33ae (cited), flemish-energy-decree-2010/p-557ca85720a8684931892f30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7","kind":"financial","title":"Energiebesluit art. 6.4.2, § 6, first paragraph (version from 1 July 2022; closed premium): the premium that electricity distribution system operators give, as a public service obligation, to network users with a decentralised production installation of at most 10 kVA to cover the costs of the repeated charging of distribution tariffs when the annulment of the compensation scheme took effect is calculated per EAN number, taking art. 7.13.1, first paragraph, into account, and can be granted only once per EAN number","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-42232b728cac8a4be0f86d76","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-399cfd02e9f07ed9acdaea90","versionId":"1449251","versionStart":"2022-07-01","quote":"Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-f95007a6ebb61a4c924a33ae","versionId":"1527313","versionStart":"2025-06-19","quote":"De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel."}],"actor":{"text":"The electricity distribution system operator, on which § 1 imposes the financial public service obligation to give the premium; the beneficiary is the network user (applicant) that meets § 2 and registered under § 3.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Calculates the premium per EAN number, taking art. 7.13.1, first paragraph, into account, and grants it no more than once per EAN number.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The premium is the one of art. 6.4.2, § 1: for network users with a decentralised production installation of at most 10 kVA, to cover the costs of the repeated charging of distribution tariffs when the annulment, by Constitutional Court judgment 5/2021 of 14 January 2021, of the compensation scheme of art. 15.3.5/12 Energy Decree took effect.","evidenceIds":["e2"]},{"text":"Eligibility under § 2 (all conditions; listed in full in lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692), including: on 1 March 2021 the applicant was the offtaker of an access point to which a decentralised production installation of at most 10 kVA, commissioned from 1 January 2006 to 31 December 2020, is connected; and the compensation scheme still applied to that installation on 28 February 2021.","evidenceIds":["e3","e4"]},{"text":"Registration via the web application of the electricity distribution system operator or its operating company before 1 January 2023, on pain of inadmissibility of the application (§ 3).","evidenceIds":["e5"]}],"timing":[{"text":"Applications had to be registered before 1 January 2023 (§ 3); the archived paragraph gives no later window.","evidenceIds":["e5"]}],"limitations":["Archived article 6.4.2., publisher version 1449251; start metadata 2022-07-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical application window ended; calculation tables not validated.","Art. 7.13.1, first paragraph, is archived only in version 1527313 from 19 June 2025 (e6: commissioning is the date of the first AREI inspection report; for an added or extended installation, the date of the first AREI inspection report of the original part); its wording in force when the premium was calculated is not archived and stays unknown.","The amount per kVA (tables in § 6 by month of the last day of the supply period and by meter placement date, and the inverter capacity in kVA) and the compensation of the operators from the Energy Fund (§ 7) are not restated or validated here; the archived tables contain apparent typing errors (for example 'V6,24' and '€,20').","LR5 improvement 2026-12-25: actor changed from the claimant to the electricity distribution system operator that calculates and grants the premium (§ 1); the § 1 premium, § 2 eligibility and § 3 registration deadline were added with quotations (e2 to e5), with the art. 7.13.1, first paragraph reference (e6); the closed window is now supported by § 3 and legalValidity; DEPENDS_ON links to the § 3 registration record lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692 and the art. 7.13.1 commissioning record lk-89b6c972-59ea-4061-b6e9-07c0fcfc398e. Art. 6.4.2 version 1449251 is the only archived version and has no end date; the consolidation valid on 7 January 2027 (source flemish-energy-decree-2010-codex-2027-01-07) shows the same version from 1 July 2022."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version 1449251 of art. 6.4.2, the only one in the archive."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Exclusive. Applications were admissible only if registered before 1 January 2023 (§ 3); the article itself has no end date."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"DEPENDS_ON","target":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","evidenceIds":["e3","e5"],"note":"Only an applicant who meets § 2 and registered before 1 January 2023 under § 3, as stated in the target, comes into consideration for the premium calculated under § 6."},{"type":"DEPENDS_ON","target":"lk-89b6c972-59ea-4061-b6e9-07c0fcfc398e","evidenceIds":["e1","e6"],"note":"§ 6 calculates the premium per EAN number 'rekening houdende met artikel 7.13.1, eerste lid'; the target states that commissioning date rule."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000155

- inputSha256: `5c9bee4fb7522f2ccc7230c9487231680eef676f7d9d7561be003a7ddb6c3f4b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-9307f8c796479e4404f603f6 (cited), flemish-vlarebo-2007/p-c3c879e7379c29d925ec6f5b (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), ovam-vlarem-i-annex1-2015-05-31/p-2510ef56fbb5f0e7413d5038 (context), ovam-vlarem-i-annex1-2015-05-31/p-7d7f5f77d3bf5b5c91dd2382 (cited), ovam-vlarem-i-annex1-2015-05-31/p-797c8e3014281e32db41252c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000155","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 20.3.8 gypsum processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9307f8c796479e4404f603f6","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.8. Het drogen of calcineren van gips of het produceren van gipsplaten en andere gipsproducten waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-7d7f5f77d3bf5b5c91dd2382","quote":"20.3.8. Het drogen of calcineren van gips 1 Yk A J A\nof het produceren van gipsplaten\nen andere gipsproducten waarbij\nverbrandingseenheden met een\ntotaal nominaal thermisch\ningangsvermogen van meer dan\n20 MW worden gebruikt"}],"actor":{"text":"Drying or calcining gypsum or making plasterboard and other gypsum products with combustion units.","evidenceIds":["e1"]},"action":{"text":"Category A above stated thermal input.","evidenceIds":["e1"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation began before 1 June 2015 (art. 21, first paragraph, 1°). For operation begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not this row; that column was not read.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities as in DABM art. 5.1.1, 11°; mobile or movable installations or activities as in DABM art. 5.1.1, 10°; the use of waste for a functional hard surface on top of existing soil where the waste is clearly distinguishable from the soil material; installations within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"The explanations, remarks and exceptions of the matching rubric of the VLAREM I list of 31 May 2015 apply correspondingly (Annex I footnote 4). In the archived unofficial consolidation of that list, rubric 20.3.8 carries no remark.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Category A (Annex I legend): exploratory soil investigation compulsory on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e9"]}],"quantities":[{"text":"Above 20 MW.","evidenceIds":["e1"]}],"limitations":["Check the actual site facts, subsequent activities and supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes. DABM art. 5.1.1, 10° and 11° (meaning of mobile and temporary installations) was not read.","Unreviewed research on the archived Annex I classification. The VLAREM I list of 31 May 2015 is archived only as an unofficial consolidation (EMIS, published by OVAM); its official text is not archived.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Same rule in another record: ACTIVE record lk-889cc951-4068-4c77-9e38-0c8090998d9d states the same Annex I rubric 20.3.8 category A row from the Annex I table version 1356683, which reads word for word as the per-rubric item quoted here (version 1540441). Count the rule once.","LR5 improvement 2026-12-25: the start-date split and the exclusions now rest on art. 21, first and second paragraphs (version from 12 February 2024), quoted as evidence, instead of an unquoted applicability note and an agency explanation; the category A legend and Annex I footnote 4, with the rubric 20.3.8 entry of the unofficial VLAREM I consolidation of 31 May 2015, were added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e2"],"note":"Latest start among the quoted passages: VLAREBO art. 21, which gives Annex I its effect and holds the exclusions, is archived in the version from 12 February 2024. The per-rubric item quoted for row 20.3.8 is archived in the version from 1 February 2016, so the classification probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684

- inputSha256: `7905c4cf165fc87bf93cf20e5c2270e983ef42439bb7430b8680bcf41acb3420`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (cited), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-062ea6898ae290ef6a331717 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (cited), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684","kind":"prohibition","title":"Flemish Energiebesluit: Five-year repeat energy premium restriction (version to 31 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e7e35217be8bdd125da67a49","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-ca73309b2420e30882c78401","versionId":"1545978","versionStart":"2027-01-01","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."}],"actor":{"text":"Same investor","evidenceIds":["e1"]},"action":{"text":"Cannot request another premium for the same building and same awarded work category under the listed provisions within five years from the granted application's date","evidenceIds":["e1"]},"timing":[{"text":"This record covers the quoted version up to and including 31 December 2026. The sentence reads the same in art. 6.4.1/6, § 3, third paragraph, version 1545978, which applies from 1 January 2027 (art. 69 of the decree of 29 May 2026 brings its arts. 17, 18 and 26 into force on that date); the rule continues unchanged from that date and is stated for that version by lk-8048817a-c9b4-48ef-9994-c50111bec685.","evidenceIds":["e5","e6"]},{"text":"The premiums of art. 6.4.1/5 (non-residential buildings) can be applied for until 28 February 2026 at the latest; no new application under that article is possible since then, so for those premiums the five-year bar only concerns applications granted on requests filed by that date.","evidenceIds":["e2"]},{"text":"Art. 6.4.1/1 (version from 1 January 2026) sets premium amounts only for applications filed before 1 July 2025 and from 1 July 2025 up to and including 28 February 2026; it contains no amount for later individual applications.","evidenceIds":["e3"]},{"text":"Not closed for every case: art. 6.4.1/2, § 2, third paragraph, 1° applies the art. 6.4.1/1, § 2 premiums to applications filed from 1 March 2026 by an association of co-owners for investments in the common parts of residential buildings (capped at 40% of eligible costs, without an m2 cap); the archived text gives no end date for this. Whether such an application counts as a premium 'vermeld in artikel 6.4.1/1' for the five-year bar is not settled by the text and stays unknown.","evidenceIds":["e4","e1"]}],"limitations":["Publisher version 1527401, recorded period 2025-07-01T00:00:00 to 2026-12-31T00:00:00; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","The quoted version is replaced on 1 January 2027 by version 1545978, which repeats the sentence word for word; that version is stated by lk-8048817a-c9b4-48ef-9994-c50111bec685, so this record ends on 31 December 2026. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.","Art. 66 of the decree of 29 May 2026 (p-1ba85ef08a11d2f6708239f4) keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027. The five-year bar names only premiums of arts. 6.4.1/1 and 6.4.1/5, and its wording is the same in both versions, so art. 66 does not change this rule or extend this record beyond 31 December 2026.","The third paragraph of § 3 reads identically in art. 6.4.1/6, version 1545978, from 1 January 2027 (e5); art. 18 of the decree of 29 May 2026 (p-cb907779d5159db7e3920032) amends only § 5, first paragraph, of art. 6.4.1/6.","LR5 improvement 2026-12-17 (package lp-1b65025d4d4b5c09c97f4087): added the closing date of 28 February 2026 for art. 6.4.1/5 premiums, the art. 6.4.1/1 amount periods, and the continuing art. 6.4.1/2, § 2 route for associations of co-owners from 1 March 2026 (so the end of new applications is stated only for art. 6.4.1/5 and individual art. 6.4.1/1 applications); noted that the 2027 version of § 3 is unchanged. Network-operator practice and the single-desk procedure were not checked.","Cross-reference: lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 states the same five-year bar in the 2022 wording of § 3 (art. 23 of the decree of 4 February 2022, p-4acd3ff82dcc79a686f5f91f, from 1 July 2022), together with the ten-year bar and the grouping of works, and gives no established end date (applicationUntil UNKNOWN), so for 1 July 2025 to 31 December 2026 the same sentence is stated there and here. This record states it only for publisher version 1527401 (1 July 2025 to 31 December 2026); lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250 is not edited here.","LR5 improvement 2026-12-25 (package lp-a52f0b0782b98e1fd8c1fd34): this record ends on 31 December 2026 (applicationUntil KNOWN 2027-01-01, exclusive), since version 1545978 from 1 January 2027 is stated by lk-8048817a-c9b4-48ef-9994-c50111bec685. The version 1545978 quotation and art. 69 of the decree of 29 May 2026 were added as evidence for the end date, and applicationFrom is now the start of the quoted version 1527401 (1 July 2025) instead of the start of the context articles (1 January 2026).","LR5 improvement 2026-12-25 (package lp-d0b8edc960b3863d230ab9b0): the two preceding limitation lines were restated to describe only the legal content, the cross-references and the change made; the rule, evidence, timing and dates are unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1"],"note":"Start of publisher version 1527401 of art. 6.4.1/6, from which the rule is quoted. The same sentence was already in § 3 as replaced by art. 23 of the decree of 4 February 2022, in force from 1 July 2022; the versions between 2022 and 2025 are not archived. The context articles quoted in the timing items are versions from 1 January 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5","e6"],"note":"Exclusive, for this version. From 1 January 2027 version 1545978 repeats the sentence word for word (e5, e6); the rule continues and is stated for that version by lk-8048817a-c9b4-48ef-9994-c50111bec685."},"verifiedOn":"2026-12-25"}}
```

## lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810

- inputSha256: `4f4a3d9fc739c0b2501a6dd189dcebf22a593a707ed9c934c6f023805642c446`
- dependencyDigests: `{"lk-11bf393c-b725-4c53-b050-41230876b7d1": "e4dbf20f48b68c7c5753690c7b016180ecc480c34d775e5eb563e92debf9cb60"}`
- passages: antwerp-lez-price-regulation-2026-2027/p-aea498f7f7111420d5ba8503 (context), antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (cited), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-594b2b399f479d615f20a0ab (context), antwerp-lez-regulation-2023-12-18/p-72bb52474262069199763a8c (cited), antwerp-lez-regulation-2023-12-18/p-ece6d3a7948c3e6bc2ba072c (context), antwerp-lez-regulation-2023-12-18/p-89179cb36f650f07e94ef558 (context), antwerp-lez-regulation-2023-12-18/p-2aaf63df5e5d14801892458d (cited), antwerp-lez-regulation-2023-12-18/p-e033ee7eb63c5c0c3b63b8c4 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (cited), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810","kind":"exception","title":"Antwerp LEZ fee regulation 2026-2027, art. 4: lists the vehicles for which an LEZ permission can be requested: Euro 4 diesel vehicles specially equipped for public-interest infrastructure, used for emergencies or rescue, or built as a sales vehicle for listed activities, and ceremonial vehicles over forty years old; the conditions for a permission are in the LEZ regulation, which words the sales vehicles differently","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken\nspeciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en\ninstallaties van algemeen belang;"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de\nwegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor\nnoodsituaties of voor reddingsoperaties;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die\ngebruikt worden voor activiteiten die vallen onder één van volgende stedelijke\nreglementen:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-0cce1677d77bfe637d8cc2b1","quote":"Het retributiereglement standplaatsen openbare markten en standplaatsen\nambulante handel op het openbaar domein;\no Het retributiereglement op inname van het openbaar en privaat domein van de\nstad Antwerpen voor evenementen en manifestaties;\no Het retributiereglement op de standplaatsen op de bovenlokale en lokale\nkermissen"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel\nvervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die\nal meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend\nvergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende\nhet individueel bezoldigd personenvervoer)"},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt."},{"id":"e9","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"2° de motorvoertuigen die beschikken over een LEZ-toelating. De voorwaarden voor het verkrijgen van een LEZ-toelating worden vastgesteld in hoofdstuk 4 van dit reglement;"},{"id":"e10","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e11","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-a6c922ed41020a8c584fa75d","quote":"§3. Volgende motorvoertuigen komen vanaf 27 april 2024 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen van de categorie M en N die bedoeld zijn voor ceremonieel vervoer"}],"actor":{"text":"Applicant for an LEZ permission for the Antwerp zone.","evidenceIds":["e1"]},"action":{"text":"Article 4 lists four groups of vehicles for which an LEZ permission can be requested. The LEZ regulation sets the conditions for obtaining a permission in its chapter 4 (art. 2.2, 2°), and a valid request requires proof that the vehicle falls under one of the categories of its art. 4.1 (art. 4.2 § 2).","evidenceIds":["e1","e2","e3","e4","e8","e9"]},"conditions":[{"text":"Group 1: category M or N, diesel engine Euro 4 or IV, and by construction, equipment or other permanent features specially equipped for supervising, inspecting and maintaining infrastructure and installations of public interest.","evidenceIds":["e1"]},{"text":"Group 2: category M or N, diesel engine Euro 4 or IV, used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations.","evidenceIds":["e2"]},{"text":"Group 3: category M or N, diesel engine Euro 4 or IV, sales part and engine part inseparable, and used for activities under one of three municipal fee regulations: public markets and itinerant trade, occupation of public or private domain for events, or fairs. This is the wording of the fee regulation; LEZ regulation art. 4.1 § 4 words this group differently (see the limitations).","evidenceIds":["e3","e6","e10"]},{"text":"Group 4: category M or N for ceremonial transport: used only for that purpose, in use for more than forty years counted from the year of construction, and licensed only as a ceremonial vehicle under the decree of 29 March 2019. LEZ regulation art. 4.1 § 3 names vehicles of category M and N meant for ceremonial transport from 27 April 2024, with the same description of ceremonial transport.","evidenceIds":["e4","e7","e11"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e5"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","An ordinary Euro 4 construction van does not qualify because it is used for work; for such a vehicle there is the day pass (lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d). Diesel vehicles from Euro 5 or V need no permission (lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a). The three municipal fee regulations named for group 3 are not archived.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","LR5 improvement 2026-12-25: art. 4 of the fee regulation is the tariff article for the LEZ permission ('Tarieven LEZ-toelating'). The conditions for obtaining a permission are in chapter 4 of the LEZ regulation (art. 2.2, 2°), and a request must prove that the vehicle falls under one of the categories of its art. 4.1 (art. 4.2 § 2); for 2026-2027 see lk-11bf393c-b725-4c53-b050-41230876b7d1. The title and action no longer say that the list of art. 4 is exhaustive.","LR5 improvement 2026-12-25: for sales vehicles the two council regulations are worded differently. Fee regulation art. 4 names Euro 4 diesel vehicles with inseparable sales and engine parts that are used for activities under one of three municipal fee regulations (public markets and itinerant trade on the public domain, occupation of the public or private domain for events and manifestations, fairs). LEZ regulation art. 4.1 § 4 names, for 2026-2027, Euro 4 diesel vehicles meant for itinerant trade and fairs ('bedoeld voor ambulante handel en foren') with inseparable sales and engine parts. Neither text says which wording prevails; both readings stand and this record does not choose between them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e5"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. The LEZ regulation has the same end date for the Euro 4 groups (art. 4.1 § 4)."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"DEPENDS_ON","target":"lk-11bf393c-b725-4c53-b050-41230876b7d1","evidenceIds":["e8","e9","e10"],"note":"That record holds LEZ regulation art. 4.1 § 4 for 2026-2027; a permission request must prove that the vehicle falls under art. 4.1 (LEZ regulation arts. 2.2, 2° and 4.2 § 2)."}]}
```

## lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6

- inputSha256: `f1fe9b6b4bf7f141a355a125d83e2794a4c0a5ab9905605ac343d8afe1fb4796`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-6a022cc548459e00d17749a7 (context), antwerp-lez-price-regulation-2026-2027/p-352af652db8dc45425ac221d (cited), antwerp-lez-price-regulation-2026-2027/p-6154b78493be8af4fc34c5d9 (cited), antwerp-lez-price-regulation-2026-2027/p-822b256fea8db51c10bad058 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-594b2b399f479d615f20a0ab (context), antwerp-lez-regulation-2023-12-18/p-72bb52474262069199763a8c (cited), antwerp-lez-regulation-2023-12-18/p-ece6d3a7948c3e6bc2ba072c (context), antwerp-lez-regulation-2023-12-18/p-9a0ed24eab28eb131d0e4d5a (context), antwerp-lez-regulation-2023-12-18/p-ac3123306a4e33e25b073f9e (cited), antwerp-lez-regulation-2023-12-18/p-e0182cda47a80d26e0be7e77 (context), antwerp-lez-regulation-2023-12-18/p-31884373f85a421b191677e4 (context), antwerp-lez-regulation-2023-12-18/p-0fa8b0a513bf78ba52e6b3cf (cited), antwerp-lez-regulation-2023-12-18/p-66c04797018020469c1cdc2e (context), antwerp-lez-regulation-2023-12-18/p-e4b31eb2d1e5d0fe6ea85523 (context), antwerp-lez-regulation-2023-12-18/p-b582b21e4753162338ff70e6 (cited), antwerp-lez-regulation-2023-12-18/p-7ae85ce09688ab66be4e744f (context), antwerp-lez-regulation-2023-12-18/p-90667587e70b3ee8b8dfc345 (context), antwerp-lez-regulation-2023-12-18/p-76bc73b03b2b4788fb1ecec5 (cited), antwerp-lez-regulation-2023-12-18/p-d9502739cbfea40b91600be2 (context), antwerp-lez-regulation-2023-12-18/p-128276644a968606f0ba0504 (cited), antwerp-lez-regulation-2023-12-18/p-ae717644462ac177dd4ea855 (context), antwerp-lez-regulation-2023-12-18/p-eda32163746dd57e1109bcb2 (context), antwerp-lez-regulation-2023-12-18/p-59e7dd92ff01d412d73abfa8 (cited), antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-c8700730493c34b4122ad6ee (context), antwerp-lez-regulation-2023-12-18/p-966277e218c3c7383724f229 (cited), antwerp-lez-regulation-2023-12-18/p-5fadb1193f0269aebb2b39dc (context), antwerp-lez-regulation-2023-12-18/p-9ef238f779d238560a141965 (context), antwerp-lez-regulation-2023-12-18/p-d3d8f424702879365ff7bbf4 (cited), antwerp-lez-regulation-2023-12-18/p-f23c5dd76691447ca4bbf536 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6","kind":"obligation","title":"Antwerp LEZ fee regulation 2026-2027, arts. 9 and 10: plate holder, driver and, where applicable, applicant are jointly and severally liable for the LEZ fees, which must be paid within the time limits of the LEZ regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-352af652db8dc45425ac221d","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,\nde bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang\ntot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-6154b78493be8af4fc34c5d9","quote":"De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in\nhet LEZ-reglement."},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ac3123306a4e33e25b073f9e","quote":"De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone"},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-0fa8b0a513bf78ba52e6b3cf","quote":"uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden"},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn"},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar"},{"id":"e9","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-76bc73b03b2b4788fb1ecec5","quote":"De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en voor eigen rekening innen."},{"id":"e10","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-128276644a968606f0ba0504","quote":"De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-dagpas in eigen naam en voor eigen rekening innen."},{"id":"e11","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-59e7dd92ff01d412d73abfa8","quote":"Deze zal de retributie voor de laattijdige registratie innen in naam en voor rekening van de stad Antwerpen."},{"id":"e12","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-966277e218c3c7383724f229","quote":"Deze zal de retributie voor de laattijdige registratie innen in naam en voor rekening van de stad Antwerpen."},{"id":"e13","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-d3d8f424702879365ff7bbf4","quote":"§2. De registratie bedoeld in artikel 2.2, 5° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn."},{"id":"e14","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft."}],"actor":{"text":"The holder of the number plate, the driver of the vehicle and, where applicable, the person who applied for access.","evidenceIds":["e1"]},"action":{"text":"They are jointly and severally liable for the fees of this regulation: the whole fee can be claimed from each of them. The fee must be paid within the time limits of the LEZ regulation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Who collects: the imposition and collection of the fees are entrusted to the LEZ manager, the entity to which the city has entrusted certain tasks under art. 11 of the LEZ decree. It collects the fees for LEZ permissions and day passes in its own name and for its own account (LEZ regulation arts. 4.4 and 5.4), and the fee for late registration in the name and for the account of the city of Antwerp (arts. 3.4 § 3 and 6.3 § 3).","evidenceIds":["e9","e10","e11","e12","e14"]}],"timing":[{"text":"LEZ permission: paid within 3 calendar days from the day of the request and at the latest on the calendar day after entering the zone (LEZ regulation, art. 4.2 § 2).","evidenceIds":["e2","e4"]},{"text":"Day pass: valid only after payment; it can be bought at the latest on the calendar day after entering the zone (arts. 5.2 § 1 and 5.3 § 1).","evidenceIds":["e5","e6"]},{"text":"Late registration: registration and proof of payment within 30 calendar days after notice of the administrative fine (arts. 3.2 § 2 and 6.2 § 2).","evidenceIds":["e7","e8","e13"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e3"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","This record concerns liability for paying the fee to the collector named in the LEZ regulation. Whether an employer, worker or subcontractor can recover the fee from another is not regulated here.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","LR5 improvement 2026-12-25: the action no longer names the city as the party that claims the fee. Under LEZ regulation arts. 4.4 and 5.4 the LEZ manager collects the permission and day-pass fees in its own name and for its own account; only the late-registration fee is collected in the name and for the account of the city (arts. 3.4 § 3 and 6.3 § 3). The late-registration time limit now also cites art. 6.2 § 2 (late registration of a data adjustment, art. 2.2, 5°).","LR5 improvement 2026-12-25: arts. 9 and 10 stay in one record because art. 10 sets no time limit of its own; it only refers to the time limits of the LEZ regulation for the fee whose debtors art. 9 names.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). The time limits come from the LEZ regulation, in force in this wording from 1 January 2024. What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. A fee that became due before that date is not cancelled by it."},"verifiedOn":"2026-12-25"}}
```

## lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df

- inputSha256: `c069f684c213f676af0bfee7cad1e0e72f909b5cd8f25bbaa8e6f2dd835877a4`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-5f2060e7ac81a3ca9b12ce35 (context), flemish-vlarema-2012/p-0974d73ba79a90f7f55ed581 (cited), flemish-vlarema-2012/p-086a1962ebaf67669092cecd (context), flemish-vlarema-2012/p-976cba86a900beab8310240b (cited), flemish-vlarema-2012/p-2a7154da6bcfd9ef254918fd (cited), flemish-vlarema-2012/p-995d07fe8c498d9efe13207e (context), flemish-vlarema-2012/p-ee445e626509a13c323f1b0a (context), flemish-vlarema-2012/p-23d331ae3f2101e937914c33 (cited), flemish-vlarema-2012/p-f21b92cf435e0bf31537d61a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df","kind":"obligation","title":"VLAREMA art. 7.3.1.2, §§ 1 (second paragraph) and 3, with art. 7.3.1.3, second paragraph (versions from 8 April 2024): producers of raw materials that do not operate a permitted installation for the processing of waste report on the raw materials produced in the previous calendar year; the report covers all raw materials produced and gives the annual totals from the outgoing materials register (art. 7.2.2.2), with separate totals for materials that differ in nature, composition, application method or destination; it can be made through the web portal of the integrated annual environmental report, for the date set in arts. 2 and 3 of the Flemish government decree of 2 April 2004, which is not archived","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-0974d73ba79a90f7f55ed581","versionId":"1499509","versionStart":"2024-04-08","quote":"De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-976cba86a900beab8310240b","versionId":"1499509","versionStart":"2024-04-08","quote":"§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.\nDe verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-2a7154da6bcfd9ef254918fd","versionId":"1499510","versionStart":"2024-04-08","quote":"De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-23d331ae3f2101e937914c33","versionId":"1499506","versionStart":"2024-04-01","quote":"Het materialenregister, vermeld in het eerste lid, wordt ten minste elke dag aangevuld met de meest recente gegevens."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-23d331ae3f2101e937914c33","versionId":"1499506","versionStart":"2024-04-01","quote":"De grondstoffen die gebruikt worden in de inrichting waar ze zijn ontstaan, hoeven niet te worden opgenomen in het register, vermeld in het eerste lid."}],"actor":{"text":"Producers of raw materials that do not operate a permitted installation for the processing of waste.","evidenceIds":["e1"]},"action":{"text":"Report on the raw materials produced in the previous calendar year.","evidenceIds":["e1"]},"conditions":[{"text":"The report covers all raw materials produced and gives the annual totals from the outgoing materials register of art. 7.2.2.2; materials that differ in nature, composition, application method or destination get separate totals.","evidenceIds":["e2"]},{"text":"That register is supplemented with the most recent data at least every day; raw materials used in the installation where they arose need not be entered in it (art. 7.2.2.2).","evidenceIds":["e4","e5"]}],"timing":[{"text":"The report covers the previous calendar year. It can be made through the web portal of the integrated annual environmental report for the date set in arts. 2 and 3 of the Flemish government decree of 2 April 2004; that decree is not archived, so the date is not stated here.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); arts. 7.3.1.2 and 7.3.1.3 are shown in their versions from 8 April 2024 and art. 7.2.2.2 in its version from 1 April 2024, each with no end date and no other version of these articles in the archived file. Later amendments were not checked beyond the archived amending decrees of 7 June 2024 (materials) and 5 June 2026, which do not amend these articles.","Art. 7.3.1.1 names producers of raw materials among those OVAM selects, but § 1, second paragraph, of art. 7.3.1.2 does not itself refer to the selection; whether only selected producers of raw materials must report is not settled by these texts and is not stated here.","The Flemish government decree of 2 April 2004 introducing the integrated annual environmental report is not archived; the reporting date was not read and stays unknown. The material code list of art. 7.2.2.1, which decides which raw materials go into the outgoing materials register, was not read.","For Flie: a construction company is a producer of raw materials only in the cases the material code list covers; Flie does not decide this and does not file reports.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-08","evidenceIds":["e1"],"note":"Start of the archived version of art. 7.3.1.2; an earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","evidenceIds":["e1"],"note":"Atomic successor: VLAREMA art. 7.3.1.2, §§ 1 (second paragraph) and 3, report of producers of raw materials."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-vlarebo-2007 p-a8ca442caf8b92d029def3b1 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.4.
Metaalgieterijen en metaalpoeders:
29.4.1.
Gieterijen
```

### flemish-vlarebo-2007 p-3f25c0c310ea490484d1ec0e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a)
1 dm3 tot en met 1 m3
A
b)
meer dan 1 m3
B
29.4.2.
Metaalpoeders (inrichtingen voor het vervaardigen van)
B,I
29.4.3.
Inrichtingen voor het vervaardigen van metaaloxiden
B,I
29.5.
Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2.
Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
```

### flemish-vlarebo-2007 p-85afec1b9c7133d09bfdbd11 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
29.5.3.
Inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
```

### flemish-vlarebo-2007 p-4f7cc932ed30d95d38a4bd51 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.5.5.
Oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat:
2°
a)
meer dan 1.000 liter tot en met 5.000 liter als de inrichting volledig in een industriegebied ligt;
A
b)
meer dan 300 liter tot en met 5.000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt;
A
3°
meer dan 5.000 liter, voor een andere installatie dan die vermeld in punt 4;
B
4°
meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden).
B
29.5.6.
```

### flemish-vlarebo-2007 p-d37e6331c3be775f7b67dab2 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Aanbrengen van deklagen van gesmolten metaal
a)
met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur
B
b)
door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen, enz.) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden :
2°
meer dan 300 l tot en met 5.000 l
B
3°
meer dan 5.000 l
B
29.5.7.
Ontvetten van metalen of voorwerpen van metaal door middel van:
1°
gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a)
1)
10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied
O
```

### flemish-vlarebo-2007 p-57d6aa2d8ec269ac464ec189 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
2)
10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
2°
andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
b)
1)
meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied
B
2)
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
29.5.8.
Inrichting voor het uitstampen van metalen door middel van springstoffen
O
29.5.9.
Installaties voor de verwerking van ferrometalen door:
-
warmwalsen;
-
koudwalsen van vlakke platen;
-
smeden met hamers;
-
het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer.
B
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-7016b71a-2f4a-42a2-af92-000000000155)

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

### ovam-vlarem-i-annex1-2015-05-31 p-3a895d9d7bda447c0bc8624b (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
industriegebied ligt;
b) meer dan 300 liter tot 2 A
en met 5.000 liter, als
de inrichting volledig of
gedeeltelijk in een ander
gebied dan een
industriegebied ligt;
3° meer dan 5.000 liter, voor 1 M B P J B
een andere installatie dan die
vermeld in punt 4;
4° meer dan 30.000 liter inhoud 1 M,X B P J,R B,S
van alleen de
behandelingsbaden (exclusief
spoelbaden).
29.5.6. Aanbrengen van deklagen van
gesmolten metaal
a) met een 1 M,X B P J,R B,S
verwerkingscapaciteit van
meer dan 2 ton ruwstaal per
uur
```

### ovam-vlarem-i-annex1-2015-05-31 p-565e0ef37d511bcb2e0adaef (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
b) door indompeling, in baden
met een vloeibaar metaal
(verzinken, vertinnen, enz.)
en met een gezamenlijk
inhoudsvermogen van de
baden en de spoelbaden :
1° 10 l tot en met 300 l 3
2° meer dan 300 l tot en 2 B
met 5.000 l
3° meer dan 5.000 l 1 B
Er kan overlapping zijn tussen
a) en b).
29.5.7. Ontvetten van metalen of
voorwerpen van metaal door
middel van:
Opmerkingen:
De inrichtingen voor het
ontvetten van metalen of
voorwerpen uit metaal met
organische oplosmiddelen,
```

### ovam-vlarem-i-annex1-2015-05-31 p-9f103f083f4f5511ae688ffd (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
vallend onder de toepassing van
rubriek 15.5 en rubriek 19.8,
zijn niet ingedeeld in
onderhavige rubriek.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige
voorschriften van een
goedgekeurd plan van aanleg,
een ruimtelijk uitvoeringsplan of
een behoorlijk vergunde, niet
vervallen
verkavelingsvergunning.
1° gehalogeneerde
oplosmiddelen of
oplosmiddelen met een
vlampunt tot en met 55° C
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 119/199
```

### ovam-vlarem-i-annex1-2015-05-31 p-626b9b8c9e23efdcd0881c59 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
met een totaal
inhoudsvermogen van de
baden en de spoelbaden of
van de opvangrecipiënten
voor de opvang van de
gebruikte chemicaliën als
niet gebruikgemaakt wordt
van behandelingsbaden en
spoelbaden, van:
a) 1) 10 l tot en met 3 O
1.000 l, wanneer de
inrichting volledig is
gelegen in een
industriegebied
2) 10 l tot en met 300 3 O
l, wanneer de
inrichting volledig of
gedeeltelijk is
gelegen in een
gebied ander dan
```

### ovam-vlarem-i-annex1-2015-05-31 p-7da4c5088106141503cb3b75 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.4. Niet-huishoudelijke inrichtingen
voor het wassen van voertuigen en
hun aanhangwagens, andere dan
deze bedoeld in rubriek 15.5:
1° volledig gelegen in een 3
industriegebied
2° volledig of gedeeltelijk gelegen
in een gebied ander dan het
sub 1° vermelde
industriegebied, waarin:
a) minder dan 10 voertuigen 3
en hun aanhangwagens per
dag worden gewassen
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 60/199
b) 10 en meer voertuigen en 2
hun aanhangwagens per
dag worden gewassen
```

### ovam-vlarem-i-annex1-2015-05-31 p-c7229b4b8a49cfd7132d585f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Rubriek 15.5. Standaardgarages en -carrosseriebedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
15.5. STANDAARDGARAGES EN - 3 A
CAROSSERIEBEDRIJVEN
Garages en/of carrosseriebedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het nazicht, het
herstellen en het onderhouden van
motorvoertuigen (al of niet met
inbegrip van
carrosseriewerkzaamheden) met
gebruik van maximum 4
schouwputten of hefbruggen,
wanneer volledig of gedeeltelijk
gelegen in een gebied ander dan
industriegebied, respectievelijk
maximum 10 schouwputten of
hefbruggen, wanneer volledig
```

### ovam-vlarem-i-annex1-2015-05-31 p-2ebd3a08a1626ef4de84cc50 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gelegen in industriegebied
b) installaties voor het mechanisch,
pneumatisch of elektrostatisch
aanbrengen van
bedekkingsmiddelen waarmee
enkel producten voor het
overspuiten van voertuigen
worden aangebracht met een
maximaal gehalte aan vluchtige
organische stoffen, zoals conform
de EG-richtlijn 2004/42/EG
bepaald in bijlage 2B van het
koninklijk besluit van 7 oktober
2005 inzake de reductie van het
gehalte aan vluchtige organische
stoffen in bepaalde verven en
vernissen en in producten voor het
overspuiten van voertuigen (zie B
van voetnota onder rubriek 4.3,
b)), met een geïnstalleerde totale
```

### ovam-vlarem-i-annex1-2015-05-31 p-d4f546441660eb8b76cc7482 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
gebied ander dan
industriegebied:
a) meer dan 20 ton tot en met 3
100 ton of meer dan 40 tot
en met 200 m³ in een
lokaal
b) meer dan 100 ton tot en 3
met 400 ton of meer dan
200 m³ tot en met 800 m³
in open lucht
3° a) meer dan 200 ton of 400 2 T
m³ in een lokaal of 800 ton
of 1.600 m³ in open lucht,
wanneer de inrichting
volledig is gelegen in een
industriegebied
b) meer dan 100 ton of 200 2 T
m³ in een lokaal of 400 ton
of 800 m³ in open lucht,
wanneer de inrichting
```

### ovam-vlarem-i-annex1-2015-05-31 p-1d732ba02e9abf6219d0ab9d (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
volledig of gedeeltelijk is
gelegen in een gebied
ander dan industriegebied
Rubriek 19.7. Houtvezelplaat- spaanderplaat-, duplex-, triplex- en multiplexfabrieken met een
productiecapaciteit van 200 ton en meer
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.7. Houtvezelplaat- spaanderplaat-, 1 B
duplex-, triplex- en
multiplexfabrieken met een
productiecapaciteit van 200 ton per
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 82/199
dag en meer.
Er kan overlapping zijn met een of
meer subrubrieken van rubriek 19.
Rubriek 19.8. Standaardhoutbewerkingsbedrijven
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi Audit jaar- Vlarebo
kingen -nator verslag
19.8 STANDAARDHOUTBEWERKINGSBEDRIJVEN 3
```

### ovam-vlarem-i-annex1-2015-05-31 p-02cb8472bd944976513769f4 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Houtbewerkingsbedrijven die:
1° ten minste één of meer van de
volgende onderdelen omvatten:
a) werkplaatsen voor het mechanisch
behandelen en het vervaardigen
van artikelen van hout e.d. met een
geïnstalleerde totale drijfkracht van
5 kW tot en met 100 kW, wanneer
volledig of gedeeltelijk gelegen in
gebied ander dan industriegebied,
respectievelijk van 5 kW tot en met
200 kW wanneer volledig gelegen in
industriegebied
b) installaties voor houtverduurzaming
met een jaarlijks
oplosmiddelenverbruik van
maximum 25 ton met:
producten met minder dan 150 g
VOS/l op emulsie- of dispersiebasis
door instrijken/indompeling of
```

### flemish-energy-decree-2010 p-ff72407916100d19db0fa09e (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 5. De elektriciteitsdistributienetbeheerder is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de verwerkingen van persoonsgegevens.
De verwerkte gegevens over de aanvragen van de retroactieve investeringspremie worden bewaard tot maximaal drie jaar na de beslissing om de tegemoetkoming te weigeren of uit te betalen.
```

### flemish-energy-decree-2010 p-42232b728cac8a4be0f86d76 (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 6. De premie, vermeld in paragraaf 1, wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid. De premie kan per EAN-nummer maar één keer worden toegekend.
Om de hoogte van de premie te bepalen, wordt rekening gehouden met:
1° de laatste dag van de leveringsperiode vervat in de laatste slot- of afrekeningsfactuur die de netgebruiker :
a) bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten was geplaatst, voor 1 maart 2021 heeft ontvangen;
b) bij wie na 1 maart 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten werd geplaatst voorafgaand aan de plaatsing van die meter, heeft ontvangen;
2° het aantal kVA van de omvormer van de decentrale productie-installatie.
De hoogte van de premie bedraagt per kVA:
1° voor de netgebruikers bij wie op 1 maart 2021 reeds een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
2° voor de netgebruikers bij wie in de periode na 1 maart 2021 tot 1 april 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Maart 2020 April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021
Bedrag per kVA omvormer €0,10 €0 €1,71 €5,21 €8,76 €12,53 €15,71 €16,84 €15,70 €12,03 €7,42 €3,33
3° voor de netgebruikers bij wie in de periode vanaf 1 april 2021 tot 1 mei 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur April 2020 Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021
Bedrag per kVA omvormer €0,11 €2,14 €5,64 €9,19 €12,96 €16,14 €17,27 €16,13 €12,46 €7,86 €3,77 €0,43
4° voor de netgebruikers bij wie in de periode vanaf 1 mei 2021 tot 1 juni 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Mei 2020 Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021
Bedrag per kVA omvormer €0,08 €3,58 €7,13 €10,90 €14,08 €15,21 €14,07 €10,40 €5,79 €1,70 €0 €0
5° voor de netgebruikers bij wie in de periode vanaf 1 juni 2021 tot 1 juli 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
```

### flemish-energy-decree-2010 p-02183b57d97204c6c5b205ac (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juni 2020 Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021
Bedrag per kVA omvormer €0,03 €3,58 €7,35 €10,53 €11,66 €10,52 €6,85 €2,24 €0 €0 €0 €0
6° voor de netgebruikers bij wie in de periode vanaf 1 juli 2021 tot 1 augustus 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Juli 2020 Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021
Bedrag per kVA omvormer €0 €3,75 €6,93 €8,06 €6,92 €3,25 €0 €0 €0 €0 €0 €0
7° voor de netgebruikers bij wie in de periode vanaf 1 augustus 2021 tot 1 september 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Aug. 2020 Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021
Bedrag per kVA omvormer €0 €3,11 €4,24 €3,10 €0 €0 €0 €0 €0 €0 €0 €0
8° voor de netgebruikers bij wie in de periode vanaf 1 september 2021 tot 1 oktober 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Sep. 2020 Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021
Bedrag per kVA omvormer €0 €1,01 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
9° voor de netgebruikers bij wie in de periode vanaf 1 oktober 2021 tot 1 november 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Okt. 2020 Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0
10° voor de netgebruikers bij wie in de periode vanaf 1 november 2021 tot 1 december 2021 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Nov. 2020 Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0 €0 €0,01 €1,15
11° voor de netgebruikers bij wie in de periode vanaf 1 december 2021 tot 1 januari 2022 een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst:
Maand van de laatste dag van leveringsperiode vervat in de slot- of afrekeningsfactuur Dec. 2020 Jan. 2021 Feb. 2021 Maart 2021 April 2021 Mei 2021 Juni 2021 Juli 2021 Aug. 2021 Sep. 2021 Okt. 2021 Nov. 2021
Bedrag per kVA omvormer €0 €0 €0 €0 €0 €0 €0 €0 €0,51 €3,73 €4,88 €3,72
```

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

### flemish-energy-decree-2010 p-399cfd02e9f07ed9acdaea90 (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 1. Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven om de kosten van het meermaals aanrekenen van de elektriciteitsdistributienettarieven bij de inwerkingtreding van de vernietiging bij arrest nr. 5/2021 van 14 januari 2021 van de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, te dekken.
```

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 2. Een aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020. Als op dat toegangspunt verschillende decentrale productie-installaties zijn aangesloten worden alle decentrale installaties die op hetzelfde EAN-nummer aangesloten zijn, in rekening gebracht om het nominaal vermogen te bepalen;
2° de decentrale productie-installatie, vermeld in 1°, is aangesloten op het elektriciteitsdistributienet, is in staat haar elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de twaalf maanden vóór 1 maart 2021, of als dat later was gedurende de twaalf maanden voorafgaand aan de plaatsing van de digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten, nog gedaan;
3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;
4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten.
```

### flemish-energy-decree-2010 p-0594c8c73e1e78cbcd78d7f9 (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:
1° de unieke identificatie, het rijksregisternummer, het bis-nummer of het ondernemingsnummer, en de contactgegevens van de aanvrager van de premie;
2° het rekeningnummer waarop de premie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° een verklaring op erewoord die is ondertekend door de aanvrager en waarin wordt vermeld dat de begunstigde het elektriciteitsdistributienettarief onder de vorm van het prosumententarief heeft betaald.
```

### flemish-energy-decree-2010 p-c984186de090aaf02f135bdb (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§ 4. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij kunnen bij de aanvrager de nodige bijkomende gegevens opvragen die aantonen dat aan de voorwaarden, vermeld in paragraaf 2 en 3, is voldaan.
```

### flemish-energy-decree-2010 p-6335e5fb2627cd1a69946534 (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt. De elektriciteitsdistributienetbeheerder plaatst dan een digitale meter bij de netgebruiker conform de procedure, vermeld in artikel 3.1.52, §1, vijfde lid.
```

### flemish-energy-decree-2010 p-f95007a6ebb61a4c924a33ae (cited by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel.
Als er bij de koppeling van stekkerzonnepanelen aan de elektrische binneninstallatie geen AREI-keuring vereist is, wordt de indienstname, vermeld in het eerste lid, geacht plaats te vinden op een van de volgende momenten:
1° het moment waarop de elektriciteitsdistributienetbeheerder de stekkerzonnepanelen het eerst detecteert op basis van gegevens die worden verstuurd door de digitale meter;
2° het moment waarop de netgebruiker de stekkerzonnepanelen aanmeldt bij de elektriciteitsdistributienetbeheerder als de aanmelding niet kan plaatsvinden via detectie.
In geval de netbeheerder energiefraude, zoals vermeld in artikel 1.1.3, 40° /1, c) van het Energiedecreet van 8 mei 2009, objectief vaststelt, bepaalt de netbeheerder, in afwijking van het eerste lid, de datum van indienstname.
```

### flemish-energy-decree-2010 p-557ca85720a8684931892f30 (context by lk-42232b72-8cac-4a4b-a0f8-6d76d4e5f6a7)

```text
§1. De leverancier die actief is op het toegangspunt voor afname van de netgebruiker die beschikt over een digitale meter biedt voor de volgende installaties de mogelijkheid aan die netgebruiker om een terugleveringscontract te sluiten om de elektriciteit op te kopen die de netgebruiker injecteert op het distributienet:
1° decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die in dienst worden genomen voor 1 januari 2021;
2° decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die in dienst worden genomen vanaf 1 januari 2021;
3° stekkerzonnepanelen.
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

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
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

### flemish-energy-decree-2010 p-062ea6898ae290ef6a331717 (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### antwerp-lez-price-regulation-2026-2027 p-aea498f7f7111420d5ba8503 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Voertuigcategorie N2 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 3,5
ton, doch niet meer dan 12 ton.
1
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Voertuigcategorie N3 Voertuig voor het vervoer van goederen
ontworpen en gebouwde voertuigen met
een maximummassa van meer dan 12 ton.
```

### antwerp-lez-price-regulation-2026-2027 p-0cce1677d77bfe637d8cc2b1 (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Artikel 4 – Tarieven LEZ-toelating
Een LEZ-toelating kan aangevraagd worden voor volgende voertuigen:
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en
installaties van algemeen belang;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor
noodsituaties of voor reddingsoperaties;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die
gebruikt worden voor activiteiten die vallen onder één van volgende stedelijke
reglementen:
o Het retributiereglement standplaatsen openbare markten en standplaatsen
ambulante handel op het openbaar domein;
o Het retributiereglement op inname van het openbaar en privaat domein van de
stad Antwerpen voor evenementen en manifestaties;
o Het retributiereglement op de standplaatsen op de bovenlokale en lokale
kermissen;
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-regulation-2023-12-18 p-594b2b399f479d615f20a0ab (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
```

### antwerp-lez-regulation-2023-12-18 p-72bb52474262069199763a8c (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De aanvraag kan gebeuren via het e-loket. Om op geldige wijze een LEZ-toelating aan te vragen, moet:
de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt. De aanvrager voegt bij zijn aanvraag alle relevante bewijsstukken toe.
de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone.
De lijst met relevante bewijsstukken is opgenomen in bijlage 2 (tot en met 26 april 2024) en bijlage 3 (vanaf 27 april 2024) van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-ece6d3a7948c3e6bc2ba072c (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810, lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het moment dat de vergoeding bedoeld in artikel 4.4. van dit reglement ontvangen werd. Na ontvangst van de betaling zal de LEZ-beheerder binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de LEZ-toelating goedgekeurd dan wel afgekeurd werd.
```

### antwerp-lez-regulation-2023-12-18 p-89179cb36f650f07e94ef558 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Artikel 2.1.Toegelaten motorvoertuigen zonder bijkomende formaliteiten
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde dat zij niet onderworpen zijn aan de registratie zoals bedoeld in artikel 2, §5 of artikel 4 van het LEZ-besluit.
```

### antwerp-lez-regulation-2023-12-18 p-2aaf63df5e5d14801892458d (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Artikel 2.2.Toegelaten motorvoertuigen mits registratie, toelating of dagpas
Tot de lage-emissiezone zijn de volgende motorvoertuigen toegelaten mits aan de vooropgestelde verplichtingen wordt voldaan:
1° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 2, §5 of artikel 4 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, op voorwaarde dat zij deze registratie verricht hebben en de registratie daadwerkelijk wordt goedgekeurd. De registratieprocedure en registratievoorwaarden worden respectievelijk vastgesteld in artikel 3.2. §1 en §3 en artikel 6.2, §1 en §3 van dit reglement;
2° de motorvoertuigen die beschikken over een LEZ-toelating. De voorwaarden voor het verkrijgen van een LEZ-toelating worden vastgesteld in hoofdstuk 4 van dit reglement;
3° de motorvoertuigen die beschikken over een LEZ-dagpas. De voorwaarden voor het verkrijgen van een LEZ-dagpas worden vastgesteld in hoofdstuk 5 van dit reglement.
4° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1, 2° tot en met 4° van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht en binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 3.2, §2 van dit reglement.
5° de motorvoertuigen vermeld in artikel 2, §1, 2° en 3° van het LEZ-besluit die zich in toepassing van artikel 2, §5 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 6.2, §2 van dit reglement.
```

### antwerp-lez-regulation-2023-12-18 p-e033ee7eb63c5c0c3b63b8c4 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Artikel 2.3.Niet-toegelaten motorvoertuigen
De motorvoertuigen die niet onder het toepassingsgebied van artikel 2.1. of artikel 2.2. vallen, zijn niet toegelaten tot de LEZ. Ingeval van overtreding zijn deze motorvoertuigen onderworpen aan de sancties zoals bepaald in hoofdstuk 7 van dit reglement.
Hoofdstuk 3. Toegelaten motorvoertuigen mits registratie
```

### antwerp-lez-regulation-2023-12-18 p-a6c922ed41020a8c584fa75d (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
§3. Volgende motorvoertuigen komen vanaf 27 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen van de categorie M en N die bedoeld zijn voor ceremonieel vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer).
```

### antwerp-lez-regulation-2023-12-18 p-8bac1e2c7da0d0152cb8be41 (cited by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
§4. Volgende motorvoertuigen met dieselmotor komen tot en met 31 december 2025 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 3 of III, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-1ad9a08bd98f2cbf3bf19d37 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-f451aa8fc7099384b55078d1 (context by lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810)

```text
§2. Volgende motorvoertuigen komen tot en met 26 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder categorie M, N of T en die op de ingangsdatum van de LEZ-toelating ouder zijn dan 40 jaar blijkens de datum van eerste inschrijving komen.
```

### antwerp-lez-price-regulation-2026-2027 p-6a022cc548459e00d17749a7 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
o Wanneer er onnodig een LEZ-dagpas wordt aangekocht omdat de aanleiding voor
de aankoop is weggevallen en toegang tot de LEZ dus niet langer nodig is en de
aanvraag tot terugbetaling uiterlijk één week na de startdatum van de
geldigheidsduur van de LEZ-dagpas wordt ingediend.
Het bewijs van dubbele betaling moet steeds worden toegevoegd aan de aanvraag tot
terugbetaling. Het bewijs van dubbele aanvraag of het inschrijvingsbewijs kan facultatief worden
toegevoegd. De laatstbedoelde documenten kunnen steeds opgevraagd worden door de LEZ-
beheerder, waarna ze alsnog door de aanvrager verplicht moeten worden overgemaakt.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-dagpas terugbetaald op het opgegeven rekeningnummer. In dat geval wordt de
betreffende LEZ-dagpas ingetrokken (en wordt de ingetrokken LEZ-dagpas geacht nooit te zijn
verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-352af652db8dc45425ac221d (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 9 – Retributieplichtige
De retributies bedoeld in dit reglement zijn verschuldigd door de titularis van de nummerplaat,
de bestuurder van het betrokken voertuig of in voorkomende geval de aanvrager van de toegang
tot de lage-emissiezone. Zij zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### antwerp-lez-price-regulation-2026-2027 p-6154b78493be8af4fc34c5d9 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 10 – Betaling en betalingsmodaliteiten
De betaling van de verschuldigde retributie dient te gebeuren binnen de termijnen voorzien in
het LEZ-reglement.
```

### antwerp-lez-price-regulation-2026-2027 p-822b256fea8db51c10bad058 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 11 – Invordering
Bij betwisting over de invordering van de retributie kunnen partijen zich tot de rechtbank
wenden. De rechtbanken van Antwerpen, afdeling Antwerpen zijn bevoegd.
5
```

### antwerp-lez-regulation-2023-12-18 p-9a0ed24eab28eb131d0e4d5a (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.3. Geldigheidsduur van de LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-ac3123306a4e33e25b073f9e (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
```

### antwerp-lez-regulation-2023-12-18 p-e0182cda47a80d26e0be7e77 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De verleende LEZ-dagpas is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-31884373f85a421b191677e4 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.2. Procedure en voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-0fa8b0a513bf78ba52e6b3cf (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De LEZ-dagpas kan maximum 12 keer per kalenderjaar aangekocht worden voor de betrokken nummerplaat.
De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden.
```

### antwerp-lez-regulation-2023-12-18 p-66c04797018020469c1cdc2e (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. Bij het aankopen van een LEZ-dagpas worden de nummerplaat en het land van inschrijving aan de LEZ-beheerder bezorgd.
```

### antwerp-lez-regulation-2023-12-18 p-e4b31eb2d1e5d0fe6ea85523 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De registratie bedoeld in artikel 2.2, 1° van dit reglement moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De registratieprocedure kan ten vroegste 4 maanden voor het betreden van de lage-emissiezone opgestart worden. De registratie kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-b582b21e4753162338ff70e6 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De registratie bedoeld in artikel 2.2, 4° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-7ae85ce09688ab66be4e744f (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante (bewijs)stukken over.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-90667587e70b3ee8b8dfc345 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§4. Elke mogelijke wijziging met betrekking tot het geregistreerde voertuig of de toelatingsvoorwaarden moet door de titularis van de nummerplaat of de aanvrager binnen de 3 kalenderdagen aan de LEZ-beheerder schriftelijk worden gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is, wordt de LEZ-toelating ingetrokken zonder terugbetaling.
```

### antwerp-lez-regulation-2023-12-18 p-76bc73b03b2b4788fb1ecec5 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 4.4. Vergoeding LEZ-toelating
De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en voor eigen rekening innen.
Hoofdstuk 5. Toegelaten motorvoertuigen mits LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-d9502739cbfea40b91600be2 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.1. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
```

### antwerp-lez-regulation-2023-12-18 p-128276644a968606f0ba0504 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 5.4. Vergoeding LEZ-dagpas
Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-dagpas in eigen naam en voor eigen rekening innen.
Hoofdstuk 6. Aanpassing voertuiggegevens in LEZ-databank
```

### antwerp-lez-regulation-2023-12-18 p-ae717644462ac177dd4ea855 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 6.1. Motorvoertuigen die in aanmerking komen voor aanpassing voertuiggegevens
Dit hoofdstuk regelt de registratieprocedure voor aanpassing van de voertuiggegevens in de LEZ-databank zoals bedoeld in artikel 2, §5 van het LEZ-besluit.
```

### antwerp-lez-regulation-2023-12-18 p-eda32163746dd57e1109bcb2 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. Het retributietarief voor de registratie bedoeld in artikel 3.2, §2 van dit reglement wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
```

### antwerp-lez-regulation-2023-12-18 p-59e7dd92ff01d412d73abfa8 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. De tenuitvoerlegging, met inbegrip van de oplegging en de inning van de in §2 bedoelde retributie, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributie voor de laattijdige registratie innen in naam en voor rekening van de stad Antwerpen.
Hoofdstuk 4. Toegelaten motorvoertuigen mits LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-2b0321358c230a427b9b32be (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 4.1. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-c8700730493c34b4122ad6ee (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. Het retributietarief voor de registratie bedoeld in artikel 6.2, §2 van dit reglement wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
```

### antwerp-lez-regulation-2023-12-18 p-966277e218c3c7383724f229 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. De tenuitvoerlegging, met inbegrip van de oplegging en de inning van de in §2 bedoelde retributie, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributie voor de laattijdige registratie innen in naam en voor rekening van de stad Antwerpen.
Hoofdstuk 7. Overtredingen en sancties
```

### antwerp-lez-regulation-2023-12-18 p-5fadb1193f0269aebb2b39dc (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 7.1. Toepassingsgebied
```

### antwerp-lez-regulation-2023-12-18 p-9ef238f779d238560a141965 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§1. De registratieaanvraag moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De aanvraag kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-d3d8f424702879365ff7bbf4 (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§2. De registratie bedoeld in artikel 2.2, 5° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-f23c5dd76691447ca4bbf536 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden afgewezen. Bij laattijdige registratie, het gebrek aan registratie binnen de in §1 en §2 van dit artikel voorgeschreven termijn of in het geval de registratieaanvraag werd afgekeurd, zal de emissienorm zoals opgenomen in de LEZ-databank behouden blijven.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-dd6cb7880f3e8e8ebd182b59 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 1.2Afbakening lage-emissiezone
De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1.
Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen
binnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):
deel Schijnpoortweg;
deel Posthofbrug;
Zurenborgbrug;
Borsbeeksebrug,
zoals ingekleurd op de kaart in bijlage 1.
in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;
in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;
en met uitzondering van volgende wegvakkken van de Singel (R10):
tussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;
tussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;
tussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen.
Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1.
De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### antwerp-lez-regulation-2023-12-18 p-4ca4c649b13ea736c84b7dfb (cited by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 1.3.Definities
Voor de toepassing van dit reglement (LEZ-reglement) wordt verstaan onder:
1° LEZ-decreet: het Vlaamse decreet betreffende de lage-emissiezones van 27 november 2015 en latere wijzigingen van dit decreet.
2° LEZ-besluit: het besluit van de Vlaamse regering betreffende lage-emissiezones van 26 februari 2016 en latere wijzigingen van dit besluit.
3° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, §19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994.
4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
6° LEZ-toezichthouder: de persoon zoals gedefinieerd in artikel 2 van het LEZ-decreet.
7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft.
8° LEZ-databank: de databank zoals bedoeld in artikel 5 van het LEZ-decreet die beheerd wordt door een door de Vlaamse regering aangeduide gemachtigde dienst.
9° Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M zoals bedoeld en gedefinieerd in het LEZ-besluit.
10° Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N zoals bedoeld en gedefinieerd in het LEZ-besluit.
11° Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T zoals bedoeld en gedefinieerd in het LEZ-besluit.
12° Beveiligde zending: een zending zoals bedoeld in artikel 2 van het LEZ-decreet.
13° Ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar) én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
```

### antwerp-lez-regulation-2023-12-18 p-8af25e6e1ed296fa68da9646 (context by lk-cbce2db6-cbc0-43f5-b9d8-20838ff28ac6)

```text
Artikel 1.4.Termijnen
```

### flemish-vlarema-2012 p-5f2060e7ac81a3ca9b12ce35 (context by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, als het registers betreft van afgevoerde afvalstoffen van een afvalstoffenverwerker, artikel 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden bijgehouden op een elektronische drager met het oog op een eenvoudige uitwisseling van registergegevens tussen de OVAM, de toezichthouder en de houder van het register. De technische specificaties waaraan de registers moeten voldoen, en de technische specificaties in verband met de uitwisseling van gegevens op verzoek van de OVAM worden opgenomen in een standaardprocedure, vastgesteld door de minister op voorstel van de OVAM. Bij gebrek aan een dergelijke standaardprocedure wordt het register bijgehouden en worden de registergegevens uitgewisseld volgens een code van goede praktijk.
```

### flemish-vlarema-2012 p-0974d73ba79a90f7f55ed581 (cited by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
§1. De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn.
De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
```

### flemish-vlarema-2012 p-086a1962ebaf67669092cecd (context by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald.
De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-976cba86a900beab8310240b (cited by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.
De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-2a7154da6bcfd9ef254918fd (cited by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier « Identificatiegegevens » en het deelformulier « Afvalstoffenmelding voor producenten » van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd.
De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
```

### flemish-vlarema-2012 p-995d07fe8c498d9efe13207e (context by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens.
Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
```

### flemish-vlarema-2012 p-ee445e626509a13c323f1b0a (context by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De minister bepaalt de vorm en de inhoud van de afvalstoffencodelijst die wordt gebruikt voor de codering van afvalstoffen die door de gemeente of in opdracht van de gemeente ingezameld worden.
De gemeentelijke overheid of de vereniging van gemeenten, belast met het afvalstoffenbeheer, houdt een register bij van de door de gemeente of in opdracht van de gemeente ingezamelde afvalstoffen. Dat register bevat per gemeente de volgende gegevens over de afvalstoffen :
1° de hoeveelheid afvalstoffen in ton;
1°/1 de datum van de inzameling;
2° de aard en de samenstelling van de afvalstoffen, met vermelding van de afvalstoffencode, vermeld in het eerste lid;
3° indien van toepassing, naam, adres en identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
4° de verwerkings- of toepassingswijze van de afvalstoffen: hergebruik, verbranden met energierecuperatie, andere afvalverbranding, drogen-scheiden, recyclage, composteren/vergisten, sorteren, op- en overslag, andere voorbehandeling;
5° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen of een aanduiding dat de materialen gebruikt zijn door burgers;
6° de gegevens over de oorsprong van de afvalstof en de inzamelwijze van de afvalstoffen.
Het register, vermeld in het tweede lid, wordt ten minste elke maand aangevuld met de meest recente gegevens.
```

### flemish-vlarema-2012 p-23d331ae3f2101e937914c33 (cited by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De grondstoffenproducent houdt een register bij van de geproduceerde grondstoffen die overeenkomstig de materiaalcodelijst, vermeld in art. 7.2.2.1, worden aangemerkt als op te nemen in het uitgaande materialenregister. Het uitgaande materialenregister bevat de volgende gegevens over de geproduceerde grondstoffen :
1° de hoeveelheid grondstoffen in ton;
1°/1 de datum van de afvoer;
2° de aard en de samenstelling van de grondstoffen, met vermelding van de materiaalcode, vermeld in artikel 7.2.2.1;
2°/1 een omschrijving van de materialen of een aanduiding van de kwaliteit van de materialen;
3° de beoogde toepassingswijze van de grondstoffen : toepassingsgebied van de grondstof, gebruik als brandstof of ander gebruik in een ingedeelde inrichting;
4° als de grondstoffen gebruikt worden in een ingedeelde inrichting: de naam, het adres en het identificatienummer van de vestigingseenheid van de gebruiker. Als de grondstoffen gebruikt worden in een werk in het kader van een geldige omgevingsvergunning: de naam en het identificatienummer van de onderneming van de gebruiker en het adres van de plaats waar het werk wordt uitgevoerd. Als de grondstoffen worden toegepast in dispers gebruik van bodemverbeterende middelen: de naam en het identificatienummer van de onderneming van de gebruiker of de aanduiding dat de materialen door een particulier gebruikt zijn.
Het materialenregister, vermeld in het eerste lid, wordt ten minste elke dag aangevuld met de meest recente gegevens.
De grondstoffen die gebruikt worden in de inrichting waar ze zijn ontstaan, hoeven niet te worden opgenomen in het register, vermeld in het eerste lid.
```

### flemish-vlarema-2012 p-f21b92cf435e0bf31537d61a (context by lk-fa4d4d97-5af2-4f57-91cd-4002fc2871df)

```text
De grondstoffengebruiker, vermeld in artikel 7.2.2.4, houdt een register bij van de door hem gebruikte grondstoffen die overeenkomstig de materiaalcodelijst, vermeld in art. 7.2.2.1, worden aangemerkt als op te nemen in het inkomende materialenregister. Het inkomende materialenregister bevat de volgende gegevens over de gebruikte grondstoffen :
1° datum en uur van de aanvoer van de te gebruiken grondstoffen;
2° de hoeveelheid aangevoerde grondstoffen in ton;
3° de aard en de samenstelling van de grondstoffen, met vermelding van de materiaalcode, vermeld in artikel 7.2.2.1;
4° de naam, het adres, met inbegrip van het land, en het identificatienummer van de vestigingseenheid van de grondstoffenproducent;
5° de beoogde toepassingswijze van de grondstoffen : dispers gebruik, gebruik als brandstof of ander gebruik in een ingedeelde inrichting;
6° korte omschrijving van de toepassingswijze;
7° indien van toepassing, de vermelding dat de aangevoerde grondstoffen geweigerd zijn, met de reden van de weigering.
Het register, vermeld in het eerste lid, wordt ten minste elke werkdag of na elke aanvoer aangevuld met de meest recente gegevens.
De grondstoffen die gebruikt worden in de inrichting waar ze zijn ontstaan, hoeven niet te worden opgenomen in het register, vermeld in het eerste lid.
```

