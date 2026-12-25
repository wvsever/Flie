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
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f

- inputSha256: `09732e926f4be3ffa181b7ed328b08b6c866ccd006c806b8735ccd16414e7ece`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f","kind":"obligation","title":"F-gas equipment register","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de hoeveelheid teruggewonnen gassen;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator of equipment requiring leak checks under Article 5(1)","evidenceIds":["e1","e2"]},"action":{"text":"Keep, for each unit of that equipment, a register containing: (a) the quantity and type of gas in the equipment, with the quantity added at installation stated separately where applicable; (b) quantities added during maintenance, servicing or because of leakage, with the date; (c) the quantity recovered; (d) where gas is added, its quantity and type and whether it is recycled or reclaimed, with the name and address of the recycling or reclamation undertaking in the Union and, where applicable, its certificate number; (e) the identity of the undertaking that installed, serviced, maintained and, where applicable, recovered, repaired, leak-checked or decommissioned the equipment, with its certificate number where applicable and, for a legal person, the identification of both the undertaking and the natural person who did the work; (f) the dates and results of the Art. 5(1) checks and of any leak repairs; (g) on decommissioning, the measures taken to recover and dispose of the gas; and make the Art. 7(1) data available on request to the competent authority of the Member State concerned or to the Commission (Art. 7(2), last subparagraph).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e11"]},"conditions":[{"text":"The equipment must be leak-checked under Art. 5(1); equipment not subject to Art. 5(1) checks does not trigger this register.","evidenceIds":["e1"]}],"exceptions":[{"text":"The operator's five-year retention under Art. 7(2)(a) does not apply where the Art. 7(1) data are entered in a database set up by the competent authorities. This proviso introduces only the list in Art. 7(2)(a) and (b); the duty to make the data available on request stands in a separate subparagraph after that list and is not subject to it.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The operator keeps the register data for at least five years (Art. 7(2)(a)), unless the database exception applies.","evidenceIds":["e9","e10"]}],"limitations":["The Art. 5(1) leak-check thresholds are a separate record; the copy that the servicing undertaking must keep under Art. 7(2)(b) is lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d. Whether a Belgian or regional competent-authority database within Art. 7(2) exists is not established here. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: register content moved from the condition into the action and every Art. 7(1)(a)-(g) item quoted; added the operator's Art. 7(2)(a) five-year retention, availability on request and the competent-authority database exception. Review reset because the digest changed.","LR5 improvement 2026-12-25: the competent-authority database exception now covers only the operator's five-year retention under Art. 7(2)(a); availability on request (Art. 7(2), subparagraph after points (a) and (b)) moved from the timing entry into the action, without that exception. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e12","e13","e14"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 7. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked. Under Art. 5(5), some mobile equipment is exempt from leak checks until 12 March 2027, so the register covers it only after that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3664a722-4364-4dd6-92d4-913fe2d04ba8

- inputSha256: `e79d9c3cb7bd10b4e846a0a6829956fc95f4c7f961709c44d11b53ca513b7b55`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (context), walloon-worksite-signalling-decree-2020/p-825b96195398292e33b87c4b (cited), walloon-worksite-signalling-decree-2020/p-061b8a5dd8cc7c107e90a36c (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-99009c30182b2f351087203d (context), walloon-worksite-signalling-decree-2020/p-daccf0cb7e2657db9916762f (cited), walloon-worksite-signalling-decree-2020/p-b52cb08bcdf0820be2ab5fc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3664a722-4364-4dd6-92d4-913fe2d04ba8","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 68, § 1: for category 6 works carried out wholly or partly on the carriageway or cycle path on roads of at most 90 km/h, the vehicle used at the works (under art. 64, 1°, the signalling, advance-signalling or works vehicle) carries retroreflective (at least RA1) red-white stripes front and rear, or a striped board at least 0.50 m high, and the signalling vehicle an A31 sign and a type III light-arrow device; a type IV device or, at 50 km/h or less, a D1 sign may replace it, the A31 then reducible to 0.40 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"§ 1. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"is eveneens uitgerust met een verkeersbord A31 gericht naar het betrokken verkeer. De zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Het signalisatievoertuig moet zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, voorzien van het verkeersbord A31."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Deze FLR-inrichting mag worden vervangen door een op het voertuig zelf gemonteerde FLR-inrichting van type IV als bedoeld in bijlage 3."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Op openbare wegen waar de toegestane maximumsnelheid lager is dan of gelijk aan 50 km/u, mag deze FLR-inrichting worden vervangen door een verkeersbord D1 met een minimumdiameter van 0,40 m, waarvan de pijl onder een hoek van 45° naar de grond is gericht en de verplichte richting aangeeft."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Op de openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk is aan 50 km/u, mag het signalisatievoertuig worden vervangen door een inrichting als bedoeld in bijlage 4."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"(1)<BWG 2024-06-06/35, art. 28, 002; Inwerkingtreding : 28-11-2024>"},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"In dat geval mag het signaal A31 op het voertuig worden verkleind tot 0,40 m."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"In dit geval kan op het voertuig het signaal A31 worden verkleind tot 0,40 m."},{"id":"e13","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Een LED-scherm conform NBN EN 12966 of gelijkwaardig mag worden gebruikt, de bepalingen van artikel 8, § 1, van dit besluit en die van artikel 65.3 van de Wegcode zijn van toepassing."},{"id":"e14","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt."},{"id":"e15","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-daccf0cb7e2657db9916762f","quote":"1° voertuig: het signalisatie-, voorsignalisatie- of werkvoertuig ;"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-daccf0cb7e2657db9916762f","quote":"(1)<BWG 2024-06-06/35, art. 26, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Equip the vehicle used at the works (under art. 64, 1°, the signalling, advance-signalling or works vehicle) with the stripes (or the striped board), and the signalling vehicle with the A31 sign and the light-arrow device.","evidenceIds":["e1","e10","e14","e15","e2","e3"]},"conditions":[{"text":"The stripes meet at least retroreflection class RA1 of NBN EN 12899-1 or equivalent.","evidenceIds":["e10"]},{"text":"Where the vehicle's structure does not allow at least 1.00 m2 of stripes, or the stripes are less than 0.50 m high, a board with the same alternating stripes, at least 0.50 m high and about as wide as the vehicle, is fixed to the vehicle.","evidenceIds":["e14"]}],"exceptions":[{"text":"A type IV light-arrow device mounted on the vehicle may replace the type III device; the A31 on the vehicle may then be reduced to 0.40 m.","evidenceIds":["e4","e11"]},{"text":"At 50 km/h or less, a D1 sign of at least 0.40 m may replace the light-arrow device; the A31 on the vehicle may then be reduced to 0.40 m.","evidenceIds":["e5","e12"]},{"text":"An LED screen conforming to NBN EN 12966 or equivalent may be used; art. 8, § 1, of the decree and art. 65.3 of the Road Code then apply.","evidenceIds":["e13"]},{"text":"At 50 km/h or less, an annex 4 barrier may replace the signalling vehicle.","evidenceIds":["e6"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article, and the art. 64, 1°, definition of 'voertuig' it relies on, since 28 November 2024.","evidenceIds":["e8","e9","e16"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45°, at least class RA1; striped board at least 0.50 m high where the vehicle cannot carry 1.00 m2 of stripes or the stripes are less than 0.50 m high; A31 side at least 0.70 m (0.40 m with a type IV device or a D1 sign) with its lower edge, where possible, at least 1.50 m above the ground; limit 90 km/h.","evidenceIds":["e1","e10","e14","e2","e11","e12"]}],"limitations":["Art. 68, § 2, in the Dutch text has the same scope sentence (at most 90 km/h) as § 1 but heavier duties: a 90 km/h sign, an advance vehicle at 500 m, an impact absorber and, from 1 January 2026, stripes of class RA2. That looks like a slip for roads above 90 km/h, which § 1 does not cover. It is unresolved until the French text is read; do not treat § 1 alone as sufficient on that basis.","Works carried out off the carriageway and less than 0.50 m from its edge are dealt with in art. 69 (section 3 of the chapter), which applies art. 68 according to the speed limit; that article is not recorded here. The Dutch scope sentence of § 1 also says 'en op minder dan 0,50 m van de rand ervan'; its exact meaning is left to the French text.","When a light-arrow device or an LED screen is used, the amber flashing lights of art. 64 are not mandatory on the vehicle; that release is recorded with art. 64 in lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), added the RA1 retroreflection class and the striped board of § 1, second and third sentences, the reduction of the A31 to 0.40 m with a type IV device or a D1 sign, the LED-screen option, and a pointer to art. 69 and to the art. 64 release; the title now follows the scope wording of the article.","Since 28 November 2024 (Justel note on art. 64), art. 64, 1°, defines 'voertuig' for chapter XVIII as the signalling, advance-signalling or works vehicle; the stripes of § 1 are therefore stated for every vehicle used at the works, not only the works vehicle (art. 64, 4°). Arts. 59, 5°, and 60, 2° and 5°, which let a vehicle equipped under art. 68, § 1, replace the annex 4 barrier, are consistent with that reading. This is read on the Dutch text only; compare the French text.","LR5 improvement 2026-12-25: after the final reviews (claude-w25-rev-a and -b), the stripes and the striped board are stated for the vehicle used at the works in the sense of art. 64, 1° (signalling, advance-signalling or works vehicle), instead of the works vehicle only, with the definition quoted.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-3acdccf1-658e-43b1-9ad5-d33206d6c528

- inputSha256: `4f9fd7d9a74119170fb0731a66d0d7b8a0ca8cf6da2d6d3aa3f0cd39b5d59d8a`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3acdccf1-658e-43b1-9ad5-d33206d6c528","kind":"exception","title":"Electrical switchgear pre-order derogation from the Article 13(9) ban","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator of electrical switchgear","evidenceIds":["e1"]},"action":{"text":"The ban of Art. 13(9) on putting the listed electrical switchgear into operation does not apply if the operator can demonstrate that the order for the switchgear was placed before 11 March 2024 (Art. 13(14)).","evidenceIds":["e1"]},"conditions":[{"text":"The operator can demonstrate that the order for the switchgear was placed before 11 March 2024; Art. 13(14) sets no other condition.","evidenceIds":["e1"]}],"relationships":[{"type":"SPLIT_FROM","target":"lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007","evidenceIds":["e1"],"note":"Art. 13(14) derogation part of the compound record; e1 and e2 repeat the original's e1 and e4."}],"limitations":["Separate duties that follow when this derogation is relied on, not conditions of it: keeping supporting documentation for at least five years and making it available on request (Art. 13(16), lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008) and notifying the competent authority when the switchgear is put into operation (Art. 13(17), lk-78f7d9bc-d571-4931-b2c1-23a227b6295b). No record of the Art. 13(9) ban itself exists, so no EXCEPTION_TO edge is set.","Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","LR5 improvement 2026-12-25: split from lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007; the Art. 13(16) retention and Art. 13(17) notification duties are no longer stated as conditions of the derogation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"First date on which the prohibition of Art. 13(9) of Regulation (EU) 2024/573 applies (switchgear up to 24 kV), and so the first date on which this exception matters. The exception itself is in force since 11 March 2024. For other switchgear the prohibition starts in 2028, 2030 or 2032."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-507e9ebd-e52e-4c76-bc31-36ca83890350

- inputSha256: `8554b3c5867c5625b0dc7a0af831ed1d4dd7f29cc137fc122d80657c371982e8`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-60a3177a619d39426be90fbc (context), brussels-planning-code-cobat-2004/p-f05172a0731e05a25c453ee5 (cited), brussels-planning-code-cobat-2004/p-ca5780f08a00942be2ff741f (context), brussels-planning-code-cobat-2004/p-b8724f9e278cf9af9395e316 (context), brussels-planning-code-cobat-2004/p-8750464401ff9ab1eec40038 (cited), brussels-planning-code-cobat-2004/p-a4afb70eb993354e4196c162 (context), brussels-planning-code-cobat-2004/p-adbb267dd7b62d90f8718212 (context), brussels-planning-code-cobat-2004/p-22e2b95e5932f462fb6a4163 (cited), brussels-planning-code-cobat-2004/p-cacbf01334557589ae6e0885 (context), brussels-planning-code-cobat-2004/p-3d6e5beb24a98195d5620428 (cited), brussels-planning-code-cobat-2004/p-bd3b4ba3401e3bace3a18c4f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-507e9ebd-e52e-4c76-bc31-36ca83890350","kind":"obligation","title":"Brussels CoBAT arts. 215 and 234 (with arts. 219 and 236): a mayor may not order the partial or full demolition of a listed or protected property, or of a property under a listing or protection procedure, without notifying the decision to the Government and, at the same time, the delegated heritage official; the order needs Government approval and becomes enforceable by law if no contrary decision is issued within forty days of receipt of the notification","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-22e2b95e5932f462fb6a4163","quote":"Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d6e5beb24a98195d5620428","quote":"Alle gevolgen van de bescherming gelden voor de goederen die behoren tot het onroerende erfgoed waarvoor een beschermingsprocedure aan de gang is, tijdens de duur van die procedure en te rekenen vanaf de bekendmaking in het Belgisch Staatsblad van het besluit tot het instellen van de beschermingsprocedure of de kennisgeving ervan aan de eigenaar, indien deze eraan voorafgaat."}],"actor":{"text":"The mayor ordering demolition of a listed or protected property, or of a property under a listing or protection procedure (for instance for public safety); relevant to a contractor asked to carry out that demolition.","evidenceIds":["e1","e3","e9","e10"]},"action":{"text":"Notify the demolition decision to the Government and simultaneously to the delegated heritage official; the decision needs Government approval.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"The property is on the safeguard list (art. 215) or protected (art. 234).","evidenceIds":["e1","e3"]},{"text":"Arts. 215 and 234 are effects of listing and of protection (Section II 'Gevolgen' of chapters III and IV). By art. 219 all effects of listing apply to a property under a listing procedure, for the duration of the procedure, from publication in the Belgian Official Gazette of the Government's decision to start it or from the earlier notification of that decision, until the procedure ends. By art. 236 all effects of protection apply to a property under a protection procedure, for its duration, from publication in the Belgian Official Gazette of the decision to start it or its earlier notification to the owner.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For protected property, approval may come from the competent minister where the period runs wholly or partly during the school summer holiday.","evidenceIds":["e5"]}],"timing":[{"text":"The decision becomes enforceable by operation of law if no contrary decision is issued within forty days of receipt of the notification.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Forty days.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The articles derogate from arts. 133 and 135 of the New Municipal Law (the mayor's police powers); whether an imminent-danger situation allows any faster route is not stated in the quoted text and was not checked.","A contractor asked to demolish such a property on a mayor's order could check that the order has become enforceable; the quoted text does not place a duty on the contractor.","LR5 improvement 2026-12-25: added arts. 219 and 236, which apply all effects of listing or protection (including arts. 215 and 234) to a property under a listing or protection procedure; the record previously covered only listed or protected property.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7","e8"],"note":"Start that Justel shows for Arts. 215 and 234 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. This covers the notice to the delegated heritage official and the approval by the minister. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-702735d2-b750-4d73-9d41-eddc3d656850

- inputSha256: `c106269beb21d4055dfeef8784ee0a57864824b3560d3e991bf8bf9ff593e14e`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8d0ba2fd86af8d37ad8771e0 (context), brussels-planning-code-cobat-2004/p-4eb6a2c67b298a1830db9b7a (cited), brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-702735d2-b750-4d73-9d41-eddc3d656850","kind":"exception","title":"Brussels Planning Code art. 98 §§ 2 and 2/1: the Government may list acts and works that need no urban planning permit because of their minor importance or the irrelevance of the requirement; that list does not apply to acts and works on property that is protected, on the safeguard list or under a listing or protection procedure, for which the Government may adopt a separate list after the opinion of the Royal Commission for Monuments and Sites","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Brussels Government; building owners and contractors relying on a permit exemption.","evidenceIds":["e1"]},"action":{"text":"The Government may list acts and works exempt from the permit requirement because of their minor importance or the irrelevance of the requirement.","evidenceIds":["e1"]},"conditions":[{"text":"For protected or listed property (or property under procedure) only a separate list adopted after the opinion of the Royal Commission for Monuments and Sites can exempt works.","evidenceIds":["e2"]}],"exceptions":[{"text":"The general exemption list does not apply to acts and works on protected or listed property or property for which the listing or protection procedure is open.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The lists themselves are not in this source. The government decree of 13 November 2008 on exempt works is archived as source brussels-permit-architect-exemption-decree-2008-11-13 (propositions lk-0e443b7a and lk-74bd296f read its architect rules); it was not re-read for this proposition. Art. 98 § 3 (permits imposed by an urban planning regulation, which cannot cover works on these lists) is record lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd.","Flie should not present a job as exempt without the user's own check of the decree, the heritage status and any municipal regulation.","LR5 improvement 2026-12-25: split from the compound record lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82, which the blind Opus initial review claude-w25-rev-b (package lp-d4c1d2332d3845fdaca51e34) found to join two separate rules of art. 98; this record states the Government's exemption lists of art. 98 §§ 2 and 2/1. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 98 §§ 2 and 2/1 (Government lists of acts and works exempt from a permit, general list not applicable to heritage property, separate heritage list)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 98 §§ 2 and 2/1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007

- inputSha256: `2d38b742c7341a7bbbf4d9ab854a7ca84208cb772e34e8b01d94d53d89d313d9`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007","kind":"exception","title":"Electrical switchgear pre-order derogation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator","evidenceIds":["e1"]},"action":{"text":"Article 13(9) does not apply if operator demonstrates order was placed before 11 March 2024.","evidenceIds":["e1"]},"conditions":[{"text":"When relying on this derogation, the operator keeps supporting documentation for at least five years, makes it available on request to the competent authority or the Commission, and notifies the competent authority in the Member State when the switchgear is put into operation (Article 13(16) and (17)).","evidenceIds":["e2","e3"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4"],"note":"First date on which the prohibition of Art. 13(9) of Regulation (EU) 2024/573 applies (switchgear up to 24 kV), and so the first date on which this exception matters. The exception itself is in force since 11 March 2024. For other switchgear the prohibition starts in 2028, 2030 or 2032."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Compound record joining the Art. 13(14) pre-order derogation with the separate Art. 13(16) documentation duty and Art. 13(17) notification duty, which it stated as conditions of the derogation; LR5 initial reviews claude-w25-rev-a (SPLIT) and claude-w25-rev-b (CORRECT), package lp-de60e12e84087b71919b4d16, both asked to remove that condition. The Art. 13(16) duty already has its own record lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008. Original meaning and history are kept.","successorIds":["lk-3acdccf1-658e-43b1-9ad5-d33206d6c528","lk-78f7d9bc-d571-4931-b2c1-23a227b6295b"]}}
```

## lk-78f7d9bc-d571-4931-b2c1-23a227b6295b

- inputSha256: `9c192d814b01cae2dc1f5e775ac73fc44cec3829f5c4fb3c471f644514dae3e6`
- dependencyDigests: `{"lk-3acdccf1-658e-43b1-9ad5-d33206d6c528": "4f9fd7d9a74119170fb0731a66d0d7b8a0ca8cf6da2d6d3aa3f0cd39b5d59d8a"}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78f7d9bc-d571-4931-b2c1-23a227b6295b","kind":"obligation","title":"Notification of switchgear put into operation under an Article 13 derogation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst."}],"actor":{"text":"Operator of electrical switchgear","evidenceIds":["e1"]},"action":{"text":"Notify the competent authority in the Member State when the electrical switchgear is put into operation by application of a derogation in Art. 13(11), (12), (14) or (15) (Art. 13(17)).","evidenceIds":["e1"]},"conditions":[{"text":"The switchgear is put into operation by application of one of the derogations of Art. 13(11), (12), (14) or (15); the Art. 13(10) relocation rule and the Art. 13(13) ecodesign exclusion are not named in Art. 13(17).","evidenceIds":["e1"]}],"relationships":[{"type":"SPLIT_FROM","target":"lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007","evidenceIds":["e1"],"note":"Art. 13(17) notification part of the compound record; e1, e2 and e3 repeat the original's e3, e4 and e1."},{"type":"DEPENDS_ON","target":"lk-3acdccf1-658e-43b1-9ad5-d33206d6c528","evidenceIds":["e1","e3"],"note":"Art. 13(17) names the Art. 13(14) pre-order derogation among the derogations that trigger the notification."}],"limitations":["Art. 13(17) sets no time limit, form or content for the notification in the archived text: UNKNOWN. The Belgian competent authority to be notified is not established here. Derogations under Art. 13(11), (12) and (15) have no records of their own yet; the five-year documentation duty is lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008.","Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","LR5 improvement 2026-12-25: split from lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007, where this duty was filed as a condition of the Art. 13(14) derogation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e1"],"note":"Art. 13(17) of Regulation (EU) 2024/573 has no date of its own. It concerns switchgear put into operation under derogations from the Art. 13(9) bans, of which the first starts on 1 January 2026 (point (a)). The Regulation itself entered into force on 11 March 2024. For other switchgear the bans start in 2028, 2030 and 2032."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328

- inputSha256: `8591f903eb74abe7006327d73aea4862b4f66825356c0678bea7c510819af4bd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-9c1ca820e9c3a8c1585974f6 (context), flemish-vlarem-ii-1995/p-f660237f78ba9688a5e91eb8 (cited), flemish-vlarem-ii-1995/p-fd93079f4308aeb744242792 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, first subparagraph, 4°, and annex 5.16.8 (versions from 1 January 2026; section 5.16.3, installations of subrubric 16.3): the accessible parts of an air-conditioning system or combined air-conditioning and ventilation system with a nominal output of more than 70 kW are inspected every five years by a recognised airco energy expert (VLAREL art. 6, 1°, f)); a new system placed in or at a building that has more than 70 kW after its placement is first inspected within twelve months of commissioning; the inspection assesses the efficiency and sizing of the system against the building's cooling needs and covers the elements of annex 5.16.8; not required for systems under an agreed energy-performance criterion or contractual efficiency arrangement, systems managed by a utility or network operator with system-side performance monitoring, and non-residential buildings whose systems have building automation and control systems as referred to in art. 11.1/1.2 of the Energy Decree (archived version from 21 March 2026: systems that can at least continuously monitor, log and analyse energy use and allow its adjustment, benchmark the building's energy efficiency and detect efficiency losses, communicate and interoperate with connected technical building systems, and monitor indoor environmental quality)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:\n1° een controle van de documentatie;\n2° een visuele inspectie van het systeem;\n3° een beoordeling van het correcte gebruik;\n4° een controle van een aantal werkingsparameters van het systeem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De keuring is niet verplicht voor:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"4° de binnenmilieukwaliteit monitoren."},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW."}],"actor":{"text":"The operator of a classified installation within section 5.16.3 (subrubric 16.3) that includes such a system; the inspection is carried out by a recognised airco energy expert (the sentence is worded in the passive).","evidenceIds":["e13","e2"]},"action":{"text":"Has the accessible parts of the system inspected every five years by a recognised airco energy expert, and a new system first inspected within twelve months after commissioning.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.16.3 applies to the installations of subrubric 16.3 of the classification list (art. 5.16.3.1).","evidenceIds":["e13"]},{"text":"Air-conditioning systems or combined air-conditioning and ventilation systems with a nominal output of more than 70 kW; for the first inspection, a new system placed in or at a building where more than 70 kW nominal output is present after its placement.","evidenceIds":["e2","e3"]},{"text":"The inspection includes an assessment of the efficiency and sizing of the system compared with the cooling needs of the building and, where relevant, taking into account the system's ability to optimise its performance under average operating conditions.","evidenceIds":["e4"]},{"text":"The elements of the inspection are in annex 5.16.8: a check of the documentation, a visual inspection of the system, an assessment of correct use and a check of a number of operating parameters, using the template whose model the Flemish Energy and Climate Agency makes available on its website; the Flemish energy minister may supplement or amend annex 5.16.8.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not required for air-conditioning systems covered by an agreed energy-performance criterion or a contractual arrangement that states a level of energy-efficiency improvement (a); the approach must give the same overall result as the inspection and the systems must be subject to a regular assessment.","evidenceIds":["e8","e9","e12"]},{"text":"Not required for air-conditioning systems managed by a utility or network operator and therefore subject to system-side performance monitoring measures (b); the approach must give the same overall result as the inspection and the systems must be subject to a regular assessment.","evidenceIds":["e8","e10","e12"]},{"text":"Not required for non-residential buildings with one or more air-conditioning or combined systems equipped with building automation and control systems as referred to in art. 11.1/1.2 of the Energy Decree of 8 May 2009 (c); the exemption needs systems as described in that article, not any controls. In the archived version of art. 11.1/1.2 from 21 March 2026, the second paragraph says that the building automation and control systems referred to in its first paragraph can at least: 1° continuously monitor, log and analyse energy use and allow its adjustment; 2° benchmark the building's energy efficiency, detect efficiency losses of technical building systems and inform the person responsible for managing the facilities or technical installations about options to improve energy efficiency; 3° enable communication with connected technical building systems and other appliances in the building and be interoperable with technical building systems across different proprietary technologies, devices and manufacturers; 4° monitor indoor environmental quality. Its first paragraph requires such systems in non-residential buildings with heating or air-conditioning systems (or systems combined with ventilation) of more than 290 kW nominal output by 31 December 2025, and of more than 70 kW from 31 December 2029; its fourth paragraph lets the Flemish Government exempt certain buildings that meet the conditions of the first and second paragraphs from regular inspections of the accessible parts of air-conditioning or combined air-conditioning and ventilation systems of more than 70 kW.","evidenceIds":["e8","e11","e14","e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Every five years; a new system is first inspected within twelve months after commissioning. Version from 1 January 2026.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Threshold: nominal output of more than 70 kW.","evidenceIds":["e2","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.3.3 and annex 5.16.8 only as '01/01/2026 - ...' (art. 5.16.3.1 as '... - ...') in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09): this record states the inspection duty, its content and the exemptions; the report content and the duty to send and keep the report are stated in lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5. The efficiency and sizing assessment and the minister's power to amend annex 5.16.8 were added after an Opus initial review (claude-w25-rev-a) and a GPT-6.2 review (chatgpt-20261221-lr7c-c8f172); exemption c) now keeps its exact cross-reference.","LR5 improvement 2026-12-25 (Opus final reviews claude-w25-rev-a and claude-w25-rev-b, f1): the earlier statement that the archived flemish-energy-decree-2009 holds only the table-of-contents entry of Energy Decree art. 11.1/1.2 was wrong; that Codex Vlaanderen open-data copy holds its full text in the version from 21 March 2026 (version 1540859, passage p-919799b66148ab8069308a60), now quoted for exemption c). No earlier version of art. 11.1/1.2 is archived, so the wording that exemption c) referred to from 1 January 2026 to 20 March 2026 is unknown. Whether exemption c) also requires the building to fall within the first paragraph's output thresholds (more than 290 kW, from 31 December 2029 more than 70 kW) or only requires systems with the capabilities of the second paragraph is not settled by the text and is left open, as is whether a given building's system has those capabilities; further requirements the Flemish Government may set under the fifth paragraph of art. 11.1/1.2 were not assessed here. The building automation and control duty itself is stated in lk-dada9d71-3d6f-44c4-b0d1-019f076c135e and the inspection-exemption power in lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3. A consolidation is not the Belgian Official Gazette. VLAREL art. 6, 1°, f) (recognition of the airco energy expert) was not read.","Section 5.16.3 applies to classified refrigeration installations and heat pumps (subrubric 16.3); non-classified installations fall under chapter 6.8 (see lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69 and lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed, nor whether other Flemish energy rules mirror this inspection for non-classified systems.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09","evidenceIds":["e2","e3","e8"],"note":"Atomic successor: art. 5.16.3.3 § 3, 4° inspection duty, content and exemptions."}]}
```

## lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897

- inputSha256: `7d4a6765c21c322439ffd12dc35b61b5418f234159436e4b6c0c2be3fab22e6e`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897","kind":"reference","title":"Brussels road-works decree of 4 April 2019, art. 49, par. 2: the decree enters into force on 1 October 2019, except art. 39, § 1, 1° and 2°, a), which enter into force on 1 December 2020, and art. 8, Book II, title 4 (coordination of sites), art. 33 (identification of material) and art. 46, § 2, 2°, which enter into force on a date to be set","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"a) L'article 8, relatif aux autres décisions à charger dans le système informatique;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"c) L'article 33, relatif à l'identification du matériel;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"d) L'article 46, § 2, 2°."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"2° de volgende bepalingen zullen in werking treden op een later te"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"c) Artikel 33, betreffende de identificatie van het materieel;"}],"actor":{"text":"The Brussels government, which sets the entry into force of its decree of 4 April 2019.","evidenceIds":["e5"]},"action":{"text":"The decree of 4 April 2019 enters into force on 1 October 2019, except the provisions listed in art. 49, § 2.","evidenceIds":["e5"]},"exceptions":[{"text":"Decree provisions that enter into force on a date to be set later: art. 8 (other decisions to be loaded into the IT system), Book II, title 4 (coordination of sites), art. 33 (identification of material) and art. 46, § 2, 2°.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Art. 39, § 1, point 1° and point 2°, a), of the decree enter into force on 1 December 2020.","evidenceIds":["e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 49 (p-3545b53a685f09a3a77e9b16) and art. 50.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Propositions on arts. 8, 16 to 18 and 33 must be read with the commencement limitation below: on Justel's lists those provisions are not in force. The ordinance's art. 91 also keeps parts of the 2008 ordinance alive in the meantime (art. 49, § 1, 7°), not examined.","For Flie: Any future rule on Brussels road works must record which of these parts is in force on the date it relies on. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-56007a9d-4171-43eb-8b3c-4e115d794e8e (§ 2) (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: art. 33 (read as context) requires every fence and active-user safety element to bear a QR code generated by the IT system identifying its owner, and lets the administrator appropriate material without that QR code that is left on a road it manages after the site ends; art. 46, § 2, 2°, repeals the government decree of 30 January 2014 on the coordination of road works, so that repeal is deferred too. § 1 in full (all seven deferred provisions of the ordinance and the French/Dutch numbering difference 'livre VI' / 'Boek V') is recorded in lk-13e180eb-6e26-4309-a46a-b70024a7049e, which reads only § 1 and is kept.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: after two Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), this record is narrowed to art. 49, § 2 (the decree's own entry into force). The entry into force of the ordinance of 3 May 2018 under art. 49, § 1, and its seven deferred provisions are recorded only in lk-13e180eb-6e26-4309-a46a-b70024a7049e; the former § 1 quotations (e1 to e4) and the ordinance exception were removed here. applicationFrom is now 1 October 2019, the decree's start under § 2; the 1 December 2020 start of art. 39, § 1, 1° and 2°, a), stays a timing item. Mentions of § 1 in the limitations above are context only. Quotations re-read against the archived Justel text and the Gazette text of art. 49, § 2."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5"],"note":"Date on which the decree of 4 April 2019 enters into force under art. 49, § 2. Art. 39, § 1, 1° and 2°, a), start on 1 December 2020 (timing); art. 8, Book II, title 4, art. 33 and art. 46, § 2, 2°, have no known start and are not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd

- inputSha256: `ad47387bde3777ec720e20f1827c308b6e79655ebf79598bc00eb9b5e677aa10`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8d0ba2fd86af8d37ad8771e0 (context), brussels-planning-code-cobat-2004/p-4eb6a2c67b298a1830db9b7a (cited), brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd","kind":"obligation","title":"Brussels Planning Code art. 98 § 3: the Code's provisions apply to acts and works not listed in art. 98 § 1 when an urban planning regulation requires a permit for their execution, but such a regulation cannot cover acts and works on the exemption lists of art. 98 §§ 2 and 2/1","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"(3)<ORD 2013-03-15/02, art. 5, 011; Inwerkingtreding : 01-05-2013>"}],"actor":{"text":"Building owners and contractors carrying out acts and works not listed in art. 98 § 1; regional or municipal authorities adopting an urban planning regulation.","evidenceIds":["e3"]},"action":{"text":"Acts and works not listed in § 1 are subject to the Code's provisions, and so need a permit, when an urban planning regulation requires a permit for their execution.","evidenceIds":["e3"]},"exceptions":[{"text":"Such a regulation cannot cover acts and works on the lists of §§ 2 and 2/1 (the same sentence also names a heritage management plan).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The exemption lists of art. 98 §§ 2 and 2/1 are record lk-702735d2-b750-4d73-9d41-eddc3d656850; the lists themselves and any urban planning regulation are not in this source and were not read. The end of the last sentence of § 3 (heritage management plan under chapter VIbis of title V) is garbled in the consolidation and is not quoted; Justel marks that part as changed by the ordinance of 15 March 2013 (in force 1 May 2013).","Art. 96 of the same Code (read, not quoted here) also states that regional and municipal urban planning regulations may impose a permit for acts and works not listed in art. 98 § 1, and that such acts and works are exempt from that permit when they are on the art. 98 § 2 list.","Flie should not present a job as exempt without the user's own check of the applicable regulations, the exemption decree and the heritage status.","LR5 improvement 2026-12-25: split from the compound record lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82, which the blind Opus initial review claude-w25-rev-b (package lp-d4c1d2332d3845fdaca51e34) found to join two separate rules of art. 98; this record states the art. 98 § 3 rule on permits imposed by an urban planning regulation and its limit. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 98 § 3 (permit imposed by an urban planning regulation for acts and works not listed in § 1, not for works on the §§ 2 and 2/1 lists)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-05-01","evidenceIds":["e5"],"note":"Latest start that Justel shows among the parts of art. 98 § 3 of the Brussels Planning Code (CoBAT/BWRO): the heritage-management-plan reference in the last sentence, changed by the ordinance of 15 March 2013. The reference to the lists of §§ 2 and 2/1 was inserted by the ordinance of 14 May 2009 (in force 1 January 2010); the first sentence carries no amendment marker and may have applied earlier. Transitional rules of these ordinances are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c1b779b8-8bc2-41a0-859b-4d054b46736c

- inputSha256: `3cc56599697342867a8a7ab3ca2b31c5b45f18e55645fa85aefcba904d9bc3c3`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-6dd4f68b464701299c775730 (context), brussels-planning-code-cobat-2004/p-8e907d820578e7b925178f6c (cited), brussels-planning-code-cobat-2004/p-5a66bcf47dd4333ca4a8ed9a (context), brussels-planning-code-cobat-2004/p-055b33bd8ce6ffc0df4cf4c8 (context), brussels-planning-code-cobat-2004/p-a51994d0af8062373c35767f (cited), brussels-planning-code-cobat-2004/p-d4763ce615c6465e17ca8d00 (context), brussels-planning-code-cobat-2004/p-924759a41fc0c37660bf7eab (context), brussels-planning-code-cobat-2004/p-2d53381212edcff5113b3b4d (cited), brussels-planning-code-cobat-2004/p-db949777b8ed824b76538354 (context), brussels-planning-code-cobat-2004/p-1eb7a260d242e6b55bb152d8 (context), brussels-planning-code-cobat-2004/p-854df7ed0e3b3575aea4aa98 (cited), brussels-planning-code-cobat-2004/p-45e60a4412e27931ff99b63a (context), brussels-planning-code-cobat-2004/p-e89b27fae240e9dcd9310bea (cited), brussels-planning-code-cobat-2004/p-12a635bc01d1ed120578f764 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1b779b8-8bc2-41a0-859b-4d054b46736c","kind":"obligation","title":"Brussels Planning Code arts. 126 §§ 2-3 and 177 §§ 2-3: the Fire and Emergency Medical Assistance Service (SIAMU/DBDMH) must be consulted on every urban planning permit application, whether handled by the municipality or the delegated official, subject to the Government's exemption list (§ 4) and, from 20 August 2026, except for applications concerning only solar installations of 100 kW or less, only non-geothermal heat pumps under 50 MW, or both (art. 197/21, fourth paragraph), where for property on the safeguard list, protected or under a listing or protection procedure (art. 123/2 § 1, 3°) only the solar-only applications are excepted (art. 197/19 § 1, second subparagraph); where it must be consulted, no permit may be issued without its opinion; for complex projects the opinion period may be 60 days and late opinions extend the decision period","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"de Dienst Brandbestrijding en Dringende Medische Hulp, in alle gevallen;"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"In afwijking van het eerste lid, kan de vergunning niet worden afgegeven zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :\n- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden zestig dagen bedraagt;\n- wordt de procedure, wanneer het advies niet wordt verstuurd binnen de toepasbare termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag verlengd met het aantal dagen vertraging dat de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van haar advies."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-a51994d0af8062373c35767f","quote":"de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-a51994d0af8062373c35767f","quote":"kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :\n- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;\n- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"Nadat ze het advies van de betrokken besturen en instellingen heeft ingewonnen, kan de Regering de lijst vaststellen van de handelingen en werken die, wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het in toepassing van dit artikel vereiste advies van besturen of instellingen."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"In afwijking van de artikelen 126, � 11, 177, � 2, 207 � 3 en 237 � 1, wordt de aanvraag, voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"1� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"2� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;"},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"3� die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1� en 2� ;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e89b27fae240e9dcd9310bea","quote":"6� wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2"},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"In het geval van een goed bedoeld in artikel 123/2, � 1, 3�, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1�."},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e89b27fae240e9dcd9310bea","quote":"3� wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is"}],"actor":{"text":"College of mayor and aldermen or delegated official handling an urban planning permit application; applicant (owner, developer or contractor).","evidenceIds":["e1","e3"]},"action":{"text":"Must consult the fire service on the application and may not issue the permit without its opinion.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies in all cases, subject to the Government's list of minor works exempted wholly or partly from consultation (§ 4).","evidenceIds":["e1","e3","e5"]}],"exceptions":[{"text":"From 20 August 2026, in derogation from arts. 126 § 11 and 177 § 2 (and arts. 207 § 3 and 237 § 1), applications covered by art. 197/19, 1° to 3° (exclusively solar installations of 100 kW or less, exclusively non-geothermal heat pumps under 50 MW, or a combination of both) are not submitted to the administrations and advisory bodies, so the fire service is not consulted on them (record lk-8926333a-3849-4fe7-86d8-51a9458ed729). Such applications are decided by the delegated official (art. 123/2 § 1, 6°). For a property referred to in art. 123/2 § 1, 3° (an application concerning wholly or partly a property that is wholly or partly on the safeguard list, protected or under a listing or protection procedure), chapter IIIter applies only to the solar-only applications of 1° (art. 197/19 § 1, second subparagraph): heat-pump-only and combined solar and heat-pump applications for such property are not covered by the exception and the fire service must be consulted on them under this rule. Applications solely for geothermal heat pumps (art. 197/19, 4°) are not covered either and follow this rule.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Other bodies' opinions are disregarded after 30 days, but the fire service opinion is always needed; the Government sets the cases where its period is 60 days, and a late opinion extends the authority's decision period by the days of delay.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Art. 193 (separate proposition) then requires compliance with the fire service conditions and a control visit before use. The government decree listing exempt works and 60-day cases was not read.","Other compulsory consultations in the same paragraphs (Brussels Environment for Seveso areas, Natura 2000 assessments and watercourses; for the delegated official also the Royal Commission for Monuments and Sites and Brussels Mobility) were read; the Brussels Mobility consultation is record lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3.","The two parallel provisions (art. 126 for the municipal procedure, art. 177 for the delegated official) are kept in one record because their wording on the fire service is identical; each is independently amendable and must be re-checked separately on any amendment.","LR5 improvement 2026-12-16: both blind Opus initial reviews (run-lr5-opus-w21-97ea-a and -b, package lp-97ea8894074056870669813f) found the absolute 'every application' and 'no permit without its opinion' wording wrong for chapter IIIter applications since 20 August 2026; added the art. 197/21, fourth paragraph, exception with the art. 197/19 § 1 scope and the art. 123/2 § 1, 6° competence, and qualified the title. Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: both blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-d4c1d2332d3845fdaca51e34) found the chapter IIIter exception overstated for heritage property; added the art. 197/19 § 1, second subparagraph, restriction (for property under art. 123/2 § 1, 3° only solar-only applications fall under chapter IIIter, so heat-pump-only and combined applications for such property keep the fire service consultation) with the art. 123/2 § 1, 3° wording, and qualified the title. Quotations re-checked against the archived text.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e11"],"note":"Latest start among the parts the record states: the exception of Art. 197/21, fourth paragraph, of the Brussels Planning Code (CoBAT/BWRO), inserted by the Government decree of 9 July 2026. The main duty to consult the fire service in Arts. 126 and 177 applied without that exception from 1 September 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82

- inputSha256: `88d79252f38bb80f4ca7d3a3bfed328f7901aaaacffd44d9658ac73b3ed2fbbb`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8d0ba2fd86af8d37ad8771e0 (context), brussels-planning-code-cobat-2004/p-4eb6a2c67b298a1830db9b7a (cited), brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82","kind":"exception","title":"Brussels Planning Code art. 98 §§ 2-3: the Government may list works that need no permit because of their minor importance, but that list does not apply to protected or listed heritage (a separate heritage list needs the opinion of the Royal Commission for Monuments and Sites); an urban planning regulation may require a permit for works not listed in § 1, except for works on those lists","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Brussels Government; building owners and contractors relying on a permit exemption.","evidenceIds":["e1"]},"action":{"text":"The Government may list acts and works exempt from the permit requirement because of their minor importance or the irrelevance of the requirement.","evidenceIds":["e1"]},"conditions":[{"text":"For protected or listed property (or property under procedure) only a separate list adopted after the opinion of the Royal Commission for Monuments and Sites can exempt works.","evidenceIds":["e2"]}],"exceptions":[{"text":"The general exemption list does not apply to acts and works on protected or listed property or property for which the listing or protection procedure is open.","evidenceIds":["e1"]},{"text":"Works not listed in § 1 still need a permit when an urban planning regulation requires one for them.","evidenceIds":["e3"]},{"text":"Such a regulation cannot cover acts and works on the lists of §§ 2 and 2/1 (the same sentence also names a heritage management plan).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The lists themselves are not in this source. The government decree of 13 November 2008 on exempt works is archived as source brussels-permit-architect-exemption-decree-2008-11-13 (propositions lk-0e443b7a and lk-74bd296f read its architect rules); it was not re-read for this proposition. The end of the last sentence of § 3 (heritage management plan under chapter VIbis of title V) is garbled in the consolidation and is not quoted.","Flie should not present a job as exempt without the user's own check of the decree, the heritage status and any municipal regulation.","LR5 improvement 2026-12-25: split into lk-702735d2-b750-4d73-9d41-eddc3d656850 (art. 98 §§ 2 and 2/1 exemption lists and their heritage rule) and lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd (art. 98 § 3 permits imposed by an urban planning regulation and their limit), as the blind Opus initial review claude-w25-rev-b (package lp-d4c1d2332d3845fdaca51e34) found two separately amendable rules with different sources of obligation. This record keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 98 §§ 2 and 2/1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Compound record joining the Government's permit-exemption lists of art. 98 §§ 2 and 2/1 with the separate art. 98 § 3 rule on permits imposed by an urban planning regulation; a blind Opus initial review (claude-w25-rev-b, package lp-d4c1d2332d3845fdaca51e34) asked for a split by paragraph. Original meaning and history are kept unchanged.","successorIds":["lk-702735d2-b750-4d73-9d41-eddc3d656850","lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
02024R0573 — NL — 20.02.2024 — 000.006
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
(PB L 573 van 20.2.2024, blz. 1)
Gerectificeerd bij:
►C1
Rectificatie, PB L 90731, 19.11.2024, blz. 1 (2024/573)
►C2
Rectificatie, PB L 90271, 24.3.2025, blz. 1 (2024/573)
►C3
Rectificatie, PB L 90393, 7.5.2025, blz. 1 (2024/573)
▼B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
```

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 32
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼C2
2.
De bevoegdheid om de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde gedelegeerde handelingen vast te stellen, wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼C2
6.
Een op grond van artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### walloon-worksite-signalling-decree-2020 p-948ba31ead883ce38531bb42 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 67. De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren.
Afdeling 2. - Werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-825b96195398292e33b87c4b (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 68.§ 1. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Het signalisatievoertuig uitgerust met de lichten bedoeld in artikel 64 is eveneens uitgerust met een verkeersbord A31 gericht naar het betrokken verkeer. De zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden.
Het signalisatievoertuig moet zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, voorzien van het verkeersbord A31. Een LED-scherm conform NBN EN 12966 of gelijkwaardig mag worden gebruikt, de bepalingen van artikel 8, § 1, van dit besluit en die van artikel 65.3 van de Wegcode zijn van toepassing.
Deze FLR-inrichting mag worden vervangen door een op het voertuig zelf gemonteerde FLR-inrichting van type IV als bedoeld in bijlage 3. In dat geval mag het signaal A31 op het voertuig worden verkleind tot 0,40 m. Een LED-scherm conform NBN EN 12966 of gelijkwaardig mag worden gebruikt, de bepalingen van artikel 8, § 1, van dit besluit en die van artikel 65.3 van de Wegcode zijn van toepassing.
Op openbare wegen waar de toegestane maximumsnelheid lager is dan of gelijk aan 50 km/u, mag deze FLR-inrichting worden vervangen door een verkeersbord D1 met een minimumdiameter van 0,40 m, waarvan de pijl onder een hoek van 45° naar de grond is gericht en de verplichte richting aangeeft. In dit geval kan op het voertuig het signaal A31 worden verkleind tot 0,40 m.
Indien een FLR-inrichting of een LED-scherm wordt gebruikt, zijn de in artikel 64 bedoelde oranjegele knipperlichten op het voertuig niet verplicht.
[1 Op de openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk is aan 50 km/u, mag het signalisatievoertuig worden vervangen door een inrichting als bedoeld in bijlage 4.]1
§ 2. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
[1 De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig. Vanaf 1 januari 2026 moet de retroreflectie van die strepen tenminste voldoen aan de klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig]1.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Het signalisatievoertuig dat is uitgerust met de in artikel 64 bedoelde lichten, moet tevens zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, dat is uitgerust met het verkeersbord A31. Een verkeersbord C43 dat de snelheid beperkt tot 90 km/u, alsmede een lengteonderbord, moeten op de FLR-inrichting worden geplaatst. De aangegeven lengte moet overeenkomen met de lengte van het werk met een minimum van 200 m. De signalen van de FLR-inrichting kunnen worden aangegeven op een variabel informatiepaneel (VMS). In dat geval moet een LED-display volgens NBN EN 12966 of gelijkwaardig worden gebruikt. De bepalingen van artikel 8, § 1, en die van artikel 65.3 van de Wegcode zijn van toepassing. Op dit voertuig is een mobiele schokdemper geïnstalleerd die voldoet aan de bepalingen van artikel 14.
Dit signalisatievoertuig moet op een afstand van ten minste 500 m worden aangekondigd door een voorsignalisatievoertuig dat is uitgerust met een kaderinrichting van het type II als bedoeld in bijlage 3 en waarop de verkeersborden A31, C43, aangevuld met een extra "500 m"-afstandsbord, en F79 zijn aangebracht. De bovenrand van deze inrichting bevindt zich op ten minste 4,00 m van de grond voor werken van 6e categorie.
Bij het plaatsen en verwijderen van signalisatie mogen afstanden niet in acht worden genomen.
Het voorsignalisatievoertuig wordt niet geplaatst wanneer een kruispunt met verlies van voorrang zich binnen de zone van 500 m bevindt.
----------
(1)<BWG 2024-06-06/35, art. 28, 002; Inwerkingtreding : 28-11-2024>
Afdeling 3. - Werken van 6e categorie uitgevoerd buiten de rijbaan en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-061b8a5dd8cc7c107e90a36c (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 69.Voertuigen van de 6e categorie die worden gebruikt voor de signalisatie van werken van 6e categorie uitgevoerd buiten de rijbaan en op minder dan 0,50 m van de rand ervan, moeten zijn uitgerust overeenkomstig de bepalingen van artikel 68, afhankelijk van de toegestane maximumsnelheid.
Het in artikel 68, § 2 bedoelde voorsignalisatievoertuig, waarin de in bijlage 3 bedoelde kaderinrichting van het type II is opgenomen, is echter niet vereist. In dit geval mag het signalisatievoertuig niet zijn uitgerust met een verkeersbord C43 dat de snelheid beperkt tot 90 km/h.
----------
(1) niet in nederlandse versieHOOFDSTUK XIX. [1 Signalisatie van containers en verkeersbelemmeringen geplaatst op de openbare weg ]1
----------
(1)<BWG 2024-06-06/35, art. 30, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 10. [1 § 1er. La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle.
La personne visée à l'alinéa 1er enlève la signalisation routière dès que l'obstacle est évacué.
En cas de carence de la personne visée à l'alinéa 1er ou si l'obstacle n'est pas dû au fait d'un tiers, l'autorité qui a la gestion de la voirie assume cette obligation.
§ 2. La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux.
S'il est fait usage de signaux lumineux de circulation, de signaux relatifs à la priorité, de signaux d'interdiction, de signaux d'obligation, de signaux relatifs à l'arrêt et au stationnement, de marques longitudinales provisoires indiquant les bandes de circulation ou de marques transversales, cette signalisation peut être placée uniquement moyennant autorisation donnée :
1° par le Gouvernement, lorsqu'il s'agit d'une autoroute;
2° par le bourgmestre, lorsqu'il s'agit d'une autre voirie publique, sauf dérogations prévues par le Gouvernement et selon les modalités qu'il détermine.
L'autorisation visée à l'alinéa 1er détermine dans chaque cas, la signalisation routière à utiliser.
Celui qui exécute les travaux enlève la signalisation routière dès que ceux-ci sont terminés.
§ 3. En cas d'urgence, les gestionnaires de voirie, les services de police et d'intervention peuvent, sans attendre l'autorisation visée au paragraphe 2, alinéa 2, placer des signaux destinés à interdire ou régler temporairement la circulation.
Ces signaux et dispositifs sont enlevés dès que la situation est redevenue normale.
§ 4. Le Gouvernement peut arrêter des règles générales en vue de déterminer la signalisation routière à utiliser pour les chantiers courants et les interventions d'urgence.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VII. [1 - La prise en charge des frais liés à la signalisation routière]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 11. [1 Les frais liés au placement, à l'entretien et au renouvellement de la signalisation routière sont à charge de l'autorité qui l'a placée.
Par dérogation à l'alinéa 1er, les frais :
1° résultant du placement des dispositifs de commande à distance des signaux lumineux de circulation par les véhicules des transports en commun incombent au Gouvernement, les charges résultant de l'entretien et du renouvellement de ces dispositifs incombent à la société de transports en commun désignée par le Gouvernement;
2° de la signalisation des obstacles, placée par l'autorité qui a la gestion de la voirie en cas de carence de celui qui crée l'obstacle, incombent à ce dernier.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VIII. [1 - La circulation dans les ports]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### walloon-worksite-signalling-decree-2020 p-99009c30182b2f351087203d (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 63.De signalisatie zoals voorzien in de hoofdstukken 13 tot 16 is van toepassing op werken van 5e categorie 's nachts.
Daarnaast is de signalisatie die voor en aan het begin van het werk is opgesteld, voorzien van lampen.
[1 In de zone van de nadering van de werken zijn de geleidebakens maximum 5 m van elkaar verwijderd . Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar]1.
----------
(1)<BWG 2024-06-06/35, art. 25, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XVIII. - Werken van 6e categorie
Afdeling 1. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-daccf0cb7e2657db9916762f (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 64.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° voertuig: het signalisatie-, voorsignalisatie- of werkvoertuig ;
2° signalisatievoertuig: een voertuig dat specifiek is uitgerust voor het signaleren van werken van 6de categorie en dat uitsluitend voor dit doel wordt gebruikt;
3° voorsignalisatievoertuig: een voertuig dat specifiek is uitgerust voor het signaleren van werken van 6de categorie en dat uitsluitend voor dit doel wordt gebruikt;
4° werkvoertuig: een voertuig dat gebruikt wordt in directe verbinding met een werk van 6de categorie. ]1
[1 voertuigen]1 die voor een werk van categorie 6 worden gebruikt, moeten zijn uitgerust met ten minste twee oranjegele knipperlichten bovenop het voertuig aangebracht. Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen en zijn zichtbaar over 360°.
----------
(1)<BWG 2024-06-06/35, art. 26, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-b52cb08bcdf0820be2ab5fc9 (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 65.Om veiligheidsredenen wordt een zone, de zogenaamde bufferzone, ingesteld tussen het werkgebied van 6e categorie en het signalisatievoertuig.
De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal.
[1 De lengte van de bufferzone varieert volgens de volgende bepalingen:
1° de lengte van de bufferzone is tussen 100 m en 150 m op openbare wegen waar de maximaal toegestane snelheid hoger is dan 90 km/u;
2° de lengte van de bufferzone is ten minste 10 m op openbare wegen waar de toegestane maximumsnelheid hoger is dan 50 km/u en lager dan of gelijk aan 90 km/u;
2° de lengte van de bufferzone is ten minste 3 m op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 50 km/u is.
In afwijking van lid 1 is de bufferzone op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 90 km/u is, facultatief indien de interventiezone op de werken uitsluitend uit personeel in voertuigen bestaat. ]1
----------
(1)<BWG 2024-06-06/35, art. 27, 002; Inwerkingtreding : 28-11-2024>
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (cited by lk-3acdccf1-658e-43b1-9ad5-d33206d6c528, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007, lk-78f7d9bc-d571-4931-b2c1-23a227b6295b)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (cited by lk-3acdccf1-658e-43b1-9ad5-d33206d6c528, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007, lk-78f7d9bc-d571-4931-b2c1-23a227b6295b)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context by lk-3acdccf1-658e-43b1-9ad5-d33206d6c528, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007, lk-78f7d9bc-d571-4931-b2c1-23a227b6295b)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (context by lk-3acdccf1-658e-43b1-9ad5-d33206d6c528, lk-74f1cdb6-a16b-46c8-8d3f-7c9e24b10007, lk-78f7d9bc-d571-4931-b2c1-23a227b6295b)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### brussels-planning-code-cobat-2004 p-60a3177a619d39426be90fbc (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 214. De eigenaar van een goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed is verplicht om dit in goede staat te houden en om de bijzondere behoudsvoorwaarden, die eventueel werden voorgeschreven, na te leven. (460)
```

### brussels-planning-code-cobat-2004 p-f05172a0731e05a25c453ee5 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 215.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering.
Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd. (462)
----------
(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-ca5780f08a00942be2ff741f (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 216. Het goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed wordt automatisch opgenomen in de inventaris. (464)
```

### brussels-planning-code-cobat-2004 p-b8724f9e278cf9af9395e316 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 233. De erfdienstbaarheden die ontstaan uit wets- of verordeningsbepalingen inzake de wegen- en bouwpolitie zijn niet van toepassing op de goederen van het beschermde onroerende erfgoed indien zij maatregelen ten gevolge kunnen hebben die verboden zijn uit hoofde van artikel 232. (514)
```

### brussels-planning-code-cobat-2004 p-8750464401ff9ab1eec40038 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 234.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1.
De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd.
[1 ...]1
----------
(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a4afb70eb993354e4196c162 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 235. Het goed behorende tot het beschermde onroerende erfgoed wordt automatisch opgenomen in de inventaris van het onroerend erfgoed. (518)
```

### brussels-planning-code-cobat-2004 p-adbb267dd7b62d90f8718212 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 218. De Koninklijke Commissie voor Monumenten en Landschappen (468) moet om advies worden gevraagd alvorens de vergunningen worden afgegeven die krachtens bepalingen van wetgevende aard, vastgesteld in de aangelegenheden bedoeld in artikel 38 van de Grondwet, vereist zijn voor een goed dat behoort tot het op de bewaarlijst ingeschreven onroerende erfgoed.
Uitgezonderd de gevallen waarin dit advies reeds vereist en georganiseerd is krachtens bovengenoemde bepalingen van wetgevende aard, organiseert de regering de adviesprocedure met de duidelijke vermelding dat bij ontstentenis van een uitspraak, binnen een bepaalde termijn, de Koninklijke Commissie voor Monumenten en Landschappen geacht wordt een gunstig advies te hebben uitgebracht. (470)
```

### brussels-planning-code-cobat-2004 p-22e2b95e5932f462fb6a4163 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 219. Alle gevolgen van de inschrijving op de bewaarlijst zijn van toepassing op de tot het onroerende erfgoed behorende goederen die het voorwerp uitmaken van een procedure voor de inschrijving op de bewaarlijst, en dit voor de duur van deze procedure en vanaf de bekendmaking in het Belgisch Staatsblad van de beslissing van de Regering om deze procedure aan te vatten of vanaf de datum van kennisgeving van deze beslissing als dit vroeger gebeurde, tot het einde van deze procedure. (472)
Afdeling III. - Royering van de bewaarlijst en wijziging van de behoudsvoorwaarden.
```

### brussels-planning-code-cobat-2004 p-cacbf01334557589ae6e0885 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 220. � 1. Indien vaststaat dat nieuwe omstandigheden sedert de datum van het besluit dat het goed inschrijft op de bewaarlijst de waarde van het goed dat tot het onroerende erfgoed behoort, verminderen volgens de maatstaven vastgesteld in artikel 206, 1�, kan de Regering, na gunstig advies van de Koninklijke Commissie voor Monumenten en Landschappen (474), een goed behorend tot het onroerende erfgoed van de bewaarlijst royeren of de bijzondere behoudsvoorwaarden waaraan het goed gebonden is, wijzigen.
De Regering stelt de procedure in hetzij op eigen initiatief, hetzij op voorstel van de Koninklijke Commissie voor Monumenten en Landschappen (476), hetzij op aanvraag van :
1� het college van burgemeester en schepenen van de gemeente waar het goed gelegen is;
2� een vereniging zonder winstoogmerk die de handtekening verzameld heeft van honderd vijftig personen die ten minste achttien jaar oud zijn en hun woonplaats hebben in het Gewest. Deze vereniging moet het behoud van het erfgoed tot doel hebben en haar statuten moeten ten minste drie jaar voordien in het Belgisch Staatsblad bekendgemaakt zijn;
3� de eigenaar, wanneer hem een stedenbouwkundige of stedebouwkundig attest geweigerd is louter omdat zijn goed is ingeschreven op de bewaarlijst en aan bijzondere behoudsvoorwaarden gebonden is.
� 2. De aanvraag tot royering van de bewaarlijst of tot wijziging van de bijzondere behoudsvoorwaarden wordt onderzocht volgens de vormen en procedures voorzien voor de inschrijving op de bewaarlijst.
� 3. De in � 1, tweede lid, bedoelde overheden en personen aan wie de royering of de wijziging van de voorwaarden inzake behoud werd geweigerd, mogen geen nieuwe aanvraag indienen betreffende hetzelfde goed dat tot het onroerende erfgoed behoort, tenzij andere nieuwe omstandigheden zich voorgedaan hebben.
� 4. Het tot het onroerende erfgoed behorende goed dat van de lijst geroyeerd werd blijft ingeschreven in de inventaris. (478)
```

### brussels-planning-code-cobat-2004 p-3d6e5beb24a98195d5620428 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 236. Alle gevolgen van de bescherming gelden voor de goederen die behoren tot het onroerende erfgoed waarvoor een beschermingsprocedure aan de gang is, tijdens de duur van die procedure en te rekenen vanaf de bekendmaking in het Belgisch Staatsblad van het besluit tot het instellen van de beschermingsprocedure of de kennisgeving ervan aan de eigenaar, indien deze eraan voorafgaat. (520)
```

### brussels-planning-code-cobat-2004 p-bd3b4ba3401e3bace3a18c4f (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 237.� 1. In de vrijwaringszone bedoeld in artikel 228 zijn alle handelingen en werkzaamheden, die van die aard zijn dat ze het uitzicht op het goed dat tot het onroerende erfgoed behoort, of vanaf dat goed wijzigen, gebonden aan het advies van de Koninklijke Commissie voor Monumenten en Landschappen, evenals aan het advies van de overlegcommissie.
� 2. De Regering kan, na het advies van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen, de lijst vaststellen van de handelingen en werken die, wegens hun gering omvang [1 of het gebrek aan relevantie van deze vereiste voor de beschouwde handelingen en werken]1, geen advies van de Koninklijke Commissie voor Monumenten en Landschappen vereisen.
De handelingen en werken die zijn vrijgesteld van het voorafgaand advies van de Koninklijke Commissie voor Monumenten en Landschappen, zijn eveneens vrijgesteld van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie. (522)
----------
(1)<ORD 2017-11-30/19, art. 193, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-8d0ba2fd86af8d37ad8771e0 (context by lk-702735d2-b750-4d73-9d41-eddc3d656850, lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd, lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
Art. 98.� 1. Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :
1� bouwen, een grond gebruiken voor het plaatsen van ��n of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;
onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;
2� verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;
[6 2� /1 " aanleg of het profiel van een weg wijzigen;]6
3� een bouwwerk afbreken;
4� herbouwen;
5� [6 wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :
a) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;
b) het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed. Bij ontstentenis van inlichtingen dienaangaande in de vergunning, wordt het eerste gebruik beschouwd als een wijziging van het gebruik.]6
6� het reli�f van de bodem aanzienlijk wijzigen;
7� ontbossen;
8� [6 hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder " hoogstammige boom ";]6
[6 8� /1 het silhouet wijzigen van een boom die is ingeschreven op de bewaarlijst bedoeld in artikel 207;]6
9� ontginnen of de vegetatie wijzigen van elk gebied waarvan de bescherming noodzakelijk wordt geacht door de Regering;
10� een grond gewoonlijk gebruiken voor :
a) het opslaan van ��n of meer gebruikte voertuigen, van schroot, van materialen of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens voor reclamedoeleinden inbegrepen;
c) het plaatsen van ��n of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten. Er is evenwel geen vergunning vereist voor het kamperen met verplaatsbare inrichtingen op een kampeerterrein in de zin van de wetgeving op het kamperen;
11� handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed.
```

### brussels-planning-code-cobat-2004 p-4eb6a2c67b298a1830db9b7a (cited by lk-702735d2-b750-4d73-9d41-eddc3d656850, lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd, lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
[1 12� het aantal woningen in een bestaand bouwwerk wijzigen.]1
[5 13� [6 ...]6]5
De Regering stelt de nadere regels voor de toepassing van deze paragraaf vast.
� 2. De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is.
[6 ...]6
[1 � 2/1. De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist.
� 2/2. [2 ...]2]1
� 3. De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft.
Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1. of in het [3 in een beheersplan voor erfgoed bedoeld in hoofdstuk VIbis van titel V]3]1. (214)
----------
(1)<ORD 2009-05-14/09, art. 30, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 4, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 5, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2013-07-26/05, art. 37, 015; Inwerkingtreding : 13-09-2013>
(5)<ORD 2014-05-08/48, art. 5, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-9a127ffc2c3f8cccb4f37750 (context by lk-702735d2-b750-4d73-9d41-eddc3d656850, lk-9d974b1f-41fe-4f7c-8cb7-070d4c9f90fd, lk-dd05f7d5-5633-4607-8d56-c9313b0b2e82)

```text
Art. 99.[3 ...]3
----------
(3)<ORD 2017-11-30/19, art. 79, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling II.]1 - Stedenbouwkundige lasten.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-9c1ca820e9c3a8c1585974f6 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 8. Documentatie:
1° de exploitant moet bij een koelinstallatie of een warmtepomp op een goed toegankelijke plaats een instructiekaart beschik­baar hebben. Die instructiekaart moet ten minste vermelden:
a) indien van toepassing, de naam, het adres en het telefoon­nummer van de installateur en van de onder­houds­dienst. Indien de installatie gefluoreerde broeikasgassen als koelmiddel bevat, dan wordt de nominale koelmiddelinhoud zowel in metrische eenheid als in ton CO2-equivalent uitgedrukt. Indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden, moet dit vermeld worden in het logboek met de naam en het adres van het recyclage- of regeneratiebedrijf;
b) het type koelmiddel dat wordt gebruikt;
c) de maximaal toelaatbare werkdrukken (hoge- en lagedrukzij­de);
d) instructies over de wijze waarop een koelsys­teem in of buiten bedrijf kan worden gesteld;
e) instructies over de wijze waarop het koelsys­teem in geval van nood buiten werking kan wor­den ge­steld;
2° de beheerder van een koelinstallatie of een warmtepomp moet een in­stallatie­gebonden logboek bijhouden dat zich in de nabijheid van de installatie bevindt. Dat logboek kan ook geheel of gedeel­telijk uit een computerbe­stand bestaan. In dat logboek wordt, onder vermel­ding van datum, ten minste bijgehouden:
a) de datum van ingebruikname van de instal­latie met ver­melding van type koelmiddel en de nominale koelmiddelinhoud;
b) de aard van controle-, onderhouds-, herstel- en installa­tiewerkzaamheden die aan een installa­tie worden verricht;
c) alle storingen en alarmeringen met betrekking tot de ­installatie die mogelijk aanleiding kun­nen geven tot lekver­liezen;
d) de hoeveelheid koelmiddel dat aan een installatie wordt toegevoegd en het relatief lekverlies na elke bijvulling;
e) de hoeveelheid koelmiddel die uit een in­stalla­tie wordt afgetapt en de hoeveelheid koelmid­del die is afgevoerd, met vermelding van datum, vervoerder en bestemming;
f) een beschrijving en de resultaten van de lek­dicht­heidscon­troles;
g) significante periodes van buitenbedrijfstelling;
h) indien de installatie buiten dienst is gesteld : de maatregelen die genomen zijn om het koelmiddel terug te winnen en te verwijderen;
i) de voor- en achternaam en, indien van toepassing, het erkenningsnummer van de persoon die werkzaamheden en waarnemingen heeft verricht als genoemd onder a) tot en met h) en, indien van toepassing, de naam en het erkenningsnummer van de onderneming waarbij de persoon in dienst is;
j) indien van toepassing, een attest dat is afgegeven door de onder i) bedoelde persoon met betrekking tot de door hem verrichte handelingen.
3° om controle over de toegevoegde en afgetapte koel­middelen mogelijk te maken, moet de exploitant de volgende documenten ter beschikking van de toezicht­houdende ambtenaar houden:
a) de facturen met betrekking tot de aangekochte hoeveelheden koelmiddelen;
```

### flemish-vlarem-ii-1995 p-f660237f78ba9688a5e91eb8 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
b) het in sub 2° bedoelde logboek.
BIJLAGE 5.16.8. (vanaf 2026-01-01)
Bijlage 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°
De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:
1° een controle van de documentatie;
2° een visuele inspectie van het systeem;
3° een beoordeling van het correcte gebruik;
4° een controle van een aantal werkingsparameters van het systeem.
De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap.
```

### flemish-vlarem-ii-1995 p-fd93079f4308aeb744242792 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 4.10.1.5. (vanaf 2026-07-20)
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

```

### brussels-planning-code-cobat-2004 p-6dd4f68b464701299c775730 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 125.[1 Wanneer het college van burgemeester en schepenen de bevoegde overheid is voor het afleveren van de vergunning, wordt de aanvraag :
- ofwel ingediend in het gemeentehuis, waar hiervoor onmiddellijk een indieningsbewijs wordt afgeleverd;
- ofwel bij aangetekende brief gericht aan het college van burgemeester en schepenen.
Vooraleer de gemeente een ontvangstbewijs voor de vergunningsaanvraag aflevert, controleert zij :
- of de vraag uit hoofde van dit Wetboek onderworpen is aan een effectenbeoordeling;
- indien dit niet het geval is, en overeenkomstig de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt zij de aanvrager om de vereiste passende beoordeling uit te voeren. Zij kan in dit verband het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag, zendt de gemeente aan de aanvrager bij een aangetekende brief een ontvangstbewijs indien het dossier volledig is. Is dit niet het geval, deelt zij hem op dezelfde wijze mede dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemeente geeft het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen bezorgd heeft, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de leden 3 en volgende van dit artikel opnieuw van toepassing.
Een kopie van de brief die de gemeente in toepassing van het vierde lid aan de aanvrager zendt, wordt gelijktijdig verzonden naar de gemachtigde ambtenaar.]1
----------
(1)<ORD 2017-11-30/19, art. 105, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-8e907d820578e7b925178f6c (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 126.[1 � 1. Gelijktijdig met de verzending van het ontvangstbewijs van het volledige dossier, richt het college van burgemeester en schepenen tot de besturen of instellingen van wie het advies vereist is volgens het Wetboek of zijn toepasselijke besluiten, een adviesaanvraag met als bijlage een afschrift van het volledige aanvraagdossier.
� 2. Onder voorbehoud van � 4, moeten de volgende besturen en instanties worden geraadpleegd in de volgende hypothesen :
1� de Dienst Brandbestrijding en Dringende Medische Hulp, in alle gevallen;
2� het Brussels Instituut voor Milieubeheer wanneer de aanvraag :
a) betrekking heeft op een goed in de nabijheid van een gebied waarin vestigingen kunnen komen die een zwaar risico inhouden voor de personen, goederen of het milieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of in de nabijheid van een dergelijke vestiging, of ook nog betrekking heeft op een dergelijke vestiging;
b) werd onderworpen aan een passende beoordeling van haar effecten overeenkomstig de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
� 3. Onder voorbehoud van het tweede lid wordt, indien het bestuur of de geraadpleegde instelling het gevraagde advies niet binnen dertig dagen na ontvangst van de adviesaanvraag overzendt aan het college van burgemeester en schepenen, de procedure voortgezet zonder dat nog rekening moet worden gehouden met een advies dat buiten die termijn wordt overgezonden.
In afwijking van het eerste lid, kan de vergunning niet worden afgegeven zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verstuurd binnen de toepasbare termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag verlengd met het aantal dagen vertraging dat de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van haar advies.
� 4. Nadat ze het advies van de betrokken besturen en instellingen heeft ingewonnen, kan de Regering de lijst vaststellen van de handelingen en werken die, wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het in toepassing van dit artikel vereiste advies van besturen of instellingen.
� 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.
� 6. Wanneer de aanvraag wordt voorgelegd aan het advies van de overlegcommissie, verstuurt het college van burgemeester en schepenen aan de instellingen vertegenwoordigd in de overlegcommissie, gelijktijdig met het ontvangstbewijs van het volledige dossier, een afschrift van het aanvraagdossier.
� 7. Wanneer het advies van de overlegcommissie unaniem gunstig is, en gegeven in aanwezigheid van een afgevaardigde van het bestuur belast met stedenbouw, stemt de overlegcommissie in haar advies in voorkomend geval in met de afwijkingen bedoeld in � 11.
Het college van burgemeester en schepenen levert vervolgens de vergunning af op basis van het eensluidend advies van de overlegcommissie. De vergunning neemt de beschikking van het advies van de overlegcommissie over.
� 8. Wanneer het advies van de overlegcommissie unaniem ongunstig is, en gegeven in aanwezigheid van een afgevaardigde van het bestuur belast met stedenbouw, weigert het college van burgemeester en schepenen de vergunning. De weigeringsbeslissing neemt de beschikking van het advies van de overlegcommissie over.
� 9. Onder voorbehoud van � 4, wanneer er voor het grondgebied waar het goed is gelegen geen geldig bijzonder bestemmingsplan of geen niet-vervallen verkavelingsvergunning bestaat, wordt de aanvraag onderworpen aan het advies van de gemachtigde ambtenaar.
De gemeente maakt aan de gemachtigde ambtenaar, per aangetekende brief of per drager, alle documenten over die zijn aangeduid door de Regering en brengt de aanvrager van deze overdracht op de hoogte binnen de volgende termijn :
- wanneer de aanvraag niet is onderworpen aan de speciale regelen van openbaarmaking : tegelijk met de verzending van het ontvangstbewijs van het volledige dossier;
```

### brussels-planning-code-cobat-2004 p-5a66bcf47dd4333ca4a8ed9a (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
- wanneer de aanvraag is onderworpen aan de speciale regelen van openbaarmaking : binnen de tien dagen na het advies van de overlegcommissie of binnen de tien dagen na het verstrijken van de termijn waarbinnen de overlegcommissie haar advies moet uitbrengen of, wanneer dit advies niet vereist is, binnen de tien dagen na de afsluiting van het openbaar onderzoek.
De termijn waarbinnen de gemachtigde ambtenaar zijn advies moet overmaken aan het college van burgemeester en schepenen, bedraagt vijfenveertig dagen vanaf de ontvangst van de in het voorgaande lid bedoelde documenten. Bij ontstentenis wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht in aanmerking moet worden genomen. Indien het advies van de gemachtigde ambtenaar wordt betekend binnen deze termijn, kan het college van burgemeester en schepenen de vergunning enkel afleveren met het eensluidende advies van de gemachtigde ambtenaar, daar de vergunning het beschikkende gedeelte moet omvatten van het advies van de gemachtigde ambtenaar.
In afwijking van het voorgaande lid, wanneer de aanvraag is onderworpen aan het advies van de overlegcommissie en als deze een gunstig advies heeft uitgebracht dat echter niet voldoet aan de vereisten van � 7, wordt de gemachtigde ambtenaar geacht om gunstig te staan tegenover de aanvraag indien hij, binnen acht dagen na de ontvangst van de in het tweede lid bedoelde documenten, het college van burgemeester en schepenen niet zijn beslissing heeft gestuurd om zijn met redenen omklede advies uit te brengen binnen de in het voorgaande lid gestelde termijn.
� 10. Wanneer de overlegcommissie niet instemt met de afwijkingen, bedoeld in � 11, worden ze toegestaan door de gemachtigde ambtenaar.
De gemachtigde ambtenaar spreekt zich uit over de afwijkingen onder dezelfde voorwaarden en binnen dezelfde termijn als deze bedoeld in � 9. Indien geen beslissing wordt genomen binnen de gestelde termijn, worden de afwijkingen als geweigerd beschouwd.
� 11. In toepassing van de �� 7 en 10 kan worden afgeweken mits uitdrukkelijke motivering :
1� van de voorschriften van een bijzonder bestemmingsplan of een verkavelingsvergunning voor zover deze afwijkingen geen afbreuk doen aan de wezenlijke gegevens van het plan of van de vergunning, waaronder de bestemmingen, en de vergunningsaanvraag voorafgaandelijk aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking werd onderworpen.
Een afwijking met betrekking tot de plaatsing of de omvang van de bouwwerken in een gebied kan een afwijking van de bestemming van een aangrenzend gebied met zich meebrengen, in zoverre zij de wezenlijke kenmerken van het aangrenzend gebied niet in gevaar brengt.
2� van de voorschriften van de stedenbouwkundige verordeningen, de bouwverordeningen of de verordeningen betreffende de achteruitbouwstroken voor zover, wanneer de afwijking betrekking heeft op de omvang, de plaatsing en de esthetische aard van de bouwwerken, de vergunningsaanvraag voorafgaandelijk onderworpen werd aan de speciale regelen van openbaarmaking, bedoeld in artikel 188/7.
3� [3 de reglementaire voorschriften van het Gewestelijk mobiliteitsplan, op voorwaarde dat deze afwijking door Brussel Mobiliteit is goedgekeurd.]3]1
----------
(1)<ORD 2017-11-30/19, art. 106, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 23, 027; Inwerkingtreding : 01-01-2020>
(3)<ORD 2023-10-13/20, art. 36, 030; Inwerkingtreding : 24-12-2023>
```

### brussels-planning-code-cobat-2004 p-055b33bd8ce6ffc0df4cf4c8 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1� moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2� is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3� [1 elk van de in artikel 177, � 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4� de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5� de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van ��n effectenverslag of van ��n voorbereidende nota op de effectenstudie, [1 ...]1 en ��n effectenstudie]1;
6� de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7� [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8� [1 ...]1
[1 9� wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10� de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2�, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a51994d0af8062373c35767f (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 177.[1 � 1. Op hetzelfde moment dat het bewijs van ontvangst van het volledige dossier wordt verzonden, stuurt de gemachtigde ambtenaar een adviesaanvraag naar de besturen en de instellingen waarvan het advies vereist is met toepassing van het Wetboek of de toepassingsbesluiten ervan en hij voegt er een kopie van het aanvraagdossier bij.
� 2. Onder voorbehoud van � 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :
1� de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;
2� de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;
3� Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;
4� het Brussels Instituut voor Milieubeheer, indien de aanvraag :
a) betrekking heeft op een onroerend goed dat gelegen is in een gebied waar inrichtingen gevestigd kunnen worden die een hoog risico vormen voor personen, goederen of het leefmilieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of nabij een dergelijke inrichting, of betrekking heeft op een dergelijke inrichting;
b) werd onderworpen aan een passende beoordeling van de effecten ervan in overeenstemming met de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
5� het college van burgemeester en schepenen. In afwijking van � 1, als de aanvraag is onderworpen aan een openbaar onderzoek, brengt het college van burgemeester en schepenen op eigen initiatief zijn advies uit na de afsluiting van dit onderzoek.
Indien de aanvraag aan een effectenstudie onderworpen werd en het project werd gewijzigd om rekening te houden met de aanbevelingen van deze studie, dan vraagt de gemachtigde ambtenaar een nieuw advies aan de besturen en de instellingen die voor de oorspronkelijke aanvraag werden geraadpleegd.
� 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in � 2, 5�, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen.
In afwijking van het eerste lid :
a) kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;
b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen.
� 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies.
� 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.]1
----------
```

### brussels-planning-code-cobat-2004 p-d4763ce615c6465e17ca8d00 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004 p-924759a41fc0c37660bf7eab (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-2d53381212edcff5113b3b4d (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, � 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, � 11, 177, � 2, 207 � 3 en 237 � 1, wordt de aanvraag, voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-db949777b8ed824b76538354 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, � 1, 1�, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004 p-1eb7a260d242e6b55bb152d8 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1� of 2�, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-854df7ed0e3b3575aea4aa98 (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/19. [1 � 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3� die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1� en 2� ;
4� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, � 1, 3�, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1�.
� 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in � 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
� 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovolta�sche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-45e60a4412e27931ff99b63a (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e89b27fae240e9dcd9310bea (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/2.[1 � 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1� wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2� wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3� wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4� wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5� wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6� wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
� 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
� 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-12a635bc01d1ed120578f764 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

