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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 07412150da6eedf441df513a0ea0d3acdf70775d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 07412150da6eedf441df513a0ea0d3acdf70775d"
 }
]
```

## lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58

- inputSha256: `37288e2857dbfe380c428bb96713272daee6fd6351b9b113a4bb8b458a6127bf`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58",
 "kind": "obligation",
 "title": "REACH Annex II 8.2.2 — hand protection information in safety data sheets",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-736cec6fbf22529b53010540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-736cec6fbf22529b53010540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het soort materiaal en de dikte,"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-736cec6fbf22529b53010540",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de typische of minimumdoorbraaktijd van het handschoenmateriaal."
  }
 ],
 "actor": {
  "text": "Supplier compiling the safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Specify the appropriate glove type, including material, thickness and typical or minimum breakthrough time.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Depends on hazard, contact risk and amount and duration of skin exposure.",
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
  "Annex II section 8.2.2(b)(i), not Article 135. Information requirement on supplier, not a universal glove specification; site PPE selection requires a separate workplace assessment.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (context)

```text
8.1.1.4. de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.5. alle andere nationale biologische grenswaarden.
8.1.2. Verstrek minstens voor de meest relevante stoffen informatie over de huidige aanbevolen monitoringprocedures.
8.1.3. Indien bij het beoogde gebruik van de stof of het mengsel luchtvervuilende stoffen worden gevormd, moeten daarvoor toepasselijke grenswaarden voor beroepsmatige blootstelling en/of biologische grenswaarden worden vermeld.
8.1.4. Indien een chemischeveiligheidsrapport vereist is, of een DNEL overeenkomstig punt 1.4 van bijlage I dan wel een PNEC overeenkomstig punt 3.3 van bijlage I beschikbaar is, moeten de relevante DNEL’s en PNEC’s voor de stof worden gegeven voor de blootstellingsscenario’s van het chemischeveiligheidsrapport die in de bijlage bij het veiligheidsinformatieblad zijn beschreven.
8.1.5. Indien de stoffen of mengsels voor beheersingsdoeleinden in groepen worden ingedeeld (“control banding”) om beslissingen te nemen over risicobeheersmaatregelen in verband met specifiek gebruik, moeten voldoende details worden verstrekt om een doeltreffend risicobeheer mogelijk te maken. De context en de beperkingen van de specifieke aanbeveling om de stoffen of mengsels voor beheersingsdoeleinden in groepen in te delen, moeten worden toegelicht.
8.2. Maatregelen ter beheersing van blootstelling
De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd.
Wanneer de leverancier heeft afgezien van een test krachtens rubriek 3 van bijlage XI, moet hij de specifieke gebruiksomstandigheden vermelden die verantwoorden waarom van de test werd afgezien.
Wanneer een stof is geregistreerd als een (locatiegebonden of vervoerd) geïsoleerd tussenproduct, moet de leverancier verklaren dat dit veiligheidsinformatieblad in overeenstemming is met de specifieke voorwaarden die de registratie overeenkomstig artikel 17 of 18 rechtvaardigen.
8.2.1. Passende technische maatregelen
De beschrijving van passende maatregelen ter beheersing van blootstelling moet verband houden met het geïdentificeerde gebruik van de stof of het mengsel bedoeld in punt 1.2. Deze informatie moet volstaan om het de werkgever mogelijk te maken in voorkomend geval een beoordeling uit te voeren van het risico voor de veiligheid van de gezondheid van de werknemers ingevolge de aanwezigheid van de stof of het mengsel overeenkomstig de artikelen 4 tot en met 6 van Richtlijn 98/24/EG en de artikelen 3 tot en met 5 van Richtlijn 2004/37/EG.
Deze informatie moet een aanvulling vormen op de reeds in rubriek 7 verstrekte gegevens.
8.2.2. Individuele beschermingsmaatregelen, zoals persoonlijke beschermingsmiddelen
8.2.2.1. De informatie over het gebruik van persoonlijke beschermingsmiddelen moet in overeenstemming zijn met goede beroepsmatige hygiënepraktijken en samengaan met andere beheersingsmaatregelen, zoals technische maatregelen, ventilatie en isolatie. In voorkomend geval moet worden verwezen naar rubriek 5 voor specifiek advies inzake persoonlijke beschermingsmiddelen tegen vuur/chemische stoffen.
8.2.2.2. Rekening houdend met Verordening (EU) 2016/425 van het Europees Parlement en de Raad ( 38 ) en verwijzend naar de desbetreffende CEN-normen, moeten gedetailleerde specificaties worden verstrekt over welk beschermingsmiddel doeltreffende en geschikte bescherming biedt, zoals:
a)
Bescherming van de ogen/het gezicht
Het vereiste soort bescherming van de ogen/het gezicht moet worden vastgesteld op grond van het gevaar dat de stof of het mengsel inhoudt en van het risico van contact, zoals veiligheidsbrillen, veiligheidsstofbrillen, gezichtsschermen.
b)
```

### eu-reach-regulation-1907-2006 p-736cec6fbf22529b53010540 (cited)

```text
Bescherming van de huid
i)
Bescherming van de handen
Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:
—
het soort materiaal en de dikte,
—
de typische of minimumdoorbraaktijd van het handschoenmateriaal.
Vermeld zo nodig extra maatregelen voor de bescherming van de handen.
ii)
Andere maatregelen
Specificeer, indien andere lichaamsdelen dan de handen moeten worden beschermd, het soort en de kwaliteit van de vereiste beschermingsmiddelen — zoals kaphandschoenen, laarzen, overalls — afhankelijk van de gevaren die met de stof of het mengsel verbonden zijn en het risico van contact.
Vermeld zo nodig extra maatregelen voor de bescherming van de huid en specifieke hygiënische maatregelen.
c)
Bescherming van de ademhalingswegen
Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur.
d)
Thermische gevaren
Wanneer wordt vermeld dat voor materialen die een thermisch gevaar inhouden beschermingsmiddelen moeten worden gedragen, moet bijzondere aandacht worden besteed aan de constructie van het persoonlijke beschermingsmiddel.
8.2.3. Beheersing van milieublootstelling
```

### eu-reach-regulation-1907-2006 p-879cce99687c45e438f1ae11 (context)

```text
Verstrek de informatie die de werkgever nodig heeft om zijn verplichtingen in verband met de Uniewetgeving inzake milieubescherming na te komen.
Indien een chemischeveiligheidsrapport vereist is, moet voor de blootstellingsscenario’s als beschreven in de bijlage bij het veiligheidsinformatieblad een samenvatting worden verstrekt van de risicobeheersmaatregelen die de blootstelling van het milieu aan de stof naar behoren beheersen.
9. RUBRIEK 9: Fysische en chemische eigenschappen
Vermeld indien relevant in deze rubriek van het veiligheidsinformatieblad de empirische gegevens met betrekking tot de stof of het mengsel. Artikel 8, lid 2, van Verordening (EG) nr. 1272/2008 is van toepassing.
Verstrek, opdat de juiste beheersingsmaatregelen kunnen worden genomen, alle relevante informatie over de stof of het mengsel. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Ingeval de informatie niet geldt voor het mengsel als geheel, moet duidelijk worden vermeld op welke stof in het mengsel de informatie betrekking heeft.
De gerapporteerde eigenschappen moeten duidelijk worden geïdentificeerd en gerapporteerd in de passende meeteenheden. De bepalingsmethode moet worden vermeld, met inbegrip van de meet- en referentieomstandigheden, indien dat relevant is voor de interpretatie van de getalwaarde. Tenzij anders bepaald, zijn de standaardomstandigheden van temperatuur en druk respectievelijk 20 °C en 101,3 kPa.
De in de punten 9.1 en 9.2 genoemde eigenschappen kunnen in de vorm van een lijst worden gepresenteerd. Indien dat passend wordt geacht, kan de volgorde van de eigenschappen in de punten verschillend zijn.
9.1. Informatie over fysische en chemische basiseigenschappen
Elk veiligheidsinformatieblad moet de hieronder genoemde eigenschappen vermelden. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moet dat duidelijk worden aangegeven, zo mogelijk met vermelding van de redenen daarvoor.
a)
Fysische toestand
Vermeld de fysische toestand (gas, vloeistof of vaste stof), bij voorkeur onder standaardomstandigheden van temperatuur en druk.
De definities van de termen gas, vloeistof en vaste stof in punt 1.0 van bijlage I bij Verordening (EG) nr. 1272/2008 zijn van toepassing.
b)
Kleur
Vermeld de kleur van de stof of het mengsel zoals geleverd.
Wanneer één veiligheidsinformatieblad wordt gebruikt voor varianten van een mengsel die verschillende kleuren kunnen hebben, kan de term “verschillende” worden gebruikt om de kleur te beschrijven.
c)
Geur
```

## lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039

- inputSha256: `eb577a72a04f591cb361248b4ec7de8accbf965c71a58dd40cb5627dc2fd485d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039",
 "kind": "obligation",
 "title": "REACH Article 31(1)(c) — Candidate List safety data sheet trigger",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-2c07e7517fbd8b506c025bb2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-2c07e7517fbd8b506c025bb2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst."
  }
 ],
 "actor": {
  "text": "Supplier of a substance listed under Article 59(1) for reasons other than Article 31(1)(a) or (b).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide the recipient with an Annex II safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Substance included in the Article 59(1) list on the stated grounds.",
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
  "Verify the applicable Candidate List version and substance identity. Do not equate Candidate List inclusion with Annex XIV authorisation status.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited)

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

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (context)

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

## lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a

- inputSha256: `0f2e3e0c8d3d8de2b19173cfd67da9773d2b662e649ebc4b9a2f8c8940e66be5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a",
 "kind": "obligation",
 "title": "REACH Annex I 0.7 — exposure scenarios attached to supplied SDS",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-b21c28c8e75ebf0f37dcfc9d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld."
  }
 ],
 "actor": {
  "text": "Manufacturer or importer preparing applicable exposure scenarios for a substance placed on the market.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include applicable exposure scenarios, risk-management measures and operational conditions in an annex to the safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Applicable exposure scenarios; substance placed on the market.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Read Article 31(7), Article 14 and Annex II together; this does not require exposure scenarios for every SDS irrespective of applicability.",
  "Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-fbb004fdc46020524e617224 (context)

```text
2.
een beoordeling van de gevaren van fysisch-chemische eigenschappen voor de gezondheid van de mens;
3.
een beoordeling van de gevaren voor het milieu;
4.
een PBT- en zPzB-beoordeling.
0.6.2. Overeenkomstig de hoofdstukken 5 en 6 van deze bijlage omvat de chemischeveiligheidsbeoordeling in de in punt 0.6.3 bedoelde gevallen ook de volgende stappen 5 en 6:
5.
een beoordeling van de blootstelling
5.1.
de opstelling van blootstellingsscenario's (of de vaststelling van passende gebruiks- en blootstellingscategorieën, indien opportuun);
5.2.
het schatten van de blootstelling;
6.
een risicokarakterisering.
▼M51
0.6.3. Indien de fabrikant of importeur op grond van de stappen 1 tot en met 4 concludeert dat de stof of, in voorkomend geval, nanovormen daarvan voldoet of voldoen aan de criteria voor een van de volgende gevarenklassen of -categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 of als PBT of zPzB moet of moeten worden beschouwd, moet de chemischeveiligheidsbeoordeling overeenkomstig de hoofdstukken 5 en 6 van deze bijlage ook de stappen 5 en 6 omvatten:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
```

### eu-reach-regulation-1907-2006 p-b21c28c8e75ebf0f37dcfc9d (cited)

```text
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼M10
0.6.4. Een samenvatting van alle relevante informatie die bij de behandeling van de bovengenoemde punten is gebruikt, wordt opgenomen in de desbetreffende rubriek van het chemischeveiligheidsrapport (zie hoofdstuk 7).
▼C1
0.7. Het belangrijkste onderdeel van het gedeelte van het chemischeveiligheidsrapport over de blootstelling is de beschrijving van de blootstellingsscenario's die van toepassing zijn bij vervaardiging door de fabrikant, bij eigen gebruik door de fabrikant of de importeur alsmede van de blootstellingsscenario's die de fabrikant of importeur aanbevelen voor het geïdentificeerde gebruik.
Een blootstellingsscenario is de reeks voorwaarden waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze reeksen voorwaarden bevatten een beschrijving van zowel de risicobeheersmaatregelen als de operationele omstandigheden die de fabrikant of importeur heeft toegepast en die hij downstreamgebruikers aanbeveelt toe te passen.
Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld.
0.8. Hoe gedetailleerd een blootstellingsscenario moet worden beschreven, zal per geval sterk verschillen en is afhankelijk van het gebruik van een stof, de gevaarlijke eigenschappen ervan en de hoeveelheid informatie waarover de fabrikant of importeur beschikt. In blootstellingsscenario's kunnen de passende risicobeheersmaatregelen voor verschillende afzonderlijke processen of gebruiksvormen van een stof worden beschreven. Een blootstellingsscenario kan zodoende een breed scala van processen of gebruiksvormen bestrijken. Naar blootstellingsscenario's die een groot aantal verschillende processen of gebruiken omvatten, kan worden verwezen onder de benaming blootstellingscategorieën. In het vervolg van deze bijlage I en bijlage II omvat de term „blootstellingsscenario” tevens eventuele blootstellingscategorieën.
0.9. Wanneer informatie overeenkomstig bijlage XI niet noodzakelijk is, wordt dit feit in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt daarbij verwezen naar de motivering in het technisch dossier. Het feit dat geen informatie vereist is, wordt ook in het veiligheidsinformatieblad vermeld.
0.10. De risico's die samenhangen met specifieke effecten, zoals de aantasting van de ozonlaag, het vermogen tot vorming van fotochemische ozon, sterke geuren en bederf, waarvoor de procedures van de punten 1 tot en met 6 niet uitvoerbaar zijn, worden per geval beoordeeld en de fabrikant of importeur geeft in het chemischeveiligheidsrapport een volledige beschrijving en motivering van deze beoordelingen en een samenvatting in het veiligheidsinformatieblad.
0.11. Bij de beoordeling van het risico dat verbonden is aan het gebruik van een of meerdere stoffen in een specifiek ►M3 mengsel ◄ (bijvoorbeeld een legering) wordt rekening gehouden met de wijze waarop de samenstellende stoffen in de chemische matrix zijn gebonden.
▼M51
0.11 bis. Indien de chemischeveiligheidsbeoordeling betrekking heeft op nanovormen, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waaronder een meeteenheid naar massa. Indien mogelijk, wordt een methode voor de onderlinge omrekening aangegeven.
▼C1
0.12. Wanneer de in deze bijlage beschreven methoden niet geschikt zijn, worden in het chemischeveiligheidsrapport de gebruikte alternatieve methoden gedetailleerd beschreven en gemotiveerd.
0.13. In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur geschetste risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de blootstellingsscenario's voor het geïdentificeerde gebruik worden meegedeeld aan de distributeurs en downstreamgebruikers in het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-d46b4cb1dd5127f2324400a5 (context)

```text
1. BEOORDELING VAN DE GEVAREN VOOR DE GEZONDHEID VAN DE MENS
1.0. Inleiding
▼M10
1.0.1. De beoordeling van de gevaren voor de gezondheid van de mens is bedoeld om de indeling van een stof overeenkomstig Verordening (EG) nr. 1272/2008 te bepalen en om de blootstellingsniveaus te bepalen die bij de blootstelling van de mens aan de stof niet mogen worden overschreden. Dit blootstellingsniveau wordt de afgeleide dosis zonder effect (derived no-effect level — DNEL) genoemd.
1.0.2. Bij de beoordeling van de gevaren voor de menselijke gezondheid wordt gekeken naar het toxicokinetisch profiel (met name absorptie, metabolisme, distributie en eliminatie) van de stof en van de volgende groepen van effecten:
1)
acute effecten zoals acute toxiciteit, irritatie en corrosiviteit;
2)
sensibilisering;
3)
toxiciteit bij herhaalde toediening, en
4)
CMR-effecten (kankerverwekkendheid, mutageniteit voor kiemcellen en voortplantingstoxiciteit).
Op basis van alle beschikbare informatie wordt indien nodig ook naar andere effecten gekeken.
▼C1
1.0.3. De beoordeling van de gevaren omvat de volgende vier stappen:
stap 1
:
evaluatie van andere informatie dan over de mens;
stap 2
```

## lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64

- inputSha256: `8d42d6a83b81584e31876646e16b2d4ac3a605e1b7aa2c6ccd0c99beab6e6195`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64",
 "kind": "obligation",
 "title": "REACH Annex II 10 — stability and reactivity information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-7bcb613fb53ea509d4aa879b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen."
  }
 ],
 "actor": {
  "text": "Supplier compiling the safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Describe stability and possible hazardous reactions under use conditions and environmental release; refer to test methods where appropriate.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Safety data sheet compilation; test methods where appropriate.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Annex II section 10; check the rest of the section, including reasons for missing information. Not a site-specific hazard assessment.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-9be2b9da16221fcdbe63e7d3 (context)

```text
9.2.2. Andere veiligheidskenmerken
De hieronder vermelde eigenschappen, veiligheidskenmerken en testresultaten kunnen nuttig zijn om ten aanzien van een stof of mengsel het volgende aan te geven:
a)
mechanische gevoeligheid;
b)
temperatuur van zelfversnellende polymerisatie;
c)
ontstaan van explosieve mengsels van stof en lucht;
d)
zuur/alkalireserve;
e)
verdampingssnelheid;
f)
mengbaarheid;
g)
geleidingsvermogen;
h)
corroderend vermogen;
i)
gasgroep;
```

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (cited)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (context)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

## lk-2cec0c0d-d271-42ca-a184-bd03fd371d13

- inputSha256: `bb4197edff0b34bfe3eb04d1988a9f56dd39cd62a91dbdbfc577f454e750c7ad`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2cec0c0d-d271-42ca-a184-bd03fd371d13",
 "kind": "deadline",
 "title": "REACH Article 39(1) — downstream-user Article 37 deadline",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4a2eef3daa1605daeeef493",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen."
  }
 ],
 "actor": {
  "text": "Downstream user receiving a registration number via a supplier safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Comply with Article 37 requirements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Receipt of registration number communicated in the supplier safety data sheet.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within twelve months of receipt.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read Article 37 for actual duties and exemptions; this does not establish a general grace period for occupational safety.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (context)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

## lk-2d26baee-df96-453a-88ee-2652b5b67ee1

- inputSha256: `5c8f7c98dd180fd9c28baddf9a3480b5752a1cd6574a99f2004f0a689b91d474`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2d26baee-df96-453a-88ee-2652b5b67ee1",
 "kind": "obligation",
 "title": "REACH Annex II 1.3 — supplier identification and contact details",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-127c37fec4b6ef97ddaf44bc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-127c37fec4b6ef97ddaf44bc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is."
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
  "text": "Identify the supplier and state full address, telephone and email of the competent person responsible for the sheet.",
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
  "Additional requirements may apply to an appointed responsible person or registered supplier. Do not treat contact validation as legal approval.",
  "Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (cited)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-445f1858b1bc87a4159a881d (context)

```text
Verstrek informatie over andere gevaren die geen indeling tot gevolg hebben, maar die het algemene gevaar van de stof of het mengsel kunnen vergroten, zoals de vorming van luchtvervuilende stoffen tijdens het harden of verwerken, stofvorming, explosieve eigenschappen die niet voldoen aan de indelingscriteria van deel 2, punt 2.1, van bijlage I bij Verordening (EG) nr. 1272/2008, gevaar van stofexplosie, kruisgevoeligheid, verstikking, bevriezing, eventuele hoge geur- of smaakkracht, of milieueffecten zoals gevaren voor in de bodem levende organismen of het fotochemische vermogen tot ozonvorming. Bij gevaar voor een stofexplosie is de vermelding “Kan een explosief mengsel van stof en lucht vormen” gepast.
3. RUBRIEK 3: Samenstelling en informatie over de bestanddelen
In deze rubriek van het veiligheidsinformatieblad wordt de chemische identiteit van het (de) ingrediënt(en) van de stof of het mengsel beschreven, alsook de onzuiverheden en stabiliserende additieven zoals hieronder uiteengezet. Vermeld passende en beschikbare veiligheidsinformatie over oppervlaktechemie.
3.1. Stoffen
Verstrek de chemische identiteit van het hoofdbestanddeel van de stof door ten minste de productidentificatie of een van de andere identificatiemiddelen uit punt 1.1 te vermelden.
De chemische identiteit van eventuele onzuiverheden, stabiliserende additieven, of individuele bestanddelen die niet het hoofdbestanddeel zijn, en die zelf zijn ingedeeld en tot de indeling van de stof bijdragen, moet als volgt worden verstrekt:
a)
de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008;
b)
wanneer de productidentificatie niet beschikbaar is, een van de andere namen (triviale naam, handelsnaam, afkorting) of identificatienummers.
De specifieke concentratiegrens, de M-factor en de acute toxiciteitsschatting voor stoffen die zijn opgenomen in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 of zijn vastgesteld overeenkomstig bijlage I bij die verordening, moeten worden vermeld indien zij beschikbaar zijn.
Als de stof geregistreerd is en een nanovorm omvat, moeten de deeltjeskenmerken die de in bijlage VI beschreven nanovorm specificeren, worden vermeld.
Als de stof niet geregistreerd is, maar het veiligheidsinformatieblad nanovormen bestrijkt waarvan de deeltjeskenmerken gevolgen hebben voor de veiligheid van de stof, moeten die kenmerken worden vermeld.
Leveranciers van stoffen kunnen ervoor kiezen daarnaast ook alle bestanddelen, waaronder ook niet-ingedeelde bestanddelen, te vermelden.
In dit punt kan ook informatie over stoffen met meerdere bestanddelen worden verstrekt.
3.2. Mengsels
Voor ten minste alle stoffen waarnaar in de punten 3.2.1 of 3.2.2 wordt verwezen, moet de productidentificatie worden vermeld, alsook de concentratie of het concentratiebereik en de indeling. Leveranciers van mengsels kunnen ervoor kiezen daarnaast alle stoffen in het mengsel te vermelden, waaronder ook stoffen die niet aan de indelingscriteria voldoen. Aan de hand van deze informatie moet de afnemer gemakkelijk de gevaren van de stoffen in het mengsel kunnen identificeren. De gevaren van het mengsel zelf moeten in rubriek 2 worden vermeld.
De concentraties van de stoffen in een mengsel moeten op een van de volgende wijzen worden beschreven:
a)
exacte percentages in afnemende volgorde per massa of volume, wanneer dat technisch mogelijk is;
```

## lk-3d1a8782-4c6f-4aa3-93ec-82c0152d1883

- inputSha256: `136f6e857680eb6ad971b2135d508f7e977003772f69a150942d7be5aad5a2df`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3d1a8782-4c6f-4aa3-93ec-82c0152d1883",
 "kind": "obligation",
 "title": "REACH Annex II Part B — mandatory 16 SDS sections",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-80249697ee5a09094aa80c15",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het veiligheidsinformatieblad moet overeenkomstig artikel 31, lid 6, de volgende 16 rubrieken bevatten, alsook de vermelde punten, met uitzondering van rubriek 3, waar alleen punt 3.1 of punt 3.2 in voorkomend geval moet worden ingevuld:"
  }
 ],
 "actor": {
  "text": "Supplier compiling a safety data sheet under REACH Annex II.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include the sixteen prescribed sections and listed subsections; for section 3 complete the applicable subsection 3.1 or 3.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "16 sections.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Structural completeness is not substantive legal approval. Read the full Part B section and subsection list and Part A content requirements.",
  "Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-93ef8c9a4a2a462bdb1f3f68 (context)

```text
14.5. Milieugevaren
Vermeld of de stof of het mengsel gevaarlijk is voor het milieu volgens de criteria van de modelreglementen van de VN (zoals overgenomen in de ADR, het RID en het ADN) en of de stof of het mengsel volgens de IMDG-code en de procedures voor reactie in noodgevallen voor schepen die gevaarlijke goederen vervoeren mariene verontreiniging veroorzaakt. Wanneer vervoer van de stof of het mengsel in tankschepen over de binnenwateren is toegestaan of de bedoeling is, moet worden vermeld of de stof of het mengsel volgens het ADN slechts in tankschepen gevaarlijk is voor het milieu.
14.6. Bijzondere voorzorgen voor de gebruiker
Vermeld voor alle relevante vervoerswijzen eventuele speciale voorzorgsmaatregelen die een gebruiker moet of zou moeten nemen of waarvan hij op de hoogte moet of zou moeten zijn met betrekking tot het vervoer of de verplaatsing binnen of buiten zijn bedrijfsterrein.
14.7. Zeevervoer in bulk overeenkomstig IMO-instrumenten
Dit punt is alleen van toepassing wanneer een lading bedoeld is om in bulk te worden vervoerd overeenkomstig instrumenten van de IMO: hoofdstuk VI of hoofdstuk VII van Solas ( 45 ), bijlage II of bijlage V bij Marpol, de IBC-code ( 46 ), de IMSBC-code ( 47 ), en de IGC-code ( 48 ) of de eerdere versies ervan, namelijk de EGC-code ( 49 ) of de GC-code ( 50 ).
Verstrek voor vloeibare bulkladingen de productnaam (wanneer die verschilt van die in punt 1.1) zoals voorgeschreven door het vervoersbewijs en overeenkomstig de naam die wordt gebruikt in de lijst van productnamen in hoofdstuk 17 of 18 van de IBC-code of de laatste editie van de circulaire van de Commissie voor de bescherming van het mariene milieu (MEPC) van de IMO ( 51 ). Vermeld de vereiste scheepscategorie en de verontreinigingscategorie, alsmede de IMO-risicoklasse overeenkomstig punt 3, B, onder a), van bijlage I bij Richtlijn 2002/59/EG van het Europees Parlement en de Raad ( 52 ).
Verstrek voor vaste goederen in bulk de bulkgoederenvervoersnaam. Vermeld of de lading al dan niet wordt beschouwd als schadelijk voor het mariene milieu (HME) overeenkomstig bijlage V bij Marpol, of zij een materiaal betreft dat alleen in bulk gevaarlijk is (MHB) ( 53 ) overeenkomstig de IMSBC-code, en als welke vrachtgroep zij volgens de IMSBC moet worden beschouwd.
Verstrek voor ladingen vloeibaar gemaakt gas in bulk de productnaam en het scheepstype die zijn vereist volgens de IGC-code of de eerdere versies daarvan, namelijk de EGC-code of de GC-code.
15. RUBRIEK 15: Regelgeving
Vermeld in deze rubriek de overige informatie betreffende de toepasselijke wetgeving voor de stof of het mengsel die niet reeds op het veiligheidsinformatieblad is verstrekt (zoals welke verordening of richtlijn van toepassing is op de stof of het mengsel: Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 54 ), Verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende persistente organische verontreinigende stoffen en tot wijziging van Richtlijn 79/117/EEG ( 55 ) of Verordening (EG) nr. 649/2012 van het Europees Parlement en de Raad van 4 juli 2012 betreffende de in- en uitvoer van gevaarlijke chemische stoffen ( 56 )).
15.1. Specifieke veiligheids-, gezondheids- en milieureglementen en -wetgeving voor de stof of het mengsel
Verstrek informatie over relevante bepalingen van de Unie inzake veiligheid, gezondheid en milieu (bijvoorbeeld Seveso-categorie/in bijlage I bij Richtlijn 96/82/EG van de Raad ( 57 ) genoemde stoffen) of nationale informatie over de wettelijke status van de stof of het mengsel (inclusief de stoffen in het mengsel), alsook advies over de maatregelen die de afnemer ingevolge deze bepalingen moet nemen. Vermeld de nationale wetten van de desbetreffende lidstaten ter uitvoering van deze bepalingen en eventuele andere nationale maatregelen die relevant kunnen zijn.
Wanneer de stof of het mengsel als behandeld in dit veiligheidsinformatieblad aan specifieke bepalingen van de Unie inzake bescherming van de menselijke gezondheid en het milieu is onderworpen (zoals krachtens titel VII verleende autorisaties of krachtens titel VIII opgelegde beperkingen), moeten deze worden vermeld. Indien een op grond van titel VII verleende autorisatie aan een downstreamgebruiker van de stof of het mengsel voorwaarden of monitoringregelingen oplegt, moeten deze worden vermeld.
15.2. Chemischeveiligheidsbeoordeling
Vermeld in dit punt van het veiligheidsinformatieblad of de leverancier voor de stof of het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd.
16. RUBRIEK 16: Overige informatie
Neem in deze rubriek van het veiligheidsinformatieblad informatie op die niet voorkomt in de rubrieken 1 tot en met 15, met inbegrip van informatie over de herziening van het veiligheidsinformatieblad, zoals:
a)
in het geval van een herzien veiligheidsinformatieblad, een duidelijke vermelding van waar in de vorige versie van het veiligheidsinformatieblad veranderingen zijn aangebracht, tenzij een dergelijke vermelding elders in het veiligheidsinformatieblad voorkomt, met zo nodig uitleg bij de veranderingen. Een leverancier van een stof of een mengsel moet op verzoek een verklaring voor de veranderingen kunnen verstrekken;
```

### eu-reach-regulation-1907-2006 p-80249697ee5a09094aa80c15 (cited)

```text
b)
een verklarende lijst van de afkortingen en acroniemen die in het veiligheidsinformatieblad worden gebruikt;
c)
belangrijke literatuurreferenties en gegevensbronnen;
d)
voor mengsels, een indicatie welke van de in artikel 9 van Verordening (EG) nr. 1272/2008 vermelde methoden voor de evaluatie van de informatie voor de indeling is gebruikt;
e)
een lijst van relevante gevarenaanduidingen en/of voorzorgsmaatregelen. Schrijf de tekst van waarschuwingen die in de rubrieken 2 tot en met 15 niet voluit zijn vermeld, hier voluit;
f)
advies over passende opleiding voor werknemers om de bescherming van de gezondheid en het milieu te garanderen.
DEEL B
Het veiligheidsinformatieblad moet overeenkomstig artikel 31, lid 6, de volgende 16 rubrieken bevatten, alsook de vermelde punten, met uitzondering van rubriek 3, waar alleen punt 3.1 of punt 3.2 in voorkomend geval moet worden ingevuld:
RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
1.1. Productidentificatie
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
1.4. Telefoonnummer voor noodgevallen
RUBRIEK 2: Identificatie van de gevaren
2.1. Indeling van de stof of het mengsel
2.2. Etiketteringselementen
```

### eu-reach-regulation-1907-2006 p-c753324065b3d5888bb3c8f8 (context)

```text
2.3. Andere gevaren
RUBRIEK 3: Samenstelling en informatie over de bestanddelen
3.1. Stoffen
3.2. Mengsels
RUBRIEK 4: Eerstehulpmaatregelen
4.1. Beschrijving van de eerstehulpmaatregelen
4.2. Belangrijkste acute en uitgestelde symptomen en effecten
4.3. Vermelding van eventueel noodzakelijke onmiddellijke medische verzorging en speciale behandeling
RUBRIEK 5: Brandbestrijdingsmaatregelen
5.1. Blusmiddelen
5.2. Speciale gevaren die door de stof of het mengsel worden veroorzaakt
5.3. Advies voor brandweerlieden
RUBRIEK 6: Maatregelen bij het accidenteel vrijkomen van de stof of het mengsel
6.1. Persoonlijke voorzorgsmaatregelen, beschermingsmiddelen en noodprocedures
6.2. Milieuvoorzorgsmaatregelen
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.4. Verwijzing naar andere rubrieken
RUBRIEK 7: Hantering en opslag
7.1. Voorzorgsmaatregelen voor het veilig hanteren van de stof of het mengsel
7.2. Voorwaarden voor een veilige opslag, met inbegrip van incompatibele producten
```

## lk-3f775134-dcf6-4787-8cf4-d1fb863163e4

- inputSha256: `4c552d77bc37869b0df75a09cd51fddbfe05b041b0d118cd25c8ffcfe2f95a02`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3f775134-dcf6-4787-8cf4-d1fb863163e4",
 "kind": "obligation",
 "title": "REACH Annex II 1.4 — SDS emergency information services",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-127c37fec4b6ef97ddaf44bc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verwijs naar diensten voor informatie in noodgevallen."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-127c37fec4b6ef97ddaf44bc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-127c37fec4b6ef97ddaf44bc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld."
  }
 ],
 "actor": {
  "text": "Supplier preparing the safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Identify emergency information services in section 1.4, state the official advisory body's telephone number where such a body exists in the relevant Member State, and clearly state any limits on availability or information supplied.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Safety data sheet is being prepared; official advisory body exists for the official-number requirement; service limitations exist for the disclosure requirement.",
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
  "This is a document-content requirement, not a substitute for emergency services or medical advice. The actual Belgian emergency number and service availability are not established by this text.",
  "A construction company receiving an SDS for its own use is not the supplier merely because it receives or stores that document. This subsection supports procurement/document checks, not a duty for that recipient to author the SDS. Separate downstream-user and workplace obligations remain applicable where triggered.",
  "Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."
 ],
 "priority": {
  "level": "P1",
  "rationale": "Directly useful for site emergency preparedness and checking received SDS documents."
 },
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "EU",
  "actors": [
   "supplier"
  ],
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ],
  "limits": "This is a document-content requirement, not a substitute for emergency services or medical advice. The actual Belgian emergency number and service availability are not established by this text."
 }
}
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (cited)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-445f1858b1bc87a4159a881d (context)

```text
Verstrek informatie over andere gevaren die geen indeling tot gevolg hebben, maar die het algemene gevaar van de stof of het mengsel kunnen vergroten, zoals de vorming van luchtvervuilende stoffen tijdens het harden of verwerken, stofvorming, explosieve eigenschappen die niet voldoen aan de indelingscriteria van deel 2, punt 2.1, van bijlage I bij Verordening (EG) nr. 1272/2008, gevaar van stofexplosie, kruisgevoeligheid, verstikking, bevriezing, eventuele hoge geur- of smaakkracht, of milieueffecten zoals gevaren voor in de bodem levende organismen of het fotochemische vermogen tot ozonvorming. Bij gevaar voor een stofexplosie is de vermelding “Kan een explosief mengsel van stof en lucht vormen” gepast.
3. RUBRIEK 3: Samenstelling en informatie over de bestanddelen
In deze rubriek van het veiligheidsinformatieblad wordt de chemische identiteit van het (de) ingrediënt(en) van de stof of het mengsel beschreven, alsook de onzuiverheden en stabiliserende additieven zoals hieronder uiteengezet. Vermeld passende en beschikbare veiligheidsinformatie over oppervlaktechemie.
3.1. Stoffen
Verstrek de chemische identiteit van het hoofdbestanddeel van de stof door ten minste de productidentificatie of een van de andere identificatiemiddelen uit punt 1.1 te vermelden.
De chemische identiteit van eventuele onzuiverheden, stabiliserende additieven, of individuele bestanddelen die niet het hoofdbestanddeel zijn, en die zelf zijn ingedeeld en tot de indeling van de stof bijdragen, moet als volgt worden verstrekt:
a)
de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008;
b)
wanneer de productidentificatie niet beschikbaar is, een van de andere namen (triviale naam, handelsnaam, afkorting) of identificatienummers.
De specifieke concentratiegrens, de M-factor en de acute toxiciteitsschatting voor stoffen die zijn opgenomen in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 of zijn vastgesteld overeenkomstig bijlage I bij die verordening, moeten worden vermeld indien zij beschikbaar zijn.
Als de stof geregistreerd is en een nanovorm omvat, moeten de deeltjeskenmerken die de in bijlage VI beschreven nanovorm specificeren, worden vermeld.
Als de stof niet geregistreerd is, maar het veiligheidsinformatieblad nanovormen bestrijkt waarvan de deeltjeskenmerken gevolgen hebben voor de veiligheid van de stof, moeten die kenmerken worden vermeld.
Leveranciers van stoffen kunnen ervoor kiezen daarnaast ook alle bestanddelen, waaronder ook niet-ingedeelde bestanddelen, te vermelden.
In dit punt kan ook informatie over stoffen met meerdere bestanddelen worden verstrekt.
3.2. Mengsels
Voor ten minste alle stoffen waarnaar in de punten 3.2.1 of 3.2.2 wordt verwezen, moet de productidentificatie worden vermeld, alsook de concentratie of het concentratiebereik en de indeling. Leveranciers van mengsels kunnen ervoor kiezen daarnaast alle stoffen in het mengsel te vermelden, waaronder ook stoffen die niet aan de indelingscriteria voldoen. Aan de hand van deze informatie moet de afnemer gemakkelijk de gevaren van de stoffen in het mengsel kunnen identificeren. De gevaren van het mengsel zelf moeten in rubriek 2 worden vermeld.
De concentraties van de stoffen in een mengsel moeten op een van de volgende wijzen worden beschreven:
a)
exacte percentages in afnemende volgorde per massa of volume, wanneer dat technisch mogelijk is;
```

## lk-c6759173-97d9-4c97-9921-50997b765daf

- inputSha256: `2f9b92dcdeaf53eed9df53f1bf99aa71ef4d67aefe194cbfaf7bfe03d9d1e16e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c6759173-97d9-4c97-9921-50997b765daf",
 "kind": "obligation",
 "title": "REACH Annex II 4.2 — acute and delayed exposure symptoms in SDS",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-4b7d5d067e659e4a83ca8807",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verstrek kort samengevatte informatie over de belangrijkste acute en uitgestelde symptomen en effecten van blootstelling."
  }
 ],
 "actor": {
  "text": "Supplier preparing a safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide brief information on the most important acute and delayed symptoms and effects of exposure in section 4.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Safety data sheet under Annex II.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Does not establish substance-specific symptoms, diagnosis, medical treatment or a new worker reporting obligation. Follow the actual product SDS and qualified medical guidance.",
  "A construction company receiving an SDS for its own use is not the supplier merely because it receives or stores that document. This subsection supports procurement/document checks, not a duty for that recipient to author the SDS. Separate downstream-user and workplace obligations remain applicable where triggered.",
  "Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."
 ],
 "priority": {
  "level": "P1",
  "rationale": "Supports identification of delayed health effects following site exposure and review of received safety documentation."
 },
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "EU",
  "actors": [
   "supplier"
  ],
  "evidenceIds": [
   "e1"
  ],
  "limits": "Does not establish substance-specific symptoms, diagnosis, medical treatment or a new worker reporting obligation. Follow the actual product SDS and qualified medical guidance."
 }
}
```

### eu-reach-regulation-1907-2006 p-96a7ad840974dd4311b3d5a4 (context)

```text
0,1 % van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie.
3.2.3. Voor de in punt 3.2 vermelde stoffen:
—
moet de indeling van de stof overeenkomstig Verordening (EG) nr. 1272/2008, met inbegrip van de gevarenklasse(n) en categoriecode(s) van tabel 1.1 van bijlage VI bij die verordening en van de gevarenaanduidingen en aanvullende gevarenaanduidingen, worden verstrekt. De gevarenaanduidingen en de aanvullende gevarenaanduidingen hoeven in dit punt niet volledig uitgeschreven te worden; hun codes volstaan. Wanneer zij niet volledig zijn uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke relevante gevarenaanduiding moet zijn opgenomen. Indien de stof niet aan de indelingscriteria voldoet, dient de reden waarom de stof in punt 3.2 wordt opgenomen te worden vermeld, bijvoorbeeld: “niet-ingedeelde zPzB-stof” of “stof waarvoor binnen de Unie een blootstellingsgrens op de werkvloer geldt”.
—
moeten de specifieke concentratiegrens, de M-factor en de acute toxiciteitsschatting voor de stof in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 of die zijn vastgesteld overeenkomstig bijlage I bij die verordening, worden vermeld indien zij beschikbaar zijn.
—
als de in het mengsel gebruikte stof een nanovorm is en als zodanig is geregistreerd of vermeld in het chemischeveiligheidsrapport van de downstreamgebruiker, moeten de deeltjeskenmerken die de in bijlage VI beschreven nanovorm specificeren, worden vermeld. Als de in het mengsel gebruikte stof een nanovorm is die niet is geregistreerd of vermeld in het chemischeveiligheidsrapport van de downstreamgebruiker, moeten de deeltjeskenmerken die gevolgen hebben voor de veiligheid van het mengsel worden vermeld.
3.2.4. Voor de stoffen die in punt 3.2 worden vermeld, moet de naam en, indien dat beschikbaar is, het registratienummer worden vermeld dat overeenkomstig artikel 20, lid 3, van deze verordening moet worden toegekend.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door de leverancier van het mengsel, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (hierna “de handhavingsautoriteit” genoemd) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Indien beschikbaar moet overeenkomstig Verordening (EG) nr. 1272/2008 het EG-nummer worden verstrekt. Indien beschikbaar mogen ook het CAS-nummer en de IUPAC-benaming worden vermeld.
Voor stoffen waarvoor in dit punt overeenkomstig artikel 24 van Verordening (EG) nr. 1272/2008 een andere chemische naam is gebruikt, is het niet nodig het registratienummer, het EG-nummer of andere precieze chemische identificaties te vermelden.
4. RUBRIEK 4: Eerstehulpmaatregelen
In deze rubriek van het veiligheidsinformatieblad moet de eerste hulp zodanig worden beschreven dat een niet-opgeleide persoon deze kan begrijpen en kan verlenen zonder gebruik te maken van ingewikkelde apparatuur en zonder te beschikken over een uitgebreide selectie van geneesmiddelen. Wanneer medische verzorging vereist is, moet dat, en de mate van spoedeisendheid, in de instructies worden vermeld.
4.1. Beschrijving van de eerstehulpmaatregelen
4.1.1. Eerstehulpinstructies moeten per relevante manier van blootstelling worden verstrekt. Er moeten onderverdelingen worden aangebracht om de procedure aan te geven voor elke manier van blootstelling zoals inhalatie, contact met huid of ogen en inslikken.
```

### eu-reach-regulation-1907-2006 p-4b7d5d067e659e4a83ca8807 (cited)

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

### eu-reach-regulation-1907-2006 p-5bd50b8d2ba24ae9a01b9f17 (context)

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

## lk-fd5d33e8-1c43-4fdc-a321-230d7863c8f5

- inputSha256: `deeee814ef6d9b2829762ce67ecf12940b302ebc590eb32e4bc5f957563bd700`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-fd5d33e8-1c43-4fdc-a321-230d7863c8f5",
 "kind": "obligation",
 "title": "REACH Annex II 6.3.3 — unsuitable spill containment or cleanup techniques",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6ad8524fd6d2f9c172137e73",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken"
  }
 ],
 "actor": {
  "text": "Supplier preparing a safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Supply other appropriate information about release of the product, including advice on unsuitable containment or cleanup techniques.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Annex II section 6.3.3 applies to the preparation of accidental-release information.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "No generic cleanup procedure is inferred; use the actual product-specific SDS and competent site safety procedures. Annex II is the actual locator despite the index's mechanical Article 135 label.",
  "A construction company receiving an SDS for its own use is not the supplier merely because it receives or stores that document. This subsection supports procurement/document checks, not a duty for that recipient to author the SDS. Separate downstream-user and workplace obligations remain applicable where triggered.",
  "Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."
 ],
 "priority": {
  "level": "P1",
  "rationale": "Site emergency instructions need explicit product-specific warnings against unsuitable cleanup methods; the existing section 6 proposition addresses general recommendations and spill size, not this specific requirement."
 },
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "EU",
  "actors": [
   "supplier"
  ],
  "evidenceIds": [
   "e1"
  ],
  "limits": "No generic cleanup procedure is inferred; use the actual product-specific SDS and competent site safety procedures. Annex II is the actual locator despite the index's mechanical Article 135 label."
 }
}
```

### eu-reach-regulation-1907-2006 p-5bd50b8d2ba24ae9a01b9f17 (context)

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

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (cited)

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

### eu-reach-regulation-1907-2006 p-c939ee6f4edc8b3a02b1ec53 (context)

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

