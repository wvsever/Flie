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
  "seconds": 11.6,
  "detail": "run by the remote factory executor at a151346398b263a5900b763cf0e124b8699a2ac9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at a151346398b263a5900b763cf0e124b8699a2ac9"
 }
]
```

## lk-00105970-1905-4e15-979b-9894e588b6ca

- inputSha256: `380e3343c71270b72cf2454dbb2b1129d3a388d58a54b3f3cc5a5d6c4199331f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-00105970-1905-4e15-979b-9894e588b6ca",
 "kind": "obligation",
 "title": "REACH Annex XII — downstream-user additional assessment information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-20be1faa4da3e2d8bfb0271c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de downstreamgebruiker van oordeel is dat voor de opstelling van zijn chemischeveiligheidsrapport meer informatie nodig is dan die welke de leverancier heeft verstrekt, dient de downstreamgebruiker die informatie te verzamelen."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor elk gebruik dat niet overeenkomt met de voorwaarden"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor elk gebruik dat hem door zijn leverancier is afgeraden."
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:"
  },
  {
   "id": "e5",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is niet verplicht, overeenkomstig artikel 31"
  },
  {
   "id": "e6",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;"
  },
  {
   "id": "e7",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof"
  },
  {
   "id": "e8",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3ab8c8c096a20fac97f8fd66",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat"
  },
  {
   "id": "e9",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3ab8c8c096a20fac97f8fd66",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2"
  },
  {
   "id": "e10",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3ab8c8c096a20fac97f8fd66",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onderzoek en ontwikkeling gericht op producten en procedés"
  }
 ],
 "actor": {
  "text": "Downstream user preparing a chemical safety report.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Collect further information needed for the report.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Downstream user considers supplier-provided information insufficient for the report.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "For a mandatory downstream-user chemical safety report, Article 37(4) concerns use outside the supplied exposure scenario or use-and-exposure category, or use advised against by the supplier, subject to its six exemptions. Annex XII Step 2 concerns gathering additional information when necessary to prepare the report, not a general requirement for every chemical user.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 37(4)(a)–(f) removes the obligation to prepare a report where: no safety data sheet is required under Article 31; supplier is not required to prepare a report under Article 14; downstream user uses less than one tonne of the substance per year in total; the applied or recommended exposure scenario includes at least the supplied scenario's conditions; substance concentration in a mixture is below Article 14(2) limits; or qualifying product/process-oriented research and development with adequate risk control. These are exceptions to mandatory report preparation, not a waiver of Step 2 for a report that is actually prepared or of other risk-management duties.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex XII; check Article 37 report triggers and Annex XII provisions on testing proposals. Not a general requirement for every chemical user.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule.",
  "LR5 improvement 2026-12-11 (GPT-6.2, owner-directed draft): made Article 37(4) report trigger and exemptions explicit with archived evidence; keep the Annex XII Step 2 duty distinct. Verify the annual quantity wording in the complete Article 37(4)(c), other Article 38 duties and the applicable legal date. An exact reviewed dependency target was not identified in the proposition index; do not invent one. Prior formal Opus review no longer binds the changed digest and is preserved in git history."
 ]
}
```

### eu-reach-regulation-1907-2006 p-9234c19e03f7be0cdc55de03 (context)

```text
de stof wordt gedurende alle fabricage- en productiefasen met inbegrip van de afvalverwerking van de stof gedurende deze fasen overeenkomstig de in artikel 18, lid 4, onder a) tot en met f), gespecificeerde voorwaarden verwerkt.
3.3.
De specifieke gebruiksomstandigheden moeten overeenkomstig artikel 31 of artikel 32, naargelang het geval, via de toeleveringsketen worden medegedeeld.
▼C1
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
▼M51
INLEIDING
Deze bijlage beschrijft hoe downstreamgebruikers moeten beoordelen en documenteren dat de risico's die voortvloeien uit de stoffen die ze gebruiken voldoende beheerst worden tijdens een gebruik dat niet vermeld is op het veiligheidsinformatieblad dat aan hen is verstrekt en hoe andere gebruikers verderop in de toeleveringsketen de risico's afdoende kunnen beheersen. De beoordeling moet de levenscyclus van de stof bestrijken, vanaf de ontvangst door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen. De beoordeling heeft betrekking op het gebruik van de stof als dusdanig, in een mengsel of in een voorwerp.
De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen. De motiveringen en conclusies uit de beoordeling moeten relevant zijn voor de nanovormen, vanaf de ontvangst daarvan door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen.
Bij de uitvoering van een chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport, dienen downstreamgebruikers rekening te houden met de informatie die zij van de leverancier van de chemische stof overeenkomstig artikelen 31 en 32 van deze verordening hebben ontvangen.
Indien nanovormen van de stof door hun eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waarbij ervoor wordt gezorgd dat er informatie op basis van meeteenheden naar massa beschikbaar is.
Wanneer overeenkomstig andere communautaire wetgeving uitgevoerde beoordelingen (bijvoorbeeld risicobeoordelingen die krachtens Verordening (EEG) nr. 793/93 zijn uitgevoerd) beschikbaar en relevant zijn, dient hiermee rekening te worden gehouden in de chemischeveiligheidsbeoordeling en dient dit tot uiting te komen in het chemischeveiligheidsrapport. Wanneer van dergelijke beoordelingen wordt afgeweken, moet hier een motivering voor worden gegeven. Met beoordelingen die overeenkomstig andere internationale en nationale programma's zijn uitgevoerd, kan ook rekening worden gehouden.
De procedure die de downstreamgebruiker bij de uitvoering van de chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport volgt, omvat de volgende drie stappen:
▼C1
STAP 1: ONTWIKKELING VAN BLOOTSTELLINGSSCENARIO'S
De downstreamgebruiker ontwikkelt overeenkomstig bijlage I, punt 5, blootstellingsscenario's voor de gebruiken die niet vermeld zijn in het veiligheidsinformatieblad dat hem is verstrekt.
STAP 2: ZO NODIG EEN VERFIJNING VAN DE BEOORDELING VAN DE GEVAREN DOOR DE LEVERANCIER
Indien de downstreamgebruikers de beoordeling van de gevaren en de PBT-beoordeling in het veiligheidsinformatieblad geschikt acht, is geen verdere gevaren-, PBT- en zPzB-beoordeling meer nodig. In dat geval gebruikt hij de relevante gegevens van de informatie die de leverancier voor de karakterisering van het risico heeft verstrekt. Dit wordt vermeld in het chemischeveiligheidsrapport.
▼M51
```

### eu-reach-regulation-1907-2006 p-20be1faa4da3e2d8bfb0271c (cited)

```text
Indien nanovormen van de stof door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet de beoordeling betrekking hebben op de gevaren-, PBT- en zPzB-beoordeling van de nanovorm(en) zoals gebruikt.
▼C1
Indien de downstreamgebruiker de beoordeling in het hem verstrekte veiligheidsinformatieblad niet geschikt acht, voert hij de naar zijn inzicht toepasselijke beoordeling uit overeenkomstig de punten 1 tot en met 4 van bijlage I.
▼M51
Wanneer de downstreamgebruiker van oordeel is dat voor de opstelling van zijn chemischeveiligheidsrapport meer informatie nodig is dan die welke de leverancier heeft verstrekt, dient de downstreamgebruiker die informatie te verzamelen. Indien deze informatie alleen kan worden verkregen door de uitvoering van proeven op gewervelde dieren, moet hij bij het Agentschap een voorstel voor een teststrategie indienen overeenkomstig artikel 38. Hij legt daarin uit waarom hij aanvullende informatie nodig acht. In afwachting van de resultaten van de aanvullende proeven legt hij in zijn chemischeveiligheidsrapport vast welke risicobeheersmaatregelen hij toepast om het onderzochte risico te beheersen. De hierboven genoemde vastlegging heeft ook betrekking op alle nanovormen die door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken. Die informatie moet relevant zijn voor de nanovormen.
▼C1
Na afloop van het aanvullende onderzoek past de downstreamgebruiker waar nodig het chemischeveiligheidsrapport en het eventueel vereiste veiligheidsinformatieblad aan.
STAP 3: KARAKTERISERING VAN HET RISICO
Voor elk nieuw blootstellingsscenario wordt een karakterisering van het risico uitgevoerd overeenkomstig bijlage I, punt 6. De karakterisering van het risico wordt in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt in de desbetreffende rubrieken van het veiligheidsinformatieblad samengevat.
Bij de opstelling van blootstellingsscenario's zullen voorlopige veronderstellingen over de operationele omstandigheden en de risicobeheersmaatregelen moeten worden gemaakt. Indien de voorlopige veronderstellingen leiden tot een risicokarakterisering die wijst op een onvoldoende bescherming van de gezondheid van de mens en het milieu, dient het proces te worden herhaald met een of meerdere gewijzigde factoren, totdat een voldoende beheersing kan worden aangetoond. Zulks kan aanvullende informatie over het gevaar of de blootstelling vereisen of een passende wijziging van het proces, de operationele omstandigheden of de risicobeheersmaatregelen. Daarom kan herhaling nodig zijn enerzijds bij de ontwikkeling en herziening van de (initiële) blootstellingsscenario's, waarbij het gaat om de ontwikkeling en toepassing of aanbeveling van risicobeheersmaatregelen, en anderzijds vanwege de noodzaak om nadere informatie te genereren voor de definitieve blootstellingsscenario's. Het genereren van nadere informatie is bedoeld om tot een exactere risicokarakterisering te komen, gebaseerd op een verfijning van de beoordeling van de gevaren of van de blootstelling.
De downstreamgebruiker dient een chemischeveiligheidsrapport op te stellen waarin hij zijn chemischeveiligheidsbeoordeling in detail uiteenzet door gebruikmaking van deel B, rubrieken 9 en 10, van de indeling als bedoeld in bijlage I, punt 7, en, zo nodig, van de overige rubrieken daarvan.
In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur vermelde risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de in de blootstellingsscenario's voor het geïdentificeerde gebruik vermelde risicobeheersmaatregelen aan alle bekende gebruikers verderop in de toeleveringsketen worden meegedeeld.
▼M11
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
Deze bijlage bevat de criteria ter identificatie van persistente, bioaccumulerende en toxische stoffen (PBT-stoffen) en zeer persistente en zeer bioaccumulerende stoffen (zPzB-stoffen), alsmede de informatie die in overweging moet worden genomen bij het beoordelen van de P-, B- en T-eigenschappen van een stof.
Voor de identificatie van PBT-stoffen en zPzB-stoffen wordt de bewijskracht bepaald met behulp van het oordeel van deskundigen, door alle relevante en beschikbare informatie in punt 3.2 te vergelijken met de in punt 1 bedoelde criteria. Dat geldt in het bijzonder indien de in punt 1 bedoelde criteria niet rechtstreeks op de beschikbare informatie kunnen worden toegepast.
Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over de identificatie van een PBT- of een zPzB-stof in samenhang wordt beschouwd, bijvoorbeeld de resultaten van monitoring en modellering, geschikte in-vitrotests, relevante gegevens over effecten bij dieren, informatie afkomstig uit de categoriebenadering (groepering, „read-across”), (Q)SAR-resultaten, gegevens over effecten bij mensen, zoals gegevens over beroepsmatige blootstelling en gegevens uit ongevallendatabanken, epidemiologische en klinische studies en goed gedocumenteerde casusverslagen en waarnemingen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
De informatie die gebruikt wordt bij de beoordeling van de PBT/zPzB-eigenschappen moet gebaseerd zijn op onder relevante omstandigheden verkregen gegevens.
Bij de identificatie dient ook rekening te worden gehouden met de PBT/zPzB-eigenschappen van relevante bestanddelen en relevante omzettings- en/of afbraakproducten van een stof.
```

### eu-reach-regulation-1907-2006 p-723f96747fdbdd1293c0d6b7 (context)

```text
Deze bijlage is van toepassing op alle organische stoffen, inclusief organometalen.
1. CRITERIA TER IDENTIFICATIE VAN PBT- EN zPzB-STOFFEN
1.1. PBT-stoffen
Een stof die voldoet aan de persistentie-, bioaccumulatie- en toxiciteitscriteria van de punten 1.1.1, 1.1.2 en 1.1.3 wordt beschouwd als een PBT-stof.
1.1.1. Persistentie
Een stof voldoet aan het persistentiecriterium (P) in een van de volgende situaties:
a)
de halfwaardetijd in zeewater is langer dan 60 dagen;
b)
de halfwaardetijd in zoet of estuarien water is langer dan 40 dagen;
c)
de halfwaardetijd in marien sediment is langer dan 180 dagen;
d)
de halfwaardetijd in zoetwatersediment of sediment van estuaria is langer dan 120 dagen;
e)
de halfwaardetijd in de bodem is langer dan 120 dagen.
1.1.2. Bioaccumulatie
Een stof voldoet aan het bioaccumulatiecriterium (B) als de bioconcentratiefactor bij aquatische soorten groter is dan 2 000 .
1.1.3. Toxiciteit
Een stof voldoet aan het toxiciteitscriterium (T) in een van de volgende situaties:
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

## lk-442912f8-44e1-429a-9dc0-af77221fec81

- inputSha256: `9a3f05d9443b434e42b1ce4907c888a73dc432b498d377fa6e98e7874d92ec7b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-442912f8-44e1-429a-9dc0-af77221fec81",
 "kind": "obligation",
 "title": "REACH Article 33(2) — consumer information request for articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d551cd1f36c9232f749b1a78",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-d551cd1f36c9232f749b1a78",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek."
  }
 ],
 "actor": {
  "text": "Supplier of an article containing a relevant substance.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Give the requesting consumer sufficient known information for safe use, including at least the substance name, free of charge.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Consumer request; substance meets Article 57 criteria and Article 59(1) condition.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within 45 days of receiving the request.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "More than 0.1% by weight (w/w).",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "The Dutch archived wording is unusual; independently verify the Candidate List and authoritative language versions, article-level concentration calculation and scope. Article 33(1) imposes a separate supply-chain duty.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (cited)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (context)

```text
Artikel 34
Verplichting om hogerop in de toeleveringsketen informatie door te geven over stoffen en ►M3 mengsels ◄
Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄ geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:
a)
nieuwe informatie over gevaarlijke eigenschappen, ongeacht het betrokken gebruik;
b)
alle overige informatie die twijfel kan doen ontstaan over de geschiktheid van de risicobeheersmaatregelen die in een aan hen verstrekt veiligheidsinformatieblad zijn vermeld, zulks uitsluitend voor geïdentificeerd gebruik.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen.
```

## lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c

- inputSha256: `9c07bd8c129717ab0f4ad68b217acb2ec580c01c643cc7808c3a9f0ee3f87a86`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c",
 "kind": "obligation",
 "title": "REACH Annex II 6 — accidental release information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5bd50b8d2ba24ae9a01b9f17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-5bd50b8d2ba24ae9a01b9f17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen."
  }
 ],
 "actor": {
  "text": "Supplier compiling a safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Include appropriate accidental-release recommendations and distinguish large from small spills where hazard depends substantially on quantity.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "This is a document-content requirement, not an actual emergency-response instruction. Follow substance-specific SDS and qualified safety procedures.",
  "Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-4b7d5d067e659e4a83ca8807 (context)

```text
4.1.2. Geef aan:
a)
of onmiddellijke medische verzorging vereist is en of na een blootstelling uitgestelde effecten kunnen worden verwacht;
b)
of het wenselijk is de blootgestelde persoon in de frisse lucht te brengen;
c)
of het wenselijk is kleding en schoenen van de blootgestelde persoon te verwijderen en te hanteren, en
d)
of persoonlijke beschermingsmiddelen wenselijk zijn voor de personen die de eerste hulp verlenen.
4.2. Belangrijkste acute en uitgestelde symptomen en effecten
Verstrek kort samengevatte informatie over de belangrijkste acute en uitgestelde symptomen en effecten van blootstelling.
4.3. Vermelding van eventueel noodzakelijke onmiddellijke medische verzorging en speciale behandeling
Verstrek zo nodig informatie over klinische proeven en medische monitoring voor uitgestelde effecten, alsook specifieke details over tegengiffen (wanneer die bekend zijn) en contra-indicaties.
Voor sommige stoffen of mengsels kan het van belang zijn nadrukkelijk te vermelden dat speciale voorzieningen voor specifieke en onmiddellijke verzorging op de werkplek beschikbaar moeten zijn.
5. RUBRIEK 5: Brandbestrijdingsmaatregelen
Beschrijf in deze rubriek van het veiligheidsinformatieblad de voorschriften voor de bestrijding van een brand veroorzaakt door of in de nabijheid van de stof of het mengsel.
5.1. Blusmiddelen
Geschikte blusmiddelen:
verstrek informatie over de geschikte blusmiddelen.
Ongeschikte blusmiddelen:
```

### eu-reach-regulation-1907-2006 p-5bd50b8d2ba24ae9a01b9f17 (cited)

```text
geef aan of bepaalde blusmiddelen ongeschikt zijn in een specifieke situatie waarbij de stof of het mengsel betrokken is (bv. vermijd middelen onder hoge druk, die zouden kunnen leiden tot het ontstaan van een potentieel explosief mengsel van stof en lucht).
5.2. Speciale gevaren die door de stof of het mengsel worden veroorzaakt
Verstrek informatie over gevaren die door de stof of het mengsel kunnen worden veroorzaakt, zoals gevaarlijke verbrandingsproducten die zich vormen wanneer de stof of het mengsel brandt, bijvoorbeeld: “kan bij brand giftige koolmonoxidedampen produceren” of “produceert bij verbranding zwavel- en stikstofoxiden”.
5.3. Advies voor brandweerlieden
Geef advies over beschermende maatregelen die bij de bluswerkzaamheden moeten worden genomen, zoals “recipiënten met een waterstraal koel houden”, en over speciale beschermende uitrusting voor brandweerlieden, zoals laarzen, overalls, handschoenen, oog- en gezichtsmaskers en ademhalingsapparatuur.
6. RUBRIEK 6: Maatregelen bij het accidenteel vrijkomen van de stof of het mengsel
In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken. Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen. Wanneer volgens de procedures voor insluiting en terugwinning verschillende praktijken vereist zijn, moeten die in het veiligheidsinformatieblad worden vermeld.
6.1. Persoonlijke voorzorgsmaatregelen, beschermingsmiddelen en noodprocedures
6.1.1. Voor andere personen dan de hulpdiensten
Verstrek advies in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals:
a)
het dragen van passende beschermende uitrusting (met inbegrip van de persoonlijke beschermingsmiddelen in rubriek 8 van het veiligheidsinformatieblad) om besmetting van de huid, de ogen en de eigen kleding te voorkomen;
b)
verwijdering van ontstekingsbronnen, maatregelen voor voldoende ventilatie, tegengaan van stofvorming, en
c)
noodprocedures zoals de noodzaak om de gevarenzone te evacueren of een deskundige te raadplegen.
6.1.2. Voor de hulpdiensten
Verstrek advies over de geschiktheid van stoffen voor persoonlijke beschermende kleding (zoals “geschikt: butyleen”; “niet geschikt: pvc”).
6.2. Milieuvoorzorgsmaatregelen
Verstrek advies over milieuvoorzorgsmaatregelen die moeten worden genomen in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals vermijden dat het product in afvoerkanalen, oppervlaktewater of grondwater terechtkomt.
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context)

```text
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.3.1. Verstrek passend advies over hoe het geloosde product moet worden ingesloten. Passende insluitingsmethoden kunnen onder meer zijn:
a)
het afdammen of afdekken van afvoerkanalen;
b)
procedures om het geloosde product af te dekken.
6.3.2. Verstrek passend advies over hoe het geloosde product moet worden gereinigd. Passende reinigingsprocedures kunnen onder meer zijn:
a)
neutralisatietechnieken;
b)
decontaminatietechnieken;
c)
adsorberende materialen;
d)
reinigingstechnieken;
e)
aanzuigingstechnieken;
f)
benodigd insluitings- en reinigingsmateriaal (in voorkomend geval het gebruik van vonkvrij gereedschap en vonkvrije uitrusting).
6.3.3. Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken (zoals vermeldingen: “gebruik nooit …”).
```

## lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf

- inputSha256: `96d12f7743c6510c3bae3a885f8cb80f80390109b2287ffc4adc53c24103a6f4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf",
 "kind": "obligation",
 "title": "REACH Annex II 7.1.1 — safe handling recommendations",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c939ee6f4edc8b3a02b1ec53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor het veilig hanteren van de stof of het mengsel, zoals insluiting en maatregelen ter voorkoming van brand en van aerosol- en stofvorming;"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c939ee6f4edc8b3a02b1ec53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "om het hanteren van incompatibele stoffen of mengsels te voorkomen;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c939ee6f4edc8b3a02b1ec53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "om de aandacht te vestigen op activiteiten en omstandigheden die nieuwe risico’s opleveren door een wijziging van de eigenschappen van de stof of het mengsel, en op passende tegenmaatregelen, en"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c939ee6f4edc8b3a02b1ec53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "om het vrijkomen van de stof of het mengsel in het milieu te beperken en bijvoorbeeld te voorkomen dat het product wordt geloosd of in afvoerkanalen terechtkomt."
  }
 ],
 "actor": {
  "text": "Supplier compiling a safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Give specific recommendations on safe handling, incompatibilities, newly arising risks and environmental release prevention.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Do not infer substance-specific measures from this general content provision; read the actual product SDS.",
  "Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context)

```text
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.3.1. Verstrek passend advies over hoe het geloosde product moet worden ingesloten. Passende insluitingsmethoden kunnen onder meer zijn:
a)
het afdammen of afdekken van afvoerkanalen;
b)
procedures om het geloosde product af te dekken.
6.3.2. Verstrek passend advies over hoe het geloosde product moet worden gereinigd. Passende reinigingsprocedures kunnen onder meer zijn:
a)
neutralisatietechnieken;
b)
decontaminatietechnieken;
c)
adsorberende materialen;
d)
reinigingstechnieken;
e)
aanzuigingstechnieken;
f)
benodigd insluitings- en reinigingsmateriaal (in voorkomend geval het gebruik van vonkvrij gereedschap en vonkvrije uitrusting).
6.3.3. Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken (zoals vermeldingen: “gebruik nooit …”).
```

### eu-reach-regulation-1907-2006 p-c939ee6f4edc8b3a02b1ec53 (cited)

```text
6.4. Verwijzing naar andere rubrieken
Verwijs zo nodig naar de rubrieken 8 en 13.
7. RUBRIEK 7: Hantering en opslag
Deze rubriek van het veiligheidsinformatieblad moet advies bevatten over veilige hanteringspraktijken. De nadruk moet worden gelegd op voorzorgsmaatregelen die passend zijn voor het geïdentificeerde gebruik waarnaar in punt 1.2 wordt verwezen en voor de unieke eigenschappen van de stof of het mengsel.
De informatie in deze rubriek van het veiligheidsinformatieblad moet betrekking hebben op de bescherming van de gezondheid, de veiligheid en het milieu. De werkgever moet aan de hand daarvan geschikte werkmethoden en organisatiemaatregelen overeenkomstig artikel 5 van Richtlijn 98/24/EG en artikel 5 van Richtlijn 2004/37/EG kunnen opstellen.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
Niet alleen deze rubriek, maar ook rubriek 8 kan relevante informatie bevatten.
7.1. Voorzorgsmaatregelen voor het veilig hanteren van de stof of het mengsel
7.1.1. Doe specifieke aanbevelingen:
a)
voor het veilig hanteren van de stof of het mengsel, zoals insluiting en maatregelen ter voorkoming van brand en van aerosol- en stofvorming;
b)
om het hanteren van incompatibele stoffen of mengsels te voorkomen;
c)
om de aandacht te vestigen op activiteiten en omstandigheden die nieuwe risico’s opleveren door een wijziging van de eigenschappen van de stof of het mengsel, en op passende tegenmaatregelen, en
d)
om het vrijkomen van de stof of het mengsel in het milieu te beperken en bijvoorbeeld te voorkomen dat het product wordt geloosd of in afvoerkanalen terechtkomt.
7.1.2. Verstrek ook advies inzake algemene beroepsmatige hygiëne:
a)
niet eten, drinken of roken op plaatsen waar wordt gewerkt;
```

### eu-reach-regulation-1907-2006 p-a25f947f21e858f15809e8e1 (context)

```text
b)
na gebruik handen wassen, en
c)
verontreinigde kleding en beschermende uitrusting uittrekken alvorens ruimten te betreden waar wordt gegeten.
7.2. Voorwaarden voor een veilige opslag, met inbegrip van incompatibele producten
Het verstrekte advies moet in overeenstemming zijn met de in rubriek 9 van het veiligheidsinformatieblad beschreven fysische en chemische eigenschappen. Verstrek in voorkomend geval advies over specifieke eisen voor de opslag, zoals:
a)
Maatregelen voor het risicobeheer in verband met:
i)
explosieve atmosferen;
ii)
corrosieve omstandigheden;
iii)
ontvlammingsgevaar;
iv)
incompatibele stoffen of mengsels;
v)
omstandigheden waarin verdamping optreedt, en
vi)
mogelijke ontstekingsbronnen (waaronder elektrische apparatuur);
```

## lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840

- inputSha256: `79b4735e0186ce36d7ab664c3670958f7de941dbc9eadbb87956f7aa2db5abb9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840",
 "kind": "prohibition",
 "title": "REACH Article 67(1) — Annex XVII restrictions",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-4b433aad6f1dd344db8bc976",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-4b433aad6f1dd344db8bc976",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."
  }
 ],
 "actor": {
  "text": "Actor manufacturing, placing on the market or using a substance, mixture or article covered by Annex XVII.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not manufacture, place on the market or use unless the restriction conditions are fulfilled.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "An Annex XVII restriction covers the substance, mixture or article and activity.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Scientific research and development exception in Article 67(1).",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check the entire Annex XVII entry, including concentration, scope, dates and derogations; product and process R&D has entry-specific conditions. This is not a universal ban.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

## lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0

- inputSha256: `ab6925fbed6cd11c373dbe3f939e6cb18030fa5300affccec4ef5a0daa838dd2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9a4901a9-5b63-428a-9458-c65b7cc8d8a0",
 "kind": "exception",
 "title": "REACH Article 56(6)(a) — concentration-based authorisation exception",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-17fc624d2181093bdd0ed8bf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-17fc624d2181093bdd0ed8bf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);"
  }
 ],
 "actor": {
  "text": "User of a mixture containing a substance within Article 57(d), (e) or (f).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Recognise the stated exception to Article 56(1) and (2) below the concentration threshold.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Substance present in a mixture below 0.1% by weight; within Article 57(d), (e) or (f).",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Strictly below 0.1% by weight. Verify substance identity and Annex XIV entry; distinguish authorisation exemption from Annex XVII restrictions, SDS or other obligations.",
  "Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-9be3363dd05755b17675254b (context)

```text
Artikel 56
Algemene bepalingen
1.
Een fabrikant, importeur of downstreamgebruiker mag een in bijlage XIV opgenomen stof niet voor een bepaald gebruik in de handel brengen of zelf gebruiken, tenzij:
a)
overeenkomstig de artikelen 60 tot en met 64 autorisatie is verleend voor de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of voor de opname van de stof in een voorwerp met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt; of
b)
de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of de opname van de stof in een voorwerp, met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt, overeenkomstig artikel 58, lid 2, van de aan de autorisatieplicht in bijlage XIV zijn vrijgesteld; of
c)
de in artikel 58, lid 1, onder c), i), bedoelde datum niet is bereikt; of
d)
de in artikel 58, lid 1, onder c), i), bedoelde datum is gehaald en hij 18 maanden voor die datum een aanvraag heeft ingediend, maar nog geen besluit over de autorisatieaanvraag is genomen; of
e)
in gevallen waarin de stof in de handel wordt gebracht, een autorisatie voor dat gebruik aan zijn directe downstreamgebruiker is verleend.
2.
Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie.
3.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XIV wordt bepaald of de leden 1 en 2 van toepassing zijn op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
4.
De leden 1 en 2 zijn niet van toepassing op het volgende gebruik van stoffen:
```

### eu-reach-regulation-1907-2006 p-17fc624d2181093bdd0ed8bf (cited)

```text
a)
gebruik in gewasbeschermingsmiddelen die binnen het toepassingsgebied van Richtlijn 91/414/EEG vallen;
b)
gebruik in biociden die binnen het toepassingsgebied van Richtlijn 98/8/EG vallen;
c)
gebruik als motorbrandstof die binnen het toepassingsgebied van Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof ( 22 ) valt;
d)
gebruik als brandstof in mobiele of vaste stookinstallaties voor mineraleolieproducten en gebruik als brandstof in gesloten systemen.
5.
In het geval van stoffen die uitsluitend autorisatieplichtig zijn omdat zij aan de criteria van artikel 57, onder a), b) of c), voldoen, of omdat zij uitsluitend vanwege gevaren voor de gezondheid van de mens overeenkomstig artikel 57, onder f), zijn aangewezen, zijn de leden 1 en 2 van dit artikel niet van toepassing op het volgende gebruik:
a)
gebruik in cosmetische producten die binnen het toepassingsgebied van Richtlijn 76/768/EEG vallen;
b)
gebruik in met levensmiddelen in aanraking komende materialen die binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
6.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in ►M3 mengsels ◄ :
a)
onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);
▼M3
b)
```

### eu-reach-regulation-1907-2006 p-1d43dce2ec12f915245c30ae (context)

```text
onder de in artikel 11, lid 3, van Verordening (EG) nr. 1272/2008 vermelde grenzen voor indeling van het mengsel als gevaarlijk, wat betreft alle overige stoffen.
▼C1
```

## lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7

- inputSha256: `1e735a112a6391a17b71e934b62b791cd2a67794829f2dbf1edb00a82d752117`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 2 — vinyl chloride aerosol propellant",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-34dc636b313514263b5e8708",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-34dc636b313514263b5e8708",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht."
  }
 ],
 "actor": {
  "text": "Actor using vinyl chloride as an aerosol propellant or placing such aerosol cans on the market.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use vinyl chloride as an aerosol propellant or market aerosol cans containing it as propellant.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Vinyl chloride (entry 2) used as aerosol propellant.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex XVII entry 2; verify entry identity CAS 75-01-4 and Article 67 general exceptions. This does not prohibit every use of PVC or vinyl-containing products.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context)

```text
Deze bijlage beschrijft de informatie die aan bod kan komen in een sociaaleconomische analyse (SEA) als bedoeld in artikel 62, lid 5, onder a), die ingediend wordt samen met een aanvraag voor autorisatie of in verband met een voorgestelde beperking als bedoeld in artikel 68, lid 6, onder b).
Het Agentschap stelt richtsnoeren op voor de opstelling van SEA's. SEA's, of bijdragen daartoe, worden ingediend in de overeenkomstig artikel 111 door het Agentschap gespecificeerde indeling.
De mate waarin de SEA ingaat op details en het toepassingsgebied van de SEA, of van de bijdragen daartoe, is een verantwoordelijkheid van de aanvrager voor autorisatie of, in het geval van een voorgestelde beperking, van de belanghebbende partij. In de verstrekte informatie kunnen de sociaaleconomisch gevolgen op elk niveau aan bod komen.
Een SEA kan betrekking hebben op:
—
de gevolgen van het toekennen of het weigeren van een autorisatie voor de aanvragers, of, in het geval van een voorgestelde beperking, voor het bedrijfsleven (bijvoorbeeld fabrikanten en importeurs). De gevolgen voor alle andere actoren in de toeleveringsketen, de downstreamgebruikers en de gelieerde bedrijven, de commerciële gevolgen voor investeringen, onderzoek en ontwikkeling, innovatie, eenmalige en exploitatiekosten (naleving, overgangsregelingen, wijzigingen in bestaande processen, rapportage- en toezichtsystemen, installatie van nieuwe technologie, enz.), rekening houdend met algemene trends op de markt en in de technologie;
—
de gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking, voor de consument. Voorbeelden zijn: productprijzen, wijzigingen van de samenstelling, kwaliteit of prestaties van een product, productaanbod, keuze voor de consument en gevolgen voor de gezondheid en het milieu, voor zover die voor de consument relevant zijn;
—
de sociale gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Bijvoorbeeld: werkzekerheid en werkgelegenheid;
—
beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieve stoffen en/of technieken, en de economische gevolgen daarvan, informatie over het tempo van en de kans op technologische veranderingen in de betrokken sectoren. Voor een aanvraag voor autorisatie: de sociale en/of economische gevolgen van het gebruik van beschikbare alternatieven;
—
ruimere gevolgen voor de handel, het concurrentievermogen en de economische ontwikkeling (met name voor kleine en middelgrote ondernemingen en voor derde landen) door het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Hierbij kunnen plaatselijke, regionale, nationale of internationale aspecten worden bekeken;
—
voor een voorgestelde beperking, de voorstellen voor andere al dan niet regelgevende maatregelen waarmee het doel van de voorgestelde beperking zou kunnen worden bereikt (rekening houdend met de bestaande wetgeving). Dit houdt een beoordeling in van de doeltreffendheid en van de kosten van alternatieve risicobeheersmaatregelen;
—
voor een voorgestelde beperking of geweigerde autorisatie, de voordelen voor de gezondheid en het milieu en de sociale en economische baten van de voorgestelde beperking. Bijvoorbeeld: gezondheid van de werknemers, milieuprestaties en spreiding van deze voordelen, vanuit bijvoorbeeld geografisch oogpunt of per bevolkingsgroep;
—
in een SEA kunnen ook andere kwesties aan bod komen die aanvragers of belanghebbende partijen relevant vinden.
```

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited)

```text
BIJLAGE XVII
▼M5
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is.
Kolom 1
Benaming van de stof of groep van stoffen of van het mengsel
Kolom 2
Beperkingsvoorwaarden
1. Polychloorterfenylen (pct’s)
Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent).
2. Chlooretheen (vinylchloride)
CAS-nr. 75-01-4
EG-nr. 200-831-0
Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook.
Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht.
▼M6
►M3
3. Vloeibare stoffen of mengsels ►M3 — ◄ of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
```

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context)

```text
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1. ◄
1. Mogen niet worden gebruikt:
— in siervoorwerpen bestemd om licht- of kleureffecten te verkrijgen door verschillende fasen, bijvoorbeeld in sfeerlampen en asbakken,
— in scherts- en fopartikelen,
— in spelen voor een of meer personen of in alle voorwerpen die bestemd zijn om als zodanig te worden gebruikt, zelfs als deze fungeren als siervoorwerp.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht. ►M61
3. Mogen niet in de handel worden gebracht als zij een kleurstof bevatten, tenzij dat om fiscale redenen vereist is, of een geurstof of beide, en als zij:
— als brandstof kunnen worden gebruikt in decoratieve olielampen die bestemd zijn voor het grote publiek, en
— gevaarlijk zijn bij inademing en met H304 worden gekenmerkt.
◄
4. Decoratieve olielampen die voor het grote publiek bestemd zijn mogen slechts in de handel worden gebracht indien zij voldoen aan de door het Europees Comité voor Normalisatie (CEN) vastgestelde Europese norm inzake decoratieve olielampen (EN 14059). ►M61
5. Onverminderd de toepassing van andere bepalingen van de Unie inzake de indeling, etikettering en verpakking van stoffen en mengsels moeten de leveranciers ervoor zorgen dat de producten, voordat zij in de handel worden gebracht, aan de volgende voorschriften voldoen:
a) lampoliën die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten zichtbaar, leesbaar en onuitwisbaar de volgende vermeldingen dragen: “Lampen die met deze vloeistof gevuld zijn buiten het bereik van kinderen houden”; en, uiterlijk op 1 december 2010, “Een klein slokje lampolie — of nog maar zuigen aan de pit van lampen — kan levensbedreigende longschade tot gevolg hebben”;
b) aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten uiterlijk op 1 december 2010 leesbaar en onuitwisbaar de volgende vermelding dragen: “Een klein slokje aanmaakvloeistof kan levensbedreigende longschade tot gevolg hebben”;
c) lampoliën en aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, worden uiterlijk op 1 december 2010 verpakt in zwarte ondoorzichtige recipiënten van maximaal 1 liter. ◄ ►M61 ◄ ►M61 ◄
▼M5
4. Tris(2,3-dibroompropyl)fosfaat
```

## lk-acfabdc2-e8bf-4693-809e-56c566168a60

- inputSha256: `160dee6feaa46be31e8c4165f6622781e43bf83cca41449dec33f2dadc37c351`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-acfabdc2-e8bf-4693-809e-56c566168a60",
 "kind": "reference",
 "title": "REACH Annex II 0.1.1 — safety data sheet compilation scope",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-ed4bf9216d9c5365b9f37521",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt."
  }
 ],
 "actor": {
  "text": "Supplier compiling a safety data sheet under Article 31.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply Annex II compilation requirements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Safety data sheet supplied for a substance or mixture pursuant to Article 31.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex II introduction; it does not by itself trigger a requirement to supply a sheet. The index's Article 135 label is not the legal citation.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-512d94607573df79108bb092 (context)

```text
9.1. Titel van blootstellingsscenario 1
9.1.1. Blootstellingsscenario
9.1.2. Beoordeling van de blootstelling
9.2. Titel van blootstellingsscenario 2
9.2.1. Blootstellingsscenario
9.2.2. Beoordeling van de blootstelling
enz.
10. KARAKTERISERING VAN DE RISICO'S
10.1. Titel van blootstellingsscenario 1
10.1.1. Gezondheid van de mens
10.1.1.1. Werknemers
10.1.1.2. Consumenten
10.1.1.3. Indirecte blootstelling van de mens via het milieu
10.1.2. Milieu
10.1.2.1. Aquatisch compartiment (inclusief sediment)
10.1.2.2. Terrestrisch compartiment
10.1.2.3. Luchtcompartiment
10.1.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
10.2. Titel van blootstellingsscenario 2
10.2.1. Gezondheid van de mens
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (cited)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/eu-reach-regulation-1907-2006.md)

```text
0.1.2. De informatie over stoffen die in het veiligheidsinformatieblad wordt gegeven, moet overeenkomen met de informatie in de registratie en het chemischeveiligheidsrapport, indien dat vereist is. Als een chemischeveiligheidsrapport is opgesteld, wordt/worden het/de desbetreffende blootstellingsscenario(’s) als bijlage bij het veiligheidsinformatieblad gevoegd.
0.1.3. Het veiligheidsinformatieblad vermeldt in elk relevant onderdeel of het nanovormen bestrijkt en welke dat zijn, en koppelt de relevante veiligheidsinformatie aan elk van deze nanovormen. Zoals bepaald in bijlage VI wordt de term “nanovorm” in deze bijlage gebruikt voor een nanovorm of een verzameling van vergelijkbare nanovormen.
0.2. Algemene voorschriften voor de samenstelling van een veiligheidsinformatieblad
0.2.1. Het veiligheidsinformatieblad moet het gebruikers mogelijk maken de nodige maatregelen te nemen voor de bescherming van de gezondheid en de veiligheid op het werk en de bescherming van het milieu. De opsteller van het veiligheidsinformatieblad moet er rekening mee houden dat een veiligheidsinformatieblad zijn publiek moet voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsinformatiebladen.
0.6. Eenheden
De meeteenheden die bij Richtlijn 80/181/EEG van de Raad ( 34 ) zijn vastgesteld, moeten worden gebruikt.
0.7. Bijzondere gevallen
Veiligheidsinformatiebladen zijn ook vereist voor de bijzondere gevallen die zijn opgenomen in punt 1.3 van bij
[... 107 more characters]
```

## lk-af8590e1-9200-46a6-96c3-7a48efbc7408

- inputSha256: `312b6917e435cbfa2bf40d5b386508f1507db43c16ddcc2833df0bd80ef1f212`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-af8590e1-9200-46a6-96c3-7a48efbc7408",
 "kind": "exception",
 "title": "REACH Article 56(2) — upstream authorisation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-9be3363dd05755b17675254b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie."
  }
 ],
 "actor": {
  "text": "Downstream user of a substance covered by Article 56(1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May use the substance under an upstream actor's authorisation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Authorisation was granted to an upstream actor for the specific use and all its conditions are met.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check Annex XIV entry, use scope, authorisation validity and Article 66 notification separately; no blanket authorisation for the company.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-7fe55389d1d51e7658e7c662 (context)

```text
Artikel 55
Doel van de autorisatie en overwegingen ten aanzien van vervanging
Deze titel heeft tot doel de goede werking van de interne markt te waarborgen en er tegelijkertijd voor te zorgen dat de risico's van zeer zorgwekkende stoffen naar behoren worden beheerst en dat deze stoffen gestaag worden vervangen door geschikte alternatieve stoffen of technieken, mits die economisch haalbaar en technisch uitvoerbaar zijn. Hiertoe analyseren alle fabrikanten, importeurs en downstreamgebruikers die een autorisatieaanvraag doen of er alternatieven beschikbaar zijn en overwegen zij de risico's, alsmede de technische en economische haalbaarheid van vervanging.
```

### eu-reach-regulation-1907-2006 p-9be3363dd05755b17675254b (cited)

```text
Artikel 56
Algemene bepalingen
1.
Een fabrikant, importeur of downstreamgebruiker mag een in bijlage XIV opgenomen stof niet voor een bepaald gebruik in de handel brengen of zelf gebruiken, tenzij:
a)
overeenkomstig de artikelen 60 tot en met 64 autorisatie is verleend voor de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of voor de opname van de stof in een voorwerp met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt; of
b)
de vormen van gebruik van die stof als zodanig of in een ►M3 mengsel ◄ , of de opname van de stof in een voorwerp, met het oog waarop de stof in de handel wordt gebracht of hij de stof zelf gebruikt, overeenkomstig artikel 58, lid 2, van de aan de autorisatieplicht in bijlage XIV zijn vrijgesteld; of
c)
de in artikel 58, lid 1, onder c), i), bedoelde datum niet is bereikt; of
d)
de in artikel 58, lid 1, onder c), i), bedoelde datum is gehaald en hij 18 maanden voor die datum een aanvraag heeft ingediend, maar nog geen besluit over de autorisatieaanvraag is genomen; of
e)
in gevallen waarin de stof in de handel wordt gebracht, een autorisatie voor dat gebruik aan zijn directe downstreamgebruiker is verleend.
2.
Een downstreamgebruiker mag een stof die aan de in lid 1 vermelde criteria voldoet gebruiken mits het gebruik voldoet aan de voorwaarden van een voor dat gebruik aan een actor eerder in de toeleveringsketen verleende autorisatie.
3.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XIV wordt bepaald of de leden 1 en 2 van toepassing zijn op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
4.
De leden 1 en 2 zijn niet van toepassing op het volgende gebruik van stoffen:
```

### eu-reach-regulation-1907-2006 p-17fc624d2181093bdd0ed8bf (context)

```text
a)
gebruik in gewasbeschermingsmiddelen die binnen het toepassingsgebied van Richtlijn 91/414/EEG vallen;
b)
gebruik in biociden die binnen het toepassingsgebied van Richtlijn 98/8/EG vallen;
c)
gebruik als motorbrandstof die binnen het toepassingsgebied van Richtlijn 98/70/EG van het Europees Parlement en de Raad van 13 oktober 1998 betreffende de kwaliteit van benzine en van dieselbrandstof ( 22 ) valt;
d)
gebruik als brandstof in mobiele of vaste stookinstallaties voor mineraleolieproducten en gebruik als brandstof in gesloten systemen.
5.
In het geval van stoffen die uitsluitend autorisatieplichtig zijn omdat zij aan de criteria van artikel 57, onder a), b) of c), voldoen, of omdat zij uitsluitend vanwege gevaren voor de gezondheid van de mens overeenkomstig artikel 57, onder f), zijn aangewezen, zijn de leden 1 en 2 van dit artikel niet van toepassing op het volgende gebruik:
a)
gebruik in cosmetische producten die binnen het toepassingsgebied van Richtlijn 76/768/EEG vallen;
b)
gebruik in met levensmiddelen in aanraking komende materialen die binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
6.
De leden 1 en 2 zijn niet van toepassing op het gebruik van stoffen wanneer zij aanwezig zijn in ►M3 mengsels ◄ :
a)
onder een concentratiegrens van 0,1 gewichtsprocent (g/g), wat betreft de stoffen bedoeld in artikel 57, onder d), e) en f);
▼M3
b)
```

## lk-b118efd7-f82b-4a81-bd03-a8b344c7559a

- inputSha256: `7e60d3f519bbd2d01ae5b9750ab8541d28c06314b08a7637e5b910f6b9ba3ce5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b118efd7-f82b-4a81-bd03-a8b344c7559a",
 "kind": "obligation",
 "title": "REACH Annex II 12.5 — PBT and vPvB assessment results",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a4ae69ab529365ecac9676c7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt."
  }
 ],
 "actor": {
  "text": "Supplier compiling a safety data sheet under REACH Annex II.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide the PBT and vPvB assessment results as stated in the chemical safety report.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Chemical safety report required.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Does not determine independently whether a substance is PBT or vPvB or whether a chemical safety report is required.",
  "Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-4794b072f761890c8e3fc02b (context)

```text
b)
wanneer het onwaarschijnlijk is dat deze effecten zich zullen voordoen bij de aanwezige concentraties, zoals wanneer een licht irriterende stof tot onder een bepaalde concentratie in een niet-irriterende oplossing wordt verdund;
c)
wanneer er geen informatie over interacties tussen stoffen in een mengsel beschikbaar is, mogen geen veronderstellingen mogen gemaakt, maar moeten de gezondheidseffecten van elke stof afzonderlijk worden vermeld.
11.2 Informatie over andere gevaren
11.2.1. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke effecten van die hormoonontregelende eigenschappen voor de gezondheid, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen (EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor de menselijke gezondheid.
11.2.2. Overige informatie
Andere relevante informatie over schadelijke gezondheidseffecten moet worden vermeld, ook al is die krachtens de indelingscriteria niet vereist.
12. RUBRIEK 12: Ecologische informatie
In deze rubriek van het veiligheidsinformatieblad wordt informatie verstrekt om het milieueffect van de stof of het mengsel te kunnen evalueren wanneer deze vrijkomen in het milieu. In de punten 12.1 tot en met 12.7 van het veiligheidsinformatieblad wordt een korte samenvatting van de gegevens verstrekt, alsook, wanneer die beschikbaar zijn, relevante testgegevens waarbij soort, middel, eenheden en duur en omstandigheden van de test duidelijk worden vermeld. Deze informatie kan nuttig zijn bij het reageren op lozingen en bij het evalueren van afvalverwerkingspraktijken, de beheersing van het vrijkomen van de stof of het mengsel, maatregelen bij het accidenteel vrijkomen van de stof of het mengsel, en het vervoer. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is (omdat uit de beschikbare gegevens blijkt dat de stof of het mengsel niet aan de indelingscriteria voldoet) of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven. Indien een stof of een mengsel niet is ingedeeld om een andere reden (bijvoorbeeld vanwege de technische onmogelijkheid om de gegevens te verkrijgen of omdat de gegevens geen uitsluitsel geven), moet dit ook duidelijk worden vermeld op het veiligheidsinformatieblad.
Sommige eigenschappen, zoals bioaccumulatie, persistentie en afbreekbaarheid, zijn specifiek voor een bepaalde stof, en voor zover beschikbaar en relevant moet die informatie worden verstrekt voor elke desbetreffende stof in het mengsel (d.w.z. die welke moeten worden vermeld in rubriek 3 van het veiligheidsinformatieblad en gevaarlijk zijn voor het milieu of PBT/zPzB-stoffen zijn). Er moet ook informatie worden verstrekt over gevaarlijke omzettingsproducten die ontstaan bij de afbraak van stoffen of mengsels.
De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Wanneer betrouwbare en relevante experimentele gegevens beschikbaar zijn, moeten die worden vermeld en gaan zij voor op informatie uit modellen.
12.1. Toxiciteit
Verstrek indien beschikbaar informatie over toxiciteit die gebaseerd is op gegevens van tests op waterorganismen en/of terrestrische organismen. Hieronder vallen relevante beschikbare gegevens over aquatische toxiciteit, zowel acuut als chronisch, voor vis, schaaldieren, algen en andere waterplanten. Vermeld voorts toxiciteitsgegevens over micro- en macro-organismen in de bodem en andere voor het milieu relevante organismen, zoals vogels, bijen en planten, voor zover deze beschikbaar zijn. Indien de stof of het mengsel remmende effecten op de activiteit van micro-organismen heeft, moet het mogelijke effect op rioolwaterzuiveringsinstallaties worden vermeld.
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor registratieplichtige stoffen worden samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI bij deze verordening opgenomen.
12.2. Persistentie en afbreekbaarheid
Afbreekbaarheid is het vermogen van de stof of de relevante stoffen in een mengsel om in het milieu te worden afgebroken, hetzij langs biologische weg, hetzij via andere processen, zoals oxidatie of hydrolyse. Persistentie is het ontbreken van aangetoonde afbraak in de situaties die zijn omschreven in de punten 1.1.1 en 1.2.1 van bijlage XIII. Indien er testresultaten beschikbaar zijn die relevant zijn voor het beoordelen van de persistentie en de afbreekbaarheid, moeten die worden vermeld. Wanneer halveringstijden worden vermeld, moet worden verduidelijkt of deze betrekking hebben op mineralisatie of op primaire afbraak. Het vermogen van de stof of bepaalde stoffen in een mengsel om in rioolwaterzuiveringsinstallaties te worden afgebroken, moet eveneens worden vermeld.
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (cited)

```text
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.3. Bioaccumulatie
Bioaccumulatie is het vermogen van de stof of van bepaalde stoffen in een mengsel om zich in biota te accumuleren en uiteindelijk in de voedselketen te worden opgenomen. Testresultaten die relevant zijn voor het beoordelen van de bioaccumulatie moeten worden verstrekt, met vermelding van de verdelingscoëfficiënt octanol/water (Kow) en de bioconcentratiefactor (BCF), of van andere relevante parameters in verband met bioaccumulatie, indien beschikbaar.
Wanneer geen experimentele gegevens beschikbaar zijn, moet worden nagegaan of modelvoorspellingen kunnen worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.4. Mobiliteit in de bodem
Mobiliteit in de bodem is het vermogen van de stof of de bestanddelen van een mengsel om, indien zij in het milieu terechtkomen, door natuurkrachten te worden getransporteerd naar het grondwater of tot op een afstand van de plaats waar zij zijn vrijgekomen. Vermeld indien beschikbaar de mogelijke mobiliteit in de bodem. Informatie over mobiliteit in de bodem kan worden verzameld uit relevante mobiliteitsgegevens zoals studies over adsorptie of uitspoeling, bekende of voorspelde verspreiding over milieucompartimenten, of oppervlaktespanning. Zo kan bijvoorbeeld de adsorptiecoëfficiënt van de bodem (Koc) worden voorspeld aan de hand van de Kow. Uitspoeling en mobiliteit kunnen met modellen worden voorspeld.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.5. Resultaten van PBT- en zPzB-beoordeling
Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt.
12.6. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke milieueffecten van die hormoonontregelende eigenschappen, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen ((EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor het milieu.
12.7. Andere schadelijke effecten
Vermeld indien beschikbaar informatie over andere schadelijke milieueffecten, bijvoorbeeld het milieutraject (blootstelling), vermogen tot vorming van fotochemische ozon, ozonafbrekend vermogen of aardopwarmingspotentieel.
13. RUBRIEK 13: Instructies voor verwijdering
Deze rubriek van het veiligheidsinformatieblad bevat informatie over een passend afvalbeheer voor de stof of het mengsel en/of de recipiënt om de lidstaat waar het veiligheidsinformatieblad wordt verstrekt te helpen om veilige en milieuvriendelijke afvalbeheersopties vast te stellen die in overeenstemming zijn met de vereisten van Richtlijn 2008/98/EG van het Europees Parlement en de Raad ( 40 ). De informatie in rubriek 8 moet worden aangevuld met relevante informatie voor de veiligheid van personen die het afval verwijderen of verwerken.
Indien een chemischeveiligheidsrapport vereist is en een analyse van de afvalfase is uitgevoerd, moet de informatie over afvalbeheermaatregelen overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
13.1. Afvalverwerkingsmethoden
Dit punt van het veiligheidsinformatieblad:
```

### eu-reach-regulation-1907-2006 p-11c76841433d476c57d25e21 (context)

```text
a)
specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);
b)
specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;
c)
ontmoedigt de lozing van afvalwater in het milieu;
d)
vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie.
Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen.
14. RUBRIEK 14: Informatie met betrekking tot het vervoer
Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld.
Verstrek in deze rubriek in voorkomend geval informatie over de transportclassificatie voor elk van de volgende internationale overeenkomsten waarmee uitvoering wordt gegeven aan de modelreglementen van de VN voor specifieke vervoerswijzen: de Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR), het Reglement betreffende het internationale spoorwegvervoer van gevaarlijke goederen (RID) en het Europees Verdrag inzake het internationale vervoer van gevaarlijke goederen over de binnenwateren (ADN), die alle drie ten uitvoer zijn gelegd bij Richtlijn 2008/68/EG van het Europees Parlement en de Raad ( 41 ), alsook de International Maritime Dangerous Goods (IMDG) Code ( 42 ) voor het vervoer van verpakte goederen en de desbetreffende IMO-codes voor het vervoer van bulkgoederen over zee ( 43 ), en de Technische instructies voor de veiligheid van het luchtvervoer van gevaarlijke goederen (ICAO TI) ( 44 ).
14.1. VN-nummer of ID-nummer
Verstrek het VN-nummer of het ID-nummer (d.w.z. het uit vier cijfers bestaande identificatienummer van de stof, het mengsel of het voorwerp, voorafgegaan door de letters “VN” of “ID”) van de modelreglementen van de VN, de IMDG, de ADR, het RID, het ADN of de ICAO TI.
14.2. Juiste ladingnaam overeenkomstig de modelreglementen van de VN
Verstrek de juiste ladingnaam overeenkomstig kolom 2 (“Naam en beschrijving”) van tabel A van hoofdstuk 3.2 (Lijst van gevaarlijke goederen) van de modelreglementen van de VN, in de ADR, in het RID en in de tabellen A en C van hoofdstuk 3.2 van het ADN in voorkomend geval aangevuld met de technische benaming tussen haakjes, tenzij die in punt 1.1 als productidentificatie is vermeld. Als het VN-nummer en de juiste ladingnaam in verschillende vervoerswijzen ongewijzigd blijven, hoeft deze informatie niet te worden herhaald. Wat het zeevervoer betreft, moet in voorkomend geval naast de juiste ladingnaam de technische benaming worden aangegeven van te vervoeren goederen die onder de IMDG-code vallen.
14.3. Transportgevarenklasse(n)
Vermeld de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de modelreglementen van de VN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden. Vermeld bij vervoer over land de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de ADR, het RID en het ADN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden.
14.4. Verpakkingsgroep
Vermeld in voorkomend geval het verpakkingsgroepnummer overeenkomstig de modelreglementen van de VN, zoals vereist door de modelreglementen van de VN, de ADR, het RID en het ADN. Het verpakkingsgroepnummer wordt aan bepaalde stoffen toegekend afhankelijk van de ernst van het gevaar dat zij inhouden.
```

