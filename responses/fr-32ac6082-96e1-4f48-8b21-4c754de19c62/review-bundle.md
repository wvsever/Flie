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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3

- inputSha256: `1c5dbaf9e6c514d83581b6e117918864437a2c31d90e1cc84e1ad6a42e85dd03`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3","kind":"exception","title":"REACH Article 31(4) — public sales and requested safety data sheets","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."}],"actor":{"text":"Supplier of hazardous substances or mixtures offered or sold to the general public.","evidenceIds":["e1"]},"action":{"text":"May omit the safety data sheet in the stated public-sale circumstances.","evidenceIds":["e1"]},"conditions":[{"text":"Sufficient information accompanies the product to enable necessary health, safety and environmental protection measures.","evidenceIds":["e1"]}],"exceptions":[{"text":"A downstream user or distributor requests the sheet.","evidenceIds":["e1"]}],"limitations":["Do not generalise this exception to professional supplies; verify Articles 31(1) and 31(3).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0

- inputSha256: `e381da64fbb6b285b8c78e23a3818255797873ad3a1cd7405238ef3631bc8d0c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-56342f228f73ec885eecd3d4 (context), eu-reach-regulation-1907-2006/p-c92ec317992b1cb81a18a7f1 (cited), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0","kind":"obligation","title":"REACH Article 65 — authorisation number on label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"vermelden houders van een autorisatie en downstreamgebruikers als bedoeld in artikel 56, lid 2, die de stoffen in een"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"het nummer van de autorisatie op het etiket voordat een stof of een"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c92ec317992b1cb81a18a7f1","quote":"dat de stof bevat, voor een bepaald toegelaten gebruik in de handel wordt gebracht. Dit dient onverwijld te geschieden zodra het nummer van de autorisatie overeenkomstig artikel 64, lid 9, voor het publiek beschikbaar is gesteld."}],"actor":{"text":"Authorisation holders and Article 56(2) downstream users incorporating the substances into mixtures.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Display the authorisation number on the label before placing the substance or mixture containing it on the market for the authorised use, without delay once the number is publicly available.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Relevant authorised use and actor; authorisation number publicly available under Article 64(9).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Before placing on the market; without delay following public availability.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source amendment markers interrupt the sentence; evidence uses separate contiguous fragments. Read the complete Article 65 and applicable CLP requirements; do not extend to every article or every chemical.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c

- inputSha256: `1ae2c3a6c2d8152843ce6ae45308aa458ad10ae6b7776855f7d583ca8faf5732`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c","kind":"deadline","title":"REACH Article 31(8) — first delivery of safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."}],"actor":{"text":"Supplier required to provide a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Supply the sheet free of charge on paper or electronically.","evidenceIds":["e1"]},"conditions":[{"text":"A safety data sheet is required under Article 31.","evidenceIds":["e1"]}],"timing":[{"text":"No later than the date of first delivery.","evidenceIds":["e1"]}],"limitations":["This timing rule does not itself determine whether a sheet is required; check Article 31(1)–(4) and Annex II.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (context by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3, lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-56342f228f73ec885eecd3d4 (context by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
7.
In de gevallen waarop artikel 63, lid 1, betrekking heeft, behandelt het Agentschap de aanvragen gezamenlijk, mits de uiterste termijnen voor de eerste aanvraag kunnen worden gehaald.
8.
De Commissie stelt binnen drie maanden na ontvangst van de adviezen van het Agentschap een ontwerp-besluit betreffende de autorisatie op. Het uiteindelijke besluit tot verlening of weigering van de autorisatie wordt vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
9.
Samenvattingen van de besluiten van de Commissie, met vermelding van het nummer van de autorisatie en de gronden voor het besluit, in het bijzonder wanneer er geschikte alternatieven bestaan, worden in het Publicatieblad van de Europese Unie bekendgemaakt en worden voor het publiek beschikbaar gesteld in een databank die het Agentschap opzet en bijhoudt.
10.
In de gevallen waarop artikel 63, lid 2, betrekking heeft, wordt de in lid 1 van dit artikel bedoelde uiterste termijn tot vijf maanden bekort.
HOOFDSTUK 3
Autorisaties in de toeleveringsketen
```

### eu-reach-regulation-1907-2006 p-c92ec317992b1cb81a18a7f1 (cited by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

```text
Artikel 65
Verplichtingen van houders van een autorisatie
Onverminderd de ►M3 Richtlijn 67/548/EEG, Verordening (EG) nr. 1272/2008 ◄ ►M3 ————— ◄ vermelden houders van een autorisatie en downstreamgebruikers als bedoeld in artikel 56, lid 2, die de stoffen in een ►M3 mengsel ◄ opnemen, het nummer van de autorisatie op het etiket voordat een stof of een ►M3 mengsel ◄ dat de stof bevat, voor een bepaald toegelaten gebruik in de handel wordt gebracht. Dit dient onverwijld te geschieden zodra het nummer van de autorisatie overeenkomstig artikel 64, lid 9, voor het publiek beschikbaar is gesteld.
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-b85fd7a6-dd4a-4666-b844-9e7457226bc0)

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

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

