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
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at a6e52ca9f271bd012e63cb070922e967ca7250ec"
 }
]
```

## lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e

- inputSha256: `bbca5dcb00d2f3d2dc7b95db8df696a3f6712214993f72150b094adf9b5e173d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d94155f88de956bb924113cc (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7ee85cd1a6cdf5056db532c5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e","kind":"definition","title":"Definition of air for the air-quality standards and policy tasks of VLAREM II part 2 (art. 1.1.2, definition 21°, as replaced by art. 1 of the decree of 1 October 2026, from 11 December 2026): 'lucht' is outdoor air in the troposphere, excluding places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work where health and safety provisions at the workplace apply and to which members of the public normally have no access","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-7ee85cd1a6cdf5056db532c5","versionStart":"2026-12-11","quote":"21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"ART 1. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Definition in VLAREM II art. 1.1.2 for part 2 (environmental quality standards and policy tasks for air); it addresses no one directly and governs where the air-quality standards are assessed.","evidenceIds":["e1","e2"]},"action":{"text":"Defines 'lucht' (air) as outdoor air in the troposphere.","evidenceIds":["e2"]},"exceptions":[{"text":"Excluded are places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work of 28 April 2017 where workplace health and safety provisions apply and to which members of the public normally have no access.","evidenceIds":["e2"]}],"timing":[{"text":"The new definitions block replaces the previous one from 11 December 2026 (arts. 1 and 42).","evidenceIds":["e3","e4"]}],"limitations":["The cited provision 'artikel III.1-1.2, eerste lid' does not appear in the archived Codex on well-being at work (`wellbeing-at-work-code-2017`); the workplace definition is in art. III.1-1, first paragraph, whose second paragraph excludes, among others, temporary or mobile construction sites from title III.1. Whether the exclusion in definition 21° covers a construction site, a yard or a depot therefore cannot be settled from the text; a human must check the reference and the authentic Gazette text.","The previous definition (VLAREM II art. 1.1.2, archived `flemish-vlarem-ii-1995`, definition 22°) already excluded workplaces in buildings of the undertaking or establishment and other places on its premises to which workers have access and the public normally has none; the change is mainly a new formulation by reference to the Codex.","The exclusion means the ambient-air standards of annex 2.5.3.1 are not assessed at such workplaces; it says nothing about occupational exposure limits for dust, asbestos or exhaust fumes, which follow the Codex on well-being at work. Flie must not present ambient-air values as workplace or worker-exposure limits.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d94155f88de956bb924113cc (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 1. (vanaf 2026-12-11)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:
“DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m3).uur, tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7ee85cd1a6cdf5056db532c5 (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van 3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
27° oxidatief potentieel van zwevende deeltjes: een maat voor het vermogen van zwevende deeltjes om potentiële doelmoleculen te oxideren;
28° ozonprecursoren: stoffen die bijdragen tot de vorming van ozon in de onderste luchtlagen;
29° percentielwaarde Xq: de waarde die op de volgende wijze wordt berekend uit de waarden die over het hele jaar worden gemeten: alle werkelijk gemeten waarden, afgerond op de eenheid van 1 μg/m³, behalve voor de parameters waarvoor een grenswaarde < 5 μg/m³ is voorgeschreven, in welk geval er wordt afgerond op 0,01 μg/m³, worden op een rij gezet en voor elk meetpunt in de volgorde van grootte: X1 ≤ X2 ≤ X3 ≤ .....≤ Xk ≤ ..... ≤ Xn-1 ≤ Xn. Het q-percentiel is de waarde van het element met volgnummer k, waarbij k berekend wordt met de volgende formule: k = q x n, waarbij:
a) q = 0,98 voor het 98ste percentiel, 0,50 voor het 50ste percentiel, enzovoort;
b) n = het aantal werkelijk gemeten waarden.
De berekende waarde van k wordt afgerond op het meest nabijgelegen gehele getal. De percentielwaarde wordt maar als geldig beschouwd als ten minste 75% van de mogelijke waarden beschikbaar zijn en voor het bewuste meetpunt zo veel mogelijk gelijk over de hele referentieperiode zijn verdeeld;
30° PM2,5: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM2,5 NBN EN 12341 passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 2,5 μm;
31° PM10: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM10 NBN EN 12341, passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 10 µm;
32° polycyclische aromatische koolwaterstoffen: organische verbindingen die bestaan uit ten minste twee versmolten aromatische ringen die volledig uit koolstof en waterstof bestaan;
33° ruimtelijke representativiteit: een beoordelingsbenadering waarbij de meetgegevens over de luchtkwaliteit die op een bemonsteringspunt waargenomen zijn, representatief zijn voor een duidelijk afgebakend geografisch gebied, voor zover het verschil tussen de meetgegevens binnen dat gebied en de meetgegevens die op het bemonsteringspunt waargenomen zijn, een vooraf bepaald tolerantieniveau niet overschrijdt;
34° ruraleachtergrondlocaties: plaatsen in landelijke gebieden met een lage bevolkingsdichtheid waar de niveaus representatief zijn voor de blootstelling van de rurale bevolking in het algemeen, de vegetatie en de natuurlijke ecosystemen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

