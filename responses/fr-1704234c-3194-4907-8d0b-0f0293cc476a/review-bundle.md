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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 761a013fb92a7d40ee6af1d57edd7e87a94862a6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 761a013fb92a7d40ee6af1d57edd7e87a94862a6"
 }
]
```

## lk-00a65ce5-3601-4160-a0df-ed659ffb0183

- inputSha256: `3fde54ba427a97f8842c26bb74be84298096df3f02c7334d9cc1fc0e25d210f5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-00a65ce5-3601-4160-a0df-ed659ffb0183",
 "kind": "obligation",
 "title": "Ghent police regulation on the execution of works, arts. 8-9: hydrants, cables, pipes, sewers and covers on or under the occupied area stay immediately accessible to the services in case of a defect, at the cost of the person concerned if they must clear the place or greater damage results; street-name signs and pictograms hidden by the works are moved without damage onto the hoarding and replaced by the city at the end at that person's cost; the executor places a clearly legible board with its name, address and phone number on the hoarding, or elsewhere on the site if there is none",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-5a4213e33637a3077b4ba3ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De hydranten, kabels, leidingen, riolen, riooldeksels en dergelijke die zich op of\nonder de in gebruik genomen oppervlakte bevinden moeten ingeval van defect\nonmiddellijk bereikbaar zijn voor de betrokken diensten. Indien die diensten zelf\nde plaats vrij moeten maken of indien er omwille van het niet nakomen van dit\nvoorschrift grotere schade aangericht wordt, zullen alle daaruit voortvloeiende\nkosten aangerekend worden."
  },
  {
   "id": "e2",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-5a4213e33637a3077b4ba3ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De straatnaamborden, pictogrammen, enz. ... die niet meer zichtbaar zouden zijn,\nmoeten zonder beschadiging verplaatst en op de omheining bevestigd worden.\nOp het einde van de werken zullen zij door het stadsbestuur op kosten van de\nbelanghebbende teruggeplaatst worden."
  },
  {
   "id": "e3",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-ffed25ab68a9f5388834b10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord\nworden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan\nafsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te\nworden."
  }
 ],
 "actor": {
  "text": "The executor of the works (uitvoerder van de werken) / the person concerned.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Keeps hydrants, cables, pipes, sewers, sewer covers and similar on or under the occupied surface immediately accessible to the services concerned in case of a defect; moves hidden street-name signs and pictograms without damage onto the hoarding; places on the hoarding a clearly legible board with its name, address and telephone number.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Without a hoarding, the board's details are displayed clearly legibly elsewhere on the site.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "If the services must clear the place themselves or greater damage results from non-compliance, all resulting costs are charged; at the end of the works the city replaces the signs at the cost of the person concerned.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.",
  "Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.",
  "Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."
 ]
}
```

### ghent-works-execution-police-regulation p-c38a2411c7e029c8201065fe (context)

```text
Artikel 7
Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter
te laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen.
Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem
gebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-
verontreinigd bemalingswater geloosd worden in een oppervlaktewater, een
kunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen
in de openbare riolering is slechts toegestaan wanneer het conform de beste
beschikbare technieken niet mogelijk is zich op een andere manier van het water
te ontdoen.
De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen
van stof te vermijden.
Als de openbare weg door de werken of door vervoer van of naar de bouwwerf
bevuild wordt, moet de aannemer hem onverwijld schoonmaken.
```

### ghent-works-execution-police-regulation p-5a4213e33637a3077b4ba3ef (cited)

```text
Artikel 8
De hydranten, kabels, leidingen, riolen, riooldeksels en dergelijke die zich op of
onder de in gebruik genomen oppervlakte bevinden moeten ingeval van defect
onmiddellijk bereikbaar zijn voor de betrokken diensten. Indien die diensten zelf
de plaats vrij moeten maken of indien er omwille van het niet nakomen van dit
voorschrift grotere schade aangericht wordt, zullen alle daaruit voortvloeiende
kosten aangerekend worden.
De straatnaamborden, pictogrammen, enz. ... die niet meer zichtbaar zouden zijn,
moeten zonder beschadiging verplaatst en op de omheining bevestigd worden.
Op het einde van de werken zullen zij door het stadsbestuur op kosten van de
belanghebbende teruggeplaatst worden.
```

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (context)

```text
Artikel 10
De werken op de openbare weg, alsook de werken die gepaard gaan met een
privatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een
voorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het
politiereglement op de privatieve inname van de openbare weg of het openbaar
domein.
In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot
een minimum te beperken, zowel voor de weggebruikers als voor de omwonenden.
Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in
opdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale
jaarvergunning afgeleverd.
Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke
vergunning aangevraagd worden wanneer de werken meer dan 5
kalenderdagen duren.
De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren
tegen aanspraken van derden.
Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met
belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel
of gedeeltelijk buiten de normale werkuren opleggen.
```

## lk-073e9332-b1d1-44d5-9d1c-7ca1eea3cd7e

- inputSha256: `ce8073187e464bf5d95a1bdcf1c908f27ef36b7992bc1ba81f93d30c4639e1cc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-073e9332-b1d1-44d5-9d1c-7ca1eea3cd7e",
 "kind": "deadline",
 "title": "Ghent general conditions for public-space occupations (not law), 2.6: the permit holder informs residents and traders who may be hindered in writing of the nature and duration of the works at least 5 days before the start, and, when the carriageway is closed completely, notifies residents of the streets concerned by note 10 days in advance",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-583a56d8a7a7682025d92ebc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder\nkunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5\ndagen voor de aanvang der werken;\n> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de\nhouder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-583a56d8a7a7682025d92ebc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kennis te stellen van deze tijdelijke verkeersmaatregel."
  }
 ],
 "actor": {
  "text": "The holder of the occupation permit.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Informs neighbouring residents and traders who may be hindered, in writing, of the nature and duration of the works; for a full closure of the carriageway, informs residents of the streets concerned by note of the temporary traffic measure.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At least 5 days before the start of the works; 10 days in advance for a full closure.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.",
  "Whether 'dagen' means calendar days is not stated. For utility and infrastructure works the NINF regulation (art. 26) sets its own information terms."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (context)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (cited)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

### ghent-public-space-occupation-general-conditions p-b15ca4a4f16dbd8dc74a46dc (context)

```text
Beroepen tot nietigverklaring (en eventueel schorsing) moeten op straffe van niet-
ontvankelijkheid worden ingesteld binnen de zestig dagen nadat de beslissingen,
reglementen of besluiten werden bekendgemaakt of betekend. Op hetzelfde ogenblik als zij
haar verzoekschrift indient, stuurt de verzoekende partij een kopie daarvan ter informatie
naar Stad Gent, p.a. Botermarkt 1, 9000 Gent.
Het ondertekende verzoekschrift kan per aangetekende zending aan de griffie van de Raad
van State, Wetenschapsstraat 33, 1040 Brussel worden gericht of elektronisch via
http://eproadmin.raadvst-consetat.be
Meer informatie op http://www.raadvst-consetat.be , doorklikken naar ‘procedure’ >
‘bestuursrechtspraak’
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 5
```

## lk-0d1bff74-2050-47f8-9d9e-9bac03baa80c

- inputSha256: `7d4469ddc928dd61b861cd8026b35f283d77417e604cb50b26e797e369e8f28f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0d1bff74-2050-47f8-9d9e-9bac03baa80c",
 "kind": "obligation",
 "title": "Ghent police regulation on the execution of works, art. 11, §§ 4-5: the permit application includes a description of the traffic signalling, without prejudice to the Road Code and the rules on signalling works; the city is informed without delay when the occupation of the public road ends wholly or partly, and an extension may be granted on a reasoned application filed before the expiry date",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-6a816a381324403efd3963fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§4.Onverminderd het algemeen reglement op de politie van het wegverkeer en\nde bepalingen betreffende het signaleren van werken en verkeersbelemmeringen\nop de openbare weg, moet bij de vergunningsaanvraag een beschrijving\nopgegeven worden met betrekking tot de verkeerssignalisatie."
  },
  {
   "id": "e2",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-e31198373a91b33f792d8f1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§5.Wanneer de ingebruikneming van de openbare weg geheel of\ngedeeltelijk beëindigd wordt, moet het stadsbestuur daarvan onverwijld op\nde hoogte gebracht worden. Mits het indienen van een gemotiveerde\naanvraag vóór de vervaldag kan eventueel een termijnverlenging worden"
  },
  {
   "id": "e3",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-e31198373a91b33f792d8f1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "toegestaan."
  }
 ],
 "actor": {
  "text": "The applicant for and holder of a permit to occupy the public road for works.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Includes a description of the traffic signalling in the permit application and informs the city without delay when the occupation ends wholly or partly.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "An extension of the term may be granted on a reasoned application.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "End notified without delay; extension application before the expiry date.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.",
  "Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.",
  "Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."
 ]
}
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (context)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ghent-works-execution-police-regulation p-6a816a381324403efd3963fd (cited)

```text
§4.Onverminderd het algemeen reglement op de politie van het wegverkeer en
de bepalingen betreffende het signaleren van werken en verkeersbelemmeringen
op de openbare weg, moet bij de vergunningsaanvraag een beschrijving
opgegeven worden met betrekking tot de verkeerssignalisatie.
```

### ghent-works-execution-police-regulation p-e31198373a91b33f792d8f1a (context)

```text
§5.Wanneer de ingebruikneming van de openbare weg geheel of
gedeeltelijk beëindigd wordt, moet het stadsbestuur daarvan onverwijld op
de hoogte gebracht worden. Mits het indienen van een gemotiveerde
aanvraag vóór de vervaldag kan eventueel een termijnverlenging worden
toegestaan.
```

### ghent-works-execution-police-regulation p-a1ac1150208b36affc4d181a (context)

```text
§6.Voor het voeren van publiciteit op werfafsluitingen, steigers of ander
materiaal dat gebruikt wordt bij het uitvoeren van werken, is een afzonderlijke
vergunning vereist.
```

## lk-1076bfd9-c6dd-4aba-b860-93046c3036b1

- inputSha256: `f17f47bfd665e561cce137bb51cda27dcb8872541c4e830d855df835b5abe250`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1076bfd9-c6dd-4aba-b860-93046c3036b1",
 "kind": "financial",
 "title": "Ghent public-space occupation tax 2027-2031, arts. 3-5: the tax per 'whole' is the sum of partial taxes per permitted or unlicensed occupation, each (days x m² x base rate x hindrance factor) + (days x parking places x parking surcharge), rounded up to the euro; for 2027 the base rate is €0.58 per m² per day, the parking surcharge €11.00 per place per day and the minimum €52 per assessment; the hindrance factor is 1 + 0.75 x motorised impact + 0.75 x vulnerable-road-user impact (each 0, 1 or 2); unlicensed occupations pay double; the taxpayer is the person who applies for the permit, failing that the person who occupies the space, failing that the holder of the real right, all jointly liable",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-03a4328289ef35358910927c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De deelbelasting wordt berekend per in de vergunning voorziene of onvergunde inname.\nDe deelbelasting wordt berekend in functie van de duur, de oppervlakte en de hinder van de\ninname zoals bepaald in de vergunning, de melding, of het proces-verbaal.\nDe deelbelastingen worden opgeteld tot één belastingaanslag per geheel."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-03a4328289ef35358910927c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De parkeertoeslag is bijkomend verschuldigd per geheel of gedeeltelijk ingenomen\nparkeerplaats. Wanneer een parkeerstrook niet in aparte parkeerplaatsen is ingedeeld, wordt 1\nparkeerplaats gerekend per begonnen strook van 5,4 meter."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-14a9c65120b4af7ac15d00fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De deelbelasting wordt bepaald als (aantal dagen inname x oppervlakte x basistarief x\nhinderfactor) + (aantal dagen inname x aantal parkeerplaatsen x parkeertoeslag)"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-14a9c65120b4af7ac15d00fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2027 2028 2029 2030 2031\nBasistarief (€/m²/dag) 0,58 0,59 0,60 0,62 0,63\nParkeertoeslag\n(€/plaats/dag) 11,00 11,22 11,44 11,67 11,91\nMinimumbelasting\n(€/aanslag) 52,00 53,00 54,00 55,00 56,00"
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-14a9c65120b4af7ac15d00fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De totale hinderfactor bedraagt 1 + (0,75 x gemotoriseerde impact) + (0,75 x impact zwakke\nweggebruiker)."
  },
  {
   "id": "e6",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-14a9c65120b4af7ac15d00fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a. De gemotoriseerde impact bedraagt 0 als er geen hinder is voor gemotoriseerd verkeer, 1\nvoor beperkte hinder, 2 voor doorstroomhinder\nb. De impact zwakke weggebruiker bedraagt 0 als er geen hinder is voor voetgangers of\nfietsers, 1 voor beperkte hinder, 2 voor doorstroomhinder"
  },
  {
   "id": "e7",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-012fed287ef9add4dde05425",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De deelbelasting voor een onvergunde inname wordt belast aan een tarief dat 100% hoger ligt\ndan bovenstaande tarieven.\nDe belasting is ineens en ondeelbaar verschuldigd voor de hele vergunning, op basis van de\ntarieven die geldig zijn op de startdatum van de vergunning."
  },
  {
   "id": "e8",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-6419474bafd96288b98f8676",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belastingplichtige is de natuurlijke persoon of rechtspersoon die de vergunning aanvraagt.\nAls er geen vergunning is aangevraagd, is de belastingplichtige de natuurlijke persoon of\nrechtspersoon die de openbare ruimte effectief inneemt.\nAls de personen vermeld in § 1 en § 2 niet gekend zijn, is de belastingplichtige de zakelijk\ngerechtigde van het onroerend goed waaraan de werken, levering of verhuisbeweging worden\nuitgevoerd.\nAllen zijn hoofdelijk aansprakelijk tot het betalen van de belasting."
  },
  {
   "id": "e9",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-14a9c65120b4af7ac15d00fd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belasting wordt per geheel gevestigd en wordt bepaald als de som van de deelbelastingen,\nafgerond naar de bovenliggende euro."
  }
 ],
 "actor": {
  "text": "The natural or legal person who applies for the permit; if none, the person who actually occupies the public space; if neither is known, the holder of the real right in the property concerned; all jointly liable.",
  "evidenceIds": [
   "e8"
  ]
 },
 "action": {
  "text": "Owes one assessment per 'whole', the sum of the partial taxes, rounded up to the next euro.",
  "evidenceIds": [
   "e1",
   "e9"
  ]
 },
 "conditions": [
  {
   "text": "Partial tax = (days x area x base rate x hindrance factor) + (days x parking places x parking surcharge); the parking surcharge is per wholly or partly occupied parking place, one place per started 5.4 m of an undivided parking strip.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Hindrance factor = 1 + 0.75 x motorised impact + 0.75 x vulnerable-road-user impact, each impact 0 (none), 1 (limited hindrance) or 2 (flow hindrance).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Unlicensed occupations are taxed at a rate 100% higher; the tax is due at once and indivisibly for the whole permit at the rates valid on the permit start date.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "2027: base rate €0.58 per m² per day; parking surcharge €11.00 per place per day; minimum €52.00 per assessment (rates rising to €0.63, €11.91 and €56.00 in 2031).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.",
  "Rates for 2028-2031 (base €0.59-0.63, parking €11.22-11.91, minimum €53-56) are in the same table; the tax is due at once for the whole permit at the rates on the permit start date.",
  "Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."
 ]
}
```

### ghent-public-domain-works-tax-2027-2031 p-af9d22e933712b66489bba49 (context)

```text
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject dat wordt opgezet om te voorzien in de
huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren, zoals
bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Werkdagen: maandag tot vrijdag, met uitzondering van Belgische en Vlaamse wettelijke
feestdagen.
```

### ghent-public-domain-works-tax-2027-2031 p-03a4328289ef35358910927c (cited)

```text
Artikel 3. Berekeningsgrondslag
De deelbelasting wordt berekend per in de vergunning voorziene of onvergunde inname.
De deelbelasting wordt berekend in functie van de duur, de oppervlakte en de hinder van de
inname zoals bepaald in de vergunning, de melding, of het proces-verbaal.
De deelbelastingen worden opgeteld tot één belastingaanslag per geheel.
Wanneer de inname vergund is, wordt de belasting gevestigd op basis van de startdatum,
einddatum, en oppervlakte die in de vergunning is vastgelegd. Wanneer de vergunning een
afwijkend aantal dagen bevat bij niet-continue inname, wordt de belasting bepaald op basis
van dat afwijkend aantal dagen.
Wanneer de inname onvergund is, wordt de belasting gevestigd op basis van de datum van de
vaststelling, hetzij op basis van de periode tussen twee of meer vaststellingen, en op basis van
de oppervlakte opgenomen in de vaststelling.
Voor het berekenen van de deelbelasting wordt de oppervlakte in vierkante meter afgerond
naar de bovenliggende vierkante meter.
De parkeertoeslag is bijkomend verschuldigd per geheel of gedeeltelijk ingenomen
parkeerplaats. Wanneer een parkeerstrook niet in aparte parkeerplaatsen is ingedeeld, wordt 1
parkeerplaats gerekend per begonnen strook van 5,4 meter.
```

### ghent-public-domain-works-tax-2027-2031 p-14a9c65120b4af7ac15d00fd (context)

```text
Artikel 4. Tarief
De belasting wordt per geheel gevestigd en wordt bepaald als de som van de deelbelastingen,
afgerond naar de bovenliggende euro.
De deelbelasting wordt bepaald als (aantal dagen inname x oppervlakte x basistarief x
hinderfactor) + (aantal dagen inname x aantal parkeerplaatsen x parkeertoeslag)
De tarieven zijn als volgt:
2027 2028 2029 2030 2031
Basistarief (€/m²/dag) 0,58 0,59 0,60 0,62 0,63
Parkeertoeslag
(€/plaats/dag) 11,00 11,22 11,44 11,67 11,91
Minimumbelasting
(€/aanslag) 52,00 53,00 54,00 55,00 56,00
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 2 van 4
De hinderfactor wordt bepaald als volgt:
a. De gemotoriseerde impact bedraagt 0 als er geen hinder is voor gemotoriseerd verkeer, 1
voor beperkte hinder, 2 voor doorstroomhinder
b. De impact zwakke weggebruiker bedraagt 0 als er geen hinder is voor voetgangers of
fietsers, 1 voor beperkte hinder, 2 voor doorstroomhinder
De totale hinderfactor bedraagt 1 + (0,75 x gemotoriseerde impact) + (0,75 x impact zwakke
weggebruiker).
```

### ghent-public-domain-works-tax-2027-2031 p-012fed287ef9add4dde05425 (context)

```text
De oppervlakte buiten de aangevraagde inname, waarin tijdelijk niet geparkeerd mag worden,
geeft enkel aanleiding tot toepassing van de parkeertoeslag, niet het basistarief.
De deelbelasting voor een onvergunde inname wordt belast aan een tarief dat 100% hoger ligt
dan bovenstaande tarieven.
De belasting is ineens en ondeelbaar verschuldigd voor de hele vergunning, op basis van de
tarieven die geldig zijn op de startdatum van de vergunning.
```

### ghent-public-domain-works-tax-2027-2031 p-6419474bafd96288b98f8676 (context)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de natuurlijke persoon of rechtspersoon die de vergunning aanvraagt.
Als er geen vergunning is aangevraagd, is de belastingplichtige de natuurlijke persoon of
rechtspersoon die de openbare ruimte effectief inneemt.
Als de personen vermeld in § 1 en § 2 niet gekend zijn, is de belastingplichtige de zakelijk
gerechtigde van het onroerend goed waaraan de werken, levering of verhuisbeweging worden
uitgevoerd.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2027-2031 p-3e115363ba2848ec83d5e01b (context)

```text
Artikel 6. Vrijstellingen
Er is een vrijstelling van de belasting voor de vergunningen van één dag. Voor de toepassing
van deze vrijstelling worden meerdere aaneensluitende vergunningen samen genomen.
Er is een vrijstelling van de belasting voor de innames:
a. door of voor leden van Groep Gent.
b. door of voor de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen
conform het Decreet betreffende de materiële organisatie en werking van de erkende
erediensten.
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 9.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
d. De vrijstellingen in deze paragraaf zijn beperkt tot de eerste drie aanslagjaren, vanaf de
eerste inname van eenzelfde project.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

## lk-25b79270-6978-4837-b996-6a66d0026941

- inputSha256: `72c2f95d3e2d2d01e71b8f0fa7eed4aa5d5483dcb867d51b00309d998d63f443`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-25b79270-6978-4837-b996-6a66d0026941",
 "kind": "deadline",
 "title": "Ghent police regulation on the execution of works, arts. 2-3: save force majeure, the executor of works informs the mayor or the mayor's delegate of the nature of the works at least 14 days before they begin, and in force majeure the same day; works begin immediately after the prescribed safety measures and continue without interruption, save force majeure, to finish as soon as possible",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-db1cc38212a8dc9c781a43f0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Behoudens overmacht, is de uitvoerder van de werken verplicht de burgemeester of\nzijn gevolmachtigde over de aard van de werken in te lichten minstens 14 dagen vóór\nhet begin van de werken.\nBij overmacht dient de burgemeester of zijn gevolmachtigde nog dezelfde\ndag ingelicht te worden."
  },
  {
   "id": "e2",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-27d96df0f92d568c1216d5fe",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werken worden begonnen onmiddellijk na het uitvoeren van de\nvoorgeschreven veiligheidsmaatregelen. Ze worden - behoudens overmacht -\nzonder onderbreking voortgezet ten einde binnen de kortst mogelijke termijn\nbeëindigd te zijn."
  }
 ],
 "actor": {
  "text": "The executor of the works (uitvoerder van de werken).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Informs the mayor or the mayor's delegate of the nature of the works; begins the works immediately after the prescribed safety measures and continues them without interruption to finish within the shortest possible term.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "In force majeure, the mayor or delegate is informed the same day; interruptions are allowed in force majeure.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "At least 14 days before the start of the works.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.",
  "Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.",
  "Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.",
  "The article does not state the form of the notice or whether it applies to works wholly on private land; the NINF regulation sets separate start notices for utility works."
 ]
}
```

### ghent-works-execution-police-regulation p-4882cf8abb994123fc980afb (context)

```text
Artikel 1
Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat
voorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat
het gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en
de openbare weg wordt beschadigd en/of bevuild.
Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste
2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek
van 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;
ze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen
van de werkdag.
```

### ghent-works-execution-police-regulation p-db1cc38212a8dc9c781a43f0 (cited)

```text
Artikel 2
Behoudens overmacht, is de uitvoerder van de werken verplicht de burgemeester of
zijn gevolmachtigde over de aard van de werken in te lichten minstens 14 dagen vóór
het begin van de werken.
Bij overmacht dient de burgemeester of zijn gevolmachtigde nog dezelfde
dag ingelicht te worden.
```

### ghent-works-execution-police-regulation p-27d96df0f92d568c1216d5fe (context)

```text
Artikel 3
De werken worden begonnen onmiddellijk na het uitvoeren van de
voorgeschreven veiligheidsmaatregelen. Ze worden - behoudens overmacht -
zonder onderbreking voortgezet ten einde binnen de kortst mogelijke termijn
beëindigd te zijn.
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (context)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

## lk-297dae84-ea58-4cc1-b11e-65621c612915

- inputSha256: `19e1dddd762e8ffcaf2733a9633b076059b77e4dab1d18daa6dd095f8133cedc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-297dae84-ea58-4cc1-b11e-65621c612915",
 "kind": "deadline",
 "title": "Ghent retribution on utility works on municipal public domain, arts. 1, 3 § 5, 4 and 5: the retribution for use of public domain for utility works under the NINF regulation is owed by the owner of the utility (not for works for or at the request of the city), may be replaced by an annual rate set by the college for intermunicipal associations whose statutes provide for it, and is paid within 30 days after the payment invitation, authorisation or approval is sent; a reminder is sent by registered letter with €20 administrative costs and the amount is recovered by enforcement order under art. 177 of the Local Government Decree or through the courts",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-5e1e142d35234a8171e0f9e9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Stad Gent heft een retributie voor het gebruik van het gemeentelijk openbaar domein naar\naanleiding van werken aan nutsvoorzieningen die onder de toepassing vallen van het vigerend\nstedelijk reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement). De retributie is niet\nverschuldigd indien de werken worden uitgevoerd in voorbereiding van of in het kader van\ninfrastructuurwerken in opdracht van de Stad Gent, of indien het werken zijn die uitgevoerd worden\nop verzoek van de Stad Gent."
  },
  {
   "id": "e2",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-b09c2cc77b3c69143c624e5b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De retributie is verschuldigd door de eigenaar van de nutsvoorziening."
  },
  {
   "id": "e3",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-74e8f9c075b059282fdcb7f8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 5. In afwijking van § 1 tot en met § 4 machtigt de gemeenteraad het college van burgemeester en\nschepenen om een jaarlijks tarief vast te stellen voor werken aan nutsvoorzieningen door\nintergemeentelijke samenwerkingsverbanden die hierin in hun eigen statuten voorzien."
  },
  {
   "id": "e4",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-1d2e03314e2acf2a2300ed02",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De retributie wordt betaald binnen de 30 dagen na toezending van de betalingsuitnodiging, de\ntoelating of de goedkeuring.\nWanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden € 20\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet over het Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg."
  }
 ],
 "actor": {
  "text": "The owner of the utility.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Pays the retribution for the use of Ghent municipal public domain for works on utilities that fall under the NINF regulation.",
  "evidenceIds": [
   "e1",
   "e2",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Not owed for works in preparation of or within infrastructure works commissioned by the City of Ghent or works carried out at its request; the college may set an annual rate for utility works by intermunicipal associations whose statutes provide for it.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within 30 days after the payment invitation, the authorisation or the approval is sent.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "A required reminder is sent by registered mail with €20 administrative costs; the full amount is recovered by enforcement order under art. 177, second paragraph, of the Local Government Decree of 22 December 2017, or through the courts.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, 'Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein' (council 18 December 2019, amended 30 May 2023, 25 September 2023 and 17 December 2025; arts. 1 and 3 in force 1 January 2026, art. 2 from 1 July 2023), PDF archived with SHA-256 5fb585a4…bc545, no version IDs.",
  "The retribution is owed by the owner of the utility (art. 4), not by the contractor; a contractor working for a utility may only need the categories to plan its work and the permit route.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.",
  "The rates (unit rates €1.50, €1.90 and €2.30 per m² per day and an annual point-works lump sum of €15,248, indexed to the October 2025 health index) are in art. 3 and are not part of this proposition."
 ]
}
```

### ghent-utility-works-retribution p-82b256db813ecd94f9bc1ed8 (context)

```text
Retributie op werken aan
nutsvoorzieningen op het
gemeentelijke openbaar domein
Goedgekeurd in de gemeenteraad van 18 december 2019
Gewijzigd in de gemeenteraad van 30 mei 2023, 25 september 2023 en 17 december 2025
Bekendgemaakt op 19 december 2019, 5 juni 2023, 27 september 2023 en 18 december 2025
```

### ghent-utility-works-retribution p-5e1e142d35234a8171e0f9e9 (cited)

```text
Artikel 1. Omschrijving van de prestatie [gewijzigd gemeenteraad december 2025; treedt in werking
01/01/2026]
De Stad Gent heft een retributie voor het gebruik van het gemeentelijk openbaar domein naar
aanleiding van werken aan nutsvoorzieningen die onder de toepassing vallen van het vigerend
stedelijk reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement). De retributie is niet
verschuldigd indien de werken worden uitgevoerd in voorbereiding van of in het kader van
infrastructuurwerken in opdracht van de Stad Gent, of indien het werken zijn die uitgevoerd worden
op verzoek van de Stad Gent.
```

### ghent-utility-works-retribution p-1d94c7e16f7ad9f65c4ac81a (context)

```text
Artikel 2. Definities [gewijzigd gemeenteraad mei 2023; treedt in werking 01/07/2023]
```

### ghent-utility-works-retribution p-74e8f9c075b059282fdcb7f8 (context)

```text
§ 5. In afwijking van § 1 tot en met § 4 machtigt de gemeenteraad het college van burgemeester en
schepenen om een jaarlijks tarief vast te stellen voor werken aan nutsvoorzieningen door
intergemeentelijke samenwerkingsverbanden die hierin in hun eigen statuten voorzien.
```

### ghent-utility-works-retribution p-b09c2cc77b3c69143c624e5b (cited)

```text
Artikel 4. Schuldenaar
De retributie is verschuldigd door de eigenaar van de nutsvoorziening.
```

### ghent-utility-works-retribution p-1d2e03314e2acf2a2300ed02 (context)

```text
Artikel 5. Inning
De retributie wordt betaald binnen de 30 dagen na toezending van de betalingsuitnodiging, de
toelating of de goedkeuring.
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden € 20
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet over het Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg.
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 3 van 3
```

### ghent-utility-works-retribution p-6fe3923ac0ed19bd6acb7cb2 (context)

```text
§ 4. De tarieven in dit reglement worden jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 2 van 3
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het tarief
geldt
Het nieuwe tarief wordt telkens afgerond.
Forfait puntwerken met
Eenheidstarief 1 Eenheidstarief 2 Eenheidstarief 3 goedkeuring of toelating
op jaarbasis
Basistarief € 1,50 € 1,90 € 2,30 € 15248
Afronding € 0,10 € 0,10 € 0,10 € 1,00
```

## lk-4a39188c-ed04-4655-b3e9-187007d8d19c

- inputSha256: `f9608e18045e10601d5afe1796a92aaf8629ad490b44406eb9777a8eafabb834`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4a39188c-ed04-4655-b3e9-187007d8d19c",
 "kind": "prohibition",
 "title": "Ghent police regulation on private occupation of the public road (chapter 6), arts. 1 and 1bis, § 1: nobody may occupy the public road or public domain of or managed by the City of Ghent privately without prior written permission of the competent authority, unless exempt under art. 1bis, § 2; private occupation is any installation, construction or activity on or over the road deviating from normal common use or from the authority's own management; no separate permit is needed where another decision such as the environmental permit expressly includes the authorisation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-335f73dac3e5810809d55969",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§1. Niemand mag de openbare weg of het openbaar domein van of in beheer van\nde Stad Gent op privatieve wijze innemen zonder voorafgaande schriftelijke\nvergunning van de bevoegde overheid, tenzij de inname overeenkomstig artikel\n1bis,§2 van dit reglement vrijgesteld is van vergunning."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-f314f8f27704d7f778bca723",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§2. Onder ‘privatieve’ inname wordt verstaan: elke inrichting, constructie of activiteit\nop of over de openbare weg of het openbaar domein, afwijkend van hetzij het\nnormale gemeenschappelijke gebruik daarvan, hetzij het beheer en de inrichting\ndaarvan door de bevoegde overheid zelf. Innames door andere overheden en\ninstanties op het openbaar domein van de Stad Gent voor publiek of privaat gebruik\nzijn ook vergunningsplichtig."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-e49ee7b1d5cfaed702659469",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§1. Een afzonderlijke vergunning voor de privatieve inname van de openbare weg\nof het openbaar domein is niet vereist wanneer de toelating op basis van\nonderhavig reglement reeds uitdrukkelijk opgenomen is in een ander besluit van de\nbevoegde overheid, zoals de omgevingsvergunning."
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-cb19bc4a7fae699348ae3d6c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§3. Dit reglement doet geen afbreuk aan de specifieke regels die van toepassing\nkunnen zijn op bepaalde innames van de openbare weg of het openbaar domein,\nzoals nut- en infrastructuurwerken, bouwwerven, horecaterrassen, ambulante\nactiviteiten, openbare markten, feesten, …, noch aan andere regelgeving op het\nvlak van onder meer stedenbouwkundige handelingen, erfgoed, milieu, reinheid en"
  }
 ],
 "actor": {
  "text": "Anyone, including other authorities and bodies, occupying the public road or public domain of or managed by the City of Ghent.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May not occupy it privately (any installation, construction or activity on or over it that deviates from normal common use or the authority's own management) without prior written permission of the competent authority.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Specific rules for particular occupations such as utility and infrastructure works and construction sites, and other regulations (planning, heritage, environment and others), remain applicable.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Exempt under art. 1bis, § 2; no separate permit is required when the authorisation under this regulation is already expressly included in another decision of the competent authority, such as the environmental permit.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, police regulation chapter 6 'Politiereglement op de privatieve inname van de openbare weg of het openbaar domein' (council 19 March 1990, last amended 20 December 2021, published 22 December 2021), PDF archived with SHA-256 ff8505b6…0063, no version IDs; later amendments not verified.",
  "Art. 1, § 3 keeps specific rules for utility and infrastructure works, construction sites and other occupations (see the NINF regulation and the works police regulation).",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-road-occupation-police-regulation p-730d9301a23e40d2e147cf3c (context)

```text
Artikel 1
```

### ghent-public-road-occupation-police-regulation p-335f73dac3e5810809d55969 (cited)

```text
§1. Niemand mag de openbare weg of het openbaar domein van of in beheer van
de Stad Gent op privatieve wijze innemen zonder voorafgaande schriftelijke
vergunning van de bevoegde overheid, tenzij de inname overeenkomstig artikel
1bis,§2 van dit reglement vrijgesteld is van vergunning.
```

### ghent-public-road-occupation-police-regulation p-f314f8f27704d7f778bca723 (context)

```text
§2. Onder ‘privatieve’ inname wordt verstaan: elke inrichting, constructie of activiteit
op of over de openbare weg of het openbaar domein, afwijkend van hetzij het
normale gemeenschappelijke gebruik daarvan, hetzij het beheer en de inrichting
daarvan door de bevoegde overheid zelf. Innames door andere overheden en
instanties op het openbaar domein van de Stad Gent voor publiek of privaat gebruik
zijn ook vergunningsplichtig.
```

### ghent-public-road-occupation-police-regulation p-cb19bc4a7fae699348ae3d6c (context)

```text
§3. Dit reglement doet geen afbreuk aan de specifieke regels die van toepassing
kunnen zijn op bepaalde innames van de openbare weg of het openbaar domein,
zoals nut- en infrastructuurwerken, bouwwerven, horecaterrassen, ambulante
activiteiten, openbare markten, feesten, …, noch aan andere regelgeving op het
vlak van onder meer stedenbouwkundige handelingen, erfgoed, milieu, reinheid en
gezondheid, toegankelijkheid, veiligheid en openbare orde.
```

### ghent-public-road-occupation-police-regulation p-279673d9e1ec0cd8532513a9 (context)

```text
Artikel 1bis
```

### ghent-public-road-occupation-police-regulation p-e49ee7b1d5cfaed702659469 (cited)

```text
§1. Een afzonderlijke vergunning voor de privatieve inname van de openbare weg
of het openbaar domein is niet vereist wanneer de toelating op basis van
onderhavig reglement reeds uitdrukkelijk opgenomen is in een ander besluit van de
bevoegde overheid, zoals de omgevingsvergunning.
```

### ghent-public-road-occupation-police-regulation p-62d0062aa4ea2d64879c3f65 (context)

```text
§2. Zijn vrijgesteld van de vergunningsplicht onder dit reglement, onverminderd de
eventuele toepassing van specifieke regels zoals bedoeld de laatste paragraaf van
```

## lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1

- inputSha256: `ff493cf2fef8e225eb22ef51c350fdceb17234cd5b6885f574acec21535e780b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1",
 "kind": "definition",
 "title": "Ghent retribution on utility works on municipal public domain, art. 2 (version from 1 July 2023): large and small works (categories 1 and 2 of the NINF regulation) open more than 3 m² and more than 10 running metres, or bore more than 10 m, with occupied area computed on the actual trench width but at least 2 m, excluding a protected corridor for active road users and counting each part of a m² as a full m²; point works (category 3) on underground utilities are completed, including paving repair, within at most 5 consecutive working days and open at most 3 m² and 10 m or bore at most 10 m; urgent works are works of any size that must be done immediately for safety, continuity of the utility function or to prevent further damage",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-64c9aaf2c928c2ae978db0e4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. Als groot en klein werk (cat. 1 & 2 cfr. NINF-reglement) wordt bedoeld elk werk waarbij een\noppervlak (al dan niet een sleuf) van meer dan 3m² en een lengte van meer dan 10 lopende meter\nwordt opengebroken of een boring van meer dan 10 lopende meter wordt uitgevoerd.\nDe werkelijk ingenomen grondoppervlakte wordt bij sleufwerken berekend op basis van de werkelijke\nbreedte van de sleufwerken maar steeds met een minimum breedte van twee meter voor sleuf,\nopstelling signalisatie, overslag, materiaal en materieel.\nHet aanbrengen van een veilige en afschermde corridor voor de actieve weggebruiker wordt niet\nmeegenomen in deze berekening.\nBij de berekening van de ingenomen oppervlakte wordt elk deel van een m² als een volledige m² in\nrekening gebracht."
  },
  {
   "id": "e2",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-efd1302d2611e6538ddc7402",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Als puntwerk (cat. 3 cfr. NINF-reglement) wordt bedoeld werken aan ondergrondse\nnutsvoorzieningen waarbij het werk (incl. bestratingsherstel) wordt uitgevoerd binnen een periode\nvan maximaal 5 opeenvolgende werkdagen en een oppervlak (al dan niet een sleuf) van minder dan\nof gelijk aan 3m² en een lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken\nof een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd."
  },
  {
   "id": "e3",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-f7e6cad7527a47437811c875",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Als dringend werk wordt bedoeld elk werk, onafhankelijk van de grootte, dat onmiddellijk moet\nuitgevoerd worden voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening\nof om verdere schade te voorkomen."
  },
  {
   "id": "e4",
   "sourceId": "ghent-utility-works-retribution",
   "sourceSha256": "5fb585a40363a535872a459814d38a08b69488be22baeea767cb70f494abc545",
   "passageId": "p-1d94c7e16f7ad9f65c4ac81a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 2. Definities [gewijzigd gemeenteraad mei 2023; treedt in werking 01/07/2023]"
  }
 ],
 "actor": {
  "text": "Utility works on Ghent municipal public domain that fall under the NINF regulation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Are classified as large/small works (categories 1 and 2), point works (category 3) or urgent works for the retribution.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Categories 1 and 2: an area (trench or not) of more than 3 m² and a length of more than 10 running metres opened, or a bore of more than 10 running metres. Occupied area for trench works on the actual width with a minimum of 2 m for trench, signalling, transfer, material and equipment; a safe protected corridor for active road users is not counted; each part of a m² counts as a full m².",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Category 3 point works: works on underground utilities completed (including paving repair) within at most 5 consecutive working days, opening at most 3 m² and at most 10 running metres or a bore of at most 10 running metres.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Urgent works: any work, regardless of size, that must be carried out immediately for safety, for continuity of the utility function or service, or to prevent further damage.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Art. 2 as amended in May 2023, in force 1 July 2023.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Thresholds of 3 m², 10 running metres and 5 consecutive working days; minimum computed trench width of 2 m.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, 'Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein' (council 18 December 2019, amended 30 May 2023, 25 September 2023 and 17 December 2025; arts. 1 and 3 in force 1 January 2026, art. 2 from 1 July 2023), PDF archived with SHA-256 5fb585a4…bc545, no version IDs.",
  "The retribution is owed by the owner of the utility (art. 4), not by the contractor; a contractor working for a utility may only need the categories to plan its work and the permit route.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-utility-works-retribution p-1d94c7e16f7ad9f65c4ac81a (context)

```text
Artikel 2. Definities [gewijzigd gemeenteraad mei 2023; treedt in werking 01/07/2023]
```

### ghent-utility-works-retribution p-64c9aaf2c928c2ae978db0e4 (cited)

```text
§ 1. Als groot en klein werk (cat. 1 & 2 cfr. NINF-reglement) wordt bedoeld elk werk waarbij een
oppervlak (al dan niet een sleuf) van meer dan 3m² en een lengte van meer dan 10 lopende meter
wordt opengebroken of een boring van meer dan 10 lopende meter wordt uitgevoerd.
De werkelijk ingenomen grondoppervlakte wordt bij sleufwerken berekend op basis van de werkelijke
breedte van de sleufwerken maar steeds met een minimum breedte van twee meter voor sleuf,
opstelling signalisatie, overslag, materiaal en materieel.
Het aanbrengen van een veilige en afschermde corridor voor de actieve weggebruiker wordt niet
meegenomen in deze berekening.
Bij de berekening van de ingenomen oppervlakte wordt elk deel van een m² als een volledige m² in
rekening gebracht.
```

### ghent-utility-works-retribution p-efd1302d2611e6538ddc7402 (context)

```text
§ 2. Als puntwerk (cat. 3 cfr. NINF-reglement) wordt bedoeld werken aan ondergrondse
nutsvoorzieningen waarbij het werk (incl. bestratingsherstel) wordt uitgevoerd binnen een periode
van maximaal 5 opeenvolgende werkdagen en een oppervlak (al dan niet een sleuf) van minder dan
of gelijk aan 3m² en een lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken
of een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd.
```

### ghent-utility-works-retribution p-f7e6cad7527a47437811c875 (context)

```text
§ 3. Als dringend werk wordt bedoeld elk werk, onafhankelijk van de grootte, dat onmiddellijk moet
uitgevoerd worden voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening
of om verdere schade te voorkomen.
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 1 van 3
```

### ghent-utility-works-retribution p-2c2c266684c1ef3d28c9e586 (context)

```text
Artikel 3. Tarief [gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-utility-works-retribution p-5e1e142d35234a8171e0f9e9 (context)

```text
Artikel 1. Omschrijving van de prestatie [gewijzigd gemeenteraad december 2025; treedt in werking
01/01/2026]
De Stad Gent heft een retributie voor het gebruik van het gemeentelijk openbaar domein naar
aanleiding van werken aan nutsvoorzieningen die onder de toepassing vallen van het vigerend
stedelijk reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement). De retributie is niet
verschuldigd indien de werken worden uitgevoerd in voorbereiding van of in het kader van
infrastructuurwerken in opdracht van de Stad Gent, of indien het werken zijn die uitgevoerd worden
op verzoek van de Stad Gent.
```

## lk-8eaeec2d-08a3-457f-a9ce-a368b15dbe3f

- inputSha256: `6039a6ec7f1a50e468c5c858622710cb0a784e661b2ea336f8e6dd451f775382`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8eaeec2d-08a3-457f-a9ce-a368b15dbe3f",
 "kind": "prohibition",
 "title": "Ghent police regulation on the execution of works, art. 5: materials are brought to the building site so that they can be processed with a minimum of dust and noise, and delivering building materials to building sites between 22:00 and 06:00 is prohibited except with the mayor's permission",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-works-execution-police-regulation",
   "sourceSha256": "a2c35f94b341bacef109086097685a1b5ee12fd22e89bb0e805d7e33ebf0785e",
   "passageId": "p-9e22508a80e4cb80c521558d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen\nderwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof\nen lawaai kunnen worden verwerkt.\nHet is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en\n6 uur, behalve met toelating van de burgemeester."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-peace-safety-police-regulation-2026",
   "sourceSha256": "f8a6e3c10cfe393033d94bc8ad255914abc2de84ddf3e296730d353397cd6031",
   "passageId": "p-7e9e788ed8a69c599f379d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer\nte veroorzaken, waardoor de rust van de inwoners kan worden verstoord."
  }
 ],
 "actor": {
  "text": "Whoever delivers building materials to building sites in Ghent.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Brings materials to the site so that they can be processed with a minimum of dust and noise, and does not deliver building materials between 22:00 and 06:00.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Separately, art. 7 of the public peace and safety police regulation forbids causing night noise from 22:00 to 06:00 that may disturb residents' rest; unlike the delivery ban it names no permission by the mayor.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Deliveries in that period are allowed with the mayor's permission.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "No deliveries of building materials from 22:00 to 06:00.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.",
  "Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.",
  "Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.",
  "The city's general occupation conditions cite 'artikel 6' of this regulation for the 22:00-06:00 ban; in this archived version the ban is in art. 5. Follow-up 10 December 2026: the article number is a cross-reference error in the general conditions (an INSTRUCTION, not law), recorded as documentation only: the archived works police regulation (amended 2005, 2014, 2017 and 2023) shows no renumbering, its own art. 5 holds the 22:00-06:00 delivery ban with the mayor's permission as the only exception, and art. 6 concerns dust screens. It changes no Flie behaviour (Flie builds no rule from either text), so no open question is recorded. The ban concerns deliveries of building materials; it does not itself set working hours (those may follow from permits, the NINF regulation for utility works, or other regulations).",
  "Source of the night-noise rule: City of Ghent, 'Politiereglement op de openbare rust en de veiligheid' (council 19 January 1998, last amended 29 September 2026, published 1 October 2026), PDF archived as `ghent-public-peace-safety-police-regulation-2026` with SHA-256 f8a6e3c1…6cd6031, no version IDs and no per-article dates. Art. 7 has no exception for a permit or the mayor's permission and applies only to noise that may disturb residents; the general conditions' sentence that a permit may deviate cannot be checked against it. Later amendments not verified."
 ]
}
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (context)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

### ghent-works-execution-police-regulation p-9e22508a80e4cb80c521558d (cited)

```text
Artikel 5
Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen
derwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof
en lawaai kunnen worden verwerkt.
Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en
6 uur, behalve met toelating van de burgemeester.
```

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (context)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-public-peace-safety-police-regulation-2026 p-8b9b342ef85138f7e3567b76 (context)

```text
Artikel 6
Op de openbare plaatsen is het verboden om de geluidsinstallatie in een
voertuig en vaartuig in werking te stellen op een zodanig geluidsniveau dat
hoorbaar is voor wie niet in het voertuig of vaartuig heeft plaatsgenomen.
```

### ghent-public-peace-safety-police-regulation-2026 p-7e9e788ed8a69c599f379d9a (cited)

```text
Artikel 7
Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer
te veroorzaken, waardoor de rust van de inwoners kan worden verstoord.
```

### ghent-public-peace-safety-police-regulation-2026 p-090589d4e5a88c5c4061262f (context)

```text
Artikel 8
Het gebruik van kruitkanonnen, ter afschrikking van dieren op velden, akkers
en boomgaarden, is verboden, tenzij volgende voorwaarden cumulatief
werden voldaan:
1. voorafgaandelijk een schriftelijke toelating van de burgemeester
bekomen;
2. het gebruik is beperkt tot de periode tussen 8.00 u en 20.00 u;
3. dergelijke toestellen moeten zich minstens 100 meter van de
dichtstbijzijnde woning bevinden en;
4. de tijd tussen twee opeenvolgende ontploffingen moet minstens 15
minuten bedragen.
Titel IV. Straatmuzikanten
```

## lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8

- inputSha256: `014baf3b0b18f5c17e5d678ef9d1d369b97750ec73ce2986b1f6cf3f1dd609cd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ac067d93-17df-40b3-b00c-cb7f83a47ab8",
 "kind": "exception",
 "title": "Ghent public-space occupation tax 2027-2031, art. 6: one-day permits are exempt (consecutive permits counted together); occupations by or for Groep Gent, recognised worship and social housing projects (pro rata for mixed projects) are exempt for the first three assessment years from the project's first occupation; cooperation-agreement exemptions remain; and no tax is due if a permit that does not go ahead is cancelled with the competent administration at the latest four working days before its planned start, while notices after the permitted start give no exemption or reduction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-3e115363ba2848ec83d5e01b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er is een vrijstelling van de belasting voor de vergunningen van één dag. Voor de toepassing\nvan deze vrijstelling worden meerdere aaneensluitende vergunningen samen genomen."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-3e115363ba2848ec83d5e01b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er is een vrijstelling van de belasting voor de innames:\na. door of voor leden van Groep Gent.\nb. door of voor de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen\nconform het Decreet betreffende de materiële organisatie en werking van de erkende\nerediensten.\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 9.\nWanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nd. De vrijstellingen in deze paragraaf zijn beperkt tot de eerste drie aanslagjaren, vanaf de\neerste inname van eenzelfde project."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-3e115363ba2848ec83d5e01b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere\nbeleidsdoelstellingen van Stad Gent."
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-a3255702a486dc746d3bec34",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er is een vrijstelling van de belasting indien de vergunning niet doorgaat, en dit ten laatste vier\nwerkdagen vóór de voorziene start van de vergunning wordt gemeld aan de bevoegde\nadministratie. Meldingen na de vergunde startdatum geven geen recht op vrijstelling of\nvermindering."
  }
 ],
 "actor": {
  "text": "Taxpayers under the 2027-2031 occupation tax.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Are exempt for one-day permits, with several consecutive permits taken together.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Exempt: occupations by or for members of Groep Gent, by or for recognised worship institutions whose deficits the city covers, and for social housing projects (pro rata gross floor area for mixed projects), limited to the first three assessment years from the first occupation of the same project; occupations defined in a cooperation agreement that expressly grants the exemption.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Exempt if the permit does not go ahead and this is notified to the competent administration at the latest four working days before the planned start; notices after the permitted start date give no exemption or reduction.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Cancellation notice at the latest four working days (Monday to Friday except public holidays) before the permitted start.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.",
  "Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."
 ]
}
```

### ghent-public-domain-works-tax-2027-2031 p-6419474bafd96288b98f8676 (context)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de natuurlijke persoon of rechtspersoon die de vergunning aanvraagt.
Als er geen vergunning is aangevraagd, is de belastingplichtige de natuurlijke persoon of
rechtspersoon die de openbare ruimte effectief inneemt.
Als de personen vermeld in § 1 en § 2 niet gekend zijn, is de belastingplichtige de zakelijk
gerechtigde van het onroerend goed waaraan de werken, levering of verhuisbeweging worden
uitgevoerd.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2027-2031 p-3e115363ba2848ec83d5e01b (cited)

```text
Artikel 6. Vrijstellingen
Er is een vrijstelling van de belasting voor de vergunningen van één dag. Voor de toepassing
van deze vrijstelling worden meerdere aaneensluitende vergunningen samen genomen.
Er is een vrijstelling van de belasting voor de innames:
a. door of voor leden van Groep Gent.
b. door of voor de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen
conform het Decreet betreffende de materiële organisatie en werking van de erkende
erediensten.
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 9.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
d. De vrijstellingen in deze paragraaf zijn beperkt tot de eerste drie aanslagjaren, vanaf de
eerste inname van eenzelfde project.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2027-2031 p-a3255702a486dc746d3bec34 (context)

```text
Er is een vrijstelling van de belasting indien de vergunning niet doorgaat, en dit ten laatste vier
werkdagen vóór de voorziene start van de vergunning wordt gemeld aan de bevoegde
administratie. Meldingen na de vergunde startdatum geven geen recht op vrijstelling of
vermindering.
```

### ghent-public-domain-works-tax-2027-2031 p-f17a766d5f2122c45f9cc9f2 (context)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

## lk-af587f13-cd21-415c-bd39-e9da32ec55ab

- inputSha256: `d8df156676c2fc85b6e6194df7457272749cee7f02e04a8be64075e07c28caa9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-af587f13-cd21-415c-bd39-e9da32ec55ab",
 "kind": "deadline",
 "title": "Ghent public-domain occupation tax regulations 2026 and 2027-2031, art. 8: the taxpayer or a representative may object in writing to an assessment, tax increase or administrative fine with the college of mayor and aldermen only by post to the tax department's objections unit or through the form on the city website, within three months from the third working day after posting of the assessment notice (or its electronic sending, other notification or cash collection); the objection is signed and reasoned, a hearing must be requested in it, and a late objection is inadmissible",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-domain-works-tax-2026",
   "sourceSha256": "0d5378771a7a5591c81479e50deda3a4742c55ec45a9057276f1ec5952e1885a",
   "passageId": "p-4ea15b71d2779e3f828463ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging\nof een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van\nburgemeester en schepenen:\n• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften\n• via het formulier te vinden op de website van de stad Gent\nOp een andere manier kan geen bezwaar worden ingediend."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-domain-works-tax-2026",
   "sourceSha256": "0d5378771a7a5591c81479e50deda3a4742c55ec45a9057276f1ec5952e1885a",
   "passageId": "p-4ea15b71d2779e3f828463ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:\n• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post\n• de elektronische verzending van het aanslagbiljet\n• de kennisgeving van de aanslag op een andere manier\n• de datum van de inning van de contantbelasting.\nEen bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-domain-works-tax-2026",
   "sourceSha256": "0d5378771a7a5591c81479e50deda3a4742c55ec45a9057276f1ec5952e1885a",
   "passageId": "p-4ea15b71d2779e3f828463ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bezwaarschrift moet:\n• schriftelijk ingediend worden\n• ondertekend zijn door de belastingschuldige of de vertegenwoordiger\n• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de\nargumenten vermelden.\nAls de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting\nmoet dit in het bezwaarschrift worden gevraagd."
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-c7b1c5e87e07e69d5bd17a1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging\nof een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van\nburgemeester en schepenen:\n• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften\n• via het formulier te vinden op de website van de stad Gent\nOp een andere manier kan geen bezwaar worden ingediend."
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-c7b1c5e87e07e69d5bd17a1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:\n• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post\n• de elektronische verzending van het aanslagbiljet\n• de kennisgeving van de aanslag op een andere manier\n• de datum van de inning van de contantbelasting.\nEen bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk."
  },
  {
   "id": "e6",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-c7b1c5e87e07e69d5bd17a1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bezwaarschrift moet:\n• schriftelijk ingediend worden\n• ondertekend zijn door de belastingschuldige of de vertegenwoordiger\n• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de\nargumenten vermelden.\nAls de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting\nmoet dit in het bezwaarschrift worden gevraagd."
  }
 ],
 "actor": {
  "text": "The tax debtor or a representative.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "May file a written objection against an assessment, a tax increase or an administrative fine with the college of mayor and aldermen, by post to the Dienst Belastingen - Departement Financiën - cel bezwaarschriften or through the form on the city website; no other way is allowed.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "The objection is in writing, signed by the debtor or representative and reasoned (subject, facts and arguments); a wish to be heard at a hearing must be stated in the objection.",
   "evidenceIds": [
    "e3",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "An objection filed after the term is inadmissible.",
   "evidenceIds": [
    "e2",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within three months from the third working day after the date of posting the assessment notice, from its electronic sending, from notification of the assessment in another way, or from the date of collection of a cash tax.",
   "evidenceIds": [
    "e2",
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.",
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.",
  "Art. 8 has the same wording in both regulations; each applies to its own assessment years.",
  "Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."
 ]
}
```

### ghent-public-domain-works-tax-2026 p-bcd879ef59488dfc4c54d3f2 (context)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden
na de verzending van het aanslagbiljet.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2026 p-4ea15b71d2779e3f828463ab (cited)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2026 p-316a838c4bc822c179635d02 (context)

```text
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

### ghent-public-domain-works-tax-2027-2031 p-f17a766d5f2122c45f9cc9f2 (context)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2027-2031 p-c7b1c5e87e07e69d5bd17a1a (cited)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2027-2031 p-cf0b4544c61636e440db37e5 (context)

```text
Artikel 9. Overgangsbepaling
Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden
voor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari
2027.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

## lk-b4fbffc8-606a-41f7-8647-b0eff378670b

- inputSha256: `716d8111ed59a0dee16fe1818fdedd477fda39dbef0b0ee010153d400c40dae5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b4fbffc8-606a-41f7-8647-b0eff378670b",
 "kind": "exception",
 "title": "Ghent police regulation on private occupation of the public road, art. 1bis, § 2: exempt from the permit duty, subject to specific rules, are among others installations needing an environmental permit whose decision expressly regulates the road occupation, building parts and facade elements or cladding without environmental permit, advertising or light source that project at most 10 cm beyond the building line, and rainwater downpipes projecting at most 10 cm, made of cast iron or equally resistant material up to 1 m, correctly connected without discharge onto the road, placed after FARYS found the connection feasible and agreed the terms and costs, and maintained at the owner's cost",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-62d0062aa4ea2d64879c3f65",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§2. Zijn vrijgesteld van de vergunningsplicht onder dit reglement, onverminderd de\neventuele toepassing van specifieke regels zoals bedoeld de laatste paragraaf van"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-726c7b26e760b22ef02f8d53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2. Inrichtingen, constructies of activiteiten die een omgevingsvergunning\nvereisen en waarvoor de toelating om de openbare weg of het openbaar\ndomein in te nemen uitdrukkelijk geregeld wordt in de beslissing van de\nbevoegde overheid over deze vergunning;\n3. Gebouwonderdelen, gevelelementen of -bekleding die geen\nomgevingsvergunning vereisen, geen publicitair karakter hebben, geen\ninterne of externe lichtbron bevatten en waarvan de uitsprong voorbij de\nrooilijn max. 10 cm bedraagt;"
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-4acb37ab6335e6f21ee2ade3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5. Regenwaterafvoerpijpen, onder volgende cumulatieve voorwaarden of\nandere reglementair toegestane afwijking:\n1. De uitsprong voorbij de rooilijn bedraagt max. 10 cm;\n2. Het onderste deel wordt tot 1 m hoogte uitgevoerd in gietijzer of een\nmateriaal dat even goed bestand is tegen breuk of blijvende\nvervorming;\n3. De regenwaterafvoer (RWA) wordt correct aangesloten, zonder"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-087d83ec02387635f8423369",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "afloop op de openbare weg of het openbaar domein;\n4. De regenwaterafvoerpijp wordt geplaatst nadat de RWA technisch\nhaalbaar is bevonden door FARYS en er met FARYS een\novereenkomst is over de modaliteiten van de uitvoering en de\ndaaraan verbonden kosten;\n5. Onderhoud en herstel van de regenwaterafvoerpijp blijft ten laste van\nde eigenaar."
  }
 ],
 "actor": {
  "text": "Owners and builders placing the listed elements on or over the Ghent public road.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Need no permit under the occupation regulation for the listed elements, without prejudice to specific rules.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Installations, constructions or activities needing an environmental permit whose decision expressly regulates the occupation; building parts, facade elements or cladding that need no environmental permit, have no advertising character, no internal or external light source and project at most 10 cm beyond the building line.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Rainwater downpipes, cumulatively or under another permitted deviation: projection at most 10 cm; lowest part up to 1 m in cast iron or an equally break- and deformation-resistant material; correctly connected without discharge onto the public road; placed after FARYS found the connection technically feasible and agreed the execution terms and costs; maintenance and repair at the owner's cost.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Maximum projection of 10 cm beyond the building line; impact-resistant downpipe section up to 1 m high.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, police regulation chapter 6 'Politiereglement op de privatieve inname van de openbare weg of het openbaar domein' (council 19 March 1990, last amended 20 December 2021, published 22 December 2021), PDF archived with SHA-256 ff8505b6…0063, no version IDs; later amendments not verified.",
  "Other exemptions (street gardens, facade signs and lettering, benches, estate-agent boards and temporary decoration) are not relevant to construction work and are not detailed. The extraction labels the second half of art. 1bis as 'Art. 1' mechanically.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-road-occupation-police-regulation p-e49ee7b1d5cfaed702659469 (context)

```text
§1. Een afzonderlijke vergunning voor de privatieve inname van de openbare weg
of het openbaar domein is niet vereist wanneer de toelating op basis van
onderhavig reglement reeds uitdrukkelijk opgenomen is in een ander besluit van de
bevoegde overheid, zoals de omgevingsvergunning.
```

### ghent-public-road-occupation-police-regulation p-62d0062aa4ea2d64879c3f65 (cited)

```text
§2. Zijn vrijgesteld van de vergunningsplicht onder dit reglement, onverminderd de
eventuele toepassing van specifieke regels zoals bedoeld de laatste paragraaf van
```

### ghent-public-road-occupation-police-regulation p-726c7b26e760b22ef02f8d53 (context)

```text
artikel 1:
1. Straat(gevel)tuinen en groenslingers, overeenkomstig de stedelijke
reglementering;
2. Inrichtingen, constructies of activiteiten die een omgevingsvergunning
vereisen en waarvoor de toelating om de openbare weg of het openbaar
domein in te nemen uitdrukkelijk geregeld wordt in de beslissing van de
bevoegde overheid over deze vergunning;
3. Gebouwonderdelen, gevelelementen of -bekleding die geen
omgevingsvergunning vereisen, geen publicitair karakter hebben, geen
interne of externe lichtbron bevatten en waarvan de uitsprong voorbij de
rooilijn max. 10 cm bedraagt;
4. Gevelborden en -belettering met zaakgebonden publiciteit die geen
omgevingsvergunning vereisen, zonder interne of externe lichtbron, onder
volgende cumulatieve voorwaarden:
1. Boven de gevelopeningen van de gelijkvloerse verdieping en onder de
dorpels van de gevelopeningen van de eerste verdieping;
2. De uitsprong voorbij de rooilijn bedraagt onder 3 m hoogte max. 10 cm
en vanaf 3 m hoogte max. 60 cm, met bijkomende voorwaarden:
1. Haaks uithangbord: max. 60x60x10 cm (lxhxb), incl.
gevelbevestiging;
```

### ghent-public-road-occupation-police-regulation p-4acb37ab6335e6f21ee2ade3 (context)

```text
2. Gevelbelettering buiten woongebied met culturele, historische en/of
esthetische waarde (CHE-gebied): losse belettering of op paneel;
3. Gevelbelettering binnen woongebied met culturele, historische en/of
esthetische waarde (CHE-gebied): enkel losse belettering, geen
paneel;
3. Aantal vrijgestelde elementen:
1. Max. 1 dubbelzijdig uithangbord en 1 zaaknaam op gevel van
hetzelfde pand;
2. Pand met 2 of meer gevels palend aan de openbare weg of het
openbaar domein: max. 2 dubbelzijdige uithangborden of 1
dubbelzijdig uithangbord en 1 zaaknaam;
3. Pand met totale gevelbreedte van meer dan 25 m: max. 1 bijkomend
dubbelzijdig uithangbord of 1 bijkomende zaaknaam.
5. Regenwaterafvoerpijpen, onder volgende cumulatieve voorwaarden of
andere reglementair toegestane afwijking:
1. De uitsprong voorbij de rooilijn bedraagt max. 10 cm;
2. Het onderste deel wordt tot 1 m hoogte uitgevoerd in gietijzer of een
materiaal dat even goed bestand is tegen breuk of blijvende
vervorming;
3. De regenwaterafvoer (RWA) wordt correct aangesloten, zonder
```

### ghent-public-road-occupation-police-regulation p-087d83ec02387635f8423369 (context)

```text
afloop op de openbare weg of het openbaar domein;
4. De regenwaterafvoerpijp wordt geplaatst nadat de RWA technisch
haalbaar is bevonden door FARYS en er met FARYS een
overeenkomst is over de modaliteiten van de uitvoering en de
daaraan verbonden kosten;
5. Onderhoud en herstel van de regenwaterafvoerpijp blijft ten laste van
de eigenaar.
6. Gevelbanken voor particulier gebruik, onder volgende cumulatieve
voorwaarden:
1. De gevelbank is eenvoudig wegneembaar of demonteerbaar, zoals
een losse zitplank op inklapbare muurbeugels;
2. De gevelbank en het gebruik daarvan brengt de vrije doorgang en de
veiligheid niet in het gedrang, en wordt na elk gebruik terug
wegenomen;
3. De gevelbank wordt niet gebruikt voor horeca- of andere
economische activiteiten.
7. Tijdelijke immoborden aan gevels, onder volgende cumulatieve
voorwaarden:
1. Het immobord hangt enkel aan het pand dat te koop of te huur staat en
wordt onmiddellijk verwijderd na het voltrekken van de transactie;
```

### ghent-public-road-occupation-police-regulation p-79f9f95099249f32c2271a6e (context)

```text
2. Het immobord hangt op min. 3 m hoogte en de uitsprong voorbij de
rooilijn bedraagt max. 60 cm;
3. Aantal vrijgestelde elementen:
1. Max. 1 dubbelzijdig immobord op gevel van hetzelfde pand;
2. Pand met 2 of meer gevels palend aan de openbare weg of het
openbaar domein: max. 2 dubbelzijdige immoborden;
3. Pand met totale gevelbreedte van meer dan 25 m: max. 1 bijkomend
dubbelzijdig immobord.
Bij een pand met meerdere functies en/of woningen geldt de vrijstelling per te
koop of te huur gestelde entiteit.
8. Tijdelijke gevelversiering, onder volgende cumulatieve voorwaarden:
1. Seizoensgebonden of andere occasionele versiering (eindejaar,
geboorte, huwelijk, …) gedurende max. 2 maanden;
2. Niet-publicitaire versiering, zonder interne of externe lichtbron tenzij dit
toegestaan is op basis van een specifiek besluit of reglementering van
de bevoegde overheid;
3. De uitsprong voorbij de rooilijn bedraagt onder 3 m hoogte max. 10 cm
en vanaf 3 m hoogte max. 60 cm.
```

## lk-babd644e-de34-4158-8425-9bfc1ac84efc

- inputSha256: `94f3ce7dccb39adb098e22b396d6b18786a32fa2a0ec8ca65fcd09507dcbbadc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-babd644e-de34-4158-8425-9bfc1ac84efc",
 "kind": "definition",
 "title": "Ghent public-space occupation tax 2027-2031, art. 2: an 'occupation' is any occupation of public space for deliveries, moves or construction works that needs a permit or other authorisation from the city, including scaffolding, site installations, cranes, lifts, aerial platforms, fences, site huts and toilets, generators, storage, facade shoring, big bags, rubble containers, concrete mixers, silos and the zones where parking is temporarily not allowed; an 'unlicensed occupation' is one without a permit, outside the permitted period or area, or for more days than permitted; a 'whole' groups the occupations of one permit, one annual-authorisation notification or one finding; 'limited hindrance' restricts or moves normal passage and 'flow hindrance' blocks it in at least one direction; working days are Monday to Friday except Belgian and Flemish public holidays",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor\nleveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere\ntoelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,\nwerfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,\nwerfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,\nbig-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "inname tijdelijk niet geparkeerd mag worden."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die\ndoor (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen\ndoorgaan, worden als inname in de zin van deze paragraaf beschouwd."
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of\noppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode."
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van\neen jaartoelating, of binnen dezelfde vaststelling van onvergunde innames\nDeelbelasting: de belasting zoals zij berekend wordt voor één inname\nBeperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.\nDoorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting."
  },
  {
   "id": "e6",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-b28e29a01cdc09739c343bb4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het"
  },
  {
   "id": "e7",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-af9d22e933712b66489bba49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "eigendomsstatuut van die laatste."
  },
  {
   "id": "e8",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-af9d22e933712b66489bba49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Werkdagen: maandag tot vrijdag, met uitzondering van Belgische en Vlaamse wettelijke\nfeestdagen."
  }
 ],
 "actor": {
  "text": "Persons occupying Ghent public space for deliveries, moves or construction works under the 2027-2031 tax regulation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Their occupation is a taxable 'inname' when it needs a permit or other authorisation of the city; the listed site equipment, the containers used to continue displaced activities and the zones where parking is temporarily prohibited are included.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Unlicensed occupation: without a permit, outside the permitted period or area, or for more days than permitted within the permitted period. A 'whole' groups all occupations within the same permit, the same annual-authorisation notification or the same finding of unlicensed occupation; a partial tax is computed per occupation. Limited hindrance: the occupation restricts or moves normal passage; flow hindrance: it blocks passage in at least one direction.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  },
  {
   "text": "Public space is the public domain and public roads regardless of ownership.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Working days: Monday to Friday, except Belgian and Flemish public holidays.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.",
  "Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."
 ]
}
```

### ghent-public-domain-works-tax-2027-2031 p-90a18fa9a9431e5ecda22e28 (context)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de
openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
```

### ghent-public-domain-works-tax-2027-2031 p-b28e29a01cdc09739c343bb4 (cited)

```text
Artikel 2. Definities
Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor
leveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere
toelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,
werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,
werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,
big-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de
inname tijdelijk niet geparkeerd mag worden.
Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als inname in de zin van deze paragraaf beschouwd.
Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of
oppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode.
Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van
een jaartoelating, of binnen dezelfde vaststelling van onvergunde innames
Deelbelasting: de belasting zoals zij berekend wordt voor één inname
Beperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.
Doorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting.
Bevoegde administratie: de dienst die de vergunning voor de inname heeft afgeleverd.
Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het
```

### ghent-public-domain-works-tax-2027-2031 p-af9d22e933712b66489bba49 (context)

```text
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject dat wordt opgezet om te voorzien in de
huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren, zoals
bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Werkdagen: maandag tot vrijdag, met uitzondering van Belgische en Vlaamse wettelijke
feestdagen.
```

### ghent-public-domain-works-tax-2027-2031 p-03a4328289ef35358910927c (context)

```text
Artikel 3. Berekeningsgrondslag
De deelbelasting wordt berekend per in de vergunning voorziene of onvergunde inname.
De deelbelasting wordt berekend in functie van de duur, de oppervlakte en de hinder van de
inname zoals bepaald in de vergunning, de melding, of het proces-verbaal.
De deelbelastingen worden opgeteld tot één belastingaanslag per geheel.
Wanneer de inname vergund is, wordt de belasting gevestigd op basis van de startdatum,
einddatum, en oppervlakte die in de vergunning is vastgelegd. Wanneer de vergunning een
afwijkend aantal dagen bevat bij niet-continue inname, wordt de belasting bepaald op basis
van dat afwijkend aantal dagen.
Wanneer de inname onvergund is, wordt de belasting gevestigd op basis van de datum van de
vaststelling, hetzij op basis van de periode tussen twee of meer vaststellingen, en op basis van
de oppervlakte opgenomen in de vaststelling.
Voor het berekenen van de deelbelasting wordt de oppervlakte in vierkante meter afgerond
naar de bovenliggende vierkante meter.
De parkeertoeslag is bijkomend verschuldigd per geheel of gedeeltelijk ingenomen
parkeerplaats. Wanneer een parkeerstrook niet in aparte parkeerplaatsen is ingedeeld, wordt 1
parkeerplaats gerekend per begonnen strook van 5,4 meter.
```

## lk-cc99acd1-62b8-4d52-b6b8-2384f55738ac

- inputSha256: `150bbef7ae42bdae6200b3f0cd9be372060d724b27ed904d2fdf5086af00202c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cc99acd1-62b8-4d52-b6b8-2384f55738ac",
 "kind": "obligation",
 "title": "Ghent general conditions for public-space occupations (not law), 2.2: the mayor may impose execution outside normal working hours for works with major traffic hindrance; access to dwellings stays safe and reachable for emergency services with a 4 m obstacle-free passage unless the permit deviates; hindered access to another owner's property needs a written mutual agreement; lighting works from dusk to sunrise and when visibility is below 200 m, and without prescribed lighting work stops when daytime visibility falls below about 200 m; workers on a public road still open to motor traffic wear high-visibility clothing; the holder evaluates signalling continuously and makes required adjustments immediately",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-ef8fcde9a420c56d31868d46",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke\nverkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de\nnormale werkuren opleggen;"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-ef8fcde9a420c56d31868d46",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden\ngesignaleerd, ook ’s nachts, conform wettelijke bepalingen;\n> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de\nhulpdiensten;\n> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient\nde aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;"
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-ef8fcde9a420c56d31868d46",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij\nmist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter\nbedraagt. Er wordt terdege aandacht besteed aan het functioneren van de\nsignalisatieverlichting;\n> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is\nte zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-62075e0ea8740e95b256eb31",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verkeer worden hersteld;"
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-62075e0ea8740e95b256eb31",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is\ntoegestaan, moeten signaalkleding dragen;\n> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van\nverkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het\nbevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;\n> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,\nbehoudens een afwijking hierop expliciet in de vergunning is opgenomen."
  }
 ],
 "actor": {
  "text": "The holder of the occupation decision and the workers carrying out works on the public road.",
  "evidenceIds": [
   "e5"
  ]
 },
 "action": {
  "text": "Keeps access to dwellings safe and reachable for emergency services, signals pits and dangerous places also at night, ensures working lighting and clear diversions, has workers on a road still open to motor traffic wear high-visibility clothing, continuously evaluates the signalling and immediately carries out adjustments imposed by city staff.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Where access to another owner's property is hindered, the applicant holds a written mutual agreement.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The mayor may, after consultation with the applicant, impose execution wholly or partly outside normal working hours for works with major traffic hindrance; the 4 m passage may be deviated from only if the permit expressly says so.",
   "evidenceIds": [
    "e1",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Lighting from dusk to sunrise and in fog, snow, heavy rain or visibility below 200 m; without prescribed lighting, work stops and normal traffic is restored when daytime visibility falls below about 200 m.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Obstacle-free passage of 4 m for emergency services; visibility threshold of about 200 m.",
   "evidenceIds": [
    "e3",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.",
  "Whether 'signaalkleding' meets a specific standard is not stated; the federal welfare-at-work rules on personal protective equipment were not read here."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-5c6b9840fda2daf4c9bea433 (context)

```text
2. Voorwaarden
2.1. Signalisatie
> het werk mag slechts beginnen wanneer de signalisatie is aangebracht;
> alle gebruikte signalisatie moet wettelijk en reflecterend zijn;
> bestaande verkeersborden die de nieuw ingevoerde tijdelijke verkeersmaatregel zouden
tegenspreken dienen gedurende de werken degelijk (geen kleefband) te worden afgedekt en na
beëindiging ervan terug ontbloot;
> verkeerstekens met betrekking tot het stilstaan en parkeren, dienen minstens 48 uur vóór de
aanvang van de verhuizing en vóór de aanvang der werken te worden aangebracht met licht
weerkaatsend onderbord “vanaf datum, uur”;
> bijkomende te plaatsen signalisatie: het identificatiebord van de aannemer moet
telefoonnummer(s) vermelden waarop permanent een verantwoordelijke te bereiken is;
> werfwagens die niet binnen een vergunde inname staan, dienen regulier geparkeerd;
> bij eventuele takeling van voertuigen, op verzoek van houder van de toelating, tot het
vrijhouden van betrokken werfzone, zal toepassing worden gemaakt van het belastingreglement
met betrekking tot het takelen en het bewaren van voertuigen, dit zoals goedgekeurd door de
gemeenteraad op 22 september 2014 inzonderheid artikel 4: De belasting is verschuldigd door
de bestuurder en/of de burgerlijk aansprakelijke persoon van het getakelde voertuig. Indien de
identiteit van de bestuurder en/of de burgerlijk aansprakelijke persoon niet kan achterhaald
worden, dan is de houder van de nummerplaat hoofdelijk aansprakelijk voor de betaling van de
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (cited)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (context)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

## lk-cf90ebf3-e24f-4cb8-87f5-13ffb602f660

- inputSha256: `814d797227204da647ca1a8bd200832faaf403295fc2591cc4d7a5cdd1cac8c3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cf90ebf3-e24f-4cb8-87f5-13ffb602f660",
 "kind": "obligation",
 "title": "Ghent general conditions for public-space occupations (not law), 2.1: work may start only once the signalling is in place; all signalling is legal and reflective; conflicting traffic signs are covered properly (not with tape) and uncovered afterwards; stopping and parking signs go up at least 48 hours before the move or works with a reflective sub-plate 'from date, hour'; the contractor's identification board gives phone numbers on which a responsible person is permanently reachable; site vehicles outside the permitted occupation park regularly; if a regularly parked vehicle that hinders the permitted activity is towed at the holder's request, the permit holder pays the towing tax",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-5c6b9840fda2daf4c9bea433",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> het werk mag slechts beginnen wanneer de signalisatie is aangebracht;\n> alle gebruikte signalisatie moet wettelijk en reflecterend zijn;\n> bestaande verkeersborden die de nieuw ingevoerde tijdelijke verkeersmaatregel zouden\ntegenspreken dienen gedurende de werken degelijk (geen kleefband) te worden afgedekt en na\nbeëindiging ervan terug ontbloot;"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-5c6b9840fda2daf4c9bea433",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> verkeerstekens met betrekking tot het stilstaan en parkeren, dienen minstens 48 uur vóór de\naanvang van de verhuizing en vóór de aanvang der werken te worden aangebracht met licht\nweerkaatsend onderbord “vanaf datum, uur”;"
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-5c6b9840fda2daf4c9bea433",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> bijkomende te plaatsen signalisatie: het identificatiebord van de aannemer moet\ntelefoonnummer(s) vermelden waarop permanent een verantwoordelijke te bereiken is;\n> werfwagens die niet binnen een vergunde inname staan, dienen regulier geparkeerd;"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-ef8fcde9a420c56d31868d46",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor\nde uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de\nopenbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de"
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-ef8fcde9a420c56d31868d46",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vergunning."
  }
 ],
 "actor": {
  "text": "The holder of a Ghent public-space occupation permit and its contractor.",
  "evidenceIds": [
   "e3"
  ]
 },
 "action": {
  "text": "Starts work only once the signalling is in place, uses only legal and reflective signalling, covers conflicting existing signs properly (no tape) during the works and uncovers them afterwards, and places a contractor identification board with phone numbers of a permanently reachable responsible person.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Site vehicles not standing within a permitted occupation are parked regularly.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "If a regularly parked vehicle hindering the permitted activities is towed, the towing tax is paid by the permit holder.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Stopping and parking signs at least 48 hours before the start of the move or works, with a reflective sub-plate 'vanaf datum, uur'.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-33cb7d3d14d5b061ddc94ab1 (context)

```text
> het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van
het wegverkeer en van het gebruik van de openbare weg en wijzigingen;
> de wet van 16 maart 1968 betreffende de politie over het wegverkeer en wijzigingen;
> het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere
plaatsingsvoorwaarden van de verkeerstekens worden bepaald en wijzigingen;
> het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en
verkeersbelemmeringen op de openbare weg en wijzigingen;
> de politieverordening betreffende de uitvoering van werken, goedgekeurd door de
gemeenteraad bij beslissing van 3 december 1991 en wijzigingen;
> de politieverordening op de privatieve ingebruikneming van de openbare weg, goedgekeurd in
de gemeenteraad bij beslissing van 19 maart 1990 en wijzigingen;
> de politieverordening op de openbare rust en de veiligheid, goedgekeurd in de gemeenteraad bij
beslissing van 19 januari 1998 en wijzigingen;
> de bepalingen van hoofdstuk X van het Standaardbestek van 250 voor de wegenbouw in
Vlaanderen;
> de ministeriële omzendbrief van 22 april 2013 betreffende de wegsignalisatie;
> de ministeriële omzendbrief van 1 december 2006 betreffende de richtlijnen tot het verrichten
en vereenvoudigen van sommige administratieve taken van de lokale politie;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 2
```

### ghent-public-space-occupation-general-conditions p-5c6b9840fda2daf4c9bea433 (cited)

```text
2. Voorwaarden
2.1. Signalisatie
> het werk mag slechts beginnen wanneer de signalisatie is aangebracht;
> alle gebruikte signalisatie moet wettelijk en reflecterend zijn;
> bestaande verkeersborden die de nieuw ingevoerde tijdelijke verkeersmaatregel zouden
tegenspreken dienen gedurende de werken degelijk (geen kleefband) te worden afgedekt en na
beëindiging ervan terug ontbloot;
> verkeerstekens met betrekking tot het stilstaan en parkeren, dienen minstens 48 uur vóór de
aanvang van de verhuizing en vóór de aanvang der werken te worden aangebracht met licht
weerkaatsend onderbord “vanaf datum, uur”;
> bijkomende te plaatsen signalisatie: het identificatiebord van de aannemer moet
telefoonnummer(s) vermelden waarop permanent een verantwoordelijke te bereiken is;
> werfwagens die niet binnen een vergunde inname staan, dienen regulier geparkeerd;
> bij eventuele takeling van voertuigen, op verzoek van houder van de toelating, tot het
vrijhouden van betrokken werfzone, zal toepassing worden gemaakt van het belastingreglement
met betrekking tot het takelen en het bewaren van voertuigen, dit zoals goedgekeurd door de
gemeenteraad op 22 september 2014 inzonderheid artikel 4: De belasting is verschuldigd door
de bestuurder en/of de burgerlijk aansprakelijke persoon van het getakelde voertuig. Indien de
identiteit van de bestuurder en/of de burgerlijk aansprakelijke persoon niet kan achterhaald
worden, dan is de houder van de nummerplaat hoofdelijk aansprakelijk voor de betaling van de
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

## lk-d42dd670-ee36-4617-8629-75c2ec1cf5e3

- inputSha256: `3cb752d990364d73ed50e4f129be031da74b08b10e0d3298cbc97e908cf3c9f7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d42dd670-ee36-4617-8629-75c2ec1cf5e3",
 "kind": "deadline",
 "title": "Ghent general conditions for public-space occupations (not law), 2.7-2.8: signalling placed without a permit may be removed at the offender's cost; wrongly placed or faulty signalling is put in line with the permit within 24 hours of the finding, otherwise the city places it at the offender's cost after a second check; a permit holder applies for an extension at least 7 days before the end date",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-583a56d8a7a7682025d92ebc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten\nen risico van de overtreder;\n> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de\nvaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle\n(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal\nambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-583a56d8a7a7682025d92ebc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot\nverlenging in te dienen."
  }
 ],
 "actor": {
  "text": "The permit holder (and any person placing signalling).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Corrects wrongly placed or faulty traffic signalling to match the permit, and submits a new extension application before the permit's end date.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Signalling placed without permit can be removed ex officio; if at a second check after 24 hours the signalling is still not in line with the permit, the city places it at the offender's cost and risk.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Correction within 24 hours of the finding; extension application at least 7 days before the end date.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (context)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (cited)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

### ghent-public-space-occupation-general-conditions p-b15ca4a4f16dbd8dc74a46dc (context)

```text
Beroepen tot nietigverklaring (en eventueel schorsing) moeten op straffe van niet-
ontvankelijkheid worden ingesteld binnen de zestig dagen nadat de beslissingen,
reglementen of besluiten werden bekendgemaakt of betekend. Op hetzelfde ogenblik als zij
haar verzoekschrift indient, stuurt de verzoekende partij een kopie daarvan ter informatie
naar Stad Gent, p.a. Botermarkt 1, 9000 Gent.
Het ondertekende verzoekschrift kan per aangetekende zending aan de griffie van de Raad
van State, Wetenschapsstraat 33, 1040 Brussel worden gericht of elektronisch via
http://eproadmin.raadvst-consetat.be
Meer informatie op http://www.raadvst-consetat.be , doorklikken naar ‘procedure’ >
‘bestuursrechtspraak’
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 5
```

## lk-d965db7c-0945-4d40-b518-c5db7d3d450e

- inputSha256: `25e736fea3a7b37dcc123bd7f4473a44a3fdc4f263b234dab24824b809655ccb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d965db7c-0945-4d40-b518-c5db7d3d450e",
 "kind": "reference",
 "title": "Ghent public-space occupation tax 2027-2031, art. 9: occupations that start before 1 January 2027 and continue after 31 December 2026 are treated, for the part from 1 January 2027, as a permit with start date 1 January 2027",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-cf0b4544c61636e440db37e5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden\nvoor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari\n2027."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-domain-works-tax-2027-2031",
   "sourceSha256": "63ffbd2dcc65714390193d235ea6e8d83cce97f970eef7b2fdbd6a19350932a3",
   "passageId": "p-90a18fa9a9431e5ecda22e28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de\nopenbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-domain-works-tax-page",
   "sourceSha256": "4ad58b5ce52420b1d5ef5e9261b6931bc55f32a1abf9109155060dcfd1f978d3",
   "passageId": "p-09d64f48579b1791c56c8ae7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 februari t.e.m. 31 december 2026)"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-domain-works-tax-page",
   "sourceSha256": "4ad58b5ce52420b1d5ef5e9261b6931bc55f32a1abf9109155060dcfd1f978d3",
   "passageId": "p-cb5b24ab10a1816b8d09b812",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)"
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-domain-works-tax-2026",
   "sourceSha256": "0d5378771a7a5591c81479e50deda3a4742c55ec45a9057276f1ec5952e1885a",
   "passageId": "p-ab7d065d548b1916e576fd23",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"
  }
 ],
 "actor": {
  "text": "Taxpayers with an occupation of Ghent public space that runs over the turn of 2026-2027.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "For the part from 1 January 2027, the occupation is treated as a permit with start date 1 January 2027 under the 2027-2031 regulation, which levies the tax for the assessment years 2027 to 2031 on occupations for works, moves or deliveries.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Applies to occupations starting before 1 January 2027 and continuing after 31 December 2026.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "The 2026 regulation is marked as no longer valid from 1 January 2027, and the city's regulation page (guidance, not law) lists it as valid from 1 February to 31 December 2026 and the 2027-2031 regulation as valid from 1 January 2027.",
   "evidenceIds": [
    "e5",
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' for the assessment years 2027 to 2031 (council 27 October 2026, published 29 October 2026), PDF archived with SHA-256 63ffbd2d…932a3, no version IDs; registered as FUTURE_EFFECTIVE in the legal-sources register. The copy states no separate entry-into-force article; application from 1 January 2027 is inferred from art. 1 and art. 9. Follow-up 10 December 2026: the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted here) lists it as valid from 1 January 2027 and the 2026 regulation as valid to 31 December 2026; the council decision of 27 October 2026 itself was not archived. Not yet in force on 9 December 2026.",
  "Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted here) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.",
  "Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."
 ]
}
```

### ghent-public-domain-works-tax-2027-2031 p-c7b1c5e87e07e69d5bd17a1a (context)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2027-2031 p-cf0b4544c61636e440db37e5 (cited)

```text
Artikel 9. Overgangsbepaling
Innames die starten vóór 1 januari 2027 en die doorlopen tot na 31 december 2026, worden
voor het gedeelte vanaf 1 januari 2027 behandeld als een vergunning met startdatum 1 januari
2027.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 4 van 4
```

### ghent-public-domain-works-tax-2027-2031 p-90b7bb3aae00175bf566b44e (context)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
Goedgekeurd in de gemeenteraad van 27 oktober 2026
Bekendgemaakt op 29 oktober 2026
```

### ghent-public-domain-works-tax-2027-2031 p-90a18fa9a9431e5ecda22e28 (cited)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de
openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
```

### ghent-public-domain-works-tax-2027-2031 p-b28e29a01cdc09739c343bb4 (context)

```text
Artikel 2. Definities
Inname van de openbare ruimte of “inname”: elke inname van de openbare ruimte voor
leveringen, verhuizen of de uitvoering van bouwwerken waarvoor een vergunning of andere
toelating van de Stad Gent vereist is. Hiermee wordt onder meer bedoeld steigers,
werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers, werfafsluitingen,
werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal, gevelschoring,
big-bags, puincontainers, betonmolens, betonbakken, silo’s en de zones waar omwille van de
inname tijdelijk niet geparkeerd mag worden.
Ook containers die op de openbare ruimte geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als inname in de zin van deze paragraaf beschouwd.
Onvergunde inname: een inname zonder vergunning, buiten de vergunde periode of
oppervlakte, of voor meer dan het vergunde aantal dagen binnen de vergunde periode.
Geheel: alle innames binnen dezelfde vergunning, binnen dezelfde melding in het kader van
een jaartoelating, of binnen dezelfde vaststelling van onvergunde innames
Deelbelasting: de belasting zoals zij berekend wordt voor één inname
Beperkte hinder: wanneer een inname de normale doorgang beperkt of verplaatst.
Doorstroomhinder: wanneer een inname de doorgang blokkeert, in minstens 1 richting.
Bevoegde administratie: de dienst die de vergunning voor de inname heeft afgeleverd.
Openbare ruimte: het geheel van het openbaar domein en de openbare wegen, ongeacht het
```

### ghent-public-domain-works-tax-page p-cb5b24ab10a1816b8d09b812 (context)

```text
Documenten
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig vanaf 1 januari 2027)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 juli t.e.m. 31 december 2023)
```

### ghent-public-domain-works-tax-page p-09d64f48579b1791c56c8ae7 (cited)

```text
Er zijn nog 8 documenten beschikbaar
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 januari 2024 t.e.m. 31 december 2025)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 februari t.e.m. 31 december 2026)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken voor de aanslagjaren 2020-2025 (geldig van 1 januari 2020 tot 31 maart 2021)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 oktober 2018 t.e.m. 31 december 2019)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 mei 2022 t.e.m. 30 juni 2023)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 april t.e.m. 31 december 2021)
Belastingreglement op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 januari 2022 t.e.m. 30 april 2022)
Belasting op de inname van het openbaar domein voor het uitvoeren van werken (geldig van 1 t.e.m. 31 januari 2026)
```

### ghent-public-domain-works-tax-page p-805f7deb41fe6e017aaa357f (context)

```text
Voet
```

### ghent-public-domain-works-tax-page p-83fbec3a13ed0cbc2926249d (context)

```text
Beschrijving
De Stad Gent heft voor de aanslagjaren 2027 tot en met 2031 een belasting op de inname van de openbare ruimte voor het uitvoeren van werken, verhuisbewegingen of leveringen.
Elke inname naar aanleiding van werken in of aan de openbare ruimte zelf is uitgesloten van de toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om de openbare ruimte in gebruik te nemen.
Bekijk het gemeenteraadsbesluit van 27 oktober 2026. Het reglement vind je onderaan dat besluit en hieronder bij de documenten.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

## lk-e31eb41b-c18c-4196-89bf-e9ae83841c3c

- inputSha256: `c89f043d7fe1149eda1e5dc27ce471ceeeeb3736b18083a66934e5ae7a4b8205`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e31eb41b-c18c-4196-89bf-e9ae83841c3c",
 "kind": "prohibition",
 "title": "Ghent general conditions for public-space occupations (not law), 2.5: deliveries and night noise are generally prohibited between 22:00 and 06:00 (referring to art. 6 of the works police regulation and art. 7 of the public peace regulation), and works, including placing the signalling, start outside rush hours between 09:00 and 16:00, unless the permit expressly provides otherwise",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-b34a6dc234f24bef79bc07a6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,\n(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van\nde politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient\nexpliciet opgenomen in de afgeleverde vergunning;\n> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,\ntussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde\nvergunning."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-peace-safety-police-regulation-2026",
   "sourceSha256": "f8a6e3c10cfe393033d94bc8ad255914abc2de84ddf3e296730d353397cd6031",
   "passageId": "p-7e9e788ed8a69c599f379d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer\nte veroorzaken, waardoor de rust van de inwoners kan worden verstoord."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-peace-safety-police-regulation-2026",
   "sourceSha256": "f8a6e3c10cfe393033d94bc8ad255914abc2de84ddf3e296730d353397cd6031",
   "passageId": "p-ce4bfd6aa4c3bd265a49d81d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§1.Inbreuken op de beschikkingen van artikel 3, 5 tot en met 14, 17§1 en §2,\n19, 24, 26, 28 tot en met 30, 32 van dit reglement worden gesanctioneerd met\neen maximale administratieve geldboete van 60 euro."
  }
 ],
 "actor": {
  "text": "Holders of Ghent occupation permits and their contractors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not deliver or cause night noise between 22:00 and 06:00, and start the works, including placing the signalling, outside rush hours.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The cited art. 7 of the public peace and safety police regulation forbids causing night noise from 22:00 to 06:00 that may disturb residents' rest.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Any deviation must be expressly included in the permit.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "No deliveries or night noise 22:00-06:00; start of works between 09:00 and 16:00.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "A breach of art. 7 of the public peace and safety police regulation carries an administrative fine of at most €60.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.",
  "The general conditions cite art. 6 of the works police regulation for the 22:00-06:00 delivery ban; in the archived works police regulation (`ghent-works-execution-police-regulation`, amended to 27 June 2023) the delivery ban is in art. 5 and art. 6 concerns dust screens. Follow-up 10 December 2026: the article number is a cross-reference error in the general conditions (an INSTRUCTION, not law), recorded as documentation only: the archived works police regulation (amended 2005, 2014, 2017 and 2023) shows no renumbering, its own art. 5 holds the 22:00-06:00 delivery ban with the mayor's permission as the only exception, and art. 6 concerns dust screens. It changes no Flie behaviour (Flie builds no rule from either text), so no open question is recorded.",
  "Source of the night-noise rule: City of Ghent, 'Politiereglement op de openbare rust en de veiligheid' (council 19 January 1998, last amended 29 September 2026, published 1 October 2026), PDF archived as `ghent-public-peace-safety-police-regulation-2026` with SHA-256 f8a6e3c1…6cd6031, no version IDs and no per-article dates. Art. 7 has no exception for a permit or the mayor's permission and applies only to noise that may disturb residents; the general conditions' sentence that a permit may deviate cannot be checked against it. Later amendments not verified."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

### ghent-public-peace-safety-police-regulation-2026 p-8b9b342ef85138f7e3567b76 (context)

```text
Artikel 6
Op de openbare plaatsen is het verboden om de geluidsinstallatie in een
voertuig en vaartuig in werking te stellen op een zodanig geluidsniveau dat
hoorbaar is voor wie niet in het voertuig of vaartuig heeft plaatsgenomen.
```

### ghent-public-peace-safety-police-regulation-2026 p-7e9e788ed8a69c599f379d9a (cited)

```text
Artikel 7
Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer
te veroorzaken, waardoor de rust van de inwoners kan worden verstoord.
```

### ghent-public-peace-safety-police-regulation-2026 p-090589d4e5a88c5c4061262f (context)

```text
Artikel 8
Het gebruik van kruitkanonnen, ter afschrikking van dieren op velden, akkers
en boomgaarden, is verboden, tenzij volgende voorwaarden cumulatief
werden voldaan:
1. voorafgaandelijk een schriftelijke toelating van de burgemeester
bekomen;
2. het gebruik is beperkt tot de periode tussen 8.00 u en 20.00 u;
3. dergelijke toestellen moeten zich minstens 100 meter van de
dichtstbijzijnde woning bevinden en;
4. de tijd tussen twee opeenvolgende ontploffingen moet minstens 15
minuten bedragen.
Titel IV. Straatmuzikanten
```

### ghent-public-peace-safety-police-regulation-2026 p-c91514c8a74103c65e8b14da (context)

```text
Artikel 40
```

### ghent-public-peace-safety-police-regulation-2026 p-ce4bfd6aa4c3bd265a49d81d (cited)

```text
§1.Inbreuken op de beschikkingen van artikel 3, 5 tot en met 14, 17§1 en §2,
19, 24, 26, 28 tot en met 30, 32 van dit reglement worden gesanctioneerd met
een maximale administratieve geldboete van 60 euro.
```

### ghent-public-peace-safety-police-regulation-2026 p-b6e53544c734a70fb8f5f4fa (context)

```text
§2. Inbreuken op de beschikkingen van artikel 2, 4, 20, 33, 33bis, 33ter, 34, 34bis,
34ter, 34quater en 34quinquies worden gesanctioneerd met een maximale
administratieve geldboete van 120 euro voor meerderjarige overtreders, en een
maximale administratieve geldboete van 60 euro voor minderjarige overtreders.
```

## lk-f0402c2e-533e-4109-a2af-d1e3b6380764

- inputSha256: `64231d4f009e28b3ba1699915c5d6ec054d00cf715cc34dc50902989d1c2a80a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f0402c2e-533e-4109-a2af-d1e3b6380764",
 "kind": "obligation",
 "title": "Ghent general conditions for public-space occupations (not law), 2.3-2.4: the applicant is responsible for all damage due to the occupation and pays its repair, reporting damage to the Dienst Wegen, Bruggen en Waterlopen for repair; ground anchors in the road and soiling or damage of paving are not allowed, and street furniture and signs are not moved on one's own initiative; special incidents or changes are reported immediately to the Afdeling Innames Publieke Ruimte, and costs of the city's intervention when the holder fails to correct signalling are charged to the holder",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-62075e0ea8740e95b256eb31",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en\ndraagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld\naan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );\n> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn\nniet toegelaten;\n> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief\nworden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,"
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-b34a6dc234f24bef79bc07a6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indien goedgekeurd in bijhorende vergunning."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-space-occupation-general-conditions",
   "sourceSha256": "50fa39d0370a35824aa72fd793b2df114b7faf01bc45455a73167fe39ec36006",
   "passageId": "p-b34a6dc234f24bef79bc07a6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;\n> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst\nWegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte."
  }
 ],
 "actor": {
  "text": "The applicant and holder of a Ghent occupation permit.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Bears responsibility and the repair costs for any damage due to the occupation and reports any damage to the Dienst Wegen, Bruggen en Waterlopen for repair ('voor herstel gemeld'); reports special incidents or changes immediately to the Afdeling Innames Publieke Ruimte.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "No ground anchors in the public road, no soiling or damage to the paving; bicycle racks, anchored street furniture and traffic signs are not moved or removed on one's own initiative but by the city services if approved in the permit.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "If the holder fails to make required signalling corrections, the mayor or delegate may impose them, and all costs of an ex officio intervention are borne by the holder.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Special incidents and changes are reported immediately; no term is set for reporting damage.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (cited)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (context)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

## lk-f6f53363-94c3-40ba-8afc-290a9ef2603f

- inputSha256: `fe019059bf4d9adf4726c75ac3c3a672bab5b5c3b7658c15e934be9dc00ad3d6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f6f53363-94c3-40ba-8afc-290a9ef2603f",
 "kind": "obligation",
 "title": "Ghent police regulation on private occupation of the public road, arts. 2-5: an occupation contrary to the permit conditions counts as unpermitted; unpermitted occupations are removed immediately on order of the police or competent official, failing which (or without prior order where safety or passage is endangered or the occupation is unidentifiable) they may be removed at the offender's cost and risk; the city may unilaterally change, suspend or withdraw a permit by registered letter setting a term, within which the holder changes or removes the occupation and restores the site at its own cost without compensation; breaches may be sanctioned with an administrative fine of at most €120 (€60 for minors)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-7b2ed46d316d9247708ec976",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§2. Elke inname van de openbare weg of openbaar domein, strijdig met de\nvergunningsvoorwaarden, wordt geacht een niet-vergunde en dus wederrechtelijke\ninname te zijn, die aanleiding kan geven tot de maatregelen vermeld in artikel 3, 4 en\n5."
  },
  {
   "id": "e2",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-6d9583ecbc627f22b4e97048",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§1. Niet-vergunde innames van de openbare weg of het openbaar domein moeten\nop politiebevel of op bevel van de bevoegde ambtenaar onmiddellijk verwijderd\nworden. Indien aan het bevel geen gevolg wordt gegeven, kan de inname op kosten\nen risico van de overtreder verwijderd worden."
  },
  {
   "id": "e3",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-46d1554e49beff7eb7f12fdf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§2. Als de niet-vergunde inname de veiligheid of doorgang van de weggebruikers\nin het gedrang brengt, of niet identificeerbaar is, kan de verwijdering zelfs zonder\nvoorafgaand bevel op kosten en risico van de overtreder gebeuren"
  },
  {
   "id": "e4",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-ebe7a72697752e9304b4607f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§1. De bevoegde overheid kan de vergunning steeds éénzijdig wijzigen,\nschorsen of opheffen. De vergunninghouder wordt hiervan in kennis gebracht\nper aangetekende brief of ander voor ontvangst bevestigd bericht, waarin een\ntermijn wordt gesteld om de inname te wijzigen of te verwijderen."
  },
  {
   "id": "e5",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-6c2be0ae71924ba4814340e8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§2. De vergunninghouder dient de inname binnen de gestelde termijn te\nwijzigen of verwijderen, en desgevallend de plaats in de oorspronkelijke staat\nte herstellen. Hij/zij doet zulks op eigen kosten en kan uit dien hoofde geen\naanspraak maken op enige vergoeding."
  },
  {
   "id": "e6",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-7889b0f941900cd5029b259d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inbreuken op de bepalingen van artikel 1 tot en met 4 van dit reglement kunnen\ngesanctioneerd worden met een maximale administratieve geldboete van 120 euro\nvoor meerderjarige overtreders, en een maximale administratieve geldboete van\n60 euro voor minderjarige overtreders."
  },
  {
   "id": "e7",
   "sourceId": "ghent-public-road-occupation-police-regulation",
   "sourceSha256": "ff8505b68e1d4700450494f0a87005e1bc03c875a0dd7db5b1e90f2eb94e0063",
   "passageId": "p-072f33c82e9c18f0be451063",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De vergunninghouder is verantwoordelijk\nvoor de stipte naleving van deze voorwaarden en andere toepasselijke\nreglementering."
  }
 ],
 "actor": {
  "text": "The permit holder or the person responsible for an occupation of the Ghent public road.",
  "evidenceIds": [
   "e5",
   "e7"
  ]
 },
 "action": {
  "text": "Removes an unpermitted occupation immediately on order of the police or the competent official; changes or removes the occupation within the term set when the city changes, suspends or withdraws the permit, restoring the site to its original state at its own cost without any claim to compensation.",
  "evidenceIds": [
   "e2",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "The holder is responsible for strict compliance with the permit conditions; any occupation contrary to them is deemed unpermitted.",
   "evidenceIds": [
    "e7",
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Without a follow-up to the order, or even without prior order when safety or passage of road users is endangered or the occupation cannot be identified, the occupation may be removed at the offender's cost and risk ('kan').",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "The change, suspension or withdrawal is notified by registered letter or other acknowledged message setting a term.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Administrative fine of at most €120 for adult offenders and €60 for minors.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "limitations": [
  "Source: City of Ghent, police regulation chapter 6 'Politiereglement op de privatieve inname van de openbare weg of het openbaar domein' (council 19 March 1990, last amended 20 December 2021, published 22 December 2021), PDF archived with SHA-256 ff8505b6…0063, no version IDs; later amendments not verified.",
  "No minimum notice period is set for art. 4.",
  "Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."
 ]
}
```

### ghent-public-road-occupation-police-regulation p-072f33c82e9c18f0be451063 (context)

```text
§1. Aan de vergunning voor de inname van de openbare weg of het openbaar domein
kunnen voorwaarden verbonden worden. De vergunninghouder is verantwoordelijk
voor de stipte naleving van deze voorwaarden en andere toepasselijke
reglementering.
```

### ghent-public-road-occupation-police-regulation p-7b2ed46d316d9247708ec976 (cited)

```text
§2. Elke inname van de openbare weg of openbaar domein, strijdig met de
vergunningsvoorwaarden, wordt geacht een niet-vergunde en dus wederrechtelijke
inname te zijn, die aanleiding kan geven tot de maatregelen vermeld in artikel 3, 4 en
5.
```

### ghent-public-road-occupation-police-regulation p-d29b0fe77980ee594a400af3 (context)

```text
Artikel 3
```

### ghent-public-road-occupation-police-regulation p-6d9583ecbc627f22b4e97048 (cited)

```text
§1. Niet-vergunde innames van de openbare weg of het openbaar domein moeten
op politiebevel of op bevel van de bevoegde ambtenaar onmiddellijk verwijderd
worden. Indien aan het bevel geen gevolg wordt gegeven, kan de inname op kosten
en risico van de overtreder verwijderd worden.
```

### ghent-public-road-occupation-police-regulation p-46d1554e49beff7eb7f12fdf (context)

```text
§2. Als de niet-vergunde inname de veiligheid of doorgang van de weggebruikers
in het gedrang brengt, of niet identificeerbaar is, kan de verwijdering zelfs zonder
voorafgaand bevel op kosten en risico van de overtreder gebeuren
```

### ghent-public-road-occupation-police-regulation p-305b5a90e7b30736fd449164 (context)

```text
Artikel 4
```

### ghent-public-road-occupation-police-regulation p-ebe7a72697752e9304b4607f (cited)

```text
§1. De bevoegde overheid kan de vergunning steeds éénzijdig wijzigen,
schorsen of opheffen. De vergunninghouder wordt hiervan in kennis gebracht
per aangetekende brief of ander voor ontvangst bevestigd bericht, waarin een
termijn wordt gesteld om de inname te wijzigen of te verwijderen.
```

### ghent-public-road-occupation-police-regulation p-6c2be0ae71924ba4814340e8 (context)

```text
§2. De vergunninghouder dient de inname binnen de gestelde termijn te
wijzigen of verwijderen, en desgevallend de plaats in de oorspronkelijke staat
te herstellen. Hij/zij doet zulks op eigen kosten en kan uit dien hoofde geen
aanspraak maken op enige vergoeding.
```

### ghent-public-road-occupation-police-regulation p-7889b0f941900cd5029b259d (context)

```text
Artikel 5
Inbreuken op de bepalingen van artikel 1 tot en met 4 van dit reglement kunnen
gesanctioneerd worden met een maximale administratieve geldboete van 120 euro
voor meerderjarige overtreders, en een maximale administratieve geldboete van
60 euro voor minderjarige overtreders.
```

### ghent-public-road-occupation-police-regulation p-8eadbfa9983ffd107450a567 (context)

```text
Artikel 2
```

