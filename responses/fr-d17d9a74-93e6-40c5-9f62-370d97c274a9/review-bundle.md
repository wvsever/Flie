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
  "seconds": 24.7,
  "detail": "run by the remote factory executor at 3cbec1b46f666d6cc25491e38005ab529f0b3e5c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.0,
  "detail": "run by the remote factory executor at 3cbec1b46f666d6cc25491e38005ab529f0b3e5c"
 }
]
```

## lk-1bd5a3d8-2465-4473-808c-daf7e71adea4

- inputSha256: `178b718e4ba2d69c3b0eafb828736cb98e1d42dac7a9f0aaa8ff586c1e30f68f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1bd5a3d8-2465-4473-808c-daf7e71adea4",
 "kind": "obligation",
 "title": "Archived dangerous-goods annex: IBC inspection authorisation prerequisites",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt."
  },
  {
   "id": "e2",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt."
  },
  {
   "id": "e3",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling."
  }
 ],
 "actor": {
  "text": "Owner or holder of intermediate bulk containers seeking permission to conduct own periodic inspections under annex point 2.2.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Maintain applicable ISO 9000-series certification, coverage for inspection-related damage and organisational independence of the inspection unit.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "These are only part of the conditions in point 2.2; other prerequisites and authorisation also apply.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (context)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens ��n keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (context)

```text
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

## lk-864272d3-0e10-4d82-86d8-40d917369d70

- inputSha256: `f60f1bf4e323ddfda260d9b1d10e1329c586e13a7a0d205d2309953acf7ced40`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-864272d3-0e10-4d82-86d8-40d917369d70",
 "kind": "obligation",
 "title": "Archived dangerous-goods annex: IBC inspection authorisation dossier",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op."
  },
  {
   "id": "e2",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :"
  },
  {
   "id": "e3",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- het rapport van de erkende instelling, bedoeld in 2.3;"
  },
  {
   "id": "e4",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;"
  },
  {
   "id": "e5",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- een afbeelding van het gebruikte waarmerk."
  },
  {
   "id": "e6",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-24531d00a08d286705c74e3e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren."
  }
 ],
 "actor": {
  "text": "Owner or holder applying under annex point 2.4; recognised institution; minister's delegate.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "Submit required inspection report, responsible-person identification and image of mark; recognised institution reports on prerequisite compliance and delegate grants permission if all point 2.2 conditions are satisfied.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.",
  "Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (context)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens ��n keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (context)

```text
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

## lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b

- inputSha256: `0a946e432381e73391c5142c6f59ae13238febb5f459f20078df4ffc969b5619`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3ac0d921-3f52-456a-9ae7-9ff5971f738b",
 "kind": "obligation",
 "title": "Archived dangerous-goods annex: IBC inspection register retention",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-e12be6a0c759bbf409f16f5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling."
  }
 ],
 "actor": {
  "text": "IBC owner or holder conducting inspections under annex point 2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Maintain register of completed inspections and make it available to the recognised institution.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At least five years.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.",
  "Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (context)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited)

```text
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context)

```text
- met vacu�m tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR ge�iste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacu�mtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door ��n der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

## lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78

- inputSha256: `13e9607bb262139442c4d79e21edb272fe72b158bffeffdb0462dfc944cb1494`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-afb018db-b83d-44b9-b87a-bf7c7ba00d78",
 "kind": "obligation",
 "title": "Archived dangerous-goods annex: authorised IBC owner annual oversight",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-9446543f63f186dd7122bcdd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling."
  }
 ],
 "actor": {
  "text": "IBC owner or holder authorised under annex point 2.4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Be subject to oversight by a recognised institution.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At least annually.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-6b12832ab5eb6f850671ddf2 (context)

```text
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
```

### dangerous-goods-royal-decree-2009 p-9446543f63f186dd7122bcdd (cited)

```text
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
- met vacu�m tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
```

### dangerous-goods-royal-decree-2009 p-ed7372eb9233426bcacd95f6 (context)

```text
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR ge�iste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacu�mtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door ��n der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
```

## lk-510c1a3a-0552-412b-bb82-464147b6a031

- inputSha256: `9825577b036664bda1374f93f70d4dc87c8c908c895c412d1ea40909413bbc95`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-510c1a3a-0552-412b-bb82-464147b6a031",
 "kind": "deadline",
 "title": "Archived dangerous-goods annex: IBC oversight deficiency follow-up",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-e12be6a0c759bbf409f16f5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in."
  },
  {
   "id": "e2",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-e12be6a0c759bbf409f16f5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren."
  }
 ],
 "actor": {
  "text": "Recognised institution and minister's delegate.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Follow up identified deficiencies and notify delegate; on repeated deficiencies at follow-up, notify immediately and delegate withdraws inspection permission.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Follow-up visit by same institution within three months; immediate notification if deficiencies recur.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.",
  "Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (context)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited)

```text
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context)

```text
- met vacu�m tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR ge�iste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacu�mtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door ��n der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

## lk-3af68da0-0648-4308-bd7d-ca5da78cd368

- inputSha256: `f58e471b7b6def3e4491d8d88ef6d48cb6307693ea8877a45e5f27d75ad728d5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3af68da0-0648-4308-bd7d-ca5da78cd368",
 "kind": "financial",
 "title": "Archived dangerous-goods annex: IBC oversight cost allocation",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-dc47db23-f224-4393-98da-28d731891051"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dangerous-goods-royal-decree-2009",
   "sourceSha256": "5060502071d74e4c5d29d6c93c941d3610270c8551f9657e5fe97282ad863eab",
   "passageId": "p-e12be6a0c759bbf409f16f5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's."
  }
 ],
 "actor": {
  "text": "IBC owner or holder within annex point 2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Bear costs of inspections by recognised institution.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived base/annex provision; verify regional and modal applicability, successor legislation, the correct annex version and current ADR/RID before applying. Repeated annex extracts are not independent legal duties.",
  "Replacement characters, where present, reflect canonical archive extraction; consult readable original.",
  "Research proposition reviewed by Opus against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.",
  "Evidence moved on 10 December 2026 from the Flemish Region version of the annex to the same wording in the base annex (art. N), because the proposition is stated for Belgium; the two versions read the same at these points in the archived copy."
 ]
}
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (context)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerci�le- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1� volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2� datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited)

```text
3� de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4� de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5� de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste ��n maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in Belgi�, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd v��r 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context)

```text
- met vacu�m tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR ge�iste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacu�mtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in Belgi� wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door ��n der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

