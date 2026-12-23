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
  "seconds": 41.6,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 27db7f5e97e0e4426c665560bf2b433a3f11fdfe"
 }
]
```

## lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017

- inputSha256: `a1cf68587cc32416c0dbb41fe9e2804051c1cdaf87788a9a8e2956baad6b30c6`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-5da66a28f104979cea5df6aa (context), eu-machinery-directive-2006-42/p-9b34c4e51d6670b2128d3835 (cited), eu-machinery-directive-2006-42/p-0e7ae0c0332a0d8cab440d8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017","kind":"obligation","title":"Wireless machinery control fail-safe stop","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-9b34c4e51d6670b2128d3835","quote":"Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen."}],"actor":{"text":"Machine manufacturer (Annex I design requirement)","evidenceIds":["e1"]},"action":{"text":"Ensure wireless-controlled machinery stops automatically when correct control signals are absent, including communication loss.","evidenceIds":["e1"]},"limitations":["Check Belgian implementation and Regulation 2023/1230 transition (general application 20 January 2027, subject to exceptions); product design obligations are not automatically employer inspection duties. https://eur-lex.europa.eu/eli/reg/2023/1230/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015

- inputSha256: `0296c04cd92ffbe80cf6a41d929f9e7c5cd14921891411788ad7eec81343af4c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-714b1e2d02c98a6600f7bfe6 (context), eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (cited), eu-machinery-directive-2006-42/p-b74e077bb31d691715595e41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015","kind":"obligation","title":"Partly completed machinery documentation","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;"},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld."},{"id":"e5","sourceId":"eu-machinery-directive-2006-42","passageId":"p-c916cc9bf09ef413d5277737","quote":"De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine."}],"actor":{"text":"Manufacturer or authorised representative of partly completed machinery","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Prepare technical documentation, assembly instructions and declaration of incorporation; instructions and declaration accompany until incorporation and enter final machinery technical file.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Check Belgian implementation and Regulation 2023/1230 transition (general application 20 January 2027, subject to exceptions); product design obligations are not automatically employer inspection duties. https://eur-lex.europa.eu/eli/reg/2023/1230/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-5da66a28f104979cea5df6aa (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

```text
—
het aanpassen van het raakvlak tussen mens en machine op de te voorziene eigenschappen van de bedieners.
1.1.7. Bedienerspost
De bedienerspost moet zo zijn ontworpen en gebouwd dat ieder risico door uitlaatgassen en/of zuurstofgebrek wordt vermeden.
Indien de machine bedoeld is om te worden gebruikt in een gevaarlijke omgeving die risico's voor de gezondheid of de veiligheid van de bediener vertoont, dan wel indien de machine zelf een gevaarlijke omgeving creëert, moet er met passende middelen voor worden gezorgd dat de bediener in goede arbeidsomstandigheden werkt en beschermd is tegen alle voorzienbare gevaren.
In voorkomend geval, moet de werkplek van een deugdelijke cabine zijn voorzien, die zo moet zijn ontworpen, gebouwd en/of uitgerust dat aan de bovengenoemde eisen wordt voldaan. De uitgang moet een snelle ontruiming mogelijk maken. Bovendien moet, in voorkomend geval, een nooduitgang worden voorzien in een andere richting dan de gewone uitgang.
1.1.8. Zitplaats
In voorkomend geval en wanneer de arbeidsomstandigheden dit toelaten, moeten de bedieningsposten die een integrerend deel van de machine uitmaken, zo ontworpen zijn dat zitplaatsen kunnen worden geïnstalleerd.
Indien het de bedoeling is dat de bediener tijdens het werk zit en indien de bedieningspost een integrerend deel van de machine uitmaakt, moet op de machine een zitplaats zijn aangebracht.
De zitplaats voor de bediener moet hem de mogelijkheid bieden een stabiele positie te behouden. Bovendien moeten de zitplaats en de afstand tussen de zitplaats en de bedieningsorganen kunnen worden aangepast aan de bediener.
Als de machine aan trillingen onderhevig is, moet de zitplaats zodanig zijn ontworpen en gebouwd dat het doorgeven van trillingen aan de bediener zoveel als redelijkerwijs mogelijk is, wordt beperkt. De verankering van de zitplaats moet tegen alle mogelijke belastingen bestand zijn. Indien zich onder de voeten van de bediener geen vloer bevindt, moet deze kunnen gebruikmaken van voetsteunen met een stroeve bekleding.
1.2. BESTURINGSSYSTEMEN
1.2.1. Veiligheid en betrouwbaarheid van de besturingssystemen
De besturingssystemen moeten zodanig ontworpen en gebouwd zijn dat er geen gevaarlijke situaties ontstaan. Meer bepaald moeten zij zodanig ontworpen en gebouwd zijn dat:
—
zij bestand zijn tegen de normale bedrijfsbelasting en tegen invloeden van buitenaf,
—
een storing in de apparatuur of de programmatuur van het besturingssysteem niet tot een gevaarlijke situatie leidt,
—
fouten in de besturingslogica niet tot een gevaarlijke situatie leiden,
```

### eu-machinery-directive-2006-42 p-9b34c4e51d6670b2128d3835 (cited by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

```text
—
redelijkerwijs voorzienbare menselijke fouten gedurende de werking niet tot een gevaarlijke situatie leiden.
Bijzondere aandacht moet worden besteed aan de volgende punten:
—
de machine mag zich niet onverwacht in werking stellen,
—
de parameters van de machine mogen niet op een ongecontroleerde wijze veranderen wanneer dit tot gevaarlijke situaties kan leiden,
—
het stopzetten van de machine mag niet worden verhinderd indien de opdracht tot stopzetten reeds is gegeven,
—
geen enkel bewegend deel van de machine of geen enkel door de machine vastgehouden stuk mag vallen of worden uitgeworpen,
—
het automatisch of manueel stopzetten van enig bewegend deel mag niet worden gehinderd,
—
de beschermingsinrichtingen moeten volkomen functioneel blijven dan wel een opdracht tot stopzetten geven,
—
de veiligheidsgerelateerde elementen van het besturingssysteem moeten op een coherente wijze gelden voor een samenstel van machines en/of niet voltooide machines.
Bij draadloze bediening wordt de machine automatisch stopgezet wanneer er geen correcte besturingssignalen worden ontvangen; dit is ook het geval wanneer de communicatie is weggevallen.
1.2.2. Bedieningsorganen
De bedieningsorganen moeten:
```

### eu-machinery-directive-2006-42 p-0e7ae0c0332a0d8cab440d8a (context by lk-527d8a1b-a39d-4c72-9b56-8e21d4f9a017)

```text
—
duidelijk zichtbaar en herkenbaar zijn en, waar nodig, voorzien zijn van pictogrammen,
—
zodanig zijn geplaatst dat de bediening veilig, zonder aarzeling of tijdverlies en zonder misverstand kan geschieden,
—
zodanig zijn ontworpen dat er een logisch verband bestaat tussen de beweging van het bedieningsorgaan en het bewerkstelligde effect,
—
buiten de gevarenzones geplaatst zijn, behalve wanneer dit voor bepaalde bedieningsorganen, zoals noodstoporganen of hangende bedieningsstations, nodig is,
—
zodanig geplaatst zijn dat hun bediening geen extra risico met zich meebrengt,
—
zodanig zijn ontworpen of beveiligd dat het beoogde effect, indien dat gevaar kan opleveren, uitsluitend door een opzettelijke handeling kan plaatsvinden,
—
zodanig zijn vervaardigd dat zij aan de voorzienbare krachten kunnen weerstaan. Bijzondere aandacht moet worden geschonken aan de noodstopvoorzieningen, die sterk belast kunnen worden.
Als een bedieningsorgaan zodanig is ontworpen en gebouwd dat er verschillende handelingen mee kunnen worden verricht, dat wil zeggen dat de werking ervan niet eenduidig is, moet duidelijk worden aangegeven welke handeling is gekozen en moet deze keuze zo nodig worden bevestigd.
De bedieningsorganen moeten zodanig zijn uitgevoerd dat, rekening houdend met de ergonomische beginselen, de opstelling, het bereik en de bedieningsweerstand verenigbaar zijn met de te verrichten handeling.
De machine moet zijn voorzien van signalerings- en aanwijsinrichtingen die noodzakelijk zijn voor een veilige werking. De bediener moet deze signalen en aanwijzingen vanaf de bedieningspost kunnen waarnemen.
De bediener moet zich er vanaf iedere bedieningspost van kunnen vergewissen dat er zich geen personen in de gevarenzones bevinden of het bedieningssysteem moet zodanig zijn ontworpen en uitgevoerd dat het inschakelen van de machine wordt verhinderd zolang er zich iemand in de gevarenzone bevindt.
Wanneer geen van deze mogelijkheden kan worden toegepast, moet voor het inschakelen van de machine een geluids- en/of lichtsignaal worden gegeven. Blootgestelde personen moeten voldoende tijd hebben om de gevarenzone te verlaten of het inschakelen van de machine te verhinderen.
Zo nodig moeten voorzieningen worden getroffen om zeker te stellen dat de machine uitsluitend vanaf bedieningsposten in een of meer vooraf bepaalde zones of plaatsen kan worden bediend.
```

### eu-machinery-directive-2006-42 p-714b1e2d02c98a6600f7bfe6 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
Artikel 12
Procedures voor de overeenstemmingsbeoordeling van machines
1.
Met het oog op certificatie van overeenstemming van een machine met de bepalingen van deze richtlijn, past de fabrikant of diens gemachtigde een van de in de leden 2, 3 en 4 beschreven procedures voor de beoordeling van de overeenstemming toe.
2.
Wanneer de machine niet in bijlage IV wordt genoemd, past de fabrikant of diens gemachtigde de in bijlage VIII bedoelde overeenstemmingsbeoordelingsprocedure met interne controle van de productie van machines toe.
3.
Wanneer de machine in bijlage IV wordt genoemd en de machine overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, past de fabrikant of diens gemachtigde, op voorwaarde dat de geharmoniseerde normen alle relevante essentiële gezondheids- en veiligheidseisen dekken, een van de volgende procedures toe:
a)
de in bijlage VIII bedoelde procedure voor overeenstemmingsbeoordeling met interne controle van de productie van machines;
b)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
c)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
4.
Wanneer de machine in bijlage IV wordt genoemd en de machine niet of slechts gedeeltelijk overeenkomstig de in artikel 7, lid 2, bedoelde, geharmoniseerde normen is gebouwd, dan wel wanneer de geharmoniseerde normen niet alle relevante essentiële gezondheids- en veiligheidseisen dekken of er voor de machine in kwestie geen geharmoniseerde normen bestaan, past de fabrikant of diens gemachtigde een van de volgende procedures toe:
a)
de in bijlage IX omschreven procedure voor het EG-typeonderzoek, plus de interne controle van de productie van machines bedoeld in punt 3 van bijlage VIII;
b)
de in bijlage X omschreven procedure voor volledige kwaliteitsborging.
```

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (cited by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
Artikel 13
Procedure voor niet voltooide machines
1.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:
a)
de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;
b)
de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;
c)
een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld.
2.
De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine.
```

### eu-machinery-directive-2006-42 p-b74e077bb31d691715595e41 (context by lk-6a2f147d-a39d-4c72-9b56-8e21d4f9a015)

```text
Artikel 14
Aangemelde instanties
1.
De lidstaten delen de Commissie en de andere lidstaten mee welke instanties zij hebben belast met de in artikel 12, leden 3 en 4, bedoelde beoordeling van de overeenstemming met het oog op het in de handel brengen, voor welke specifieke overeenstemmingsbeoordelingsprocedures en categorieën machines deze instanties zijn aangewezen en welk identificatienummer de Commissie vooraf aan deze instanties heeft toegekend. De lidstaten stellen de Commissie en de overige lidstaten in kennis van eventuele latere wijzigingen.
2.
De lidstaten zorgen ervoor dat de aangemelde instanties regelmatig worden gecontroleerd om te zien of zij te allen tijde voldoen aan de criteria van bijlage XI. De aangemelde instanties verstrekken desgevraagd alle relevante informatie, inclusief begrotingsdocumenten, zodat de lidstaten ervoor kunnen zorgen dat de voorschriften van bijlage XI worden nageleefd.
3.
De lidstaten moeten bij de beoordeling van de aan te melden en de reeds aangemelde instanties de in bijlage XI opgenomen criteria hanteren.
4.
De Commissie maakt een lijst van aangemelde instanties met hun identificatienummer en de taken waarvoor zij zijn aangemeld ter informatie in het Publicatieblad van de Europese Unie bekend. Zij zorgt voor de bijwerking van deze lijst.
5.
De instanties die voldoen aan de in de toepasselijke geharmoniseerde normen opgenomen beoordelingscriteria, waarvan de referenties in het Publicatieblad van de Europese Unie worden bekendgemaakt, worden geacht aan de toepasselijke criteria te voldoen.
6.
Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant. Indien de verklaring of goedkeuring wordt opgeschort of ingetrokken of beperkt, of indien de bevoegde autoriteit moet optreden, stelt de aangemelde instantie de bevoegde autoriteit daarvan overeenkomstig artikel 4 in kennis. De lidstaat verwittigt vervolgens onmiddellijk de overige lidstaten en de Commissie. Er moet in een beroepsprocedure worden voorzien.
7.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de autoriteiten die verantwoordelijk zijn voor het aanstellen, aanmelden en controleren van de aangemelde instanties in de lidstaten, en de aangemelde instanties, teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
8.
Een lidstaat die een instantie heeft aangemeld, maakt de aanmelding onmiddellijk ongedaan, indien hij vaststelt:
a)
hetzij dat de instantie niet meer aan de in bijlage XI bedoelde criteria beantwoordt,
```

