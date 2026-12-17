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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-51c79a18-4888-4437-89b4-7e0f6c6d9fc7

- inputSha256: `59b65eed5d0aa3fae5c89cd0a3b9a5380b1ac3ed7c7c9ee7cab214d76860a504`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (cited), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51c79a18-4888-4437-89b4-7e0f6c6d9fc7","kind":"reference","title":"Machinery regulation consolidated text authenticity notice","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-db41a88cfdc049dcde96a703","quote":"Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek."}],"actor":{"text":"Reader of consolidated EU legislation","evidenceIds":["e1"]},"action":{"text":"Use the authentic acts published in the Official Journal for legal verification; the consolidated display is informational.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-66536ab2-60e5-4e31-9d8c-bb3023d5bf2b

- inputSha256: `4440581e1b2adbfa09a063f8593150244f0dd2178fe89937699f2336d368c971`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (context), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (cited), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66536ab2-60e5-4e31-9d8c-bb3023d5bf2b","kind":"reference","title":"Regulation evaluation may include legislative amendment proposal","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ab77056e3d31317fb839b4f1","quote":"Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Where needed accompany the evaluation report with a legislative proposal amending the relevant provisions.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-9f238c45-b849-4640-9e45-837e59da4a0f

- inputSha256: `3cacfb47d20ccde85ec44f0db3bd8939d9080800d33348fcbe2257c668045f15`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-8ce8493dcf9638bec54e5cbb (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (cited), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f238c45-b849-4640-9e45-837e59da4a0f","kind":"obligation","title":"Member State penalties for machinery regulation violations","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-58f086783b2cfe1429105f78","quote":"De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Establish and enforce effective, proportionate and dissuasive penalties for economic operator infringements; serious infringements may include criminal penalties.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-a17c0c57-11e7-4566-b27b-8e877fd3d8d4

- inputSha256: `55e6430a325ad9bf8c159837d32cd554d871410121f074773a7016821f56547c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-dcd57fda0ce99ede2c6a67cb (context), eu-machinery-regulation-2023-1230/p-e30f0daea2c633b50a6ff3ef (cited), eu-machinery-regulation-2023-1230/p-f10044cc559021cd8709f269 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a17c0c57-11e7-4566-b27b-8e877fd3d8d4","kind":"obligation","title":"Notification of adopted delegated act","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-e30f0daea2c633b50a6ff3ef","quote":"Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Notify the European Parliament and Council simultaneously when a delegated act has been adopted.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-d1b53f1e-816b-4b12-af77-7c7843fb1bd6

- inputSha256: `f42e1df316e2f0101c7fe835ee02e19661b6433d7c70c7a2225f3778eb8004ec`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-f10044cc559021cd8709f269 (context), eu-machinery-regulation-2023-1230/p-8ce8493dcf9638bec54e5cbb (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b53f1e-816b-4b12-af77-7c7843fb1bd6","kind":"prohibition","title":"Confidential information exchanged by authorities","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-8ce8493dcf9638bec54e5cbb","quote":"Onverminderd lid 1 wordt informatie die op basis van vertrouwelijkheid tussen bevoegde nationale autoriteiten onderling en tussen de bevoegde autoriteiten en de Commissie wordt uitgewisseld niet openbaar gemaakt zonder voorafgaande toestemming van de bevoegde nationale autoriteit waarvan die informatie afkomstig is."}],"actor":{"text":"Competent national authorities and Commission","evidenceIds":["e1"]},"action":{"text":"Do not disclose information exchanged on a confidential basis without prior consent of the originating national authority, without prejudice to paragraph 1.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (cited by lk-51c79a18-4888-4437-89b4-7e0f6c6d9fc7)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (context by lk-51c79a18-4888-4437-89b4-7e0f6c6d9fc7)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (context by lk-66536ab2-60e5-4e31-9d8c-bb3023d5bf2b)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (cited by lk-66536ab2-60e5-4e31-9d8c-bb3023d5bf2b)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (context by lk-66536ab2-60e5-4e31-9d8c-bb3023d5bf2b)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-8ce8493dcf9638bec54e5cbb (cited by lk-9f238c45-b849-4640-9e45-837e59da4a0f, lk-d1b53f1e-816b-4b12-af77-7c7843fb1bd6)

```text
Artikel 49
Vertrouwelijkheid
1.
Alle partijen eerbiedigen de vertrouwelijkheid van de volgende bij het uitvoeren van hun taken overeenkomstig deze verordening verkregen informatie en gegevens:
a)
persoonsgegevens;
b)
commercieel vertrouwelijke informatie en bedrijfsgeheimen van een natuurlijke of rechtspersoon, waaronder intellectuele eigendomsrechten, tenzij openbaarmaking daarvan in het algemeen belang is.
2.
Onverminderd lid 1 wordt informatie die op basis van vertrouwelijkheid tussen bevoegde nationale autoriteiten onderling en tussen de bevoegde autoriteiten en de Commissie wordt uitgewisseld niet openbaar gemaakt zonder voorafgaande toestemming van de bevoegde nationale autoriteit waarvan die informatie afkomstig is.
3.
De leden 1 en 2 laten de rechten en verplichtingen van de Commissie, de lidstaten en de aangemelde instanties met betrekking tot de uitwisseling van informatie en de verspreiding van waarschuwingen, alsook de verplichtingen van de betrokken personen om in het kader van het strafrecht informatie te verstrekken, onverlet.
4.
De Commissie en de lidstaten mogen vertrouwelijke informatie uitwisselen met regelgevende autoriteiten van derde landen waarmee zij bilaterale of multilaterale vertrouwelijkheidsovereenkomsten en -regelingen hebben gesloten, indien die overeenkomsten en regelingen waarborgen dat de uitwisseling van informatie overeenkomstig het toepasselijke Unierecht gebeurt.
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (cited by lk-9f238c45-b849-4640-9e45-837e59da4a0f, lk-d1b53f1e-816b-4b12-af77-7c7843fb1bd6)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (context by lk-9f238c45-b849-4640-9e45-837e59da4a0f)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-dcd57fda0ce99ede2c6a67cb (context by lk-a17c0c57-11e7-4566-b27b-8e877fd3d8d4)

```text
a)
de EU-inbouwverklaring is niet of niet correct opgesteld;
b)
de technische documentatie is niet beschikbaar of is onvolledig;
c)
de gegevens als bedoeld in artikel 11, lid 5, of artikel 14, lid 3, ontbreken, zijn onjuist of zijn onvolledig;
d)
er wordt niet voldaan aan een ander administratief voorschrift van artikel 11 of artikel 14.
3.
Wanneer de in de leden 1 en 2 bedoelde niet-conformiteit voortduurt, neemt de betrokken lidstaat alle passende maatregelen om het op de markt aanbieden van het betrokken binnen het toepassingsgebied van deze verordening vallende product te beperken of te verbieden, of het product terug te roepen of uit de handel te nemen.
HOOFDSTUK VII
GEDELEGEERDE BEVOEGDHEDEN EN COMITÉPROCEDURE
```

### eu-machinery-regulation-2023-1230 p-e30f0daea2c633b50a6ff3ef (cited by lk-a17c0c57-11e7-4566-b27b-8e877fd3d8d4)

```text
Artikel 47
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼M2
2.
De in artikel 6, leden 2 en 11, en artikel 7, lid 2, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar, met ingang van 19 juli 2023. De in artikel 8, lid 3, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 27 juli 2026. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 6, leden 2 en 11, artikel 7, lid 2, en artikel 8, derde alinea, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼M2
6.
Een op grond van artikel 6, lid 2, artikel 6, lid 11, artikel 7, lid 2, of artikel 8, lid 3, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben meegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-machinery-regulation-2023-1230 p-f10044cc559021cd8709f269 (context by lk-a17c0c57-11e7-4566-b27b-8e877fd3d8d4, lk-d1b53f1e-816b-4b12-af77-7c7843fb1bd6)

```text
Artikel 48
Comitéprocedure
1.
De Commissie wordt bijgestaan door een comité. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
Indien het comité geen advies uitbrengt inzake de in artikel 20, lid 3, bedoelde ontwerpuitvoeringshandeling, is artikel 5, lid 4, derde alinea, van Verordening (EU) nr. 182/2011 van toepassing.
4.
Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 van die verordening, van toepassing.
5.
Het comité wordt door de Commissie geraadpleegd over elke aangelegenheid waarvoor krachtens Verordening (EU) nr. 1025/2012 of een andere rechtshandeling van de Unie raadpleging van deskundigen uit de sector vereist is.
Het comité kan voorts overeenkomstig zijn reglement van orde elke kwestie in verband met de toepassing van deze verordening onderzoeken die door zijn voorzitter of door een vertegenwoordiger van een lidstaat aan de orde wordt gesteld.
HOOFDSTUK VIII
VERTROUWELIJKHEID EN SANCTIES
```

