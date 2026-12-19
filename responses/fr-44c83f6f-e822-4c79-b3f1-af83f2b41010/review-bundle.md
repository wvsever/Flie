# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 1d11f5c103e62e4b9608ff5f84141cfafcd0abf1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 1d11f5c103e62e4b9608ff5f84141cfafcd0abf1"
 }
]
```

## lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d

- inputSha256: `c868a6974ed3bc9f808491122681e0d663347e297a73f85fc73f8f26547222b1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b196ea6621681caaf187ca23 (context), flemish-vlarem-ii-1995/p-370c3425fda3b2439ee83657 (cited), flemish-vlarem-ii-1995/p-c3de5d26e0f3ee3198002b78 (context), flemish-vlarem-ii-1995/p-f7e135b5e4943923446384af (context), flemish-vlarem-ii-1995/p-e7999b777417aa49f2cd29ca (cited), flemish-vlarem-ii-1995/p-c0f382fe074ab1453d8aeb7f (context), flemish-vlarem-ii-1995/p-a1197ef25655f8e47f7c9317 (context), flemish-vlarem-ii-1995/p-be1234e9a5ebb748a76f1e2c (cited), flemish-vlarem-ii-1995/p-46c429cb0dc53b5e68d82258 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d","kind":"obligation","title":"VLAREM II arts. 5.2.2.1.0, 5.2.2.1.3 § 3 and 5.2.2.1.4 § 2: at a recycling park (rubric 2.2.1.b), collected asbestos-cement waste and other waste with bonded asbestos is stored separately from the other construction and demolition waste, may undergo no operation other than sorting, and every necessary measure is taken to prevent the spread of fibres; a mini recycling park may not collect asbestos-containing material","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-370c3425fda3b2439ee83657","versionStart":"2019-10-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7999b777417aa49f2cd29ca","versionStart":"2019-10-01","quote":"§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be1234e9a5ebb748a76f1e2c","versionStart":"2019-10-01","quote":"§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark."}],"actor":{"text":"Operator of a recycling park classified under rubric 2.2.1.b) (subsection 5.2.2.1).","evidenceIds":["e1"]},"action":{"text":"Store collected bonded-asbestos waste apart from other construction and demolition waste, perform no operation on it other than sorting, and prevent fibre release.","evidenceIds":["e2"]},"conditions":[{"text":"The waste is asbestos-cement waste or other waste in which asbestos is present in bonded form.","evidenceIds":["e2"]}],"exceptions":[{"text":"A mini recycling park may not collect asbestos-containing material at all.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","These rules bind the recycling-park operator, not the person delivering waste; municipal acceptance rules (quantities, packaging, who may deliver) are set elsewhere and were not read.","Waste with non-bonded (friable) asbestos is not addressed by these passages.","Research proposition rejected by Fable, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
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

### flemish-vlarem-ii-1995 p-b196ea6621681caaf187ca23 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 9. De afwatering van de omliggende percelen mag niet worden gehinderd.
```

### flemish-vlarem-ii-1995 p-370c3425fda3b2439ee83657 (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART 5.2.2.1.0. (vanaf 2019-10-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in rubriek 2.2.1.b) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c3de5d26e0f3ee3198002b78 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
ART. 5.2.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f7e135b5e4943923446384af (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 2. De containers voor afgewerkte motorolie, die tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een maximum inhoudsvermogen van 2 x 1.000 liter mogen hebben, worden geplaatst in een vloeistofdichte en oliebestendige inkuiping met een inhoud die tenminste gelijk is aan de inhoud van de daarin opgestelde oliecontainers.
```

### flemish-vlarem-ii-1995 p-e7999b777417aa49f2cd29ca (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 3. Het ingezamelde asbestcementafval of ander asbesthoudend afval waarin asbest in gebonden vorm aanwezig is, moet gescheiden van de rest van het bouw- en sloopafval worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-c0f382fe074ab1453d8aeb7f (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§ 4. De ingezamelde elektrische en elektronische toestellen worden op een milieuverantwoorde wijze opgeslagen. Koel- en vriestoestellen worden droog en zodanig geplaatst dat het koelcircuit niet kan beschadigd worden. Beeldschermen worden in intacte toestand opgeslagen.
```

### flemish-vlarem-ii-1995 p-a1197ef25655f8e47f7c9317 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§1. In de vergunningsaanvraag voor een minirecyclagepark moet aangetoond worden door de benutte oppervlakte of het type containers en de frequentie van lediging dat het park zich richt op kleine hoeveelheden in functie van de actieradius.
```

### flemish-vlarem-ii-1995 p-be1234e9a5ebb748a76f1e2c (cited by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§2. Inzameling van asbesthoudend materiaal is niet toegestaan op het minirecyclagepark.
```

### flemish-vlarem-ii-1995 p-46c429cb0dc53b5e68d82258 (context by lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d)

```text
§3. In afwijking van de algemene bepalingen voor inrichtingen voor de verwerking van afvalstoffen zijn voor minirecyclageparken de volgende bepalingen niet van toepassing:
1° Artikel 5.2.1.2, § 5, vierde lid, inzake de controle van de aangevoerde afvalstoffen;
2° Artikel 5.2.1.5, § 2, inzake de toegankelijkheid en verkeersveiligheid van de inrichting;
3° Artikel 5.2.1.5, § 3, inzake de aanleg van parkeerruimte;
4° Artikel 5.2.1.5, § 5, inzake het groenscherm. Er wordt wel maximaal gestreefd naar de afscherming van het minirecyclagepark.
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

