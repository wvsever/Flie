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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-d3b6a51c-72e1-4ad0-9d83-a126c5f8e974

- inputSha256: `67c99b3f6a6ee3d6c192087cb8e86d30d00c9eed20011e3f89b0dce690384d12`
- dependencyDigests: `{}`
- passages: p-000628d5763d81a744aba026 (context), p-b6510ac1d79bfd4a053b6b23 (cited), p-306f98a9b89c289a9f38de43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3b6a51c-72e1-4ad0-9d83-a126c5f8e974","kind":"reference","title":"EPB contractor quality controls: enabling provision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b6510ac1d79bfd4a053b6b23","versionId":"1407460","versionStart":"2020-11-07","quote":"De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May impose contractor quality requirements and controls in applying the methods in annexes V to XIII","evidenceIds":["e1"]},"limitations":["Archived article 9.1.32/1., publisher version 1407460; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Enabling power only; does not itself specify a mandatory contractor certification or control."]}
```

## lk-3c6d9e12-92c1-4e7a-b6d8-0fe352c9a817

- inputSha256: `3025f5bd17aaf14e61cf6d9ce949b95b861f7f47026ad108f47481899b2c424f`
- dependencyDigests: `{}`
- passages: p-519122bbe2a53caaeb48415c (context), p-670e3e732736b3fe627c7028 (cited), p-55662e5c07b8ced7c9276bc6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c6d9e12-92c1-4e7a-b6d8-0fe352c9a817","kind":"obligation","title":"Enterprise energy audit: implementation of profitable measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-670e3e732736b3fe627c7028","versionId":"1454241","versionStart":"2022-12-12","quote":"§ 4. De exploitant voert binnen drie jaar, na de indiening van de energieaudit onderneming, alle maatregelen uit de energieaudit onderneming met een interne rentevoet van minstens 13% uit."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-670e3e732736b3fe627c7028","versionId":"1454241","versionStart":"2022-12-12","quote":"Op gemotiveerd verzoek van de exploitant bij het VEKA kan het VEKA de termijn verlengen of kan het VEKA vrijstelling verlenen voor de uitvoering van die maatregelen. In het verzoek toont de exploitant met gegronde economische of financiële redenen aan dat de voormelde termijn niet kan gehaald worden of dat de interne rentevoet lager geworden is dan de interne rentevoet, vermeld in het eerste lid."}],"actor":{"text":"Establishment operator","evidenceIds":["e1","e2"]},"action":{"text":"Implement audit measures meeting the internal rate of return threshold","evidenceIds":["e1","e2"]},"exceptions":[{"text":"VEKA may extend or exempt upon motivated request demonstrating sound economic or financial reasons or a reduced return.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within three years after submitting the enterprise energy audit.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Internal rate of return at least 13%.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.5.13., publisher version 1454241; start metadata 2022-12-12T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6

- inputSha256: `145f1aa17c3a4a24d2306b505d462a539d1bc575602470ebbbf9f5c72bd69379`
- dependencyDigests: `{}`
- passages: p-934b696d12b08179bd6f16da (context), p-3c831183ca5d7ef40b54a881 (cited), p-170fe3156cddfcfb9cc5177b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6","kind":"deadline","title":"Heat and cooling network annual VEKA reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:"}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"Report specified prior-calendar-year data separately per network to VEKA","evidenceIds":["e1"]},"timing":[{"text":"First report by 1 July 2019; subsequently annually before 31 March.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.1/1., publisher version 1414534; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Full reporting fields and units appear in subsequent blocks and require separate review."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-000628d5763d81a744aba026 (context by lk-d3b6a51c)

```text
§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen.
De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%.
De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt.
Minstens de helft van de controles ter plaatse heeft betrekking op de correctheid van de gerapporteerde lekdebieten (bij luchtdichtheid) of mechanische debieten (bij ventilatiesystemen).
De organisator van een kwaliteitskader garandeert dat een luchtdichtheidsmeter respectievelijk ventilatieverslaggever op het ogenblik waarop deze het resultaat van de meting doorstuurt, niet kan weten of dat resultaat gecontroleerd zal worden of niet.
De organisator van een kwaliteitskader beschikt over een door de betrokken partijen alsook door de overheid te consulteren databank van de afgeleverde conformiteitsverklaringen waarvan de dataveiligheid is gegarandeerd en het beheer ervan voldoet aan de privacywetgeving. De organisator van een kwaliteitskader heeft een beleid met bijhorende procedures om de vertrouwelijkheid van gevoelige informatie te waarborgen.
De organisator van een kwaliteitskader is onpartijdig. Om als onpartijdig te worden beschouwd, mag de organisator van een kwaliteitskader geen leden of bestuurders hebben die zelf ook luchtdichtheidsmetingen uitvoeren of ventilatieverslagen opmaken in het kader van deze wetgeving.
```

### flemish-energy-decree-2010 p-b6510ac1d79bfd4a053b6b23 (cited by lk-d3b6a51c)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-306f98a9b89c289a9f38de43 (context by lk-d3b6a51c)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-519122bbe2a53caaeb48415c (context by lk-3c6d9e12)

```text
§ 3. Het VEKA stelt een sjabloon van de energieaudit onderneming ter beschikking.
```

### flemish-energy-decree-2010 p-670e3e732736b3fe627c7028 (cited by lk-3c6d9e12)

```text
§ 4. De exploitant voert binnen drie jaar, na de indiening van de energieaudit onderneming, alle maatregelen uit de energieaudit onderneming met een interne rentevoet van minstens 13% uit.
Op gemotiveerd verzoek van de exploitant bij het VEKA kan het VEKA de termijn verlengen of kan het VEKA vrijstelling verlenen voor de uitvoering van die maatregelen. In het verzoek toont de exploitant met gegronde economische of financiële redenen aan dat de voormelde termijn niet kan gehaald worden of dat de interne rentevoet lager geworden is dan de interne rentevoet, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-55662e5c07b8ced7c9276bc6 (context by lk-3c6d9e12)

```text
§ 1. De energieaudit onderneming heeft een geldigheidsduur van vier jaar vanaf de datum waarop de energieaudit onderneming werd ingediend in de webapplicatie.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (context by lk-3c831183)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (cited by lk-3c831183)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-170fe3156cddfcfb9cc5177b (context by lk-3c831183)

```text
Voor elke warmtekrachtinstallatie stelt de exploitant jaarlijks voor 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, het brandstofverbruik per type brandstof, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden.
```

