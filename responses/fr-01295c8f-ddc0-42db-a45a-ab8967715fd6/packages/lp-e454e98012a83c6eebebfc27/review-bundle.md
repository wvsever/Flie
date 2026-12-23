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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-0280b608-381a-44f9-8263-d3f05e75555b

- inputSha256: `806091edfecb2bba5a1ffb947fb7fd6b126eb72262778dcb6c359ebd1e8b74c3`
- dependencyDigests: `{"lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2": "971805392c567738f5346e8ebe9a29963ece1072edb0b5d7e09675fc75af6b7f", "lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-089d7b1326d2ff40f020560e (context), flemish-energy-decree-2010/p-7a28159d7f5ec9f353505bab (cited), flemish-energy-decree-2010/p-21aeef9c97b6f61d83299a37 (cited), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-56cfa8ec98c47f0dfb4fad45 (cited), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-f087d6bd40bd71aa217d0238 (cited), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (cited), flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (cited), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-b76fa99e78471b917dca2bc6 (context), flemish-energy-decree-2010/p-548d7329321eae42005479e3 (cited), flemish-energy-decree-2010/p-267cfe19026e420b3d68ba70 (context), flemish-energy-decree-2009/p-2e2b6ba21ddeef2df7a124d2 (context), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0280b608-381a-44f9-8263-d3f05e75555b","kind":"threshold","title":"Energiebesluit art. 9.1.11, § 2/1, last two paragraphs (version from 6 February 2023): by way of derogation, new EPN units of public organisations meet a separate E-level table by function and start date (1 January 2017, 2018, 2019 and 2022), for example office 50 throughout, technical rooms 50/45/45/35; the E-level to be reached is rounded up to the unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid voldoen de nieuw op te richten EPN-eenheden van publieke organisaties, aan de eisen die opgenomen zijn in de volgende tabel, afhankelijk van de functie en de datum waarop de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"Eeis, fct 1/1/2017 1/1/2018 1/1/2019 1/1/2022"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-21aeef9c97b6f61d83299a37","versionId":"1465049","versionStart":"2023-02-06","quote":"Kantoor 50 50 50 50\nBijeenkomst hoge bezetting 80 65 65 65\nBijeenkomst cafetaria/refter 70 60 60 55\nKeuken 70 55 55 55\nTechnische ruimten 50 45 45 35\nGemeenschappelijk 50 50 50 50"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-f087d6bd40bd71aa217d0238","versionId":"1547365","versionStart":"2026-08-13","quote":"104°/1 publieke organisatie:\na) de federale overheid, inclusief de parastatalen;\nb) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;\nc) de provinciale overheden;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-56cfa8ec98c47f0dfb4fad45","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 3/1. In afwijking van paragraaf 2/1 gelden voor een nieuw op te richten EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, geen eisen op het vlak van het E-peil als ze aan elk van de volgende voorwaarden voldoet :\n1° ze heeft een beschermd volume dat kleiner is dan 800 m3;\n2° ze maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;\n3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e12","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf."},{"id":"e16","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-21aeef9c97b6f61d83299a37","versionId":"1465049","versionStart":"2023-02-06","quote":"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:\n1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;\n2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;\n3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-548d7329321eae42005479e3","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een EPN-eenheid een beschermd volume heeft dat niet groter is dan 800 m3 en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor die EPN-eenheid op zich geen apart E-peil bepaald te worden. In dat geval wordt die EPN-eenheid als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e30","sourceId":"flemish-energy-decree-2009","passageId":"p-1127c4881fdb0f307cc248d5","versionId":"1547365","versionStart":"2026-08-13","quote":"d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;\ne) de intergemeentelijke samenwerkingsverbanden;\nf) de politiezones;\ng) de hulpverleningszones;\nh) de overheidsbedrijven;\ni) de onderwijsinstellingen;\nj) de welzijnsvoorzieningen;\nk) de gezondheidsvoorzieningen;\nl) de polders en wateringen;\nm) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat\nwerd gesloten tussen:\n1) de federale overheid en een of meer gewesten of gemeenschappen;\n2) meerdere gewesten of gemeenschappen onderling;"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."}],"actor":{"text":"The provision is impersonal: its object is the E-level of a new EPN unit of a public organisation. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2"]},"action":{"text":"Build the new EPN unit of the public organisation so that its E-level meets the requirement of the separate table for its function and start date.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, do sport, are cared for, shop, spend their leisure time and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential building on a farm (fifth paragraph); a building for which it is not yet known at the notification or permit application whether it will be conditioned after it is taken into use is also considered conditioned (sixth paragraph).","evidenceIds":["e5","e6","e32","e33"]},{"text":"An EPN unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a non-residential use, excluding industrial buildings (art. 1.1.1, § 2, 40/1°).","evidenceIds":["e7"]},{"text":"The unit is one of a public organisation (Energy Decree art. 1.1.3, 104°/1): (a) the federal government including parastatals; (b) the Flemish government including its agencies; (c) the provincial authorities; (d) the municipal authorities including the public centres for social welfare (OCMW), autonomous municipal companies, externally autonomised agencies and social-welfare associations and companies; (e) intermunicipal partnerships; (f) police zones; (g) emergency-services zones; (h) public enterprises; (i) educational institutions; (j) welfare facilities; (k) health-care facilities; (l) polders and wateringen; (m) legal persons set up under a cooperation agreement between the federal government and one or more regions or communities, or between several regions or communities.","evidenceIds":["e1","e8","e30"]}],"exceptions":[{"text":"No E-level requirement applies where all three conditions of § 3/1 are met: protected volume under 800 m3, part of an industrial or a non-residential farm building, and all EPN units together at most 40% of the total protected volume.","evidenceIds":["e9"]},{"text":"An EPN unit with a protected volume of at most 800 m3 that is part of a residential building needs no separate E-level: it is then treated as part of the residential building and a joint E-level may be determined under art. 9.1.8 (art. 9.1.9, § 2, second paragraph).","evidenceIds":["e27"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e10","e11","e12"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e13"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2, nor to EPN units under 50 m² in an industrial building in which no energy is used to reach a specific indoor temperature or in a non-residential farm building (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e14","e15","e16","e12"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Extension by more than 800 m3 of protected volume or by one or more dwelling units: the E-level is calculated only for the added part (§ 6, first paragraph).","evidenceIds":["e31"]}],"timing":[{"text":"The applicable column follows from the date of the notification or permit application: from 1 January 2017, 2018, 2019 or 2022.","evidenceIds":["e1","e3"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e22","e23"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e24"]}],"quantities":[{"text":"Requirement per function, in the order from 1/1/2017, 1/1/2018, 1/1/2019, 1/1/2022: Kantoor (office) 50/50/50/50; Bijeenkomst hoge bezetting (assembly, high occupancy) 80/65/65/65; Bijeenkomst cafetaria/refter (assembly, cafeteria/refectory) 70/60/60/55; Keuken (kitchen) 70/55/55/55; Technische ruimten (technical rooms) 50/45/45/35; Gemeenschappelijk (common) 50/50/50/50.","evidenceIds":["e3","e4"]},{"text":"The E-level to be reached is rounded up to the unit.","evidenceIds":["e25"]},{"text":"Tightening (§ 4), rounded up to the unit: for files from 1 January 2017, 10% if the renewable-energy obligations of arts. 9.1.12/2 and 9.1.12/3 are not met (third paragraph); for files from 1 January 2023, 15% if the conditions of arts. 9.1.12/2 and 9.1.12/3 are not met, 15% if the 45°C obligation of art. 9.1.12/4, second paragraph is not met, 30% if both fail.","evidenceIds":["e28","e26","e29"]}],"limitations":["Every column was checked against the HTML table in the archived Codex JSON (five cells in each of the 6 function rows); the flattened passage text has the same values in the same order.","The table lists six functions only. Which value applies to other functions of a public organisation (for example education, sport or health care) is not stated; reading the general table as applying to them is plausible but unconfirmed, as is the use of the weighting formula of the second paragraph for public units with several functional parts.","The article does not define the functions of the table or \"functioneel deel\"; the allocation of rooms to functions was not found in the archived articles and is unknown here. The archived Codex item for Annex VI holds only a link to the Gazette and the text of later amendments; the calculation method for EPN units itself is not archived, was not read and is unknown here.","Whether the building must be owned, commissioned or used by the public organisation (\"van publieke organisaties\") is not specified in the paragraph and is unknown.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","How the 10% tightening combines with the 15% and 30% rules for files from 1 January 2023 is not settled by the text and is unknown. That art. 9.1.9, § 2, second paragraph and § 6 also reach units of public organisations follows from their general wording; no article read excludes such units.","LR5 improvement 2026-12-23: added the joint E-level rule for small EPN units in a residential building (art. 9.1.9, § 2), the 10% tightening for files from 1 January 2017 (§ 4, third paragraph), the extension rule (§ 6), the full definition of public organisation and the fifth and sixth paragraphs of art. 9.1.1.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."},{"type":"EXCEPTION_TO","target":"lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2","evidenceIds":["e1"],"note":"The paragraph derogates expressly from the first paragraph of § 2/1, stated in the target, for units of public organisations."}]}
```

## lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08

- inputSha256: `88673cf8e649a3dceea7eb265ed8bcd8821be3188fb7bafdff5178b65a68a601`
- dependencyDigests: `{"lk-773117be-ca88-4b57-ad4a-62d99e3176d3": "5d0c6b64425d6edb83851b9b5cc06852e5c1a9574a72bcc059fa830ef5ca8e72"}`
- passages: flemish-energy-decree-2010/p-2ddadf108deda7b2858a53bc (context), flemish-energy-decree-2010/p-8b53d2f7144bbcfe25bae337 (cited), flemish-energy-decree-2010/p-06bea0a8f66a814a1746ab89 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (cited), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2010/p-9fad2bcd2557c23363bdab83 (context), flemish-energy-decree-2010/p-78f15f2546ac59df51dfad05 (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (cited), flemish-energy-decree-2010/p-044a547907683760a9018bb8 (context), flemish-energy-decree-2010/p-a78b5c92fc2a8af3d3a43746 (context), flemish-energy-decree-2010/p-7b3b07ee10fd47e0df4cb899 (cited), flemish-energy-decree-2010/p-c62e28dd6bb17c1b256a90fc (cited), flemish-energy-decree-2010/p-9b1fc6fddc2aa0530e597afb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.3, § 1, third paragraph (version from 8 January 2026): the transferor of a residential building shows a valid EPC to a candidate buyer on simple request and hands it over at the transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-8b53d2f7144bbcfe25bae337","versionId":"1536411","versionStart":"2026-01-08","quote":"De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat residentiële gebouwen over aan diegene aan wie het residentiële gebouw wordt overgedragen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-f50004e7d9f57bc9a33c9785","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-78f15f2546ac59df51dfad05","versionId":"1536410","versionStart":"2026-01-08","quote":"§ 5. Het energieprestatiecertificaat residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat residentiële gebouwen komt te vervallen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-fa106950edd35e135b228501","versionId":"1483149","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-7b3b07ee10fd47e0df4cb899","versionId":"1536411","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3 hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat residentiële gebouwen beschikbaar te zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, § 1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar van een residentieel gebouw of residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid. De minister bepaalt welke delen van het energieprestatiecertificaat bij de bouw minstens gebruikt moeten worden om te voldoen aan deze verplichtingen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-c62e28dd6bb17c1b256a90fc","versionId":"1536412","versionStart":"2026-01-08","quote":"In afwijking van artikel 9.2.3, §1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een residentiële gebouweenheid die al over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat niet-residentiële gebouwen beschikt, dat slaat op de hele residentiële gebouweenheid, het energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, §1, tweede en derde lid, §2 en §3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid, op voorwaarde dat er zich op de eigen site minstens een eenheid met niet-residentiële bestemming bevindt. De minister bepaalt welke delen van het energieprestatiecertificaat kleine niet-residentiële gebouwen of niet-residentiële gebouwen minstens gebruikt moeten worden om te voldoen aan die verplichtingen."}],"actor":{"text":"The transferor of a residential building in full ownership; for the handover at the notarial transfer, the owner or the holder of a real right.","evidenceIds":["e1","e2"]},"action":{"text":"Shows a valid EPC for residential buildings to a candidate buyer who simply asks for it, and hands a valid EPC over to the person to whom the building is transferred.","evidenceIds":["e2"]},"conditions":[{"text":"The object is a residential building within the meaning of the order.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e7"]},{"text":"An owner with a valid certificate at construction (EPC bij de bouw) for the whole building may use it instead. Under a condition on the site, a valid EPC for (small) non-residential buildings may be used for a residential unit.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Showing: on simple request of a candidate counterparty. Handover: at the notarial transfer in full ownership.","evidenceIds":["e2"]},{"text":"The certificate is valid for ten years from the date it was drawn up. The remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes. From 1 January 2022 only certificates drawn up from 1 January 2019 count for this obligation.","evidenceIds":["e5","e6"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The transfer of real rights other than full ownership (art. 9.2.3/1) and letting (art. 9.2.4) are not covered. The statement in a private or authentic deed (§§ 2 and 3) is not in this record.","The definitions are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for these definitions.","Art. 9.2.5/0 lifts the obligation of the first paragraph of § 1 for certain family, declaratory and company transfers. It does not name the third paragraph, so its effect on showing and handing over is not settled here."],"relationships":[{"type":"DEPENDS_ON","target":"lk-773117be-ca88-4b57-ad4a-62d99e3176d3","evidenceIds":["e1"],"note":"The certificate shown and handed over is the one the transferor must have under the first paragraph."}]}
```

## lk-0518e1b2-6775-45ab-9074-a2addf7558c1

- inputSha256: `cfa1ec1577bb69a3c0fdf70a2ff59136eb6d8e5073afc9f96c0045ae3056c65a`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (context), flemish-energy-decree-2010/p-6dacdbcb13c083f40cd39c3c (cited), flemish-energy-decree-2010/p-22820a3f3b1e94d20399225b (cited), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-55c8933a5bc2911c750ed602 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (cited), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (cited), flemish-energy-decree-2010/p-ab2b0e34da3ebb44e6484acf (context), flemish-energy-decree-2010/p-057c0ef4ec012298d977a8dd (cited), flemish-energy-decree-2010/p-83c75f079f03716c34475963 (cited), flemish-energy-decree-2010/p-b76fa99e78471b917dca2bc6 (context), flemish-energy-decree-2010/p-548d7329321eae42005479e3 (cited), flemish-energy-decree-2010/p-267cfe19026e420b3d68ba70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0518e1b2-6775-45ab-9074-a2addf7558c1","kind":"threshold","title":"Energiebesluit art. 9.1.17, § 2/1, 1° (version from 20 July 2026): in a major energy renovation of an EPN (non-residential) unit in a file from 1 January 2017, the E-level is at most the table value for the function and year (for example from 2022 office 70, education 65, retail 60, accommodation 80), or, with several functional parts, the average of the function limits weighted by useful floor area","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6dacdbcb13c083f40cd39c3c","versionId":"1545995","versionStart":"2026-07-20","quote":"§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-6dacdbcb13c083f40cd39c3c","versionId":"1545995","versionStart":"2026-07-20","quote":"1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-22820a3f3b1e94d20399225b","versionId":"1545995","versionStart":"2026-07-20","quote":"Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf."},{"id":"e15","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-6dacdbcb13c083f40cd39c3c","versionId":"1545995","versionStart":"2026-07-20","quote":"Eeis, fct 2017 2018 2021 2022\nLogeerfunctie 130 110 85 80\nKantoor 90 90 90 70\nOnderwijs 90 90 90 65\nGezondheidszorg met verblijf 130 105 75 70\nGezondheidszorg zonder verblijf 130 110 90 75\nGezondheidszorg operatiezalen 105 80 60 60\nBijeenkomst hoge bezetting 130 100 75 75\nBijeenkomst lage bezetting 130 100 75 65\nBijeenkomst cafetaria/refter 120 100 75 65\nKeuken 120 95 70 70\nHandel 120 100 75 60\nSport: sporthal, sportzaal 115 85 60 60\nSport: fitness, dans 115 85 60 60"},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-22820a3f3b1e94d20399225b","versionId":"1545995","versionStart":"2026-07-20","quote":"Sport: sauna, zwembad 115 95 75 60\nTechnische ruimten 90 70 50 45\nGemeenschappelijk 90 90 90 60\nAndere 130 120 110 80\nOnbekend 130 110 90 80"},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-22820a3f3b1e94d20399225b","versionId":"1545995","versionStart":"2026-07-20","quote":"Eeis =\n∑\nAgross, fct f . Eeis, fcf f\nf\nAgross\nwaarin :\nEeis de E-peil eis voor de EPN-eenheid, (-);\nAgross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;\nEeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);\nAgross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².\nEr moet gesommeerd worden over alle functionele delen f van de EPN-eenheid."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-974534895b6a2ab570e698d5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;"},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-83c75f079f03716c34475963","versionId":"1545995","versionStart":"2026-07-20","quote":"Als niet voldaan wordt aan de verplichtingen, vermeld in het eerste lid, wordt voor EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, het E-peil, vermeld in paragraaf 1 en 2/1, verstrengd met 10 percent. Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-548d7329321eae42005479e3","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een EPN-eenheid een beschermd volume heeft dat niet groter is dan 800 m3 en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor die EPN-eenheid op zich geen apart E-peil bepaald te worden. In dat geval wordt die EPN-eenheid als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8."},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-ad17608588f98200dec12b48","versionId":"1545995","versionStart":"2026-07-20","quote":"§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9."},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-057c0ef4ec012298d977a8dd","versionId":"1545995","versionStart":"2026-07-20","quote":"§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."}],"actor":{"text":"The provision is impersonal: its object is the E-level of an EPN unit undergoing a major energy renovation. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Renovate the EPN unit so that its E-level does not exceed the table value for its function (one functional part) or the floor-area-weighted limit (several functional parts), in derogation from art. 9.1.15.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, do sport, are cared for, shop, spend their leisure time and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential building on a farm (fifth paragraph); a building for which it is not yet known at the notification or permit application whether it will be conditioned after it is taken into use is also considered conditioned (sixth paragraph).","evidenceIds":["e5","e6","e32","e33"]},{"text":"An EPN unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a non-residential use, excluding industrial buildings (art. 1.1.1, § 2, 40/1°).","evidenceIds":["e7"]},{"text":"A major energy renovation (ingrijpende energetische renovatie, art. 1.1.1, § 2, 50°): a change of use with a protected volume over 800 m3, or a renovation in which at least the generators for a specific indoor climate are fully replaced and at least 75% of the existing and new separating structures that enclose the protected volume and border the outside are insulated, unless it is dismantling, partial rebuilding or rebuilding.","evidenceIds":["e8"]},{"text":"Notified or applied for from 1 January 2017.","evidenceIds":["e1"]},{"text":"Where characteristics of existing constructions or installations needed to determine the E-level are not known or cannot be established, the calculation uses a default value determined under specifications of the minister (art. 9.1.17, § 4).","evidenceIds":["e31"]}],"exceptions":[{"text":"An EPN unit with a protected volume of at most 800 m3 that is part of a residential building needs no separate E-level: it is then treated as part of the residential building and a joint E-level may be determined under art. 9.1.8 (art. 9.1.9, § 2, second paragraph); art. 9.1.17, § 6 applies arts. 9.1.8 and 9.1.9 to the calculation in a major energy renovation.","evidenceIds":["e29","e30"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e9","e10","e11"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e12"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2, nor to EPN units under 50 m² in an industrial building in which no energy is used to reach a specific indoor temperature or in a non-residential farm building (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e13","e14","e15","e11"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1","e2"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e21","e22"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e23"]}],"quantities":[{"text":"Maximum E-level per function, in the order 2017/2018/2021/2022: Logeerfunctie (accommodation) 130/110/85/80; Kantoor (office) 90/90/90/70; Onderwijs (education) 90/90/90/65; Gezondheidszorg met verblijf (health care with stay) 130/105/75/70; Gezondheidszorg zonder verblijf (health care without stay) 130/110/90/75; Gezondheidszorg operatiezalen (health care, operating theatres) 105/80/60/60; Bijeenkomst hoge bezetting (assembly, high occupancy) 130/100/75/75; Bijeenkomst lage bezetting (assembly, low occupancy) 130/100/75/65; Bijeenkomst cafetaria/refter (assembly, cafeteria/refectory) 120/100/75/65; Keuken (kitchen) 120/95/70/70; Handel (retail) 120/100/75/60; Sport: sporthal, sportzaal (sports hall) 115/85/60/60; Sport: fitness, dans (fitness, dance) 115/85/60/60; Sport: sauna, zwembad (sauna, swimming pool) 115/95/75/60; Technische ruimten (technical rooms) 90/70/50/45; Gemeenschappelijk (common) 90/90/90/60; Andere (other) 130/120/110/80; Onbekend (unknown) 130/110/90/80.","evidenceIds":["e24","e25"]},{"text":"Several functional parts: the limit for the EPN unit is the sum over all functional parts of (useful floor area of the part × limit of its function), divided by the total useful floor area of the unit (Eeis = Σ Agross,fct f × Eeis,fct f / Agross; areas in m²). Useful floor area is the sum of the gross floor areas of all floor levels within the protected volume (art. 1.1.1, § 2, 11°).","evidenceIds":["e4","e26","e27"]},{"text":"The E-level is tightened by 10% and rounded up to the unit where the renewable-energy obligations of § 5 are not met, for files from 1 March 2017.","evidenceIds":["e28"]}],"limitations":["Every column was checked against the HTML table in the archived Codex JSON (five cells in each of the 18 function rows); the flattened passage text has the same values in the same order.","The table heads its columns only with years (2017, 2018, 2021, 2022). They are read as start years, so that 2018 covers files of 2018 to 2020 and 2022 covers files from 2022; the text does not say this expressly. ","The article does not define the functions of the table or \"functioneel deel\"; the allocation of rooms to functions was not found in the archived articles and is unknown here. The archived Codex item for Annex VI holds only a link to the Gazette and the text of later amendments; the calculation method for EPN units itself is not archived, was not read and is unknown here.","The formula legend refers to the table \"onderstaande\" (below), although the table stands above it. § 2/1 has no rounding rule of its own for a weighted limit; unlike § 2/1 of art. 9.1.11 it has no separate table for public organisations.","Art. 9.1.17 is archived only in its version from 20 July 2026. The decree of 29 May 2026 changes only § 6 of this article (its art. 35), so the wording quoted here does not come from that decree; earlier wordings were not read. The VEKA administrator-general may, on a reasoned request, also make art. 9.1.17 applicable to certain renovations that do not meet the definition (art. 9.1.15, stated in lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461).","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","The minister's specifications for default values (art. 9.1.17, § 4) were not read; the default values are unknown here.","LR5 improvement 2026-12-23: added the joint E-level rule for small EPN units in a residential building (art. 9.1.9, § 2, applied by art. 9.1.17, § 6), the default-value rule of art. 9.1.17, § 4 and the fifth and sixth paragraphs of art. 9.1.1.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e3"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-21aceebc-ee7c-41b2-8599-8c0e826dd155

- inputSha256: `ac357fc9a85e6e9e47591c0d2eab13b980c9bd6223b34a4b88e1344ca553c1d0`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-1c21b3189328d1713448b03a (context), flemish-energy-decree-2010/p-089d7b1326d2ff40f020560e (cited), flemish-energy-decree-2010/p-7a28159d7f5ec9f353505bab (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-30a6cc170e356ad6ff6ddf20 (context), flemish-energy-decree-2010/p-b76fa99e78471b917dca2bc6 (cited), flemish-energy-decree-2010/p-548d7329321eae42005479e3 (cited), flemish-energy-decree-2010/p-267cfe19026e420b3d68ba70 (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-21aeef9c97b6f61d83299a37 (context), flemish-energy-decree-2010/p-56cfa8ec98c47f0dfb4fad45 (cited), flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (cited), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21aceebc-ee7c-41b2-8599-8c0e826dd155","kind":"threshold","title":"Energiebesluit art. 9.1.11, § 2 (historical limits, read in the version from 6 February 2023): the E-level of a new office or school building is at most E100 (files before 2012), E70 (from 2012), E60 (from 2014) or E55 (from 2016), and E50 for a new office building of a public organisation from 2016; EPN units notified or applied for from 1 January 2017 have their own limits in § 2/1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 2. Het E-peil van nieuw op te richten kantoor- en schoolgebouwen bedraagt niet meer dan :\n1° E100, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2012;\n2° E70, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2012;\n3° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014;\n4° E55, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"§ 1. Het peil van primair energieverbruik van kantoor- en schoolgebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt voor 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-548d7329321eae42005479e3","versionId":"1308665","versionStart":"2017-03-01","quote":"§ 2 Het peil van primair energieverbruik van een EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 2/1 Het E-peil van nieuw op te richten EPN-eenheden, die bestaan uit slechts één functioneel deel, bedraagt niet meer dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid bedraagt het E-peil van nieuw op te richten kantoorgebouwen van publieke organisaties, niet meer dan E50, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2016."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e14","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-56cfa8ec98c47f0dfb4fad45","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :\n1° het heeft een beschermd volume dat kleiner is dan 800 m3\n2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;\n3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een kantoorgebouw een beschermd volume heeft dat niet groter is dan 800 m3; en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor het kantoorgedeelte op zich geen apart E-peil bepaald te worden. In dat geval wordt het kantoorgedeelte als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-b76fa99e78471b917dca2bc6","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een gebouw met een andere specifieke bestemming een beschermd volume heeft dat niet groter is dan 800 m3, en deel uitmaakt van een kantoor of een school, dan mag dat deel mee gerekend worden als onderdeel van het kantoorgebouw of de school en dan mag een gezamenlijk E-peil bepaald worden op de wijze, vermeld in het eerste lid."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd."},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw."}],"actor":{"text":"The provision is impersonal: its object is the E-level of a new office or school building. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2"]},"action":{"text":"Build the new office or school building so that its E-level does not exceed the limit that belongs to the notification or permit-application date.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first, fifth and sixth paragraphs): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification. A building in which people live, work, stay, do sport, are cared for, shop, spend their leisure time and so on is always considered climate-conditioned, unless it is an industrial building or a non-residential building on a farm (fifth paragraph); a building for which it is not yet known at the notification or permit application whether it will be conditioned after it is taken into use is also considered conditioned (sixth paragraph).","evidenceIds":["e3","e4","e30","e31"]},{"text":"A new office or school building. The E-level of office and school buildings notified or applied for before 1 January 2017 is calculated under Annex VI by art. 9.1.9, § 1; from that date the calculation and the limits are laid down per EPN unit (arts. 9.1.9, § 2 and 9.1.11, § 2/1).","evidenceIds":["e1","e5","e6","e7"]}],"exceptions":[{"text":"By way of derogation, a new office building of a public organisation has a limit of E50 for a notification or application for an urban planning permit from 1 January 2016 (§ 2, second paragraph); a public school building is not covered by that derogation.","evidenceIds":["e8"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e9","e10","e11"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e12"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2 (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e13","e14","e11"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"§ 3 lifts the E-level requirement for an office building that is smaller than 800 m3 in protected volume, is part of a building with another specific use or of an industrial building, and where all office parts together are at most 40% of the total protected volume of the office and industrial parts together, or of the office and other-specific-use parts together. The text derogates from \"paragraaf 1\", although office limits stand in § 2.","evidenceIds":["e20"]},{"text":"An office building with a protected volume of at most 800 m3 that is part of a residential building needs no separate E-level for the office part: that part is treated as part of the residential building and a joint E-level may be determined under art. 9.1.8 (art. 9.1.9, § 1, third paragraph).","evidenceIds":["e27"]},{"text":"A building with another specific use and a protected volume of at most 800 m3 that is part of an office or a school may be counted as part of that office building or school, and a joint E-level may then be determined for them (art. 9.1.9, § 1, fourth paragraph).","evidenceIds":["e28"]},{"text":"Extension by more than 800 m3 of protected volume or by one or more dwelling units: the E-level is calculated only for the added part (§ 6, first paragraph).","evidenceIds":["e29"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e21","e22"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e23"]}],"quantities":[{"text":"E100 (before 1 January 2012); E70 (from 1 January 2012); E60 (from 1 January 2014); E55 (from 1 January 2016).","evidenceIds":["e1"]},{"text":"E50 for new office buildings of public organisations (from 1 January 2016).","evidenceIds":["e8"]},{"text":"Tightening by 10% where the renewable-energy obligation of arts. 9.1.12/2 and 9.1.12/3 is not met, for new office and school buildings from 1 January 2014 (from 1 January 2013 for those of public organisations), rounded up to the unit (§ 4). The text refers to the E-level \"vermeld in paragraaf 1\", although office and school limits stand in § 2.","evidenceIds":["e24","e25","e26"]}],"limitations":["Historical limit: relevant to files notified or applied for before 1 January 2017 that are still open. § 2 states no end date; that § 2/1 takes over from 1 January 2017 follows from its own start date and from art. 9.1.9, not from an express repeal of § 2.","Only the text version from 6 February 2023 is archived; the wording in force at each older application date was not read. The archived Codex item for Annex VI holds only a link to the Gazette and the text of later amendments; the calculation method for EPN units itself is not archived, was not read and is unknown here.","'Publieke organisatie' is defined in Energy Decree art. 1.1.3, 104°/1 and not restated here. The § 3 exemption is lk-bd72e6f4-2c31-4d7b-b9f0-56a8e1c4d302. Exclusions quoted in the version from 20 July 2026 may have had another wording for files before 2017; that wording is not archived.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","LR5 improvement 2026-12-23: added the joint E-level rules of art. 9.1.9, § 1, third and fourth paragraphs, the extension rule of § 6 and the fifth and sixth paragraphs of art. 9.1.1; the 40% condition of § 3 now names the volume on which it is measured.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2

- inputSha256: `971805392c567738f5346e8ebe9a29963ece1072edb0b5d7e09675fc75af6b7f`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-1c21b3189328d1713448b03a (context), flemish-energy-decree-2010/p-089d7b1326d2ff40f020560e (cited), flemish-energy-decree-2010/p-7a28159d7f5ec9f353505bab (cited), flemish-energy-decree-2010/p-21aeef9c97b6f61d83299a37 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-56cfa8ec98c47f0dfb4fad45 (cited), flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (cited), flemish-energy-decree-2010/p-b76fa99e78471b917dca2bc6 (context), flemish-energy-decree-2010/p-548d7329321eae42005479e3 (cited), flemish-energy-decree-2010/p-267cfe19026e420b3d68ba70 (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (cited), flemish-energy-decree-2010/p-ab2b0e34da3ebb44e6484acf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2","kind":"threshold","title":"Energiebesluit art. 9.1.11, § 2/1, first and second paragraphs (version from 6 February 2023): for files from 1 January 2017 the E-level of a new EPN (non-residential) unit is at most the table value for its function and year (for example from 2022 office 50, education 55, retail 50, accommodation 70), or, with several functional parts, the average of the function limits weighted by useful floor area; units of public organisations have a derogating table","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 2/1 Het E-peil van nieuw op te richten EPN-eenheden, die bestaan uit slechts één functioneel deel, bedraagt niet meer dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid voldoen de nieuw op te richten EPN-eenheden van publieke organisaties, aan de eisen die opgenomen zijn in de volgende tabel, afhankelijk van de functie en de datum waarop de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt :"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-56cfa8ec98c47f0dfb4fad45","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 3/1. In afwijking van paragraaf 2/1 gelden voor een nieuw op te richten EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, geen eisen op het vlak van het E-peil als ze aan elk van de volgende voorwaarden voldoet :\n1° ze heeft een beschermd volume dat kleiner is dan 800 m3;\n2° ze maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;\n3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-548d7329321eae42005479e3","versionId":"1308665","versionStart":"2017-03-01","quote":"Als een EPN-eenheid een beschermd volume heeft dat niet groter is dan 800 m3 en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor die EPN-eenheid op zich geen apart E-peil bepaald te worden. In dat geval wordt die EPN-eenheid als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e12","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf."},{"id":"e16","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-089d7b1326d2ff40f020560e","versionId":"1465049","versionStart":"2023-02-06","quote":"Eeis, fct 2017 2018 2021 2022\nLogeerfunctie 80 70 70 70\nKantoor 55 55 50 50\nOnderwijs 55 55 55 55\nGezondheidszorg met verblijf 80 70 70 60\nGezondheidszorg zonder verblijf 80 65 65 65\nGezondheidszorg operatiezalen 60 50 50 50\nBijeenkomst hoge bezetting 80 65 65 65\nBijeenkomst lage bezetting 80 65 65 55\nBijeenkomst cafetaria/refter 70 60 60 55\nKeuken 70 55 55 55\nHandel 70 60 60 50\nSport: sporthal, sportzaal 65 50 50 50"},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"Sport: fitness, dans 65 40 40 40\nSport: sauna, zwembad 65 50 50 45\nTechnische ruimten 55 45 45 35\nGemeenschappelijk 55 55 50 50\nAndere 85 80 80 70\nOnbekend 85 80 80 80"},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-7a28159d7f5ec9f353505bab","versionId":"1465049","versionStart":"2023-02-06","quote":"Eeis =\n∑\nAgross, fct f . Eeis, fcf f\nf\nAgross\nwaarin :\nEeisde E-peil eis voor de EPN-eenheid, (-);\nAgross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;\nEels,fct f de E-peil eis voor het functioneel deel f, zoals in bovenstaande tabel weergegeven, (-);\nAgross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².\nEr moet gesommeerd worden over alle functionele delen f van de EPN-eenheid."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-974534895b6a2ab570e698d5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;"},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent."},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:\n1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;\n2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;\n3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-b86ba39bec7667f1b17f483d","versionId":"1465049","versionStart":"2023-02-06","quote":"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid."}],"actor":{"text":"The provision is impersonal: its object is the E-level of a new EPN unit. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Build the new EPN unit so that its E-level does not exceed the table value for its function (one functional part) or the floor-area-weighted limit (several functional parts).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first paragraph): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification.","evidenceIds":["e4","e5"]},{"text":"An EPN unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a non-residential use, excluding industrial buildings (art. 1.1.1, § 2, 40/1°).","evidenceIds":["e6"]},{"text":"Notified or applied for from 1 January 2017.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"New EPN units of public organisations follow, by way of derogation from the first paragraph, their own table for the functions it lists.","evidenceIds":["e7"]},{"text":"No E-level requirement applies to a new EPN unit that is smaller than 800 m3 in protected volume, is part of an industrial building or a non-residential farm building, and where all EPN units together are at most 40% of the total protected volume; all three conditions must be met (§ 3/1).","evidenceIds":["e8"]},{"text":"An EPN unit of at most 800 m3 in a residential building needs no separate E-level: it is then treated as part of the residential building and a joint E-level may be determined under art. 9.1.8 (art. 9.1.9, § 2, second paragraph).","evidenceIds":["e9"]},{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e10","e11","e12"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e13"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2, nor to EPN units under 50 m² in an industrial building in which no energy is used to reach a specific indoor temperature or in a non-residential farm building (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e14","e15","e16","e12"]},{"text":"No exemption under art. 9.1.27, § 1 for technical, functional or economic reasons is possible from an E-level requirement for new buildings or major energy renovations (second paragraph). On application to VEKA before the works start and within nine months after the permit or notification (art. 9.1.30, § 2), buildings for worship may be exempted from EPB requirements (art. 9.1.26) and a derogation may be asked for certain building parts (art. 9.1.28, § 1); whether the latter can affect an E-level limit is not stated.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Extension by more than 800 m3 of protected volume or one or more dwelling units: the E-level is calculated only for the added part (§ 6, first paragraph).","evidenceIds":["e22"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1","e2"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e23","e24"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e25"]}],"quantities":[{"text":"Maximum E-level per function, in the order 2017/2018/2021/2022: Logeerfunctie (accommodation) 80/70/70/70; Kantoor (office) 55/55/50/50; Onderwijs (education) 55/55/55/55; Gezondheidszorg met verblijf (health care with stay) 80/70/70/60; Gezondheidszorg zonder verblijf (health care without stay) 80/65/65/65; Gezondheidszorg operatiezalen (health care, operating theatres) 60/50/50/50; Bijeenkomst hoge bezetting (assembly, high occupancy) 80/65/65/65; Bijeenkomst lage bezetting (assembly, low occupancy) 80/65/65/55; Bijeenkomst cafetaria/refter (assembly, cafeteria/refectory) 70/60/60/55; Keuken (kitchen) 70/55/55/55; Handel (retail) 70/60/60/50; Sport: sporthal, sportzaal (sports hall) 65/50/50/50; Sport: fitness, dans (fitness, dance) 65/40/40/40; Sport: sauna, zwembad (sauna, swimming pool) 65/50/50/45; Technische ruimten (technical rooms) 55/45/45/35; Gemeenschappelijk (common) 55/55/50/50; Andere (other) 85/80/80/70; Onbekend (unknown) 85/80/80/80.","evidenceIds":["e26","e27"]},{"text":"Several functional parts: the limit for the EPN unit is the sum over all functional parts of (useful floor area of the part × limit of its function), divided by the total useful floor area of the unit (Eeis = Σ Agross,fct f × Eeis,fct f / Agross; areas in m²). Useful floor area is the sum of the gross floor areas of all floor levels within the protected volume (art. 1.1.1, § 2, 11°).","evidenceIds":["e2","e28","e29"]},{"text":"Tightening (§ 4), rounded up to the unit: for files from 1 January 2017, 10% if the renewable-energy obligations of arts. 9.1.12/2 and 9.1.12/3 are not met; for files from 1 January 2023, 15% if those conditions are not met, 15% if the 45°C obligation of art. 9.1.12/4, second paragraph is not met, 30% if both fail.","evidenceIds":["e30","e31","e32"]}],"limitations":["Every column was checked against the HTML table in the archived Codex JSON (five cells in each of the 18 function rows); the flattened passage text has the same values in the same order.","The table heads its columns only with years (2017, 2018, 2021, 2022). They are read as start years, so that 2018 covers files of 2018 to 2020 and 2022 covers files from 2022; the text does not say this expressly; the parallel table for public organisations does use full start dates. ","The article does not define the functions of the table or \"functioneel deel\"; the allocation of rooms to functions was not found in the archived articles and is unknown here. The archived Codex item for Annex VI holds only a link to the Gazette and the text of later amendments; the calculation method for EPN units itself is not archived, was not read and is unknown here.","The last sentence of § 2/1 (\"Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid\") stands after the table for public organisations; whether it also rounds a weighted limit under the second paragraph is not stated and is unknown. The formula legend prints the symbol of the function limit inconsistently (\"Eels,fct f\", \"Eeis, fcf f\").","Related records: tightening from 2023 lk-b86ba39b-ec76-47f1-a17f-483dc3d4e5f6; renewable share lk-423535d3-5efd-4618-af7b-01ccc3d4e5f6; office exemption of § 3 lk-bd72e6f4-2c31-4d7b-b9f0-56a8e1c4d302. How the 10% rule combines with the 15% and 30% rules for files from 2023 is not stated. Major energy renovation follows art. 9.1.17, § 2/1.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e3"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-408360ec-33dc-4ca9-8f79-21bea130a36a

- inputSha256: `544e12714a8c156e629ffd7aa02b3c31cc4578b4896fc96ea252990e19234889`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-3f25c0c310ea490484d1ec0e (cited), flemish-vlarebo-2007/p-85afec1b9c7133d09bfdbd11 (context), flemish-vlarebo-2007/p-4f7cc932ed30d95d38a4bd51 (context), flemish-vlarebo-2007/p-d37e6331c3be775f7b67dab2 (cited), flemish-vlarebo-2007/p-57d6aa2d8ec269ac464ec189 (cited), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (cited), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-408360ec-33dc-4ca9-8f79-21bea130a36a","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 29.5.7, degreasing of metals or metal objects with organic solvents, categories O and B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f25c0c310ea490484d1ec0e","versionId":"1356683","versionStart":"2019-04-01","quote":"Metalen of voorwerpen uit metaal (bewerking of behandeling van)"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"29.5.7."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"Ontvetten van metalen of voorwerpen van metaal door middel van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"gehalogeneerde oplosmiddelen of oplosmiddelen met een ontvlammingspunt tot en met 55° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 1.000 l, wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d37e6331c3be775f7b67dab2","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"10 l tot en met 300 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-57d6aa2d8ec269ac464ec189","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 1.000 l tot en met 5.000 l wanneer de inrichting volledig is gelegen in een industriegebied"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"meer dan 5.000 l"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-4c26cbbf4b8071721c8ef43e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e31","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 29.5.7. The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e18"]},"action":{"text":"The archived table lists category O for the small volumes of 1° and category B for the larger volumes of 1° and 2°.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e18","e25","e26"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e21","e22","e23","e24"]},{"text":"The row is part of rubric 29.5, working or treatment of metals or metal objects.","evidenceIds":["e1"]},{"text":"The volume is the total capacity of the treatment and rinsing baths or, if no such baths are used, of the vessels that collect the chemicals used.","evidenceIds":["e4","e13"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e27","e28","e29","e30","e31"]}],"timing":[{"text":"Annex I legend: category O: exploratory soil investigation at transfer, closure and bankruptcy; category B: exploratory soil investigation at transfer, closure and bankruptcy and every ten years.","evidenceIds":["e19","e20"]}],"quantities":[{"text":"1°, halogenated solvents or solvents with a flash point up to and including 55 °C, 10 to 1,000 litres entirely in an industrial area, or 10 to 300 litres wholly or partly elsewhere: category O.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"1°, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e4","e9","e10","e11","e12"]},{"text":"2°, other organic solvents, more than 1,000 to 5,000 litres entirely in an industrial area, more than 300 to 5,000 litres wholly or partly elsewhere, or more than 5,000 litres anywhere: category B.","evidenceIds":["e13","e14","e15","e16","e12","e17"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 631 to 641).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","For other organic solvents (2°) the archived table lists no band a), so smaller volumes are not classified by this row.","Degreasing without organic solvents is not covered by this row. Whether an installation also falls under rubric 29.5.5 was not settled.","The same row appears in another archived version of the annex for rubric 29 (from 1 April 2019)."]}
```

## lk-9171b990-599f-4633-b210-92e067e9ce47

- inputSha256: `2a09356acb420f376b6062c9cbfbcb04e580fcb8c470e72daa551100e4a4d70d`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-3d3e56c52256521450770ea3 (context), flemish-vlarebo-2007/p-211a0a16ab69d9fd54fad1d6 (cited), flemish-vlarebo-2007/p-adb0e26abd8d88e0c81e6d97 (cited), flemish-vlarebo-2007/p-81a5676c58d5407c79e14f09 (cited), flemish-vlarebo-2007/p-e24bb05df6e631048bfbff36 (context), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-eb92c516f96038dc542bba95 (context), flemish-vlarebo-2007/p-8f35e07cd7ab84c0668ecf47 (cited), flemish-vlarebo-2007/p-65f4a05bd43f104430b3bc88 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context), flemish-vlarebo-2007/p-83846491dcfa1a85922a79e5 (context), flemish-vlarebo-2007/p-9e6b09493e23b8341d52c803 (cited), flemish-vlarebo-2007/p-79c687e0533014595ecf2efc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9171b990-599f-4633-b210-92e067e9ce47","kind":"exception","title":"VLAREBO art. 197 (version from 1 April 2019): for the use of less than 250 m3 of soil materials that meet arts. 161, § 1 and 162 or arts. 168 and 169, the soil management report may be issued under the small-quantities procedure of arts. 198 and 199 instead of arts. 192 and 196","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-211a0a16ab69d9fd54fad1d6","versionId":"1356629","versionStart":"2019-04-01","quote":"In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-adb0e26abd8d88e0c81e6d97","versionId":"1356631","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-8f35e07cd7ab84c0668ecf47","versionId":"1356539","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-9e6b09493e23b8341d52c803","versionId":"1356555","versionStart":"2019-04-01","quote":"Met behoud van de toepassing van het eerste lid wordt de grondverzettoelating bij de procedure kleine hoeveelheden, vermeld in artikel 197 tot en met 199, uitgereikt op basis van een verklaring dat de bodemmaterialen op verschillende bestemmingen geleverd zullen worden."}],"actor":{"text":"Not named: art. 197 is passive ('kan ... de procedure, vermeld in artikel 198 en 199, gevolgd worden'). In the art. 198-199 procedure the works contractor (uitvoerder van de werken, art. 158, 10°) delivers the receipt declaration to the recognised soil management organisation, recognised intermediate storage site, recognised soil-cleaning centre or recognised dredging-spoil storage and treatment facility that issued the soil-moving permit (grondverzettoelating) (art. 198); the recognised soil management organisation, intermediate storage site, soil-cleaning centre or dredging-spoil facility issues the soil management report (art. 199); and the works contractor sends a copy of it to the initiator of the works.","evidenceIds":["e1","e2","e3","e4","e8"]},"action":{"text":"The soil management report may ('kan') be issued under the procedure of arts. 198 and 199 instead of arts. 192 and 196: on the basis of the receipt declaration and a list of different destinations, the recognised body issues the soil management report (art. 199). The option changes the procedure for issuing the report; it does not lift the soil management report where art. 173 requires one.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"The quantity of soil materials used is less than 250 m3 ('kleiner dan 250 m3').","evidenceIds":["e1"]},{"text":"A soil management report is required for the use (art. 173): none of the four exemptions of art. 173, first paragraph applies, or its second paragraph brings the technical report, the soil-moving permit and the soil management report back for points 1° and 2° because the materials come from a composite batch of small batches of different origin whose total volume is or was more than 250 m3. The exemptions are: (1°) less than 250 m3 excavated, dredged or cleared from non-suspect land, or from sorting and washing a harvest; (2°) less than 250 m3 excavated, dredged or cleared from suspect land and used within the cadastral work zone under its code of good practice; (3°) reuse within the zone for on-site use under its code of good practice; (4°) materials of a soil remediation project used under its conformity certificate.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The 250 m3 of art. 173, first paragraph, 1° and 2° is the volume excavated, dredged or cleared; the 250 m3 of art. 197 is the quantity used.","evidenceIds":["e1","e10","e11"]},{"text":"The soil materials meet either the conditions of art. 161, § 1 and art. 162 (use as soil) or the conditions of arts. 168 and 169 (structural soil use or use in a form-stable product).","evidenceIds":["e1"]},{"text":"Where the documents of art. 173 are required, compliance with art. 161, § 1 and with art. 168, §§ 1 to 3 is checked by means of a technical report (art. 161, § 4; art. 168, § 5).","evidenceIds":["e5","e6","e9"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e7"]},{"text":"In this procedure the soil-moving permit is issued on the basis of a declaration that the soil materials will be delivered to different destinations, without prejudice to the first paragraph of art. 182, § 2 (art. 182, § 2, second paragraph).","evidenceIds":["e15"]}],"quantities":[{"text":"Less than 250 m³.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Art. 197 stands in the sub-section 'Procedure voor kleine hoeveelheden' and derogates from the receipt-declaration procedures of arts. 192 and 196. No ACTIVE record states arts. 192 or 196, so no EXCEPTION_TO link is added. Arts. 161, 162, 168 and 169 are not restated here. Text read in the archived Codex Vlaanderen consolidation of VLAREBO: arts. 197, 198, 199, 192 and 196 in versions from 1 April 2019, open-ended; no later or future version of these articles is archived. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (ACTOR, MAJOR) and the GPT-6.2 and Opus reviews (COVERAGE, CONDITIONS, ACTOR, SCOPE), the invented actor 'Person using qualifying soil materials' was replaced by the passive reading of art. 197 with the art. 198-199 roles quoted (works contractor, issuing body, initiator); the strict volume bound and the alternative condition sets are now conditions; the technical-report check of arts. 161, § 4 and 168, § 5 and the art. 159 scope were added; the title names art. 197. The formal review no longer binds this digest and was set to null. Arts. 159, 161, 162, 168, 169, 182, 192, 196, 197, 198 and 199 re-read.","Arts. 161, § 4 and 168, § 5 do not themselves mention the exemptions of art. 173; how compliance is checked for exempt small volumes is not stated in the articles read and is unknown here.","LR5 improvement 2026-12-23 (second): following an Opus initial review (claude-20261223-rv17a), added the art. 173 condition that a soil management report is required, the difference between the two 250 m3 volumes and the art. 182, § 2 declaration of different destinations.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e9"],"note":"Art. 173, stated in the target, decides whether a soil management report is required at all; art. 197 only changes how it is issued."}]}
```

## lk-baccbdbd-5446-492c-923a-828d4096c1ec

- inputSha256: `fbac87131bc07ac5bb1aedcd8ca19f81a79ea465730ceda80d92357307e40713`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-4613ac0cc13557defaa4b94f (cited), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (cited), flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (context), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (cited), flemish-vlarebo-2007/p-4f0f61b35826dae2b9e41d6b (context), flemish-vlarebo-2007/p-10b8318dac3173ea2343bd56 (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-baccbdbd-5446-492c-923a-828d4096c1ec","kind":"obligation","title":"VLAREBO art. 180, second paragraph, 18° (version from 2 June 2025): for earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level, the technical report contains an assessment of the potential of the soil to be excavated as an alternative to a primary surface mineral","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bf45410f94ed1d44358ad3be","versionId":"1356548","versionStart":"2019-04-01","quote":"De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag bevat al de volgende gegevens :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"}],"actor":{"text":"The initiator of the works (initiatiefnemer), who bears the duty to have the technical report drawn up (art. 175; the duty can be taken over by the installations listed there). The report is drawn up under the direction of a soil remediation expert (bodemsaneringsdeskundige) on the basis of representative sampling and submitted under the standard procedure set by the minister on OVAM's proposal (art. 180, first paragraph).","evidenceIds":["e4","e5"]},"action":{"text":"Include in the technical report an assessment of the potential of the soil to be excavated to qualify as an alternative to a primary surface mineral. It is one of the items the technical report contains, beside the conditions for excavation (16°) and for use (17°); the text requires an assessment, not the use of the soil as a mineral substitute.","evidenceIds":["e6","e3","e1","e2"]},"conditions":[{"text":"Earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level ('meer dan 2500 m3 dieper dan 2 m-mv').","evidenceIds":["e3"]},{"text":"A technical report must be drawn up for the works (art. 173; not in one of its exemption cases), within the chapter scope of art. 159 (use as soil, structural soil use, form-stable product).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 2500 m3 excavated deeper than 2 m below ground level (m-mv).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Codex version 1526757. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO: art. 180 version 1526757 from 2 June 2025, open-ended (no later or future version archived); arts. 159, 173 and 175 versions from 1 April 2019. The amending act that gave art. 180 this wording and any transitional rule for item 18° are not archived and stay unknown. The standard procedure for drawing up a technical report and any OVAM guidance on the assessment were not read and are not law in this record. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following the GPT-6.2 reviews (COVERAGE, MAJOR) and the Opus reviews (ACTOR, EVIDENCE, SCOPE, MINOR), the actor is now the initiator of the works (art. 175) with the report drawn up under a soil remediation expert (art. 180, first paragraph); the operative opening words of the item list are quoted (e6) and the claims rest on item 18° (e3), with 16° and 17° kept only to show it is a separate item; the art. 173/159 technical-report scope and a DEPENDS_ON link to lk-3b97731e-7026-40a6-a1c5-6492fec690fe were added; kind changed from threshold to obligation; the title names art. 180, 18°. The formal review no longer binds this digest and was set to null. Arts. 159, 173, 175 and 180 re-read.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}]}
```

## lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45

- inputSha256: `6cf5da607fc8630746b5e8b562bbaa7be10f9e2940c9d61bf807947d60919f7b`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph: works contractor holds the client's declaration that no technical report is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken, art. 158, 10°).","evidenceIds":["e1","e3"]},"action":{"text":"Have available the declaration of the client (bouwheer) that no technical report needs to be drawn up.","evidenceIds":["e1"]},"conditions":[{"text":"Drawing up a technical report is not mandatory for the works (art. 173 exemptions).","evidenceIds":["e1","e5"]},{"text":"Literal reading only: art. 173/1, § 2 (vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes) by its words lifts only the report of the transport to the recognised soil management organisation; it does not mention this declaration, and nothing in art. 173/1 lifts the declaration duty for such transport.","evidenceIds":["e2","e1"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the duty to hold the client's declaration. Quotations re-checked against the archived text; the original keeps its text and history.","The vehicle-mass derogation of art. 173/1, § 2 (e2) only lifts the duty to report transport to the recognised soil management organisation; on its words it does not lift the duty to hold the declaration. The text sets no form, content, timing or retention period for the declaration; those stay unknown. Whether the duty applies when no soil materials leave the site is not stated (the sentence stands in the transport article); unknown. Flie must not treat the duty as established, or as lifted, for works in which no soil materials are transported.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (LOGIC, MINOR) and GPT-6.2 reviews chatgpt-20261220-1731-a7e4 (COVERAGE, MAJOR) and chatgpt-20261220-1725-6d3e (SCOPE, MAJOR), the second condition now states only the literal reading of art. 173/1, § 2 instead of a settled rule 'whatever the vehicle mass', and the limitation says that application to works without transport off site stays unknown in both directions. Art. 173/1 re-read in the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, second paragraph, second sentence (client declaration)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e5"],"note":"Whether a technical report is mandatory follows from art. 173, stated in that record."}]}
```

## lk-f4973d45-4205-449f-89b7-24f68ba81717

- inputSha256: `67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4973d45-4205-449f-89b7-24f68ba81717","kind":"definition","title":"Default EPB declaration responsibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."}],"actor":{"text":"Holder of the environmental permit for urban planning acts or person subject to notification.","evidenceIds":["e1"]},"action":{"text":"Is the default EPB declarant.","evidenceIds":["e1"]},"conditions":[{"text":"EPB requirements apply under article 11.1.1 §1.","evidenceIds":["e1"]}],"limitations":["Article 11.1.9 §1; transfer conditions in same paragraph and promoter-builder exception in §2 must be evaluated separately.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-089d7b1326d2ff40f020560e (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2. Het E-peil van nieuw op te richten kantoor- en schoolgebouwen bedraagt niet meer dan :
1° E100, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2012;
2° E70, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2012;
3° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014;
4° E55, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016.
In afwijking van het eerste lid bedraagt het E-peil van nieuw op te richten kantoorgebouwen van publieke organisaties, niet meer dan E50, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2016.
§ 2/1 Het E-peil van nieuw op te richten EPN-eenheden, die bestaan uit slechts één functioneel deel, bedraagt niet meer dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 80 70 70 70
Kantoor 55 55 50 50
Onderwijs 55 55 55 55
Gezondheidszorg met verblijf 80 70 70 60
Gezondheidszorg zonder verblijf 80 65 65 65
Gezondheidszorg operatiezalen 60 50 50 50
Bijeenkomst hoge bezetting 80 65 65 65
Bijeenkomst lage bezetting 80 65 65 55
Bijeenkomst cafetaria/refter 70 60 60 55
Keuken 70 55 55 55
Handel 70 60 60 50
Sport: sporthal, sportzaal 65 50 50 50
```

### flemish-energy-decree-2010 p-7a28159d7f5ec9f353505bab (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Sport: fitness, dans 65 40 40 40
Sport: sauna, zwembad 65 50 50 45
Technische ruimten 55 45 45 35
Gemeenschappelijk 55 55 50 50
Andere 85 80 80 70
Onbekend 85 80 80 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeisde E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eels,fct f de E-peil eis voor het functioneel deel f, zoals in bovenstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
In afwijking van het eerste lid voldoen de nieuw op te richten EPN-eenheden van publieke organisaties, aan de eisen die opgenomen zijn in de volgende tabel, afhankelijk van de functie en de datum waarop de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt :
Eeis, fct 1/1/2017 1/1/2018 1/1/2019 1/1/2022
```

### flemish-energy-decree-2010 p-21aeef9c97b6f61d83299a37 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Kantoor 50 50 50 50
Bijeenkomst hoge bezetting 80 65 65 65
Bijeenkomst cafetaria/refter 70 60 60 55
Keuken 70 55 55 55
Technische ruimten 50 45 45 35
Gemeenschappelijk 50 50 50 50
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010 p-56cfa8ec98c47f0dfb4fad45 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 3. In afwijking van de bepalingen van paragraaf 1 gelden voor een kantoorgebouw geen eisen op het vlak van het E-peil als het aan elk van de volgende voorwaarden voldoet :
1° het heeft een beschermd volume dat kleiner is dan 800 m3
2° het maakt deel uit van een gebouw met een andere specifieke bestemming of van een industrieel gebouw;
3° alle kantoordelen samen omvatten ten hoogste 40 % van het totale beschermde volume van de delen kantoor en industrie samen of van de delen kantoor en andere specifieke bestemming samen.
§ 3/1. In afwijking van paragraaf 2/1 gelden voor een nieuw op te richten EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, geen eisen op het vlak van het E-peil als ze aan elk van de volgende voorwaarden voldoet :
1° ze heeft een beschermd volume dat kleiner is dan 800 m3;
2° ze maakt deel uit van een industrieel gebouw of een niet voor bewoning bestemd landbouwgebouw;
3° alle EPN-eenheden samen omvatten ten hoogste 40 % van het totale beschermde volume.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2; excerpt; retrieve the complete passage with source.passages)

```text
[... 2329 characters before]
ende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe wa
[... 451 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-f087d6bd40bd71aa217d0238 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b)

```text
b) de entiteiten die zowel rechtstreeks door de publieke organisaties, vermeld in punt a), worden gefinancierd en beheerd, maar die niet van industriële of commerciële aard zijn;
97° /0/1 peer-to-peerhandel in hernieuwbare energie: de verkoop van hernieuwbare energie tussen actieve afnemers door een overeenkomst met vooraf bepaalde voorwaarden voor de automatische uitvoering en afwikkeling van de transactie, rechtstreeks tussen deelnemers of indirect via een derde marktdeelnemer, zoals een aggregator;
97° /1 peil van de energetische prestatie van de schil (of S-peil): peil dat de energetische prestatie van de schil van de EPB-eenheid weergeeft zoals vastgelegd door de Vlaamse Regering;
98° peil van globale warmte-isolatie (of K-peil) : peil van de globale warmte-isolatie zoals dat gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
99° peil van primair energieverbruik (of E-peil) : peil dat de globale energetische prestatie weergeeft en uitgedrukt wordt door de verhouding van het karakteristiek jaarlijks primair energieverbruik tot een referentiewaarde;
99° /1 persoonsgegevens: persoonsgegevens, vermeld in artikel 4, 1), van de algemene verordening gegevensbescherming;
100° plaatselijk vervoernet van elektriciteit : het geheel van elektrische leidingen met een nominale spanning tot en met 70 kilovolt en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest, dat voornamelijk gebruikt wordt om het vervoer van elektriciteit naar distributienetten mogelijk te maken en dat wordt vastgesteld overeenkomstig artikel 4.1.2;
100°/0 planningsbeslissing: strategische keuzes op hoog niveau met betrekking tot energiesystemen en niet-energiesectoren, met de nadruk op trends, haalbaarheid en de beoordeling van energieoplossingen;
100/0/1° PMV/z-Leningen: de naamloze vennootschap PMV/z-Leningen, meer bepaald de dochtervennootschap van PMV met ondernemingsnummer 0553.802.890, vermeld in de beslissing van de Vlaamse Regering van 20 juni 2014 betreffende de overdracht van aandelen Participatiefonds (PF) Vlaanderen aan PMV en beheervergoeding 2014;
100/1° primaire energie: energie uit hernieuwbare en niet-hernieuwbare bronnen die geen omzetting of transformatie heeft ondergaan;
101° primair energieverbruik : de totale hoeveelheid energie die Vlaanderen nodig heeft om aan de energiebehoefte te voldoen;
101/1° ...
101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;
102° producent : iedere natuurlijke persoon of rechtspersoon die elektriciteit opwekt, biogas produceert en/of aardgas wint, met uitsluiting van prosumenten;
103° promotor-bouwheer : een natuurlijke persoon of rechtspersoon die als geregelde werkzaamheid heeft om gebouwen op te richten, te laten oprichten of te verbouwen om ze onder bezwarende titel te vervreemden;
104° prosument: elektriciteitsdistributienetgebruiker met toegangspunt voor afname, al dan niet rechtstreeks op een transformator aangesloten, en met een decentrale productie-eenheid met een maximaal AC-vermogen kleiner dan of gelijk aan 10 kVA die hem in staat stelt elektriciteit te injecteren op het elektriciteitsdistributienet;
104°/1 publieke organisatie:
a) de federale overheid, inclusief de parastatalen;
b) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;
c) de provinciale overheden;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-ad17608588f98200dec12b48 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9.
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-decree-2010 p-b6cd7c0ea2d36f673e89d5a2 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
...
```

### flemish-energy-decree-2010 p-ff24193cf788fabd82865975 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-08476a34aa176a35857a5ab4 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2. Industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-23c7b2d77e1ac0110ea41e08 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
De minister legt de technologieën vast waarvoor een EPB-haalbaarheidsstudie moet worden opgesteld. Die heeft betrekking op de technische, milieutechnische en economische haalbaarheid van alternatieve systemen, zoals gedecentraliseerde systemen voor energievoorziening op basis van hernieuwbare energiebronnen, warmtekrachtkoppeling, stads/blokverwarming of -koeling indien beschikbaar, en warmtepompen onder bepaalde voorwaarden.
De EPB-haalbaarheidsstudie bepaalt voor elk van de alternatieve systemen :
1° het aangewezen te installeren vermogen van het alternatieve systeem;
2° de investeringskosten zonder overheidssteun;
3° de investeringskosten met overheidssteun;
4° de meerinvesteringen ten opzichte van een klassiek systeem, rekening houdend met de overheidssteun;
5° de besparingen of meeruitgaven qua energieverbruik en exploitatie ten gevolge van het alternatieve systeem ten opzichte van een klassiek systeem;
6° de eenvoudige terugverdientijd;
7° of de bouwheer van plan is, rekening houdend met de resultaten van de EPB-haalbaarheidsstudie, de technologie toe te passen.
De eenvoudige terugverdientijd, vermeld in 6°, wordt berekend als de meerinvesteringen, vermeld in 4°, gedeeld door de besparingen vermeld in 5°, als die positief zijn.
De minister bepaalt de nadere regels voor de indiening van de EPB-haalbaarheidsstudie.
```

### flemish-energy-decree-2010 p-cf2765246bd3fb9c534af65d (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk.
```

### flemish-energy-decree-2010 p-80ccc87e7e40d5bfe47131c8 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-577bf33b0b25028b2d020d23 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 3. Beschermde monumenten, die worden herbouwd naar origineel model met hergebruik van de bestaande materialen en die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-5a74dbea2a485eff94d32ab1 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-12aec8aba4894187a72b6cd8 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2. Voor industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-a608cd1935b58eeecdf85ab5 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 1. De vrijstellingen, vermeld in artikel 9.1.23, eerste lid en artikel 9.1.24, worden voor het aanvatten van de werken en de handelingen gemeld aan het VEKA.
```

### flemish-energy-decree-2010 p-4d2b8480199f8060be72c62f (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd.
De aanvraag van een afwijking, vermeld in artikel 9.1.29/1, tweede lid, wordt ingediend namens de aangifteplichtige en kan alleen worden aangevraagd zolang een van de volgende voorwaarden niet is vervuld:
1° de EPB-eenheid is in gebruik genomen, waarbij bij nieuwbouw dit moment steeds ten laatste de eerste domiciliering van een natuurlijke persoon is;
2° de termijn van zes jaar, vermeld in artikel 11.1.8, § 1, tweede lid van het Energiedecreet van 8 mei 2009, is verstreken zonder dat een EPB-aangifte is ingediend.
Het aanvraagdossier moet minstens de plannen, de ligging, de gegevens van de bouwheer en een bewijsstuk van de aanvraagdatum van de vergunning bevatten.
Het aanvraagdossier bevat een onderbouwing van de technische, functionele of economische onhaalbaarheid van de EPB-eisen waarvoor een vrijstelling of afwijking aangevraagd wordt. De minister kan nadere regels bepalen voor de situaties die worden beschouwd als technisch, functioneel of economisch niet haalbaar.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-b76fa99e78471b917dca2bc6 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 1. Het peil van primair energieverbruik van kantoor- en schoolgebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt voor 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI.
De referentiewaarde om het E-peil, vermeld in het eerste lid, te bepalen, wordt berekend op basis van de volgende waarden van de constanten, vermeld in hoofdstuk 4 van bijlage VI :
1° b1 = 105;
2° b2 = 175;
3° b3 = 50;
4° b4 = 35;
5° b5 = 0,7.
Als een kantoorgebouw een beschermd volume heeft dat niet groter is dan 800 m3; en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor het kantoorgedeelte op zich geen apart E-peil bepaald te worden. In dat geval wordt het kantoorgedeelte als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8.
Als een gebouw met een andere specifieke bestemming een beschermd volume heeft dat niet groter is dan 800 m3, en deel uitmaakt van een kantoor of een school, dan mag dat deel mee gerekend worden als onderdeel van het kantoorgebouw of de school en dan mag een gezamenlijk E-peil bepaald worden op de wijze, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-548d7329321eae42005479e3 (cited by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2 Het peil van primair energieverbruik van een EPN-eenheid waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, wordt berekend conform de bepalingen van bijlage VI.
Als een EPN-eenheid een beschermd volume heeft dat niet groter is dan 800 m3 en deel uitmaakt van een residentieel gebouw, hoeft in afwijking van het eerste lid voor die EPN-eenheid op zich geen apart E-peil bepaald te worden. In dat geval wordt die EPN-eenheid als onderdeel van het residentiële gebouw beschouwd en mag een gezamenlijk E-peil worden bepaald conform artikel 9.1.8.
```

### flemish-energy-decree-2010 p-267cfe19026e420b3d68ba70 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
...
```

### flemish-energy-decree-2009 p-2e2b6ba21ddeef2df7a124d2 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b)

```text
111° rendabele investeringen : investeringen met een interne rentevoet na belastingen die hoger is dan een minimum, dat vastgelegd is door de Vlaamse Regering;
111°/0 residentieel gebouw: elk gebouw dat bestemd is voor individuele of collectieve bewoning;
111° /1 residentiële afnemer: elke natuurlijke persoon aangesloten op een elektriciteitsdistributienet op laagspanning, die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een onderneming, zoals bedoeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
112° richtlijn 2010/31/EU: richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
113° richtlijn 2009/28/EG: de richtlijn 2009/28/EG van het Europees Parlement en de Raad van 23 april 2009 ter bevordering van het gebruik van energie uit hernieuwbare bronnen en houdende wijziging en intrekking van richtlijn 2001/77/EG en richtlijn 2003/30/EG;
113°/0 sector die een aanzienlijk risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unie- niveau ten minste 2% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau voor elke indicator ten minste 5% bedraagt;
113°/0/1 sector die risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unieniveau ten minste 0,6% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau respectievelijk ten minste 4% en 5% bedragen;
113°/1 ...
113°/1 SPF: de seizoensprestatiefactor van een warmtepomp;
113/1/1° stadsverwarming of -koeling: de distributie van thermische energie in de vorm van stoom, warm water of gekoelde vloeistoffen vanuit een centrale of decentrale productie-installatie via een netwerk dat verbonden is met meerdere gebouwen of locaties, voor het verwarmen of koelen van ruimten of processen;
113° /2 startdatum : voor wat betreft projecten die niet over een omgevingsvergunning dienen te beschikken, de datum van indienstneming van de installatie;
voor wat betreft projecten die over een omgevingsvergunning dienen te beschikken : de datum waarop een aanvraag voor de toekenning van certificaten voor het project is ingediend, of de datum waarop het project beschikt over de vereiste omgevingsvergunning, indien deze laatste datum een latere datum is. Deze startdatum blijft voor warmte-krachtinstallaties met een elektrisch vermogen groter dan 25 MW gedurende 48 maanden en voor andere installaties gedurende 36 maanden na de aanvraag.
Een project kan maar een nieuwe startdatum krijgen voor zover aan de volgende voorwaarden is voldaan :
a) de installatie is nog niet in gebruik genomen gedurende de geldigheidsduur van de startdatum en op voorwaarde dat de nieuwe aanvraag gebeurt in hetzelfde kalenderjaar als het jaar van de indienstname;
b) zij beschikt nog steeds over een omgevingsvergunning;
c) er zijn minstens 36 maanden verstreken sinds de vorige aanvraag voor de toekenning van certificaten werd ingediend;
114° startverklaring : een schriftelijke verklaring met de startdatum van de werkzaamheden en het overzicht van de prestaties inzake EPB-eisen die voor het gebouw worden nagestreefd;
114° /1 stookolieketel: het geheel van ketellichaam en brander dat de verbrandingswarmte uit de verbranding van stookolie op het water moet overbrengen, ter voorziening van ruimteverwarming of sanitair warm water;
114° /2 storing : elke overschrijding van de norm NBN EN 50160 in de elektriciteitstoevoer of elke afwijking van de toegelaten drukniveaus van het aardgasdistributienet;
114° /2/1 stroomafnameovereenkomst: een overeenkomst waarbij een natuurlijke persoon of rechtspersoon zich ertoe verbindt om elektriciteit of hernieuwbare energie rechtstreeks van een energieproducent af te nemen;
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context by lk-0280b608-381a-44f9-8263-d3f05e75555b, lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

### flemish-energy-decree-2010 p-2ddadf108deda7b2858a53bc (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 6. Het energieprestatiecertificaat residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-8b53d2f7144bbcfe25bae337 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 1. Een natuurlijke persoon of rechtspersoon die een residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat residentiële gebouwen over aan diegene aan wie het residentiële gebouw wordt overgedragen.
```

### flemish-energy-decree-2010 p-06bea0a8f66a814a1746ab89 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een residentieel gebouw opmaakt, vermeldt of er voor het gebouw een geldig energieprestatiecertificaat residentiële gebouwen bestaat en of de tegenpartij ervan op de hoogte wordt gebracht.
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08, lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-2ef28a7bf54b006eec38006f (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
97° specifiek energiegebruik : het energiegebruik per eenheid van product van een bepaalde kwaliteit;
97°/0 stadsverwarmings- en stadskoelingssystemen: installaties voor warmte- of koudeopwekking en het netwerk voor de opslag en distributie van warmte of koude, bestaande uit zowel primaire transmissienetwerken als secundaire pijpleidingnetwerken voor de levering van warmte of koude aan consumenten. Wanneer hier sprake is van “stadsverwarming”, moet dit worden begrepen als stadsverwarmings- en/of stadskoelingssystemen, al naar gelang de netwerken samen of apart warmte of koude leveren;
97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
97/3° standaardwaarde : een waarde die is afgeleid van een typische waarde middels toepassing van tevoren vastgestelde factoren en die, onder welomschreven voorwaarden, gebruikt mag worden in plaats van een feitelijke waarde;
98° stedenbouwkundige vergunning : de stedenbouwkundige vergunning, vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
98°/0 stekkerzonnepaneel: een mobiel decentraal elektriciteitsproductie-toestel voor zonne-energie dat zonder vaste verbinding wordt gekoppeld aan de elektrische binneninstallatie via een stopcontact;
98°/0/1 steunregeling voor hernieuwbare energie: een instrument, regeling of mechanisme, toegepast door een lidstaat of een groep lidstaten, die het gebruik van energie uit hernieuwbare bronnen bevordert door de kosten van deze energievorm te verlagen, de verkoopprijs te verhogen of het volume aangekochte energie te vergroten door een verplichting tot het gebruik van energie uit hernieuwbare bronnen of op een andere wijze; dit omvat, maar blijft niet beperkt tot, investeringssteun, belastingvrijstelling of -verlaging, terugbetaling van belasting, steunregelingen voor verplichting tot het gebruik van energie uit hernieuwbare bronnen, met inbegrip van regelingen betreffende groenestroomcertificaten, en rechtstreekse prijssteunregelingen, met inbegrip van feed-in-tarieven en degressieve of vaste premiebetalingen;
98/1° stronk: het gedeelte van een boom dat aan de wortel blijft vastzitten nadat de stam is geveld;
99° ...
99/1° tak: een uitspruitsel uit een stam of stengel of een secundaire stam of stengel die uit de hoofdstam of -stengel van een plant voortkomt;
99/1/1° taxidiensten: de taxidiensten vermeld in artikel 2, 4°, van het decreet van 20 april 2001 betreffende de organisatie van het personenvervoer over de weg;
99° /2 tariefperiode: een weerkerende periode in de tijd waarover meetgegevens gecumuleerd worden en waarop een overeenkomstig nettarief toegepast kan worden;
99° /2/1 telecontrole: een centraal besturingssysteem dat de netbeheerder de mogelijkheid geeft om beperkingen op te leggen overeenkomstig de regels van het toepasselijke technisch reglement;
99° /3 terugleveringscontract: contract dat de relatie regelt tussen de netgebruiker en de koper van de elektriciteit die de netgebruiker injecteert in het net;
99°/4 thermisch net: een warmte- of koudenet inclusief productie- en backup-infrastructuur en de bijhorende ondersteunende diensten;
100° thermisch rendement : nuttige warmte, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;
100/1° typische waarde : een raming van de broeikasgasemissie en broeikasgasemissiereductie voor een bepaalde productieketen van vloeibare biomassa of biomassabrandstoffen, die representatief is voor het verbruik in de Unie;
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
```

### flemish-energy-decree-2010 p-9fad2bcd2557c23363bdab83 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 4. Voor de opmaak van het energieprestatiecertificaat residentiële gebouwen gebruikt de energiedeskundige type A de certificatiesoftware residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Bij de verzameling van de nodige gegevens en de invoering van die gegevens in de certificatiesoftware residentieel volgt de energiedeskundige type A het inspectieprotocol residentieel. Als voor een gebouw een geldig energieprestatiecertificaat gemeenschappelijke delen beschikbaar is, maakt de energiedeskundige type A verplicht gebruik van de gegevens uit dat certificaat voor de opmaak van het energieprestatiecertificaat residentiële gebouwen.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat residentiële gebouwen door de energiedeskundige type A enkel op elektronisch wijze aan die aanvrager ter beschikking wordt gesteld.
De minister kan de berekeningsmethode bepalen voor de opmaak van het energieprestatiecertificaat voor residentiële gebouwen.
```

### flemish-energy-decree-2010 p-78f15f2546ac59df51dfad05 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 5. Het energieprestatiecertificaat residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2010 p-044a547907683760a9018bb8 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
In afwijking van artikel 3.1.52, §1, vijfde lid, worden bij aanmelding van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA vanaf 1 juli 2022 tot en met 31 januari 2024 de digitale meters geplaatst binnen de 180 dagen na de aanmelding van de nieuwe installatie.
```

### flemish-energy-decree-2010 p-a78b5c92fc2a8af3d3a43746 (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 3. In alle authentieke akten voor de notariële overdracht in volle eigendom van residentiële gebouwen neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of de houder van een zakelijk recht en de tegenpartij of hun gemandateerden op of de tegenpartij voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldige energieprestatiecertificaat residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het energieprestatiecertificaat residentiële gebouwen aan de tegenpartij ter beschikking is gesteld en neemt de datum en de unieke code van het geldige energieprestatiecertificaat residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de notariële overdracht in volle eigendom van residentiële gebouwen en residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste residentiële gebouw of de bewuste residentiële gebouweenheid geen geldig energieprestatiecertificaat residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-7b3b07ee10fd47e0df4cb899 (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat residentiële gebouwen beschikbaar te zijn.
```

### flemish-energy-decree-2010 p-c62e28dd6bb17c1b256a90fc (cited by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
In afwijking van artikel 9.2.3, § 1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar van een residentieel gebouw of residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid. De minister bepaalt welke delen van het energieprestatiecertificaat bij de bouw minstens gebruikt moeten worden om te voldoen aan deze verplichtingen.
In afwijking van artikel 9.2.3, §1, eerste lid, artikel 9.2.3/1, §1, eerste lid, en artikel 9.2.4, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een residentiële gebouweenheid die al over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat niet-residentiële gebouwen beschikt, dat slaat op de hele residentiële gebouweenheid, het energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.3, §1, tweede en derde lid, §2 en §3, artikel 9.2.3/1, §1, tweede en derde lid, §2 en §3, en artikel 9.2.4, tweede en derde lid, op voorwaarde dat er zich op de eigen site minstens een eenheid met niet-residentiële bestemming bevindt. De minister bepaalt welke delen van het energieprestatiecertificaat kleine niet-residentiële gebouwen of niet-residentiële gebouwen minstens gebruikt moeten worden om te voldoen aan die verplichtingen.
```

### flemish-energy-decree-2010 p-9b1fc6fddc2aa0530e597afb (context by lk-045ec1f2-bf98-4581-94fb-775dc5cf2a08)

```text
§ 1. Een eigenaar van een appartementsgebouw dat bestaat uit minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, beschikt vanaf 1 januari 2024 voor de gemeenschappelijke delen over een energieprestatiecertificaat gemeenschappelijke delen.
Als het gebouw onder het toepassingsgebied van artikel 577-3 van het Burgerlijk Wetboek valt, is de vereniging van mede-eigenaars verplicht om over het energieprestatiecertificaat gemeenschappelijke delen te beschikken.
In afwijking van het eerste lid beschikken appartementsgebouwen met minstens vijf gebouweenheden, waarvan minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, vanaf 1 januari 2023 over een energieprestatiecertificaat gemeenschappelijke delen.
In afwijking van het eerste lid is de verplichting voor een nieuwbouwappartementsgebouw pas van toepassing tien jaar nadat de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen verkregen is.
In afwijking van het eerste en het derde lid beschikken appartementsgebouwen met minstens vijftien gebouweenheden, waarvan minstens twee residentiële gebouweenheden die zelf geen gemeenschappelijke delen zijn, vanaf 1 januari 2022 over een energieprestatiecertificaat gemeenschappelijke delen..
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (context by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-6dacdbcb13c083f40cd39c3c (cited by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
§2. Bij de ingrijpende energetische renovatie van kantoor- en schoolgebouwen gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015 :
1° het E-peil is niet hoger dan E90;
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 130 110 85 80
Kantoor 90 90 90 70
Onderwijs 90 90 90 65
Gezondheidszorg met verblijf 130 105 75 70
Gezondheidszorg zonder verblijf 130 110 90 75
Gezondheidszorg operatiezalen 105 80 60 60
Bijeenkomst hoge bezetting 130 100 75 75
Bijeenkomst lage bezetting 130 100 75 65
Bijeenkomst cafetaria/refter 120 100 75 65
Keuken 120 95 70 70
Handel 120 100 75 60
Sport: sporthal, sportzaal 115 85 60 60
Sport: fitness, dans 115 85 60 60
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (cited by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (context by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (context by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2010 p-974534895b6a2ab570e698d5 (cited by lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° dagmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de normale uren, zoals vastgelegd door de netbeheerder;
```

### flemish-energy-decree-2010 p-ab2b0e34da3ebb44e6484acf (context by lk-0518e1b2-6775-45ab-9074-a2addf7558c1, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
18° ...
18/1° de afdeling, bevoegd voor milieu-inspectie: de subentiteit van het Departement Omgeving, bevoegd voor de uitvoering van de milieuhandhaving;
18° /2 ...;
19° ...
20° ...
21° dominerende aandeelhouder : elke natuurlijke of rechtspersoon die geen gemeente of provincie is en elke groep van personen die in onderling overleg optreden, die, rechtstreeks of onrechtstreeks, ten minste 10 procent bezitten van het kapitaal van de netbeheerder of van de stemrechten, verbonden aan de effecten die door hem zijn uitgegeven;
21/1° dunningen: het selectief of systematisch verwijderen van bomen uit een min of meer gelijkjarig bos met het doel de (dikte)groei en gezondheid van de resterende bomen te bevorderen;
21/2° dunningshout: hout dat afkomstig is van de bomen die bij de uitvoering van een dunning zijn geveld;
21/3° ...;
22° EAN-code : code die bestaat uit 18 cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet (European Article Numbering);
23° economisch aantoonbare vraag : de vraag die de behoefte aan warmte of koeling niet overstijgt en waaraan anders onder marktvoorwaarden zou worden voldaan door andere processen van energieopwekking;
23° /1 eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;
24° ..;
25° elektrisch rendement : netto-elektriciteitsproductie, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
25/1° Elektrisch voertuig: een motorvoertuig, uitgerust met een aandrijving die bestaat uit ten minste één niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
26° energieaudit : doorlichting van een gebouw, domein of infrastructuur, waarbij het besparingspotentieel wordt onderzocht. Een energieaudit gaat gepaard met een uitgebreid rapport met gedetailleerde gegevens over economisch verantwoorde maatregelen om geld en energie te besparen door efficiënter met energie om te gaan, zonder het comfortniveau te verlagen. Het rapport omvat :
a) de huidige toestand van het gebouw en de installaties;
b) het energieverbruik (elektriciteit en brandstof), uitgezet tegen algemene referentiewaarden;
c) het huidige comfort van de gebruikers, uitgezet tegen het gewenste comfortniveau;
d) concrete energiebesparende maatregelen;
```

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (cited by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

### flemish-energy-decree-2010 p-83c75f079f03716c34475963 (cited by lk-0518e1b2-6775-45ab-9074-a2addf7558c1)

```text
§5 Bij de ingrijpende energetische renovatie van EPW- en EPN-eenheden wordt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen gehaald, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° hetzij de volledige bruto energiebehoefte voor ruimteverwarming van de EPB-eenheid gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd, hetzij minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald wanneer het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
3° hetzij de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches van de EPB-eenheid gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c), hetzij minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald als het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b, 2°, b, 3°, a en 4°, a. Het energieverbruik uit hernieuwbare energiebronnen wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen of restwarmte voor een systeem van externe warmtelevering kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%. Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het artikel 9.1.12/2, eerste lid, 6°, wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
In afwijking van het eerste lid, 3° voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid, minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Als niet voldaan wordt aan de verplichtingen, vermeld in het eerste lid, wordt voor EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, het E-peil, vermeld in paragraaf 1 en 2/1, verstrengd met 10 percent. Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
§5/1. Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-1c21b3189328d1713448b03a (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155, lk-30ed9f0d-f21f-4d99-915f-a0d02bc011d2)

```text
§ 1. Het E-peil van een nieuwe EPW-eenheid bedraagt niet meer dan :
1° E100, als de stedenbouwkundige vergunning aangevraagd is voor 1 januari 2010;
2° E80, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2010;
3° E70, als de melding gedaan is of de stedenbouwkundige vergunning aangevraagd is vanaf 1 januari 2012;
4° E60, als de melding gedaan wordt of de stedenbouwkundige vergunning aangevraagd wordt vanaf 1 januari 2014.
5° E50, als de melding gedaan wordt of de de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2016;
6° E40, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018;
7° E35, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020;
8° E30, als de melding gedaan wordt of de de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2021.
```

### flemish-energy-decree-2010 p-30a6cc170e356ad6ff6ddf20 (context by lk-21aceebc-ee7c-41b2-8599-8c0e826dd155)

```text
In afwijking van de bepalingen van artikel 9.1.2 gelden voor nieuw op te richten EPN-eenheden de eisen voor nieuw op te richten industriële gebouwen als het EPN-eenheid aan elk van de volgende voorwaarden voldoet :
1° het heeft een beschermd volume kleiner dan 800 m3
2° het maakt deel uit van een industrieel gebouw;
3° de EPN-eenheid omvat ten hoogste 40 % van het totale beschermde volume van de EPN-eenheid en industrie samen.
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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-408360ec-33dc-4ca9-8f79-21bea130a36a)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-408360ec-33dc-4ca9-8f79-21bea130a36a, lk-9171b990-599f-4633-b210-92e067e9ce47, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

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

### flemish-vlarebo-2007 p-3d3e56c52256521450770ea3 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De ontvanger bevestigt de geleverde hoeveelheden met een ontvangstverklaring. De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie. De ontvangstverklaring bevestigt dat de bodemmaterialen conform de grondverzettoelating zijn geleverd en gebruikt zullen worden conform de grondverzettoelating.
Op basis van de ontvangstverklaring maakt de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie het bodembeheerrapport op en bezorgt een kopie ervan aan de eindgebruiker.
```

### flemish-vlarebo-2007 p-211a0a16ab69d9fd54fad1d6 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden.
```

### flemish-vlarebo-2007 p-adb0e26abd8d88e0c81e6d97 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt. De ontvangstverklaring bevestigt dat de bodemmaterialen op de plaats van bestemming zijn geleverd en gebruikt zullen worden overeenkomstig de grondverzettoelating.
De ontvangstverklaring vormt onderdeel van de procedure die de bodembeheerorganisatie toelaat het beoogde gebruik te controleren.
```

### flemish-vlarebo-2007 p-81a5676c58d5407c79e14f09 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit.
De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken.
```

### flemish-vlarebo-2007 p-e24bb05df6e631048bfbff36 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. Voorafgaand aan de bagger- of ruimingswerken wordt een technisch verslag opgemaakt. De initiatiefnemer van de werken bezorgt het technisch verslag aan een erkende bodembeheerorganisatie.
De erkende bodembeheerorganisatie behandelt het technisch verslag volgens de procedure, vermeld in artikel 185 tot en met 188.
```

### flemish-vlarebo-2007 p-2cbe065bf1affb44895dc88f (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-eb92c516f96038dc542bba95 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken voor bouwkundig bodemgebruik of in een vormvast product, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-8f35e07cd7ab84c0668ecf47 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 5. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag.
De reinigbaarheid, vermeld in paragraaf 3, tweede lid, laatste zin, en de valorisatie, vermeld in paragraaf 4, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-65f4a05bd43f104430b3bc88 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van artikel 168 kunnen bodemmaterialen alleen voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt onder de twee volgende voorwaarden :
1° het gehalte aan stenen en steenachtige materialen die niet van nature aanwezig zijn, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47, lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-83846491dcfa1a85922a79e5 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. De grondverzettoelating wordt opgemaakt door een erkende bodembeheerorganisatie. De grondverzettoelating kan ook worden opgemaakt door een erkende tussentijdse opslagplaats, een erkend grondreinigingscentrum of een erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, telkens voor de bodemmaterialen die de opslagplaats, het grondreinigingscentrum of de inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-9e6b09493e23b8341d52c803 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 2. De grondverzettoelating wordt uitgereikt op basis van een duidelijke beschrijving van het beoogde gebruik van de bodemmaterialen en de verklaringen ter zake, zoals opgelegd in de conformverklaring van het technisch verslag.
Met behoud van de toepassing van het eerste lid wordt de grondverzettoelating bij de procedure kleine hoeveelheden, vermeld in artikel 197 tot en met 199, uitgereikt op basis van een verklaring dat de bodemmaterialen op verschillende bestemmingen geleverd zullen worden.
De grondverzettoelating bevestigt het beoogde gebruik en staat toe dat de bodemmaterialen verplaatst worden naar de beoogde plaats van gebruik.
```

### flemish-vlarebo-2007 p-79c687e0533014595ecf2efc (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 3. De grondverzettoelating bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de nodige verwijzingen naar het technisch verslag en de conformverklaring van het technisch verslag;
3° de plaats van bestemming van de bodemmaterialen;
4° een gedetailleerde beschrijving van het beoogde gebruik van de bodemmaterialen;
5° de nodige verwijzingen naar de studie van de ontvangende grond, de acceptatievoorwaarden van een groeve of graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, de gebruiksvoorwaarden van het conformiteitsattest van een bodemsaneringsproject, of de gebruiksvoorwaarden voor het gebruik voor bouwkundig bodemgebruik of in een vormvast product, als dat van toepassing is;
6° aanvullende voorwaarden en uitvoeringsbepalingen die afhankelijk zijn van het beoogde gebruik, als dat van toepassing is.
```

### flemish-vlarebo-2007 p-4613ac0cc13557defaa4b94f (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister.
Het technisch verslag bevat al de volgende gegevens :
1° de identificatie van de grond waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
2° de identiteit van de eigenaar van de grond of de beheerder van de waterloop waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
3° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de grondbrij vrijkwam;
4° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de bodemmaterialen in afwachting van het gebruik ervan opgeslagen zijn;
5° het historische onderzoek van de grond;
6° een motivering van de verdachte parameters in de bodemmaterialen;
7° de identiteit van de initiatiefnemer van de werken;
8° een duidelijke omschrijving van de werken;
9° de karakterisering van de andere materialen dan de bodemmaterialen die tijdens de uitvoering van de werken vrijkomen;
10° het zoneringsplan en de opmetingstabel, als dat van toepassing is;
11° het verslag van de bemonstering en het verslag van de analyse van representatieve mengmonsters met vermelding van de naam van het laboratorium;
12° de verklaring van de bodemsaneringsdeskundige dat de bodemmaterialen bemonsterd en geanalyseerd zijn overeenkomstig de bepalingen van dit besluit;
13° de volgende gegevens, als de bodemmaterialen binnen de kadastrale werkzone gebruikt worden :
a) de afbakening van de kadastrale werkzone;
b) de voorwaarden waaronder de bodemmaterialen binnen de kadastrale werkzone gebruikt mogen worden, als dat van toepassing is;
c) de voorwaarden voor de tussentijdse opslag van de bodemmaterialen, als dat van toepassing is;
14° het gehalte aan stenen, steenachtig materiaal en andere bodemvreemde materialen in de bodemmaterialen;
15° de interpretatie en de besluiten op basis van de bemonstering en de analyseresultaten. Om bij de uitvoering van de werken een gesloten volumebalans voor de vrijgekomen bodemmaterialen en andere materialen te kunnen opmaken, wordt het volume van de deelpartijen die niet in aanmerking komen voor gebruik conform de bepalingen voor het gebruik en de traceerbaarheid van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van dit besluit, mee opgenomen in de besluitvorming van het technisch verslag;
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-4f0f61b35826dae2b9e41d6b (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt opgemaakt voordat de bodemmaterialen worden gebruikt.
```

### flemish-vlarebo-2007 p-10b8318dac3173ea2343bd56 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
...
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

