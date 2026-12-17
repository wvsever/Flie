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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002

- inputSha256: `d73f26b5b0a8f7b1a68e018fbcd0185099b94cd59c290a842a1b1851f60e7e63`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002","kind":"deadline","title":"Driver card issue deadline","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven."}],"actor":{"text":"Competent authority of Member State of ordinary residence","evidenceIds":["e1"]},"action":{"text":"Issue the driver card on request within one month when all necessary documents have been received.","evidenceIds":["e1"]},"timing":[{"text":"Within one month of receipt of request, provided all necessary documents received.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008

- inputSha256: `d9fc333c1bed1b97566ea50750a80236d9a65058990a8b8ad21c3598b2bef819`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (context), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (cited), eu-tachograph-regulation-165-2014/p-9f04403be525c3644a10137e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008","kind":"deadline","title":"Replacement driver card issue deadline","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0af81d151156b3b8cc50725d","quote":"Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt."}],"actor":{"text":"Competent authorities","evidenceIds":["e1"]},"action":{"text":"Issue a replacement driver card within eight working days of receipt of the reasoned request.","evidenceIds":["e1"]},"timing":[{"text":"Within eight working days after reasoned request.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013

- inputSha256: `a79a2bc249440531f81e892616fca8b5ab36eb50c53f7275770ca847582083ec`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9d59b55bd15f713238df5fbe (context), eu-tachograph-regulation-165-2014/p-8d39a9e7e6dbd788df7ba00c (cited), eu-tachograph-regulation-165-2014/p-0af81d151156b3b8cc50725d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013","kind":"deadline","title":"Timely issue of renewed driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8d39a9e7e6dbd788df7ba00c","quote":"Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden."}],"actor":{"text":"Competent authority","evidenceIds":["e1"]},"action":{"text":"Issue a new card before the existing card expires when a renewal request is received within the Article 28(1) deadline.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations and cross-references; does not establish a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b2

- inputSha256: `15dad574a382bc07e66e7b7be603f589b3ffed98bdc3a8943ce76f638642b95a`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ca2b0c2de7b28806bce44ce4 (context), eu-tachograph-regulation-165-2014/p-239834d85500a9b5e18005e3 (cited), eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b2","kind":"prohibition","title":"No automatic penalties from remote screening","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-239834d85500a9b5e18005e3","quote":"In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming."}],"actor":{"text":"Competent control authorities","evidenceIds":["e1"]},"action":{"text":"Do not impose automatic fines or penalties based solely on the described early-detection remote communication.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b4

- inputSha256: `68458962c3c7dc59ea2eb1635e3e3c7ec284ebc7fab6ebc831460798c6cdd879`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (context), eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (cited), eu-tachograph-regulation-165-2014/p-794a0325051288fede525700 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b4","kind":"obligation","title":"Workshop inspection report retention","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-4b98d25b4a6a092ebf6d8ce8","quote":"Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd."}],"actor":{"text":"Member States and workshops subject to national arrangements","evidenceIds":["e1"]},"action":{"text":"Ensure inspection reports remain preserved for at least two years, with the Member State determining whether workshops retain them or send them to the authority.","evidenceIds":["e1"]},"timing":[{"text":"At least two years after preparation.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify Regulation 561/2006 scope, national exemptions, amending acts and relevant cross-references before applying to specific transport operations. Workshop duties and authority powers are distinct from fleet-operator obligations.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
Artikel 25
Werkplaatskaarten
1.
De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar. In geval van verlenging ziet de bevoegde autoriteit erop toe dat de installateur, werkplaats of voertuigfabrikant voldoet aan de in artikel 24, lid 2, bepaalde criteria.
2.
De bevoegde autoriteit vernieuwt de werkplaatskaart binnen 15 werkdagen na ontvangst van een geldig verzoek daartoe en van alle noodzakelijke documentatie. In geval van beschadiging, defect, verlies of diefstal van de werkplaatskaart wordt door de bevoegde autoriteit, binnen vijf werkdagen na ontvangst van een gemotiveerd verzoek, een nieuwe kaart verstrekt. De bevoegde autoriteiten die de kaart uitreiken, houden een register bij van de verloren, gestolen of defecte kaarten.
3.
Indien een lidstaat de in artikel 24 bedoelde erkenning van een installateur, werkplaats of voertuigfabrikant intrekt, trekt hij tevens de daarna uitgegeven werkplaatskaarten in.
4.
De lidstaten nemen alle noodzakelijke maatregelen om te voorkomen dat de aan de erkende installateur, werkplaats en voertuigfabrikanten verstrekte werkplaatskaarten worden vervalst.
HOOFDSTUK V
BESTUURDERSKAART
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
Artikel 26
Afgifte van de bestuurderskaart
1.
De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven.
2.
In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft.
De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen.
3.
De gewone verblijfplaats van de bestuurder wordt aangetoond met passende middelen, met name zijn identiteitskaart of een andere legitimatie. De bevoegde autoriteiten van de lidstaat waar de bestuurderskaart is afgegeven, kunnen, in geval van twijfel aangaande de juistheid van een verklaring inzake de gewone verblijfplaats, of met het oog op specifieke controles, om aanvullende inlichtingen of bewijsstukken verzoeken.
4.
De lidstaten kunnen op goede gronden en in uitzonderlijke gevallen een tijdelijke, niet-vernieuwbare bestuurderskaart afgeven voor een termijn van ten hoogste 185 dagen aan een bestuurder die niet zijn gewone verblijfplaats heeft in een lidstaat of een staat die partij is bij AETR-overeenkomst, op voorwaarde dat tussen de bestuurder en een in de lidstaat van afgifte gevestigde vervoersonderneming een arbeidsrechtelijke verhouding bestaat, en, voor zover Verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad ( 11 ) van toepassing is, over een bestuurdersattest in de zin van die verordening voorlegt.
Op basis van door de lidstaten verstrekte gegevens ziet de Commissie nauwlettend toe op de toepassing van dit lid. De Commissie doet iedere twee jaar verslag van haar bevindingen aan het Europees Parlement en de Raad en gaat met name na of de tijdelijke bestuurderskaarten negatieve effecten hebben op de arbeidsmarkt en of de tijdelijke kaarten gewoonlijk worden uitgegeven aan genoemde bestuurders bij meer dan één gelegenheid. De Commissie kan een passend wetgevingsvoorstel maken om dit lid te herzien.
5.
De bevoegde autoriteiten van de lidstaat van afgifte nemen passende maatregelen om zich ervan te vergewissen dat een aanvrager niet reeds houder is van een geldige bestuurderskaart en personaliseren de bestuurderskaart en zorgen ervoor dat de gegevens zichtbaar en nauwkeurig zijn.
6.
De bestuurderskaart is ten hoogste vijf jaar geldig.
7.
Een geldige bestuurderskaart wordt uitsluitend ingetrokken of geschorst als de bevoegde autoriteiten van een lidstaat vaststellen dat de kaart is vervalst of de bestuurder een kaart gebruikt waarvan hij niet de houder is, of dat de kaart is verkregen aan de hand van valse verklaringen en/of vervalste documenten. Indien de kaart door een andere lidstaat dan de lidstaat van afgifte wordt geschorst of ingetrokken, zendt de lidstaat die de kaart schorst of intrekt deze met opgave van redenen zo spoedig mogelijk terug naar de autoriteiten van de lidstaat van afgifte. Indien terugzending van de kaart vermoedelijk meer dan twee weken in beslag neemt, deelt de lidstaat die de kaart schorst of intrekt de lidstaat van afgifte binnen die termijn de redenen voor de schorsing of de intrekking mee.
▼M1
7 bis.
```

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0002)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-8d39a9e7e6dbd788df7ba00c (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 28
Vernieuwing van de bestuurderskaart
1.
De bestuurder die zijn bestuurderskaart wenst te vernieuwen richt daartoe een verzoek aan de bevoegde autoriteiten van de lidstaat waar hij zijn gewone verblijfplaats heeft, uiterlijk 15 werkdagen vóór de datum waarop de kaart verstrijkt.
2.
Ingeval van vernieuwingen, de autoriteiten van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, verschillen van de autoriteiten die de bestaande kaart hebben afgegeven, en wanneer de autoriteiten van de lidstaat wordt verzocht een door andere autoriteiten afgegeven kaart te vernieuwen, brengen zij de autoriteiten die de bestaande kaart hebben afgegeven op de hoogte van de redenen voor vernieuwing.
3.
Bij verzoek om vernieuwing van een bijna verlopen kaart verstrekt de bevoegde autoriteit vóór de vervaldatum een nieuwe kaart, op voorwaarde dat het verzoek haar binnen de in lid 1 gestelde termijn is toegezonden.
```

### eu-tachograph-regulation-165-2014 p-0af81d151156b3b8cc50725d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 29
Gestolen, verloren of defecte bestuurderskaart
1.
De autoriteit die de kaart afgeeft, houdt een register bij waarin afgegeven, gestolen, verloren en defecte kaarten worden opgetekend, gedurende ten minste de geldigheidstermijn van de kaarten.
2.
Beschadigde of defecte bestuurderskaarten worden door de bestuurder teruggezonden naar de bevoegde autoriteit van de lidstaat waar hij zijn gewone verblijfplaats heeft. Van diefstal van de kaart wordt aangifte gedaan bij de bevoegde autoriteiten van het land waar de diefstal heeft plaatsgevonden.
3.
Van elk verlies van de bestuurderskaart wordt formeel aangifte gedaan bij de bevoegde autoriteiten van de lidstaat van afgifte, en bij die van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft, als het verschillende lidstaten betreft.
4.
Bij beschadiging, defect, verlies of diefstal van de bestuurderskaart verzoekt de bestuurder de bevoegde autoriteiten van de lidstaat van zijn gewone verblijfplaats binnen zeven kalenderdagen om vervanging van de kaart. Door die autoriteiten wordt binnen acht werkdagen na ontvangst van het gemotiveerde verzoek een vervangende kaart verstrekt.
5.
Onder de in lid 4 genoemde omstandigheden kan de bestuurder gedurende ten hoogste 15 kalenderdagen, of gedurende een langere termijn als dit noodzakelijk is om het voertuig naar het bedrijf terug te rijden, zonder kaart blijven rijden, mits de bestuurder kan aantonen dat hij binnen die termijn de kaart niet kan overleggen of gebruiken.
```

### eu-tachograph-regulation-165-2014 p-9f04403be525c3644a10137e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0008)

```text
Artikel 30
Wederzijdse erkenning en omwisseling van bestuurderskaarten
1.
De door de lidstaten afgegeven bestuurderskaarten worden onderling erkend.
2.
Ingeval de houder van een door een lidstaat afgegeven geldige bestuurderskaart zijn gewone verblijfplaats in een andere lidstaat vestigt, kan hij verzoeken zijn kaart om te wisselen tegen een gelijkwaardige bestuurderskaart. De lidstaat die de kaart omwisselt, heeft tot taak na te gaan of de ter omwisseling aangeboden kaart nog geldig is.
3.
De lidstaat die de kaart omwisselt, zendt de oude kaart met opgave van redenen terug aan de autoriteiten van de lidstaat die de kaart hebben afgegeven.
4.
Wanneer een lidstaat de bestuurderskaart vervangt of omwisselt, wordt die vervanging of omwisseling, en elke latere vervanging of omwisseling geregistreerd in die lidstaat waar de bestuurderskaart voor het eerst is vervangen of omgewisseld.
```

### eu-tachograph-regulation-165-2014 p-9d59b55bd15f713238df5fbe (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0013)

```text
Artikel 27
Gebruik van bestuurderskaarten
1.
De bestuurderskaart is persoonlijk.
2.
Een bestuurder mag niet meer dan één geldige bestuurderskaart bezitten en mag uitsluitend zijn eigen gepersonaliseerde bestuurderskaart gebruiken. Hij mag geen defecte of verlopen kaart gebruiken.
```

### eu-tachograph-regulation-165-2014 p-ca2b0c2de7b28806bce44ce4 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
—
tegenstrijdige bewegingsgegevens,
—
rijden zonder geldige kaart,
—
invoeren van kaart tijdens het rijden,
—
tijdafstellingsgegevens,
—
ijkgegevens, daaronder begrepen de gegevens van de jongste twee ijkingen,
—
kenteken,
—
de door de tachograaf geregistreerde snelheid,
▼M1
—
overschrijding van de maximale rijtijd.
▼B
5.
De uitgewisselde gegevens worden uitsluitend gebruikt om te verifiëren of deze verordening is nageleefd. Zij worden niet doorgezonden aan andere entiteiten dan de instanties die de rij- en rusttijden controleren en rechterlijke instanties in het kader van een lopende gerechtelijke procedure.
```

### eu-tachograph-regulation-165-2014 p-239834d85500a9b5e18005e3 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
6.
De controleautoriteiten mogen de gegevens enkel bewaren voor de duur van de wegcontrole en dienen deze ten laatste drie uur nadat ze zijn medegedeeld te wissen, tenzij de gegevens wijzen op mogelijke manipulatie of misbruik van de tachograaf. Indien bij de wegcontrole die volgt de manipulatie of het misbruik niet wordt bevestigd, worden de gegevens gewist.
7.
Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is.
8.
In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming. De bevoegde controleautoriteit kan, op basis van de uitgewisselde gegevens, beslissen het voertuig en de tachograaf te controleren. Het resultaat van de communicatie op afstand mag de controleautoriteiten er niet van weerhouden willekeurige controles langs de weg uit te voeren, gebaseerd op het in artikel 9 van Richtlijn 2006/22/EG geïntroduceerde risicoclassificatiesysteem.
```

### eu-tachograph-regulation-165-2014 p-1bdee9ecbb511e02af69bfd2 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b2)

```text
Artikel 10
Interface met intelligente vervoerssystemen
Tachografen van voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, mogen worden uitgerust met een gestandaardiseerde interface die gebruik in operationele modus van de door de tachograaf geregistreerde of verstrekte gegevens door een extern apparaat mogelijk maakt, mits aan de volgende voorwaarden is voldaan:
a)
de interface doet geen afbreuk aan de authenticiteit en de integriteit van de gegevens van de tachograaf;
b)
de interface voldoet aan de gedetailleerde bepalingen in artikel 11;
c)
het externe apparaat dat is aangesloten op de interface krijgt alleen toegang tot de persoonsgegevens, inclusief positioneringsgegevens, na verifieerbare toestemming van de bestuurder op wie de gegevens betrekking hebben.
▼M1
Tachografen van voertuigen die voor het eerst in een lidstaat worden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, tweede alinea, bedoelde gedetailleerde bepalingen, worden uitgerust met de in lid 1 bedoelde interface.
▼B
```

### eu-tachograph-regulation-165-2014 p-ee7f2c6c4a41ff368f9c2f45 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b4)

```text
Artikel 23
Inspectie van tachografen
1.
Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd.
2.
De inspecties als bedoeld in lid 1 omvatten minstens het volgende:
—
of de tachograaf correct is geïnstalleerd en geschikt is voor het voertuig;
—
of de tachograaf correct werkt;
—
of de tachograaf het typegoedkeuringsmerk draagt;
—
of er een installatieplaatje aanwezig is;
—
of alle verzegelingen intact en effectief zijn;
—
of er manipulatieapparaten aan de tachograaf zijn bevestigd en of er sporen zijn van het gebruik van dergelijke apparaten;
—
de bandenmaat en de effectieve omtrek van de banden.
```

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b4)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### eu-tachograph-regulation-165-2014 p-794a0325051288fede525700 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b4)

```text
Artikel 24
Erkenning van installateurs, werkplaatsen en voertuigfabrikanten
1.
Installateurs, werkplaatsen en voertuigfabrikanten die tachografen installeren, controleren, inspecteren en repareren, worden door de lidstaten erkend, regelmatig gecontroleerd, en gecertificeerd.
2.
Om de bevoegdheid en betrouwbaarheid van de installateurs, werkplaatsen en voertuigfabrikanten te waarborgen, bepalen en publiceren de lidstaten een aantal duidelijke nationale procedures en zorgen zij ervoor dat aan de volgende minimumcriteria wordt voldaan:
a)
het personeel is goed opgeleid;
b)
de apparatuur om de testen en taken uit te voeren is beschikbaar;
c)
de installateurs, werkplaatsen en voertuigfabrikanten hebben een goede reputatie.
3.
Erkende installateurs of werkplaatsen worden als volgt aan een audit onderworpen:
a)
Ten minste om de twee jaar worden de procedures die de erkende installateurs of werkplaatsen toepassen om met de tachografen om te gaan, aan een audit onderworpen. De audit betreft voornamelijk de genomen beveiligingsmaatregelen en het gebruik van de werkplaatskaarten. Voor de uitvoering van de audit is een bezoek ter plaatse niet vereist.
b)
Erkende installateurs en werkplaatsen worden voorts onderworpen aan onaangekondigde technische audits, met het oog op controle van de ijkingen, inspecties en installaties. Die controles vinden jaarlijks in ten minste 10 % van de erkende installateurs en werkplaatsen plaats.
4.
De lidstaten en hun bevoegde autoriteiten nemen passende maatregelen om belangenconflicten tussen installateurs of werkplaatsen en vervoersondernemingen te voorkomen. In het bijzonder, wanneer sprake is van ernstig risico op belangenconflict, worden aanvullende specifieke maatregelen genomen om ervoor te zorgen dat de installateur of de werkplaats aan de bepalingen van deze verordening voldoet.
```

