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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at a1f9f61bc6e6c8c8d8056e529e4ddf469850c974"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at a1f9f61bc6e6c8c8d8056e529e4ddf469850c974"
 }
]
```

## lk-aadae1ff-9227-46c7-9e8e-b62b49af13da

- inputSha256: `bc3161f9cced790c820054f8ec97bee109a3a6d5d8d9c8a5bade74b95ac91e86`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aadae1ff-9227-46c7-9e8e-b62b49af13da","kind":"obligation","title":"VLAREL art. 53/7, 6°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company ensures that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the annex 21 minimum equipment for the category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"Minimale technische uitrusting als vermeld in artikel 53/7, 6°"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"| cat. I | cat. II | cat. III | cat. IV"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"vacuümmeter | X | X"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"zeepoplossing of een vergelijkbaar product | X | X"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"digitale thermometer met contactsonde of infraroodthermometer | X | X"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektrische multimeter | X | X"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"ampèremeter | X | X"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"BIJLAGE 21 (vanaf 2019-10-01)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Ensure that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the equipment of annex 21.","evidenceIds":["e3"]},"conditions":[{"text":"Applies during work requiring recognition on stationary refrigeration installations or heat pumps.","evidenceIds":["e3"]},{"text":"Annex 21, categories I, II and III: manifold with flexible connections; refrigerant recovery unit reaching 0.5 bar absolute after transfer; new or recycled refrigerant cylinder with valid inspection for the gas needed, plus an empty, validly inspected cylinder with double valves suitable for recovery and waste collection; scale.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Annex 21, categories I, II and IV: electronic leak detector.","evidenceIds":["e5","e10"]},{"text":"Annex 21, categories I and II only: two-stage vacuum pump; vacuum gauge; soap solution or similar product; cylinder of inert gas (dry nitrogen, argon or helium) with reducing valve and flow meter; digital thermometer with contact probe or infrared thermometer; brazing set with gas and oxygen pressure regulators and hoses with non-return valves; electric multimeter; ammeter.","evidenceIds":["e5","e11","e12","e13","e14","e15","e16","e17","e18"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]},{"text":"Annex 21 is quoted in its wording from 1 October 2019.","evidenceIds":["e19"]}],"quantities":[{"text":"Leak detector: detection sensitivity of at least 5 g/year.","evidenceIds":["e10"]},{"text":"Scale: reading accuracy of at least 0.01 kg for cylinders holding less than 30 kg of refrigerant, at least 0.1 kg for cylinders holding 30 kg or more, and at least 0.3% of the refrigerant content for cylinders holding 300 kg or more.","evidenceIds":["e9"]},{"text":"Recovery unit: 0.5 bar absolute after transfer.","evidenceIds":["e7"]}],"limitations":["The categories per item are read from the 'X' columns of the archived plain-text table, which leaves out empty cells at the end of a row. On 23 December 2026 the columns were compared with the HTML table of annex 21 in the Codex Vlaanderen open data (document 1019973, article version 1387539): all 13 rows were the same. That HTML copy is not archived and is not evidence here.","Annex 21 only says 'cat. I' to 'cat. IV'; they are read as the technician's certificate categories I to IV of VLAREL arts. 6, 2°, e), and 40/1, 1°.","Point 6° does not say how often measuring equipment must be calibrated; that is UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the equipment duty of art. 53/7, 6°, with annex 21. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the equipment duty of art. 53/7, 6°, with annex 21."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
9° de activiteiten die de houder mag verrichten.
```

