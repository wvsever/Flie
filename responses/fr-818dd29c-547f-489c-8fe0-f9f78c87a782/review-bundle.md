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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 0066a5be381d7fef4f75098a0729de0bf8f3dd0b"
 }
]
```

## lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4

- inputSha256: `aefa2be245277c0861696a3f3cfb00fb9b1f414a1362c52b03944fb2845165c9`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (context), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (cited), unemployment-ministerial-decree-1991/p-1137812c133c4985a47ec933 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4","kind":"definition","title":"Average daily wage: monthly wage / 26, hourly wage x Q/6, variable pay excludes overtime","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon."},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."}],"actor":{"text":"RVA/ONEM and payment institutions determining the average daily wage used as unemployment benefit base.","evidenceIds":["e1"]},"action":{"text":"The average daily wage is 1/26 of a fixed monthly wage, or a fixed hourly wage multiplied by Q/6; without a fixed wage, wage for the work cycle (excluding overtime pay under art. 29 Labour Law) divided by paid hours (excluding overtime hours) and multiplied by Q/6.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For a voluntary part-time worker, the average hourly wage multiplied by S/6.","evidenceIds":["e4"]}],"quantities":[{"text":"Divisor 26 for monthly wages; factor Q/6 for hourly and variable wages; S/6 for voluntary part-time workers.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived consolidated Justel text of the ministerial decree of 26 November 1991 (text updated to 23-10-2026); the passage has no recorded versionId. Verify the current consolidated version, later amendments and transitional rules (including those of the Law of 18 July 2025 in force 1 March 2026) and the authentic Belgian Official Gazette publication before relying on it.","Q and S are defined elsewhere in the decree or royal decree (typically weekly hours of the worker and of a full-time reference worker) and were not resolved from this passage.","Explains why hourly-wage, weekly-hours and overtime data in payroll exports matter, but Flie must not calculate official benefits.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or deadlines."]}
```

## lk-b6d9ee0b-f63f-439e-898a-57c7c49076de

- inputSha256: `d70606bf6e2fe4108c535f864749126cf855976895f70fad7d08fabe1dc649ca`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-19ef6e162d7045f536785570 (context), flemish-vlarem-ii-1995/p-4ddf005a2d77a379d1bc69f7 (cited), flemish-vlarem-ii-1995/p-dae815db509f94546f92b967 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6d9ee0b-f63f-439e-898a-57c7c49076de","kind":"threshold","title":"VLAREM II annex 2.5.1 (environmental quality standards for air, as extracted with art. 5.32.7bis.2.3): asbestos fibres (length over 5 µm, diameter under 3 µm, measured by transmission electron microscopy) have a guide value of 500 fibres/m3 and a limit value of 1,000 fibres/m3 as annual average concentrations measured on a 24- or 48-hour basis, and a limit value of 5,000 fibres/m3 as maximum average concentration over 24 hours; volumes are reduced to 293 K and 101.3 kPa and equivalent methods following a code of good practice are allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ddf005a2d77a379d1bc69f7","versionStart":"2019-10-01","quote":"In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities assessing it, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets guide and limit values for asbestos fibres in ambient air.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Any other measurement method equivalent under a code of good practice is allowed.","evidenceIds":["e4"]}],"quantities":[{"text":"Guide value 500 asbestos fibres/m3 (annual average); limit value 1,000 fibres/m3 (annual average, 24- or 48-hour sampling); 5,000 fibres/m3 maximum average over 24 hours; fibres l > 5 µm, d < 3 µm; volume at 293 K and 101.3 kPa.","evidenceIds":["e1","e3"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The mechanical extraction places annex 2.5.1 inside the passage labelled art. 5.32.7bis (clay-pigeon shooting noise); the annex heading reads '(vanaf 2019-10-01)'. The relation between these ambient-air standards and the separate occupational exposure limit for asbestos (Codex on well-being at work, e.g. lk-0d5fa656) is not addressed; the values are not a site or workplace limit and Flie must not present them as proof that demolition or removal work is safe or compliant.","How annex 2.5.1 is used (by the authorities, in permits or in investigations) was not researched.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions.","From 11 December 2026 the decree of 1 October 2026 amending VLAREM II for EU air-quality rules changes art. 2.5.1.1 § 1 so that the air standards are those of annexes 2.5.1 and 2.5.3 (annex 2.5.8 is repealed); annex 2.5.1 itself, including these asbestos values, is not replaced or amended by that decree (see lk-2865ad83-b079-4dd2-a617-bdb2add1c791)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (context by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1° (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2° [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, § 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3° deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (cited by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 67. § 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

### unemployment-ministerial-decree-1991 p-1137812c133c4985a47ec933 (context by lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4)

```text
Art. 68. <MB 2003-01-10/34, art. 8, 061; Inwerkingtreding : 01-01-2003> Voor de houthakker die per taak wordt bezoldigd, de huisarbeider die een stuk- of een taakloon ontvangt en elke andere werknemer die per taak wordt bezoldigd wordt de werkloosheidsuitkering berekend op het referteloon bedoeld in artikel 5 indien de werknemer voor het kwartaal voorafgaand aan het kwartaal van de uitkeringsaanvraag, zoals bedoeld in artikel 3, § 1, eerste lid, van het koninklijk besluit van 10 juni 2001 betreffende het gemiddeld dagloon, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, geen loon ontvangen heeft of een loon ontvangen heeft dat minder dan driemaal het referteloon bedraagt.
Wanneer de uitkeringsaanvraag uitgesteld werd ten gevolge van overmacht, wordt het kwartaal bedoeld in het eerste lid vervangen door het kwartaal voorafgaand aan het kwartaal waarin de eerste dag van de overmacht gesitueerd wordt.
```

### flemish-vlarem-ii-1995 p-19ef6e162d7045f536785570 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 5.32.7bis.2.2. (vanaf 2019-10-01)
De wapens en munitie
De gebruikte wapens zijn hagelwapens met een gladde loop met maximumkaliber 12. De schouderriem is verwijderd.
De patronen mogen niet langer zijn dan 70 mm, en de vulling ervan bedraagt ten hoogste 28 g. De diameter van de staalkorrels is ten hoogste 3 mm.
De verplichtingen, vermeld in het eerste en tweede lid, zijn niet van toepassing op hagelwapens met historische, folkloristische of decoratieve waarde als vermeld in het koninklijk besluit van 20 september 1991 betreffende de vuurwapens met historische, folkloristische of decoratieve waarde en de vuurwapens die voor het schieten onbruikbaar zijn gemaakt.
```

### flemish-vlarem-ii-1995 p-4ddf005a2d77a379d1bc69f7 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 5.32.7bis.2.3. (vanaf 2019-10-01)
Geluid
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op kleischietstanden in openlucht. De schietactiviteiten zijn evenwel alleen toegelaten gedurende de periode van 10 uur tot 19 uur op zon- en feestdagen en van 10 uur tot 21 uur op de andere dagen.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die maatregelen in een register. Ook de controle en de wijze van controle op de maatregelen worden in het register vermeld. De exploitant houdt het register altijd ter beschikking van de toezichthouder. Naargelang de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie of -absorptie of -afscherming. Het maximale emissieniveau wordt per discipline en per categorie bepaald. Daarbij wordt rekening gehouden met de best beschikbare verantwoorde technieken. Dit maximale emissieniveau wordt ingeschreven in het register.
BIJLAGE 2.5.1. (vanaf 2019-10-01)
De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:
parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode
cadmium | µg/Cdm3 | - | 0,04 als jaarlijkse gemiddelde concentratie te meten op dagbasis | atoomabsoptiespectrofotometrie NBN EN 14902 X - stralen fluorescentie (B.S. dd. 09.10.1981)
chloor | µg/m3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | methyloranje (spectrofotometrische methode) VDI 2458
chloorwaterstof | µg/Clm3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | ionchromatografie (terugberekening uit totaal chloridengehalte)
monovinylchloride VDI 3494 (gaschromatografie gecombineerd met adsorptie op actief kool) | µg/m3 | - | 10 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
fluorwaterstof spec - ion elektrode NBN T94-501 | µg/m3 | - | 3 als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur
In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten. In kolom 5 van de tabel worden een reeks van dergelijke methoden opgesomd.
De vermelde richt- en grenswaarden dienen in voorkomend geval omgerekend voor toepassing van de aangewende meet- en analysemethode.
BIJLAGE 2.5.3.3. (vanaf 2019-10-01 tot 2026-12-10)
A. Algemene bepalingen
De luchtkwaliteit wordt in alle zones en agglomeraties beoordeeld overeenkomstig de volgende criteria :
1. Met uitzondering van de locaties, vermeld in punt 2, wordt de luchtkwaliteit overal beoordeeld overeenkomstig de criteria, vermeld in deel B en C voor de plaats van de bemonsteringspunten voor vaste metingen. Voor zover de beginselen van deel B en C relevant zijn om de specifieke locaties in kaart te brengen waar de concentratie van de desbetreffende verontreinigende stoffen wordt vastgesteld, zijn ze ook van toepassing wanneer de luchtkwaliteit wordt beoordeeld door middel van indicatieve metingen of modellering.
2. Op de volgende locaties vindt geen beoordeling plaats van de naleving van de grenswaarden met het oog op de bescherming van de menselijke gezondheid :
```

### flemish-vlarem-ii-1995 p-dae815db509f94546f92b967 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
a) locaties die zich bevinden in gebieden waartoe leden van het publiek geen toegang hebben en waar geen vaste bewoning is;
b) overeenkomstig de definitie luchtverontreiniging, op bedrijfsterreinen of terreinen van industriële inrichtingen waar alle relevante bepalingen inzake gezondheid en veiligheid op het werk gelden;
c) op de rijbaan van wegen, en op de middenberm van wegen, tenzij voetgangers normaliter toegang tot de middenberm hebben.
B. Situering van de bemonsteringspunten op macroschaal
1. Bescherming van de menselijke gezondheid
a) De bemonsteringspunten met het oog op de bescherming van de menselijke gezondheid bevinden zich op een plaats die het mogelijk maakt dat gegevens worden verkregen over :
- de gebieden binnen zones en agglomeraties waar de hoogste concentraties voorkomen waaraan de bevolking rechtstreeks of onrechtstreeks kan worden blootgesteld gedurende een periode die in vergelijking met de middelingstijd van de grenswaarde(n) niet verwaarloosbaar is;
- de concentraties in andere gebieden binnen de zones en agglomeraties die representatief zijn voor de blootstelling van de bevolking als geheel.
b) De bemonsteringspunten bevinden zich in het algemeen op een plaats waar de meting van zeer kleine micromilieus in de directe omgeving wordt voorkomen. Dat betekent dat een bemonsteringspunt zich op een plaats bevindt die, voor zover mogelijk, representatief is voor de luchtkwaliteit van een straatsegment met een lengte van minimaal 100 m in het geval van verkeersgerichte bemonsteringspunten en, met een oppervlakte van minimaal 250 m x 250 m op industrieterreinen.
c) Stedelijke achtergrondlocaties bevinden zich op een plaats waar het verontreinigingsniveau wordt beïnvloed door de geïntegreerde bijdrage van alle bronnen die bovenwinds ten opzichte van het meetstation liggen. Het verontreinigingsniveau mag niet door één enkele bron worden overheerst, tenzij een dergelijke situatie typisch is voor een groter stedelijk gebied. De bemonsteringspunten moeten over het algemeen representatief zijn voor een aantal vierkante kilometers.
d) Als het bemonsteringspunt tot doel heeft plattelandsachtergrondniveaus te beoordelen, mag het niet worden beïnvloed door agglomeraties of industrieterreinen in de nabijheid ervan, dat wil zeggen locaties binnen een straal van vijf kilometer.
e) Als de bijdragen van industriële bronnen moeten worden beoordeeld, wordt ten minste één bemonsteringspunt benedenwinds ten opzichte van de bron in het dichtstbijgelegen woongebied opgericht. Als de achtergrondconcentratie niet bekend is, wordt een aanvullend bemonsteringspunt gesitueerd in de hoofdwindrichting.
f) De bemonsteringspunten zijn zo mogelijk representatief voor soortgelijke locaties buiten de onmiddellijke omgeving ervan.
2. Bescherming van de vegetatie en de natuurlijke ecosystemen
Bemonsteringspunten met het oog op de bescherming van de vegetatie en de natuurlijke ecosystemen bevinden zich op meer dan 20 km van agglomeraties en op meer dan 5 km van andere bebouwde gebieden, industriële installaties, autosnelwegen, of hoofdwegen waarop meer dan 50.000 motorvoertuigen per dag worden geteld, Een bemonsteringspunt moet dus op een zodanige plaats worden ingericht dat het representatief is voor de luchtkwaliteit in een omringend gebied van minimaal 1000 km2. In het licht van de geografische omstandigheden of van de mogelijkheid om bijzonder kwetsbare gebieden te beschermen, kan bepaald worden dat een bemonsteringspunt op kortere afstand mag liggen of representatief mag zijn voor de luchtkwaliteit in een minder groot gebied.
C. Situering van de bemonsteringspunten op microschaal
Voor zover ze uitvoerbaar zijn, zijn de volgende overwegingen van toepassing:
- de luchtstroom rond de inlaat van de bemonsteringsbuis is onbelemmerd (in het algemeen binnen een hoek van ten minste 270° of 180° voor monsternemingspunten aan de rooilijn), zonder enige verstoring van de luchtstroom in de omgeving van de inlaat (normaal wordt enkele meters afstand gehouden van gebouwen, balkons, bomen en andere obstakels en monsternemingspunten die representatief zijn voor de luchtkwaliteit aan de rooilijn bevinden zich minstens op een afstand van 0,5 meter van het dichtstbijzijnde gebouw);
- de hoogte van de inlaat boven de grond ligt in het algemeen tussen 1,5 meter (ademhalingshoogte) en 4 meter. Een grotere hoogte kan ook nuttig zijn als het station representatief moet zijn voor een groot gebied en elke afwijking wordt volledig gedocumenteerd;
- de inlaat bevindt zich niet in de directe nabijheid van bronnen om te voorkomen dat de uitstoot daarvan rechtstreeks en zonder menging met de buitenlucht in de inlaatbuis terechtkomt;
```

