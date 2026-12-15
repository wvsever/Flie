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
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.0,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 }
]
```

## lk-1e8885a9-388a-47ef-940a-b6c3cc909f87

- inputSha256: `ca0b3a57cde5eb13d5739c2c5040c2796a04621a332b75defbdaf05f96ac7dc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1e8885a9-388a-47ef-940a-b6c3cc909f87",
 "kind": "obligation",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 2, 3, 20 and 22 (Justel text updated to 1 July 2025): products for professional use (plant protection products authorised for professional use, and adjuvants) are used only by professional users — anyone using products in their professional activity, in agriculture or any other sector, including operators, technicians, employers and the self-employed — and a professional user holds a phytolicence 'Assistant professional use' (P1), 'Professional use' (P2) or 'Distribution/Advice' (P3), or 'Specific professional use' for products whose authorisation reserves use to it; young workers and trainees may derogate from the rule that only professional users use the products",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e5925d8675fa9c3bf01c4863",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "producten voor professioneel gebruik : gewasbeschermingsmiddelen erkend voor professioneel gebruik en toevoegingsstoffen;"
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e5925d8675fa9c3bf01c4863",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "professionele gebruiker : elke persoon die, in de landbouwsector of in een andere sector, producten gebruikt in het kader van zijn beroepsactiviteiten, met inbegrip van bedieners van toepassingsapparatuur, technici, werkgevers en zelfstandigen;"
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e5925d8675fa9c3bf01c4863",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "fytolicentie : certificaat voor professioneel gebruik, distributie of voorlichting van producten;"
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-2385c5aab363991831f34174",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers."
  },
  {
   "id": "e5",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-2385c5aab363991831f34174",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004."
  },
  {
   "id": "e6",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-2385c5aab363991831f34174",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie \" Assistent professioneel gebruik \", \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."
  },
  {
   "id": "e7",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-138507b0152a03c63b2b6479",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie \" Specifiek professioneel gebruik \", over een fytolicentie \" Specifiek professioneel gebruik \"."
  },
  {
   "id": "e8",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-b600c202122cca67e32fc22a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit besluit is van toepassing onverminderd de bepalingen van het algemeen reglement voor de arbeidsbescherming en de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten."
  }
 ],
 "actor": {
  "text": "A professional user of products for professional use: any person, in agriculture or another sector, who uses products in the course of professional activities, including operators of application equipment, technicians, employers and the self-employed (art. 2).",
  "evidenceIds": [
   "e2",
   "e1"
  ]
 },
 "action": {
  "text": "Holds a phytolicence 'Assistent professioneel gebruik', 'Professioneel gebruik' or 'Distributie/Voorlichting' for products for professional use (art. 20 § 3); products for professional use are used only by professional users (art. 20 § 1).",
  "evidenceIds": [
   "e6",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "For products whose authorisation reserves use to holders of a 'Specifiek professioneel gebruik' licence, the professional user holds that licence instead (art. 22, derogating from art. 20 § 3).",
   "evidenceIds": [
    "e7"
   ]
  },
  {
   "text": "The decree applies without prejudice to the general regulation on labour protection and the Well-being at Work Act of 4 August 1996 and its implementing decrees (art. 3).",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Young workers and trainees, as defined in the royal decrees of 3 May 1999 and 21 September 2004, may derogate from § 1 (use only by professional users), without prejudice to those decrees (art. 20 § 2); the text does not say that they are exempt from § 3 (holding a licence).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "The phytolicence is a federal certificate issued and renewed by the FPS Public Health; the regions add their own rules (in Brussels the ordinance of 20 June 2013 and the decree of 31 March 2017; Flanders and Wallonia were not read). Plant protection products are defined by Regulation (EC) No 1107/2009, not read here; whether a given weedkiller or moss killer a field-service or construction company uses is a product for professional use is on its authorisation, not in this source.",
  "The decree applies without prejudice to the general regulation on labour protection and the Well-being at Work Act (art. 3); duties of the employer under those rules (risk analysis, protective equipment) were not read for this proposition.",
  "Not triggered: a worker who uses no product for professional use (for example only products authorised for non-professional use, or none at all) needs no licence under art. 20 § 3; whether a product is for professional use is on its authorisation, not in this source.",
  "The abbreviations P1, P2, P3 and P2s are those of the Brussels ordinance of 20 June 2013 (art. 14) and the Brussels decree of 31 March 2017; the royal decree names the licences in words. Grant, renewal, change reporting and withdrawal are in the successors of lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d; storage, registers and calibration in the successors of lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b; the Brussels knowledge requirement in lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed.",
  "For Flie: a company whose workers apply weedkillers or other plant protection products (for example on paving, verges or green areas next to a site) could record each worker's phytolicence type, number and expiry as a qualification held by the company; Flie never decides that a product or a job needs a licence.",
  "LR5 improvement 2026-12-11: split from the compound record lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, which two independent reviews found joined duties of different actors (the professional user's licence duty, the P2 or P3 holder's authority relationship with P1 holders, and the seller's sales restriction). This record states who must hold which licence to use products for professional use (arts. 2, 3, 20 and 22); the original keeps its text, evidence and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b",
   "evidenceIds": [
    "e6"
   ],
   "note": "Atomic successor for the professional user's licence duty, which the original stated as its action."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-ab38cf7e3fffe736e0c32668 (context)

```text
Artikel 1. Dit besluit voorziet in de gedeeltelijke omzetting van de Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e5925d8675fa9c3bf01c4863 (cited)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1� verordening : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2� gewasbeschermingsmiddelen : de gewasbeschermingsmiddelen zoals gedefinieerd door de verordening;
3� toevoegingsstoffen : de toevoegingsstoffen zoals gedefinieerd door de verordening;
4� producten : gewasbeschermingsmiddelen en toevoegingsstoffen;
5� producten voor professioneel gebruik : gewasbeschermingsmiddelen erkend voor professioneel gebruik en toevoegingsstoffen;
6� producten voor niet-professioneel gebruik : gewasbeschermingsmiddelen erkend voor niet-professioneel gebruik;
7� professionele gebruiker : elke persoon die, in de landbouwsector of in een andere sector, producten gebruikt in het kader van zijn beroepsactiviteiten, met inbegrip van bedieners van toepassingsapparatuur, technici, werkgevers en zelfstandigen;
8� niet-professionele gebruiker : elke persoon die producten gebruikt maar niet beantwoordt aan de definitie van 7� ;
9� distributeur : elke natuurlijke of rechtspersoon die ervoor zorgt dat producten in de handel verkrijgbaar zijn, met inbegrip van groothandelaren, detailhandelaren, verkopers en leveranciers;
10� voorlichter : elke persoon die over voldoende verworven kennis beschikt en beroepsmatig of in het kader van een commerci�le dienst advies verstrekt over de bestrijding van plagen en het veilig gebruik van producten, in voorkomend geval met inbegrip van [1 particuliere zelfstandige en openbare voorlichtingsdiensten]1, handelsagenten, levensmiddelenproducenten en detailhandelaren;
11� fytolicentie : certificaat voor professioneel gebruik, distributie of voorlichting van producten;
12� spuiten vanuit de lucht : alle toepassingen van producten vanuit luchtvaartuigen (vliegtuigen of helikopters);
13� apparatuur voor de toepassing van producten : apparaat dat specifiek is bestemd voor de toepassing van producten, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
14� minister : desgevallend, de federale minister bevoegd voor Landbouw, en/of Volksgezondheid, en/of Werk en/of de staatssecretaris voor Leefmilieu;
15� dienst : de Dienst Pesticiden en Meststoffen van het Directoraat-Generaal Dier, Plant en Voeding van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;
16� erkenningscomit� : het Erkenningscomit� bedoeld in artikel 9 van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
17� oppervlaktewater : binnenwateren, met uitzondering van grondwater; overgangswater en kustwateren en, voor zover het de chemische toestand betreft, ook territoriale wateren;
18� grondwater : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met de bodem of ondergrond staat;
19� binnenwateren : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-0ecb8a2972fcdad0799fd35c (context)

```text
20� overgangswater : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen be�nvloed wordt;
21� kustwateren : de oppervlaktewateren, gelegen aan de landzijde van een lijn waarvan elk punt zich op een afstand bevindt van ��n zeemijl zeewaarts van het dichtstbijzijnde punt van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
22� rivier : een binnenwaterlichaam dat grotendeels bovengronds stroomt, maar dat voor een deel van zijn traject ondergronds kan stromen;
23� tuinbouwsector : groente-, fruit-, en sierteeltsector.
----------
(1)<KB 2019-02-27/20, art. 2, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e6ef52f608b3e8f731040cd1 (context)

```text
Art. 19. � 1. Voorlichters beschikken, voor wat betreft producten voor niet-professioneel gebruik, over een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik " of " Distributie/Voorlichting ".
� 2. Distributeurs van producten voor niet-professioneel gebruik hebben voldoende voorlichters in dienst die op het tijdstip van verkoop beschikbaar zijn om klanten voldoende informatie te verschaffen over het gebruik van producten voor niet-professioneel gebruik, de risico's voor de menselijke gezondheid en het milieu alsmede de veiligheidsinstructies voor de omgang met die risico's.
De minister kan nader bepalen op welke wijze aan deze bepaling wordt voldaan.
Afdeling 3. - Professioneel gebruik
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-2385c5aab363991831f34174 (cited)

```text
Art. 20. � 1. Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers.
� 2. Onverminderd de bepalingen van het koninklijk besluit van 3 mei 1999 betreffende de bescherming van jongeren op het werk en van het koninklijk besluit van 21 september 2004 betreffende de bescherming van stagiairs wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004.
� 3. Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-86d12103bc62f336a7f13c58 (context)

```text
Art. 21.� 1. Houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
[1 De houder van de fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie " Assistent professioneel gebruik " overhandigd. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen.]1
� 2. Onverminderd paragraaf 1 is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie " Assistent professioneel gebruik " uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " die zelf het te behandelen perceel of teelt beheert.
� 3. Maximaal tien houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
----------
(1)<KB 2019-02-27/20, art. 7, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-138507b0152a03c63b2b6479 (cited)

```text
Art. 22.In afwijking van artikel 20, � 3, beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie " Specifiek professioneel gebruik ", over een fytolicentie " Specifiek professioneel gebruik ".
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-63d3d9deb5bcfcc82236f4f1 (context)

```text
Art. 23. Niet-erkende producten bestemd voor een proef of experiment voor onderzoek- of ontwikkelingsdoeleinden waarbij het middel in het milieu wordt gebracht worden uitsluitend gebruikt door houders van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ", tenzij anders bepaald door de minister.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-33796a5c7216dbf0f80d8240 (context)

```text
19� binnenwateren : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
20� overgangswater : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen be�nvloed wordt;
21� kustwateren : de oppervlaktewateren, gelegen aan de landzijde van een lijn waarvan elk punt zich op een afstand bevindt van ��n zeemijl zeewaarts van het dichtstbijzijnde punt van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
22� rivier : een binnenwaterlichaam dat grotendeels bovengronds stroomt, maar dat voor een deel van zijn traject ondergronds kan stromen;
23� tuinbouwsector : groente-, fruit-, en sierteeltsector;
[2 24� aan keuring onderworpen spuittoestel: apparatuur voor de toepassing van producten die aan keuring onderworpen wordt zoals bepaald door het koninklijk besluit van 13 maart 2011 betreffende de verplichte keuring van spuittoestellen en tot wijziging van het koninklijk besluit van 10 november 2005 betreffende retributies bepaald bij artikel 5 van de wet van 9 december 2004 houdende de financiering van het Federaal Agentschap voor de Veiligheid van de Voedselketen]2.
----------
(1)<KB 2019-02-27/20, art. 2, 002; Inwerkingtreding : 15-04-2019>
(2)<KB 2025-06-03/03, art. 2, 003; Inwerkingtreding : 01-01-2026>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-b600c202122cca67e32fc22a (cited)

```text
Art. 3. Dit besluit is van toepassing onverminderd de bepalingen van het algemeen reglement voor de arbeidsbescherming en de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.
HOOFDSTUK 2. - Specifieke praktijken en toepassingen
Afdeling 1. - Spuiten vanuit de lucht
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-c7e818cb971c65570caa385e (context)

```text
Art. 4. Spuiten vanuit de lucht is verboden. De minister kan afwijkingen op dit verbod toestaan mits wordt voldaan aan de in bijlage 1 bepaalde voorwaarden.
Afdeling 2. - Specifieke maatregelen ter bescherming van het aquatische milieu en het drinkwater
```

## lk-1ec33937-3aae-4fac-9572-6c731d53ea80

- inputSha256: `fbb1cff42c67f19a384c444fd5938c38fc8031c6ce6eb45ce89d5b006a09f138`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1ec33937-3aae-4fac-9572-6c731d53ea80",
 "kind": "obligation",
 "title": "VLAREM II art. 6.12.7 and annex 6.12: the executor of the works makes procedures and instructions available to its own staff and third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing; they contain at least the relevant elements of annex 6.12 (regular clearing of rubble, wetting, enclosing the dust source, extra care in dry or windy weather, rules for grabs, wheel loaders and trucks, dust hoods, extraction and water for tools)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-70c0024b3babbd976ae52dc5",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8c3bc4961222336ccb1fb5e0",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-8c3bc4961222336ccb1fb5e0",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).\n2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.\n3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.\n4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° Laden en lossen van vrachtwagens :\na) het overladen van de laadbak wordt vermeden;\nb) de belading kan gebeuren onder continue verneveling."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat."
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-030fe5f1abc5bcd896afc365",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7994c675b60f28b2be8bcd8a",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-851406d9466061975007eb50",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;"
  },
  {
   "id": "e13",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-ba0b0de9b2f5ff9755e3678c",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."
  }
 ],
 "actor": {
  "text": "The executor of the works.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Make procedures and instructions available to its own staff and to third parties' staff for transporting, loading and unloading dusty materials and for demolition, crushing, sandblasting, polishing, grinding, drilling, milling and sawing.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Chapter 6.12 applies to all outdoor building, demolition and infrastructure works carried out by a contractor (art. 6.12.1).",
   "evidenceIds": [
    "e13"
   ]
  },
  {
   "text": "The procedures and instructions contain at least the relevant elements of annex 6.12, which lists elements 'to be considered' when drawing them up.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "General elements of the annex: clear rubble regularly and prefer low-dust methods; wet worked parts with a fire hose or mist cannon; enclose the dust source; work with extra care in dry or windy weather.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Loading elements of the annex: close a grab's shells when hoisting, slewing and lowering and open it as low as possible above a heap (< 1-2 m); do not overload a wheel loader's bucket, unload it as low as possible and at most 1 m above the heap; avoid overloading a truck's body, possibly load under continuous misting.",
   "evidenceIds": [
    "e11",
    "e12",
    "e4",
    "e5",
    "e6"
   ]
  },
  {
   "text": "Tool elements of the annex: dust hood and extraction on grinding discs, sawing with water supply, breakers with dust extraction for demolition.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Applies to the executor from 1 January 2017.",
   "evidenceIds": [
    "e10"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Wheel loaders unload at most 1 metre above the storage heap.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "limitations": [
  "Annex 6.12 elements are to be 'considered'; which are 'relevant' for a given site is the executor's judgement. The form (written, language, how they are made available) is not prescribed in these passages. The annex holds more detail than is quoted here (other rules for grabs and wheel loaders, grinding and milling, drilling, polishing, wetting during demolition).",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-5216def3cde0038e31859ab6 (context)

```text
ART 6.12.6. (vanaf 2016-09-05)
Op bouwwerven rijden voertuigen niet sneller dan 20 kilometer per uur, zodat het opwaaien van stof wordt beperkt. Bij wegwerkzaamheden rijden voertuigen met een brutogewicht van 3500 kg of meer niet sneller dan 30 kilometer per uur en voertuigen met een brutogewicht van minder dan 3500 kg niet sneller dan 40 kilometer per uur, zodat het opwaaien van stof wordt beperkt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (cited)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (context)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-f31bf73fdc503018778accd1 (context)

```text
| | afstand (m) tot
| jaarlijkse doorzet | 10-6 | 10-7
verdeelzuil | 50 m³ | 0 | 8
250 m³ | 5 | 12
750 m³ | 10 | 17
1000 m³ | 11 | 18
2500 m³ | 15 | 20
4° risicoafstanden individuele onderdelen alleen toe te passen als de opslaghouder verder dan 15 m van de tankwagen en het vulpunt is gesitueerd:
a) Vulpunt en opstelplaats tankwagen
| | Afstand (m)
| | Met periodiek geteste terugslagklep | Zonder periodiek geteste terugslagklep
| jaarlijkse doorzet | 10-6 | 10-7 | 10-6 | 10-7
vulpunt en opstelplaats tankwagen | 50 m³ | 4 | 23 | 4 | 24
250 m³ | 20 | 42 | 20 | 48
750 m³ | 25 | 46 | 28 | 54
1000 m³ | 32 | 47 | 36 | 56
2500 m³ | 42 | 50 | 48 | 58
b) opslagzone
| | afstand (m) tot
| Inhoud tank | 10-6 | 10-7
```

### flemish-vlarem-ii-1995 p-8c3bc4961222336ccb1fb5e0 (cited)

```text
Bovengrondse lpg-houder | 3 m³ | 19 | 50
5 m³ | 19 | 56
10 m³ | 23 | 85
20 m³ | 31 | 118
40 m³ | 48 | 176
Ondergrondse lpg-houder | 3 m³ | 6 | 34
5 m³ | 6 | 40
10 m³ | 7 | 50
20 m³ | 11 | 63
40 m³ | 13 | 101
BIJLAGE 5.17.13. (vanaf 2016-09-05)
...
BIJLAGE 6.12 (vanaf 2016-09-05)
In overweging te nemen elementen bij het opstellen van procedures en instructies voor de reductie van stofemissies tijdens bouw-, sloop- en infrastructuurwerken die plaats vinden in open lucht en die worden uitgevoerd door een aannemer
Algemeen
1° Puin, afkomstig van het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, wordt regelmatig opgeruimd. De voorkeur wordt gegeven aan werkmethodes waarbij het produceren, het vrijkomen en het verspreiden van stof wordt beperkt (stofafzuiging, water ...).
2° Bewerkte delen (voor het breken, zandstralen, polijsten, slijpen, boren, frezen, zagen, slopen ...) worden bevochtigd met een brandslang of met een nevelkanon.
3° De bron van de stofvorming wordt afgesloten om de verspreiding van stof te beperken.
4° Tijdens droog weer of bij wind die tot visueel waarneembare stofverspreiding aanleiding geeft, worden handelingen extra omzichtig uitgevoerd om het opwaaien van stof te vermijden.
Maatregelen ter beperking van stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen
```

### flemish-vlarem-ii-1995 p-851406d9466061975007eb50 (context)

```text
1° Grijpers :
a) hijsen, zwenken en vieren :
1. grijpers die bovenaan geopend zijn, worden niet overladen zodat morsen vermeden wordt;
2. de schalen van de grijper worden gesloten bij het hijsen, zwenken en vieren;
3. bij het zwenken worden bruuske bewegingen vermeden zodat stofverspreiding wordt beperken;
b) openen :
1. de grijper wordt traag geopend;
2. boven een storthoop wordt de grijper zo laag mogelijk (< 1-2m) geopend;
3. bij een storttrechter (hopper) wordt de grijper pas geopend als hij tot onder de bovenwand van de storttrechter is gezakt;
4. na het ontladen wordt de grijper voldoende lang in de recipiënt gelaten om een stofarme ontlading te garanderen.
2° Wielladers :
a) de laadschep wordt niet overladen; er wordt niet boven de zijwanden geladen;
b) bruuske bewegingen met geladen wielladers worden vermeden;
c) geladen wielladers rijden met een aangepaste snelheid;
d) wielladers worden zo laag mogelijk en op maximaal 1 meter boven de opslaghoop gelost;
e) wielladers worden tijdig gereinigd zodat het stof verwijderd is.
3° Laden en lossen van vrachtwagens :
a) het overladen van de laadbak wordt vermeden;
b) de belading kan gebeuren onder continue verneveling.
Maatregelen ter beperking van stofverspreiding bij sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen
```

### flemish-vlarem-ii-1995 p-030fe5f1abc5bcd896afc365 (context)

```text
1° Slijpen en frezen :
a) de slijpschijf wordt voorzien van een stofkap en stofafzuiging. De stofkap wordt zo aangebracht dat de zuigmond van de afzuigapparatuur dicht aansluit bij de slijpschijf;
b) de opening tussen de afzuiging en de zaagsnede wordt klein gehouden zodat het stof optimaal wordt afgezogen;
c) de afzuiging wordt voorzien van een stoffilter;
d) de slijpschijf wordt gekoeld met water, waardoor de ontwikkeling van stof wordt beperkt;
e) er wordt gewerkt in dezelfde richting als de draairichting van de schijf, zodat het stof niet via de gefreesde of geslepen sleuf naar buiten wordt gedreven;
f) door de te slijpen of te frezen delen te bevochtigen wordt de stofontwikkeling tijdens de werken beperkt indien het materiaal dit toelaat.
2° Boren :
a) boorwerken worden uitgevoerd met gereedschappen die voorzien zijn van een stofafzuiging;
b) door de te boren delen te bevochtigen wordt de stofontwikkeling tijdens de boorwerken beperkt indien het materiaal dit toelaat.
3° Zagen :
stofproductie wordt beperkt door de materialen te zagen onder toevoer van water, waardoor het gevormde stof neerslaat.
4° Polijsten :
bij het instrooien van de slijtlaag worden voorgemengde zand-cementmengsels toegepast. Zo wordt vermeden dat die mengsels op de werf aangemaakt moeten worden.
5° Sloopwerken :
a) de sloopwerken worden uitgevoerd met een breekhamer die voorzien is van een stofafzuiging;
b) door de te slopen delen te bevochtigen wordt de stofontwikkeling tijdens de sloopwerken beperkt.
```

### flemish-vlarem-ii-1995 p-70e86f6c159526a5ea369499 (context)

```text
ART. 2.2.0.1. (vanaf 2017-02-27)
De milieukwaliteitsnormen voor geluid en beleidstaken ter zake worden vastgesteld in uitvoering van de wet van 18 juli 1973 op de geluidshinder.
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (context)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

## lk-1f0fa8a6-5424-40f0-92be-75198743443d

- inputSha256: `8a1a521c97648abb5047aac7b6cd01eb97d43602cae258b5ceefd5c297b1a030`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1f0fa8a6-5424-40f0-92be-75198743443d",
 "kind": "obligation",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 24 (Justel text updated to 1 July 2025): professional users keep registers for the products as provided by Regulation (EC) No 1107/2009, can give the identity and residence of the person for whose account a product was used, keep these registers and data in an orderly way for the period that Regulation sets and show them on request of the inspecting official; each use of a product reserved to the 'Specific professional use' licence is recorded by that licence holder in a separate register",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-112e958d123bfbf6fdbf20b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Professionele gebruikers houden voor producten registers bij zoals voorzien door de verordening."
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-112e958d123bfbf6fdbf20b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Professionele gebruikers zijn in staat de identiteit en de woonplaats op te geven van de persoon voor rekening van wie een product werd gebruikt."
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-112e958d123bfbf6fdbf20b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Professionele gebruikers bewaren deze registers en gegevens zoals bedoeld in de paragrafen 1, 2 en 3, op ordentelijke wijze gedurende een termijn zoals bepaald in de verordening. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit worden deze gegevens voorgelegd."
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-112e958d123bfbf6fdbf20b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt door de houder van de fytolicentie \" Specifiek professioneel gebruik \" bijgehouden in een afzonderlijk register, bevattend de gegevens vermeld in de paragrafen 1 en 2."
  }
 ],
 "actor": {
  "text": "Professional users of products (plant protection products and adjuvants) in their professional activity; for § 3, the holder of the 'Specifiek professioneel gebruik' licence.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Keep registers for the products as provided by the Regulation (§ 1); be able to give the identity and residence of the person for whose account a product was used (§ 2); keep the registers and data of §§ 1 to 3 in an orderly way for the period set by the Regulation and show them on request of the official responsible for enforcing the decree (§ 4).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Each use of a product for professional use whose authorisation reserves its use to holders of a 'Specifiek professioneel gebruik' licence is recorded by that licence holder in a separate register containing the data of §§ 1 and 2 (§ 3).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Retention: for the period set by the Regulation; the decree itself gives no number.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "The content of the registers and the retention period are set by Regulation (EC) No 1107/2009 (art. 67), which is not read here; they stay unknown in this record. Regional rules on use may add registers: the Brussels ordinance of 20 June 2013 is recorded in lk-b732cdf1-5d71-4ab1-ad75-2731b24f7e0f; Flemish and Walloon rules were not read.",
  "Not triggered: a company that does not use plant protection products or adjuvants in its professional activity has no register under art. 24; § 3 applies only to uses of products reserved to the 'Specifiek professioneel gebruik' licence.",
  "For Flie: a work order on which a product was applied could hold the product, the date and the customer as the company's own record; whether that record meets the Regulation was not verified, and Flie never claims it does.",
  "LR5 improvement 2026-12-11: split from the compound record lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b, which two independent reviews found joined three independently amendable obligations (storage, arts. 27 to 29; registers, art. 24; calibration, art. 25). This record states the registers of art. 24, including § 3, which the original left out; the original keeps its text, evidence and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the register duty of art. 24, which the original combined with storage and calibration."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-63d3d9deb5bcfcc82236f4f1 (context)

```text
Art. 23. Niet-erkende producten bestemd voor een proef of experiment voor onderzoek- of ontwikkelingsdoeleinden waarbij het middel in het milieu wordt gebracht worden uitsluitend gebruikt door houders van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ", tenzij anders bepaald door de minister.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-112e958d123bfbf6fdbf20b0 (cited)

```text
Art. 24.� 1. Professionele gebruikers houden voor producten registers bij zoals voorzien door de verordening.
� 2. Professionele gebruikers zijn in staat de identiteit en de woonplaats op te geven van de persoon voor rekening van wie een product werd gebruikt.
� 3. Elk gebruik van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie Specifiek professioneel gebruik wordt door de houder van de fytolicentie " Specifiek professioneel gebruik " bijgehouden in een afzonderlijk register, bevattend de gegevens vermeld in de paragrafen 1 en 2.
� 4. Professionele gebruikers bewaren deze registers en gegevens zoals bedoeld in de paragrafen 1, 2 en 3, op ordentelijke wijze gedurende een termijn zoals bepaald in de verordening. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit worden deze gegevens voorgelegd.
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-1dac543f03a668e62a3d844b (context)

```text
Art. 25. Professionele gebruikers voeren regelmatig kalibraties en technische controles uit aan de apparatuur voor de toepassing van producten.
HOOFDSTUK 4. - Opslag van producten
Afdeling 1. - Opslag van producten voor niet-professioneel gebruik
```

## lk-3a3c004a-b05d-4661-81bb-0c73395f029a

- inputSha256: `8269a9a126e1224372975a7a5dcc31af87bb7cc34b8186a93674b039e6592da3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3a3c004a-b05d-4661-81bb-0c73395f029a",
 "kind": "deadline",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 34 §§ 2 and 7 (Justel text updated to 1 July 2025): the holder of a phytolicence reports to the FPS Public Health within twenty calendar days any change of the data of the application (identity, age, residence, where applicable the company for which the holder works and the profession)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e17c5e617a4b56cb2cc30fa5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De houder van een fytolicentie deelt elke wijziging van de in paragraaf 2 bedoelde gegevens binnen twintig kalenderdagen aan de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu mee;"
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e17c5e617a4b56cb2cc30fa5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de benaming en adres van de onderneming waarvoor de aanvrager de bedrijvigheid uitoefent waarvoor hij een fytolicentie vraagt of voornemens is deze bedrijvigheid uit te oefenen, in voorkomend geval;"
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e17c5e617a4b56cb2cc30fa5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de identiteit, leeftijd en woonplaats van de aanvrager;"
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e17c5e617a4b56cb2cc30fa5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het beroep van de aanvrager, in voorkomend geval."
  }
 ],
 "actor": {
  "text": "The holder of a phytolicence.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Report every change of the data referred to in art. 34 § 2 to the FPS Public Health within twenty calendar days.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The data of art. 34 § 2: identity, age and residence; where applicable the name and address of the company for which the holder carries out or intends to carry out the activity; where applicable the profession.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Within twenty calendar days; the text does not say from when the period runs (the change itself is the natural reading, not stated).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Twenty calendar days.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "Consequence: under art. 39 § 2 the delegated official may withdraw the licence or give a warning where there are indications that art. 34 § 7 is not complied with; see lk-431c47ac-671b-4d0b-ae3c-94c8781f690e.",
  "Not triggered: a change of data not listed in art. 34 § 2 (for example a new site) does not need to be reported under § 7. A worker who changes employer changes the company data where it was given.",
  "For Flie: when a worker with a recorded phytolicence leaves or joins the company, an office note could remind the company that the holder reports the change; Flie reports nothing to the FPS.",
  "LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states the duty to report changes within twenty calendar days (art. 34 § 7); the original keeps its text, evidence and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the duty to report changes, which the original stored as timing of the application duty."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-8500c178114b0084da7cbfeb (context)

```text
Art. 33.[1 De basisopleiding betreffende de fytolicentie "Distributie/Voorlichting producten voor niet-professioneel gebruik", "Assistent professioneel gebruik", "Professioneel gebruik", of "Distributie/Voorlichting" duurt respectievelijk minimaal zestien, zestien, zestig en honderdtwintig uur en omvat minstens de onderwerpen in bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.]1
----------
(1)<KB 2019-02-27/20, art. 12, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e17c5e617a4b56cb2cc30fa5 (cited)

```text
Art. 34.� 1. Een aanvraag tot een toekenning of een vernieuwing van een fytolicentie wordt gericht aan de Federale overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu.
� 2. Een aanvraag tot een toekenning of vernieuwing van een fytolicentie bevat minstens :
1� de identiteit, leeftijd en woonplaats van de aanvrager;
2� de benaming en adres van de onderneming waarvoor de aanvrager de bedrijvigheid uitoefent waarvoor hij een fytolicentie vraagt of voornemens is deze bedrijvigheid uit te oefenen, in voorkomend geval;
3� [1 ...]1
4� het beroep van de aanvrager, in voorkomend geval.
� 3. Onverminderd paragraaf 2 bevat een aanvraag tot een toekenning van een fytolicentie het bewijs dat de aanvrager voldoet aan de voorwaarden bepaald bij de artikels 31 of 32, naargelang de fytolicentie die wordt aangevraagd.
� 4. Onverminderd paragraaf 2 bevat een aanvraag tot een vernieuwing van een fytolicentie het bewijs dat de houder van de fytolicentie heeft deelgenomen aan de in artikel 38 bedoelde aanvullende opleiding.
� 5. Een aanvraag tot vernieuwing van een fytolicentie wordt tijdig ingediend bij de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu, te weten uiterlijk 30 kalenderdagen voor de einddatum van de geldigheidsduur van de fytolicentie.
� 6. [1 ...]1
� 7. De houder van een fytolicentie deelt elke wijziging van de in paragraaf 2 bedoelde gegevens binnen twintig kalenderdagen aan de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu mee;
[1 ...]1
----------
(1)<KB 2019-02-27/20, art. 13, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-01938f4f90145db42b517a21 (context)

```text
Art. 35. De door de minister gemachtigde ambtenaar onderzoekt de aanvraag tot toekenning of tot vernieuwing van een fytolicentie zoals bedoeld in artikel 34. De daartoe gemachtigde ambtenaar kan zich laten bijstaan door ambtenaren van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu en van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, daartoe door hun respectievelijke ministers aangewezen.
```

## lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8

- inputSha256: `94ed81688471247a0e8da9ef955ee92cfc5083ab7a9a5ac9f08e129f299c6cfb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8",
 "kind": "obligation",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 21 (Justel text updated to 1 July 2025): a holder of the 'Assistant professional use' (P1) licence uses products for professional use only under the authority of a P2 or P3 holder, who records that relationship in a dated declaration signed by both (model in annex 2, or another document), the original going to the P1 holder and each party able to show it on request; at most ten P1 holders work under the same P2 or P3 holder; in agriculture and horticulture the P2 or P3 holder must himself manage the parcel or crop treated",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-86d12103bc62f336a7f13c58",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Houders van een fytolicentie \" Assistent professioneel gebruik \" gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-86d12103bc62f336a7f13c58",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie"
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-86d12103bc62f336a7f13c58",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen."
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-86d12103bc62f336a7f13c58",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Maximaal tien houders van een fytolicentie \" Assistent professioneel gebruik \" gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."
  },
  {
   "id": "e5",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-86d12103bc62f336a7f13c58",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie \" Assistent professioneel gebruik \" uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \" die zelf het te behandelen perceel of teelt beheert."
  }
 ],
 "actor": {
  "text": "The holder of a P1 licence ('Assistent professioneel gebruik') and the P2 ('Professioneel gebruik') or P3 ('Distributie/Voorlichting') holder under whose authority he works; the declaration duty lies with the P2 or P3 holder.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "The P1 holder uses products for professional use only under the authority of a P2 or P3 holder (§ 1, first paragraph); the P2 or P3 holder draws up a declaration in duplicate on the model of annex 2, or records the authority relationship in another document of choice, dated and signed by both parties, and hands the original to the P1 holder; each party must be able to show it on request of the inspecting official (§ 1, second paragraph).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "At most ten P1 holders use products for professional use under the authority of the same P2 or P3 holder (§ 3).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Only in the agriculture and horticulture sector: P1 use is allowed only under the authority of a P2 or P3 holder who himself manages the parcel or crop to be treated (§ 2).",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At most ten P1 holders per P2 or P3 holder.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "Annex 2 (the model declaration) was not analysed. Art. 21 does not say whether the P2 or P3 holder must be present when the P1 holder uses the products.",
  "Not triggered: a worker who holds a P2 or P3 licence himself needs no authority declaration; § 2 does not apply to work outside agriculture and horticulture, such as weed control on paving for a construction company, which remains under § 1 and § 3.",
  "For Flie: a company could record under whose authority each P1 holder works, the date of the signed declaration and a count of P1 holders per P2 or P3 holder as its own data; Flie does not decide whether the relationship is valid.",
  "LR5 improvement 2026-12-11: split from the compound record lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, which two independent reviews found joined duties of different actors (the professional user's licence duty, the P2 or P3 holder's authority relationship with P1 holders, and the seller's sales restriction). This record states the P1 authority relationship (art. 21, including § 2, which the original left out); the original keeps its text, evidence and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the P1 authority relationship of art. 21, which the original stored as a condition of the licence duty."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-2385c5aab363991831f34174 (context)

```text
Art. 20. � 1. Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers.
� 2. Onverminderd de bepalingen van het koninklijk besluit van 3 mei 1999 betreffende de bescherming van jongeren op het werk en van het koninklijk besluit van 21 september 2004 betreffende de bescherming van stagiairs wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004.
� 3. Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-86d12103bc62f336a7f13c58 (cited)

```text
Art. 21.� 1. Houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
[1 De houder van de fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie " Assistent professioneel gebruik " overhandigd. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen.]1
� 2. Onverminderd paragraaf 1 is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie " Assistent professioneel gebruik " uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " die zelf het te behandelen perceel of teelt beheert.
� 3. Maximaal tien houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
----------
(1)<KB 2019-02-27/20, art. 7, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-138507b0152a03c63b2b6479 (context)

```text
Art. 22.In afwijking van artikel 20, � 3, beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie " Specifiek professioneel gebruik ", over een fytolicentie " Specifiek professioneel gebruik ".
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

## lk-415d1600-f492-4df2-b5a2-ba776e5d3c64

- inputSha256: `f509c863e5a0262724c3ce4f6b656eb42364737c6eff2f5f1032d73c1d01336d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-415d1600-f492-4df2-b5a2-ba776e5d3c64",
 "kind": "threshold",
 "title": "Mijn VerbouwPremie outer wall insulation certificate MVP-03-010326, facade parts (official form, not law): outer wall insulation needs an Rd value of at least 3 m²K/W on the outside and 2 m²K/W on the inside, not counting existing or finishing layers; inside insulation is placed either by a contractor with a certificate of competence (number starting with BIM) or under an accompanying architect, who then also fills in and signs the certificate; the contractor declares that invoices cover only directly or indirectly heated spaces and not common walls of semi-detached or terraced buildings",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden"
  },
  {
   "id": "e2",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een"
  },
  {
   "id": "e3",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-9222545c952f7227151e35b2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bestaande isolatielaag of van de afwerkingslaag telt niet mee."
  },
  {
   "id": "e4",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-e9e5e2becee7b8e4c9a432c6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij plaatsing van de isolatie aan de binnenkant van de"
  },
  {
   "id": "e5",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-e9e5e2becee7b8e4c9a432c6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "buitenmuur, vult ook de begeleidende architect dit attest in."
  },
  {
   "id": "e6",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in."
  },
  {
   "id": "e7",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het nummer begint met BIM, gevolgd door een aantal cijfers."
  },
  {
   "id": "e8",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-5a8c7078833d5d8bc1947762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in."
  },
  {
   "id": "e9",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande"
  },
  {
   "id": "e10",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten"
  },
  {
   "id": "e11",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;"
  },
  {
   "id": "e12",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-263017744f54f92e05f93cdc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Rd-waarde (m²K/W) , , , ,\naantal isolatielagen\ntotale dikte (cm) cm cm cm cm\ngeïsoleerde m² m² m² m² m²"
  },
  {
   "id": "e13",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W."
  },
  {
   "id": "e14",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel\nDe Rd-waarde (open definitie) bedraagt minstens 2 m² K/W."
  },
  {
   "id": "e15",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010"
  },
  {
   "id": "e16",
   "sourceId": "mvp-guidance-outer-wall",
   "sourceSha256": "e90eae52b2629fc49e89cd90920e5a11267507383b18c9f6f72ecbcae8c0143c",
   "passageId": "p-1f320fce421604eae23ac2fc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."
  },
  {
   "id": "e17",
   "sourceId": "mvp-contractor-certificate-outer-wall-insulation",
   "sourceSha256": "3c86dcec1a3f8a97e605365581917d647936af54b19521a885425ad700fa902b",
   "passageId": "p-c1bb121e812a192479522f44",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-51982e1c55cac822aa1c2207",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid."
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "8° de plaatsing van binnenmuurisolatie."
  }
 ],
 "actor": {
  "text": "The contractor who insulated the outer wall and, where insulation on the inside of the outer wall was placed under the accompaniment of an architect, that accompanying architect.",
  "evidenceIds": [
   "e4",
   "e5",
   "e8",
   "e9",
   "e16"
  ]
 },
 "action": {
  "text": "Records per layer the Rd value, number of layers, thickness and insulated m²; gives either a certificate-of-competence number starting with BIM (the insulation was placed by a certified contractor) or the details of the architect who accompanied the works; where an architect accompanied inside insulation, the architect also signs the certificate.",
  "evidenceIds": [
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e12",
   "e16"
  ]
 },
 "conditions": [
  {
   "text": "Insulation on the inside of the outer wall: Rd at least 2 m²K/W; on the outside: Rd at least 3 m²K/W.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "According to the category page, insulation on the inside of the outer wall is placed either by a contractor holding a certificate of competence (or aspirant) as in art. 8.5.1, § 1, 8° of the Energy Decision (Energiebesluit, the Flemish Government decree of 19 November 2010), or by a contractor accompanied by an architect registered with the Order of Architects, whose certificate is then added; this is the case split behind the form's BIM number and architect fields.",
   "evidenceIds": [
    "e15",
    "e16"
   ]
  },
  {
   "text": "Under art. 8.5.1, § 2 of the Energy Decision (law), certificates issued under the criteria of Directive (EU) 2018/2001 by a body authorised by another region or another EU member state are equivalent to the Flemish certificate of competence, whose category 8° is the placing of inside wall insulation (§ 1); the form's field describes only the BIM-prefixed number, and how such an equivalent certificate is entered on the form is not stated.",
   "evidenceIds": [
    "e18",
    "e19"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The Rd value of an existing insulation layer or finishing layer does not count.",
   "evidenceIds": [
    "e3",
    "e11"
   ]
  },
  {
   "text": "The insulation invoices do not relate to common walls of semi-detached and terraced buildings.",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "The insulation invoices relate only to insulation of directly or indirectly heated spaces (contractor declaration).",
   "evidenceIds": [
    "e17"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Rd at least 2 m²K/W (inside) and 3 m²K/W (outside); form and category page agree.",
   "evidenceIds": [
    "e2",
    "e13",
    "e14"
   ]
  }
 ],
 "limitations": [
  "Source: Mijn VerbouwPremie form MVP-03-010326 ('Attest van de aannemer over buitenmuurisolatie'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.",
  "Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-outer-wall (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It states the same Rd values.",
  "The form section on page 3 ('Buitenmuurisolatie langs de binnenkant van de buitengevel') repeats the same two Rd values. Which of the BIM certificate and the architect's details applies is given by the category page (inside insulation: a certificate of competence under art. 8.5.1, § 1, 8° of the Energy Decision, or an accompanying architect); the form's own sentence that 'also the accompanying architect' fills in the certificate for inside insulation is read with that alternative, so the architect signs only where an architect accompanied the works. Reading, not stated: the BIM number is that certificate of competence. Art. 8.5.1, §§ 1 and 2 of the Energy Decision (Energiebesluit, the Flemish Government decree of 19 November 2010; not the Energy Decree of 8 May 2009) was read in its archived version from 8 January 2026; the certificate is introduced there on a voluntary basis. The PDF extraction renders 'ti' as 'K' in several words ('isolaKefacturen'); quotes keep the extracted text.",
  "The form's purpose line ('Waarvoor dient dit attest?') says the certificate is attached to an application 'voor kelder- of vloerisolatie' (basement or floor insulation), apparently a drafting error on this outer-wall form; the scope here is taken from the form title and its sections.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: title, actor and action corrected so the accompanying architect signs only in the architect alternative, not for all inside insulation; the 'directly or indirectly heated spaces' declaration added with its quote; Energy Decision art. 8.5.1 § 2 equivalence of certificates from another region or member state added; the purpose-line drafting error recorded."
 ]
}
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (context)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (cited)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-outer-wall-insulation p-263017744f54f92e05f93cdc (context)

```text
merk isolatie
type isolatie
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Attest van de aannemer over buitenmuurisolatie - pagina 2 van 4
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de binnenkant van de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. Bij isolatie aan de binnenkant van de buitenmuur is de Rd-
waarde minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een bestaande isolatielaag of
van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
merk isolatie
type isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-5a8c7078833d5d8bc1947762 (cited)

```text
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Gegevens aannemer of architect
De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.
Het nummer begint met BIM, gevolgd door een aantal cijfers.
BIM
De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.
naam
stamnummer
ondernemingsnummer
Ondertekening door de aannemer
Ik verklaar:
o dat de gebruikte materialen, plaatsingstechnieken en plaatsers volledig voldoen aan de STS (zie arKkel 1, 1°,
van het koninklijk besluit van 1 februari 2018 betreﬀende de statuten en de procedure voor de vaststelling
van de Technische SpeciﬁcaKe);
o dat ik isolaKe heb geplaatst op het hierboven opgegeven uitvoeringsadres;
o dat de geplaatste isolaKe voldoet aan de normen en eisen vermeld op
```

### mvp-contractor-certificate-outer-wall-insulation p-c1bb121e812a192479522f44 (context)

```text
www.vlaanderen.be/mijnverbouwpremie;
Attest van de aannemer over buitenmuurisolatie - pagina 3 van 4
o dat de lambdawaarden voor de berekening van de Rd-waarde zijn bepaald volgens de richtlijnen van ETA
(Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring
van PrestaKe) van het product;
o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;
o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;
o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten
bebouwing.
datum dag maand jaar
handtekening
Ondertekening door de begeleidende architect
Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande
uitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen
en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.
datum dag maand jaar
handtekening
Attest van de aannemer over buitenmuurisolatie - pagina 4 van 4
```

### mvp-guidance-outer-wall p-1c2c820fd42a39a1fa200122 (context)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie buitenmuur. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
U kunt een premie aanvragen voor het isoleren van een ruimte die verwarmd wordt of voor een ruimte die hieraan grenst ( beschermd volume (open definitie) ).
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de buitenmuur, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende buitenmuurisolatie (zie technische voorwaarden). De eindfactuur van de geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Voorwaarden na-isolatie van de spouwmuur
De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K.
De lambdawaarden (open definitie) die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm.
De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking.
De afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen telt alleen mee in combinatie met het aanbrengen van buitenmuurisolatie langs de binnen- of buitenkant van de buitengevel.
De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing.
Waarschuwing - Na-isolatie van spouwmuren.
Deze waarschuwing heeft betrekking op het na-isoleren van bestaande spouwmuren, ongeacht het toegepaste isolatiemateriaal. Om deze risico’s zoveel mogelijk uit te sluiten en de toepassing van correcte uitvoering te voorzien is er een technische specificatie de STS 71-1 “Na-isolatie van spouwmuren door in-situ vullen van de luchtspouw met een nominale breedte van ten minste 50 mm”
Indien er ondanks de zorgvuldige richtlijnen, omschreven in de STS 71-1, onverhoopt toch schade optreedt, kunt u hiervoor het best contact opnemen met de uitvoerende aannemer.
Wanneer de schade van een dusdanige aard is, is het vaak mogelijk om het isolatiemateriaal terug uit de gevel te laten zuigen door een gespecialiseerde firma.
```

### mvp-guidance-outer-wall p-1f320fce421604eae23ac2fc (cited)

```text
Specifiek voor het na-isoleren van bestaande spouwmuren met minerale wol heeft het BCCA/Buildwise de afgelopen periode (2024-2025) aanvullende onderzoeken uitgevoerd. Waar nodig is de STS-71-1 aangescherpt. De herziene versie van de STS 71-1 is voorgelegd aan de FOD (publicatie oktober 2025). Voortaan zal rekening gehouden worden met de gewijzigde voorwaarden en de aangescherpte toelatingseisen waaraan het isolatieproduct moet voldoen. Dit moet ervoor zorgen dat na-isolatie van spouwmuren met minerale wol veilig en correct kan worden uitgevoerd onder de herziene STS 71-1.
Meer informatie over deze waarschuwing, vindt u terug op de website van de BCCA. U kunt er ook vochtproblemen of klachten melden.
Voorwaarden isolatie van de muur langs de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend. Indien de totale muur in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale muuroppervlakte van alle geïsoleerde delen.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 2 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De isolatie moet geplaatst worden door:
een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010
of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag moet minimaal 1.000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### mvp-guidance-outer-wall p-1c5117e576ce8a48dba4beca (context)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartement
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 5.000 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 3.500 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 7,5 euro per m² spouwmuurisolatie, 15 euro per m² buitenmuurisolatie langs de binnenkant en 22,5 euro per m² buitenmuurisoaltie langs de buitenkant. Het aantal m² buitenmuurisolatie dat in aanmerking komt is begrensd op 100m². De premie bedraagt maximum 2.250 euro (afhankelijk van de wijze van isoleren) en niet meer dan 25% van het netto factuurbedrag.
Het totale factuurbedrag van de categorie buitenmuur moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie buitenmuur.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (context)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (context)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

## lk-431c47ac-671b-4d0b-ae3c-94c8781f690e

- inputSha256: `cb6943175d8b9d914c78b2488037fed4650757a895996b7722d47b37aeffa824`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-431c47ac-671b-4d0b-ae3c-94c8781f690e",
 "kind": "reference",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 39 § 2 and 40 (Justel text updated to 1 July 2025): the minister or delegated official may withdraw a phytolicence or give the holder a warning where there are indications that the holder breaches art. 4 or arts. 9 to 31 of the decree or the other listed rules (art. 40 § 1), and the delegated official may do so where the proof of art. 34 §§ 3 or 4 is invalid or art. 34 § 7 is not complied with (art. 39 § 2); the decision is sent by registered letter, a withdrawal takes effect on the sixtieth calendar day after it unless the official annuls it because its reason has gone or, on the holder's reasoned request, extends that period at most until the end of the objection procedure, the holder may object to a withdrawal by registered letter within thirty calendar days, the minister decides on the objection, and the licence may be suspended immediately where public health or the environment requires it",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De minister of de hiertoe gemachtigde ambtenaar kan de fytolicentie intrekken of een waarschuwing geven aan de houder van de fytolicentie wanneer er een aanwijzing bestaat dat de houder minstens"
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "artikel 4 en de artikelen 9 tot en met 31 van dit besluit;"
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-1bb9359e2d99570ebfc866f9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kan de door de minister gemachtigde ambtenaar beslissen de fytolicentie in te trekken of een waarschuwing te geven aan de houder van de fytolicentie."
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De intrekking van de fytolicentie heeft uitwerking de zestigste kalenderdag na het versturen van dit ter post aangetekend schrijven."
  },
  {
   "id": "e5",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "binnen dertig kalenderdagen na het versturen van het in 2"
  },
  {
   "id": "e6",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onderzoekt de zaak neutraal en onafhankelijk binnen zestig kalenderdagen na ontvangst van het bezwaarschrift"
  },
  {
   "id": "e7",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de volksgezondheid of het leefmilieu zulks vereist kan de minister of de door de minister gemachtigde ambtenaar de fytolicentie met onmiddellijke ingang schorsen."
  },
  {
   "id": "e8",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-1bb9359e2d99570ebfc866f9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer er een aanwijzing bestaat dat het bewijs zoals bedoeld in artikel 34, "
  },
  {
   "id": "e9",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is inmiddels gebleken dat de reden van de intrekking is weggevallen, dan kan de door de minister gemachtigde ambtenaar de beslissing tot intrekking annuleren"
  },
  {
   "id": "e10",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De voornoemde ambtenaar kan op gemotiveerd verzoek van de betrokkene de in 2"
  },
  {
   "id": "e11",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bedoelde termijn hoogstens verlengen tot afloop van de in 4"
  },
  {
   "id": "e12",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de betrokkene kan beroep instellen tegen een beslissing tot intrekking van de fytolicentie."
  },
  {
   "id": "e13",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-54236a3c751d516e19213135",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de minister brengt de beslissing bij een ter post aangetekend schrijven ter kennis van de betrokkene."
  }
 ],
 "actor": {
  "text": "The minister or the official delegated by the minister for the grounds of art. 40 § 1; only the delegated official for the grounds of art. 39 § 2 (the authority, not the holder). The minister decides on an objection (art. 40 § 2, 5°).",
  "evidenceIds": [
   "e1",
   "e3",
   "e13"
  ]
 },
 "action": {
  "text": "May withdraw the phytolicence or give the holder a warning where there are indications that the holder does not comply with at least one obligation of the listed provisions, among them art. 4 and arts. 9 to 31 of the decree (art. 40 § 1, minister or delegated official), or that the proof under art. 34 §§ 3 or 4 is invalid or art. 34 § 7 is not complied with (art. 39 § 2, delegated official only).",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "Art. 40 § 1 also lists provisions of the royal decrees of 28 February 1994, 14 January 1992 and 13 March 2011 and art. 55 of Regulation (EC) No 1107/2009; those texts were not read.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The delegated official may annul a withdrawal decision where it has meanwhile appeared that the reason for the withdrawal has gone (art. 40 § 2, 2°).",
   "evidenceIds": [
    "e9"
   ]
  },
  {
   "text": "On the holder's reasoned request, the delegated official may extend the sixty-day period of § 2, 2° at most until the end of the objection procedure of § 2, 4° and 5° (art. 40 § 2, 3°).",
   "evidenceIds": [
    "e10",
    "e11"
   ]
  }
 ],
 "timing": [
  {
   "text": "A withdrawal takes effect on the sixtieth calendar day after the registered letter is sent (art. 40 § 2, 2°), unless it is annulled or the period is extended (see exceptions).",
   "evidenceIds": [
    "e4",
    "e9",
    "e10",
    "e11"
   ]
  },
  {
   "text": "The holder may lodge a reasoned objection against a withdrawal decision (not a warning) by registered letter within thirty calendar days after that letter (§ 2, 3°); the approval committee examines it within sixty calendar days of receipt and advises the minister within thirty calendar days after that (§ 2, 4°); the minister notifies the decision by registered letter (§ 2, 5°).",
   "evidenceIds": [
    "e12",
    "e5",
    "e6",
    "e13"
   ]
  },
  {
   "text": "Where public health or the environment requires it, the licence may be suspended with immediate effect, after which the withdrawal procedure is started (§ 3).",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "Kind 'reference': the schema has no kind for an authority's power; this record describes a possible sanction and its procedure, not a duty of the holder. Art. 39 § 2 applies the rules of art. 40 § 2, 2° to 5°. The extraction garbles the paragraph signs and the word 'Erkenningscomité', so quotes stop before them.",
  "Not triggered: an indication of a breach allows, but does not require, a withdrawal or warning ('kan'); without such an indication art. 40 § 1 gives no ground. Flie never presents a withdrawal or warning as likely or certain.",
  "For Flie: if a company records that a worker's licence was withdrawn or suspended, an office view could show the licence as no longer valid from the date the company enters; Flie does not infer a withdrawal.",
  "LR5 improvement 2026-12-11: split from the compound record lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d, which two independent reviews found joined eligibility, validity and renewal, change reporting and withdrawal, with different triggers and actors. This record states withdrawal, warning and suspension (arts. 39 § 2 and 40 §§ 1 to 3, the procedure added), which the original listed as an exception; the original keeps its text, evidence and history.",
  "LR5 improvement 2026-12-11: after final review, added the annulment of a withdrawal whose reason has gone (art. 40 § 2, 2°) and the extension of the sixty-day period on reasoned request until the end of the objection procedure (§ 2, 3°) as exceptions to the day-sixty effect; limited the art. 39 § 2 power to the delegated official; stated that the objection lies against a withdrawal, not a warning, and that the minister decides on it (§ 2, 5°).",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the authority's withdrawal, warning and suspension power, which the original recorded as an exception to the holder's duties."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-1bb9359e2d99570ebfc866f9 (context)

```text
Art. 39.� 1. Wanneer een gevraagde toekenning of vernieuwing van een fytolicentie niet wordt toegestaan, brengt de door de minister gemachtigde ambtenaar de beslissing van weigering van toekenning of vernieuwing [1 ...]1 ter kennis van de betrokkene.
� 2. [1 Wanneer er een aanwijzing bestaat dat het bewijs zoals bedoeld in artikel 34, �� 3 of 4, ongeldig is of dat de verplichting van artikel 34, � 7, niet wordt nageleefd, kan de door de minister gemachtigde ambtenaar beslissen de fytolicentie in te trekken of een waarschuwing te geven aan de houder van de fytolicentie. Hierbij zijn de regels zoals bepaald in artikel 40, � 2, 2�, 3�, 4� en 5�, van toepassing.]1
� 3. [1 ...]1
� 4. [1 ...]1
----------
(1)<KB 2019-02-27/20, art. 14, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-54236a3c751d516e19213135 (cited)

```text
Art. 40.� 1. [1 De minister of de hiertoe gemachtigde ambtenaar kan de fytolicentie intrekken of een waarschuwing geven aan de houder van de fytolicentie wanneer er een aanwijzing bestaat dat de houder minstens ��n van de voorziene verplichtingen van de volgende artikelen niet naleeft :
1� artikel 4 en de artikelen 9 tot en met 31 van dit besluit;
2� de artikelen 53, 54, 55 en 59 van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
3� de artikelen 5, 6, 7 tot en met 20, en 23 van het koninklijk besluit van 14 januari 1992 houdende reglementering van begassingen;
4� artikel 55 van de verordening;
5� de artikelen 2 en 3 van het koninklijk besluit van 13 maart 2011 betreffende de verplichte keuring van spuittoestellen en tot wijziging van het koninklijk besluit van 10 november 2005 betreffende retributies bepaald bij artikel 5 van de wet van 9 december 2004 houdende de financiering van het Federaal Agentschap voor de Veiligheid van de Voedselketen.]1
� 2. In de in paragraaf 1 bedoelde gevallen, leeft de minister of de hiertoe gemachtigde ambtenaar de volgende regels na :
1� de door de bevoegde controledienst relevante verstrekte informatie wordt ge�valueerd door de door de minister gemachtigde ambtenaar. Deze ambtenaar kan zich bij de evaluatie laten bijstaan door ambtenaren van de bevoegde controledienst en door ambtenaren van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu en de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, daartoe door hun respectievelijke ministers aangewezen;
2� de door de minister gemachtigde ambtenaar brengt een beslissing tot het geven van een waarschuwing of tot intrekking van de fytolicentie bij een ter post aangetekend schrijven ter kennis van de betrokkene.
De intrekking van de fytolicentie heeft uitwerking de zestigste kalenderdag na het versturen van dit ter post aangetekend schrijven.
Is inmiddels gebleken dat de reden van de intrekking is weggevallen, dan kan de door de minister gemachtigde ambtenaar de beslissing tot intrekking annuleren;
3� de betrokkene kan beroep instellen tegen een beslissing tot intrekking van de fytolicentie. Daartoe dient de betrokkene een bezwaarschrift tegen die beslissing in dat deze bij een ter post aangetekend schrijven binnen dertig kalenderdagen na het versturen van het in 2� bedoelde ter post aangetekend schrijven aan de door de minister gemachtigde ambtenaar richt. Het bezwaarschrift is gemotiveerd in feite en rechte en vergezeld van alle nuttige bewijsstukken.
De voornoemde ambtenaar kan op gemotiveerd verzoek van de betrokkene de in 2� bedoelde termijn hoogstens verlengen tot afloop van de in 4� en 5� bedoelde procedure.
Het bezwaarschrift wordt zonder uitstel voor advies meegedeeld aan het Erkenningscomit�;
4� [1 het Erkenningscomit� onderzoekt de zaak neutraal en onafhankelijk binnen zestig kalenderdagen na ontvangst van het bezwaarschrift, op dag en uur door haar voorzitter vastgesteld. Binnen dertig kalenderdagen daarop volgend deelt het Erkenningscomit� haar advies mee aan de minister.
De betrokkene wordt gehoord of tenminste behoorlijk opgeroepen voordat een advies wordt verleend, waarbij de betrokkene zich kan laten bijstaan of vertegenwoordigen door een advocaat of een hiertoe toegelaten gevolmachtigde.
Het Erkenningscomit� kan alle betrokken partijen horen of om aanvullende inlichtingen vragen en beroep doen op de medewerking van andere bevoegde personen;]1
5� de minister brengt de beslissing bij een ter post aangetekend schrijven ter kennis van de betrokkene.
� 3. Wanneer de volksgezondheid of het leefmilieu zulks vereist kan de minister of de door de minister gemachtigde ambtenaar de fytolicentie met onmiddellijke ingang schorsen. In dat geval brengt de minister of de door de minister gemachtigde ambtenaar onverwijld de beslissing tot onmiddellijke schorsing ter kennis van de betrokkene bij een ter post aangetekend schrijven en stelt de bij de paragrafen 1 en 2 bepaalde procedure van intrekking in.
----------
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-67c07ca3dc599de29dace65f (context)

```text
(1)<KB 2019-02-27/20, art. 15, 002; Inwerkingtreding : 15-04-2019>
HOOFDSTUK 6. - Bepalingen betreffende de maatregelen tot bescherming van werknemers
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-4775b7e2266822a4df13efab (context)

```text
Art. 38. De aanvullende opleiding betreffende de fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Specifiek professioneel gebruik ", " Professioneel gebruik ", of " Distributie/Voorlichting " omvat deelname aan respectievelijk twee, drie, twee, vier en zes vormingsactiviteiten, handelend over ��n of meerdere onderwerpen van bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.
```

## lk-4be84188-b0f6-4d44-9349-21caf578763f

- inputSha256: `6f1cb70c603c554eae60e744cc1f1a856fe7f85d0b30a864b4a64323d68f5110`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-4be84188-b0f6-4d44-9349-21caf578763f",
 "kind": "obligation",
 "title": "Royal decree of 19 March 2013 on the sustainable use of plant protection products, arts. 27 to 30/1 (Justel text updated to 1 July 2025): products for professional use are stored in a dry, properly ventilated, well-maintained, clean and locked room or cabinet whose entrance shows 'verboden toegang voor onbevoegden' with an equivalent symbol and the identity, phytolicence number and contact details of its manager, a P2 or P3 licence holder; no medicines, food, feed or other products for human or animal consumption are stored there; only P1, P2 or P3 holders have access, or others in the presence of one; when the professional user is absent at delivery, unopened products may be left for at most seventy-two hours in another lockable room or cabinet meeting art. 27 § 1, 1° and 3° and § 2; a product's authorisation may add storage conditions for products reserved to the 'Specific professional use' licence; and the location of each room or cabinet is given on request of the inspecting official",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Producten voor professioneel gebruik worden opgeslagen]1 in een lokaal dat of een kast die voldoet aan volgende voorwaarden :"
  },
  {
   "id": "e2",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het lokaal of de kast is droog, doelmatig verlucht en in goede staat van onderhoud en netheid."
  },
  {
   "id": "e3",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het lokaal of de kast is op slot;"
  },
  {
   "id": "e4",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verboden toegang voor onbevoegden"
  },
  {
   "id": "e5",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "identiteit, het nummer van de fytolicentie en de contactgegevens]1 van de in artikel 29 bedoelde beheerder van het lokaal of de kast."
  },
  {
   "id": "e6",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Geneesmiddelen, voedingsstoffen, eetwaren, diervoeders of andere middelen die bestemd zijn om te worden opgenomen door mens of dier worden niet opgeslagen in het lokaal of de kast zoals bedoeld in paragraaf 1."
  },
  {
   "id": "e7",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het lokaal of de kast zoals bedoeld in paragraaf 1 is uitsluitend toegankelijk voor :"
  },
  {
   "id": "e8",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "houders van een fytolicentie \" Assistent professioneel gebruik \", \" Professioneel gebruik \" of \" Distributie/Voorlichting \";"
  },
  {
   "id": "e9",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-01737e112189c2e7b7b6987f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "andere personen, mits aanwezigheid van minstens"
  },
  {
   "id": "e10",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-9f36198d10ba0f85ba77244a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het lokaal of de kast zoals bedoeld in de artikels 27 en 28, inclusief de aanwezige producten, wordt beheerd door een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."
  },
  {
   "id": "e11",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e73c67c514c20a207c977999",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uitsluitend bij hun afwezigheid bij levering van producten voor professioneel gebruik, deze ongeopende producten laten opslaan in een afsluitbaar lokaal of een afsluitbare kast"
  },
  {
   "id": "e12",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e73c67c514c20a207c977999",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedurende een maximale tijdsduur van twee"
  },
  {
   "id": "e13",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-e73c67c514c20a207c977999",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verschillend van het lokaal of de kast zoals bedoeld in artikel 27, dat voldoet aan de voorwaarden van artikel 27, "
  },
  {
   "id": "e14",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-9d9509a3f0de662320da1776",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kunnen er aanvullende opslagvoorwaarden worden opgelegd in de erkennings-, toelatings- of vergunningsakte van het betrokken product."
  },
  {
   "id": "e15",
   "sourceId": "plant-protection-sustainable-use-royal-decree-2013-03-19",
   "sourceSha256": "4ea7f5119683aabc47593766e944767f9b91450834105dabebbcc9ff6a709161",
   "passageId": "p-7ea5fbe14f95ed6f482ec263",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt de locatie van elk lokaal en elke kast zoals bedoeld in de artikelen 26 tot en met 30 meegedeeld of voorgelegd."
  }
 ],
 "actor": {
  "text": "Whoever stores products for professional use: art. 27 is phrased passively ('worden opgeslagen') and its § 3 also covers points of sale; for a company that uses such products, the company and the P2 ('Professioneel gebruik') or P3 ('Distributie/Voorlichting') licence holder who manages the room or cabinet and the products in it (art. 29).",
  "evidenceIds": [
   "e1",
   "e10"
  ]
 },
 "action": {
  "text": "Store products for professional use in a room or cabinet that meets the conditions of art. 27 and is managed, with the products in it, by a holder of a P2 or P3 licence (art. 29).",
  "evidenceIds": [
   "e1",
   "e10"
  ]
 },
 "conditions": [
  {
   "text": "The room or cabinet is dry, properly ventilated and in a good state of maintenance and cleanliness (§ 1, 1°), and locked (§ 1, 2°).",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  },
  {
   "text": "Its entrance shows the text 'verboden toegang voor onbevoegden' with an equivalent symbol and the identity, phytolicence number and contact details of the manager of art. 29 (§ 1, 3°).",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  },
  {
   "text": "Medicines, food, feed and other products meant for human or animal consumption are not stored in it (§ 2).",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "It is accessible only to holders of a P1 ('Assistent professioneel gebruik'), P2 or P3 licence, or to other persons in the presence of at least one of them (§ 3).",
   "evidenceIds": [
    "e7",
    "e8",
    "e9"
   ]
  },
  {
   "text": "For products whose authorisation reserves use to the 'Specifiek professioneel gebruik' licence, the authorisation may impose additional storage conditions (art. 30).",
   "evidenceIds": [
    "e14"
   ]
  },
  {
   "text": "The location of each room or cabinet of arts. 26 to 30 is communicated or shown on request of the official responsible for enforcing the decree (art. 30/1).",
   "evidenceIds": [
    "e15"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Only when the professional user is absent at delivery, unopened products may be stored in another lockable room or cabinet, different from that of art. 27, that meets art. 27 § 1, 1° and 3° and § 2, for at most seventy-two hours (art. 28). The text does not apply § 1, 2° ('op slot') or § 3 (access) to that store, though it must be lockable ('afsluitbaar'); art. 29 makes a P2 or P3 holder its manager too.",
   "evidenceIds": [
    "e11",
    "e12",
    "e13",
    "e10"
   ]
  }
 ],
 "timing": [
  {
   "text": "Delivery store under art. 28: at most seventy-two ('tweeënzeventig') hours.",
   "evidenceIds": [
    "e12"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.",
  "The quote for the seventy-two hours ends before the word 'tweeënzeventig', whose diaeresis the extraction garbles; the number was read in the passage. The paragraph signs in art. 28 are garbled in the extraction, so the e13 quote stops before them; the passage reads 'artikel 27, §§ 1, 1° en 3°, en 2'.",
  "Not triggered: the art. 28 derogation applies only when the professional user is absent at delivery and only to unopened products; a delivery accepted in person goes straight to the art. 27 store. Art. 26 (storage of products for non-professional use) is not covered here.",
  "For Flie: a company's store of weedkillers could be recorded with its manager's phytolicence; Flie never claims the store complies. Who needs which licence is in the successors of lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b.",
  "LR5 improvement 2026-12-11: split from the compound record lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b, which two independent reviews found joined three independently amendable obligations (storage, arts. 27 to 29; registers, art. 24; calibration, art. 25). This record states the storage rules of arts. 27 to 29 with the art. 28 delivery derogation, and adds arts. 30 and 30/1, which the original left out; the original keeps its text, evidence and history.",
  "Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the storage rules of arts. 27 to 30/1, which the original combined with registers and calibration."
  }
 ]
}
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-4ff4f1b7f73bf156b0f06d4a (context)

```text
Art. 26. Producten voor niet-professioneel gebruik worden opgeslagen in een ruimte die droog, doelmatig verlucht en in goede staat van onderhoud en netheid is. De inrichting is doelmatig, zodanig dat de goede bewaring van de opgeslagen producten is verzekerd.
Afdeling 2. - Opslag van producten voor professioneel gebruik
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-01737e112189c2e7b7b6987f (cited)

```text
Art. 27.� 1. [1 Producten voor professioneel gebruik worden opgeslagen]1 in een lokaal dat of een kast die voldoet aan volgende voorwaarden :
1� het lokaal of de kast is droog, doelmatig verlucht en in goede staat van onderhoud en netheid. De inrichting is doelmatig, zodanig dat de goede bewaring van de opgeslagen producten is verzekerd;
2� het lokaal of de kast is op slot;
3� de toegang tot het lokaal of de kast wordt voorzien van :
a) de tekst, verboden toegang voor onbevoegden' en gelijkwaardig symbool;
b) [1 ...]1
c) de [1 identiteit, het nummer van de fytolicentie en de contactgegevens]1 van de in artikel 29 bedoelde beheerder van het lokaal of de kast.
� 2. Geneesmiddelen, voedingsstoffen, eetwaren, diervoeders of andere middelen die bestemd zijn om te worden opgenomen door mens of dier worden niet opgeslagen in het lokaal of de kast zoals bedoeld in paragraaf 1.
� 3. Het lokaal of de kast zoals bedoeld in paragraaf 1 is uitsluitend toegankelijk voor :
1� houders van een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ";
2� andere personen, mits aanwezigheid van minstens ��n in 1� bedoelde persoon, waarbij geldt dat in verkooppunten de producten voor professioneel gebruik niet toegankelijk zijn voor niet-professionele gebruikers.
----------
(1)<KB 2019-02-27/20, art. 8, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-e73c67c514c20a207c977999 (context)

```text
Art. 28. In afwijking van artikel 27 mogen professionele gebruikers, uitsluitend bij hun afwezigheid bij levering van producten voor professioneel gebruik, deze ongeopende producten laten opslaan in een afsluitbaar lokaal of een afsluitbare kast, verschillend van het lokaal of de kast zoals bedoeld in artikel 27, dat voldoet aan de voorwaarden van artikel 27, �� 1, 1� en 3�, en 2, gedurende een maximale tijdsduur van twee�nzeventig uur.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-9f36198d10ba0f85ba77244a (cited)

```text
Art. 29. Het lokaal of de kast zoals bedoeld in de artikels 27 en 28, inclusief de aanwezige producten, wordt beheerd door een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-9d9509a3f0de662320da1776 (context)

```text
Art. 30.[1 Voor producten voor professioneel gebruik waarvan op de erkennings-, toelatings- of vergunningsakte wordt vermeld dat gebruik uitsluitend is toegelaten door houders van een fytolicentie " Specifiek professioneel gebruik " kunnen er aanvullende opslagvoorwaarden worden opgelegd in de erkennings-, toelatings- of vergunningsakte van het betrokken product.]1
----------
(1)<KB 2019-02-27/20, art. 9, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-7ea5fbe14f95ed6f482ec263 (context)

```text
Art. 30/1. [1 Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit wordt de locatie van elk lokaal en elke kast zoals bedoeld in de artikelen 26 tot en met 30 meegedeeld of voorgelegd.]1
----------
(1)<Ingevoegd bij KB 2019-02-27/20, art. 10, 002; Inwerkingtreding : 15-04-2019>
HOOFDSTUK 5. - Voorwaarden voor aanvraag, toekenning en vernieuwing van een fytolicentie
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-34a0f060d14d5696b9b7cb32 (context)

```text
Art. 31. Om in aanmerking te komen voor een toekenning van een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ", moet de aanvrager de volgende voorwaarden verenigen :
1� een natuurlijk persoon zijn;
2� meerderjarig zijn;
3� een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de bepaalde fytolicentie omvat.
De grondige kennis wordt aangetoond door middel van slagen voor een examen dat deze onderwerpen omhelst of door middel van het behalen van een diploma of getuigschrift dat deze onderwerpen omhelst.
Een persoon die niet slaagt voor het examen kan zich slechts opnieuw voor dit examen aanbieden nadat hij de in artikel 33 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
Indien het succesvol afgelegde examen of het behaalde diploma of getuigschrift langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een bepaalde fytolicentie werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten, naargelang de fytolicentie die wordt aangevraagd, aan te tonen.
```

## lk-99bd0fe1-42a0-466c-849c-52d017d18fbd

- inputSha256: `cf775ae067df0ef4e4f532ed8d0306ad1562d9d84c6d21fe647e64d509970da4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-99bd0fe1-42a0-466c-849c-52d017d18fbd",
 "kind": "obligation",
 "title": "Mijn VerbouwPremie heat pump certificate for a residential building MVP-03-260501 (official form, not law), read with the ministerial decree of 25 February 2026, art. 2, 1° (from 1 March 2026): the heat pump must be validated by a person holding the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° (or 7° for geothermal), whose RESCERT number is given; the form asks the refrigerant, replacement of electric heating, gas-grid connectability, sole central heating (always so for an air-water heat pump) and fossil-free status; an air-air heat pump may actively cool only if it is the sole central heating and the building is fully fossil-free, otherwise under the decree cooling must be irreversibly disabled, shown only by a unit without the 'reversible' option or not reversible as standard (software or temporary limits do not count), whereas the form also offers 'an option bought and installed' (form wording, guidance only); the contractor declares on-site control by a certified installer and a 110% package label for hybrids; the form's declaration that the efficiency requirement is COP divided by 2.5 for every heat pump differs from the decree's annex 1, which requires product labels up to 70 kW (geothermal A++, air-water A+) or 12 kW (air-air A+), 150% and 123% above 70 kW under Regulation (EU) No 813/2013, 160% under Regulation (EU) No 206/2012 for air-air without a combination label, and COP/2.5 only for air-air above 12 kW (137%)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen"
  },
  {
   "id": "e2",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e3",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor het gehele gebouw en het gebouw volledig fossielvrij is."
  },
  {
   "id": "e4",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?"
  },
  {
   "id": "e5",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Welke koelvloeistof in de warmtepomp?"
  },
  {
   "id": "e6",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?"
  },
  {
   "id": "e7",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet"
  },
  {
   "id": "e8",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de"
  },
  {
   "id": "e9",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld"
  },
  {
   "id": "e10",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,"
  },
  {
   "id": "e11",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-b51dce9c47e1c882511a81b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel"
  },
  {
   "id": "e12",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-090ed91dbb140ed9acb081a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "minimale energie-efficiëntie (Ns) bij thermisch vermogen groter\ndan 70 kW (appartementsgebouwen) , %"
  },
  {
   "id": "e13",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(als er geen Europees productlabel beschikbaar is voor de\ngeplaatste combinatie van buiten- en binnenunit(s) of bij een\nthermisch vermogen groter dan 12 kW) , %"
  },
  {
   "id": "e14",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming"
  },
  {
   "id": "e15",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming"
  },
  {
   "id": "e16",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-fcebdeac8779e3b4ee6eb8d4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming"
  },
  {
   "id": "e17",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C."
  },
  {
   "id": "e18",
   "sourceId": "eu-space-heater-energy-labelling-regulation-811-2013",
   "sourceSha256": "bdf48f3ac81f3ac1756006f8a36cbaa13f4a6ea65ed7b72f57fc0e06c9a24ede",
   "passageId": "p-4ae78f30e0408e3636616760",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW"
  },
  {
   "id": "e19",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?"
  },
  {
   "id": "e20",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-4daaeb61aa2d5006eeec9837",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit is altijd van toepassing bij een lucht-waterwarmtepomp."
  },
  {
   "id": "e21",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,"
  },
  {
   "id": "e22",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o de warmtepomp standaard niet actief kan koelen"
  },
  {
   "id": "e23",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-38203f32f22fc10aa9d90864",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer"
  },
  {
   "id": "e24",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) ."
  },
  {
   "id": "e25",
   "sourceId": "mvp-guidance-heat-pump",
   "sourceSha256": "840fbfe8fcc41bf6598ee81beb3733b38d4657c00146e65073452fb38ede7f26",
   "passageId": "p-b03c2375566a5d3c82f5fb81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."
  },
  {
   "id": "e26",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."
  },
  {
   "id": "e27",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is."
  },
  {
   "id": "e28",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"
  },
  {
   "id": "e29",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e30",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);"
  },
  {
   "id": "e31",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is"
  },
  {
   "id": "e32",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e33",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;"
  },
  {
   "id": "e34",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid"
  },
  {
   "id": "e35",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"
  },
  {
   "id": "e36",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"
  },
  {
   "id": "e37",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"
  },
  {
   "id": "e38",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling"
  },
  {
   "id": "e39",
   "sourceId": "mvp-contractor-certificate-heat-pump-residential",
   "sourceSha256": "0ed5f10145c0caf4056628b128c103a950623d3cf99c07bce8f8d66bbffe7cef",
   "passageId": "p-3edebdce9ebb881983cb75b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Is het gebouw aansluitbaar op het aardgasnet?\nDit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp."
  },
  {
   "id": "e40",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-64acc00a6cb6cabdeb957933",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;"
  },
  {
   "id": "e41",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"
  },
  {
   "id": "e42",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-0606e474f00fe97d63a01b4a",
   "versionId": "1539776",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;"
  },
  {
   "id": "e43",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ecff76706f78f9991acda914",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"
  },
  {
   "id": "e44",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-ecff76706f78f9991acda914",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "1.Geothermisch A++ A++ 150% <= Ns*"
  },
  {
   "id": "e45",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "2. Lucht/water A+ A+ 123% <= Ns*"
  },
  {
   "id": "e46",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "3. Lucht/lucht A+ 137% <= Ns**"
  },
  {
   "id": "e47",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"
  },
  {
   "id": "e48",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013"
  },
  {
   "id": "e49",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "** als volgt wordt vastgelegd:\nNs = COP/2,5\nwaarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;"
  },
  {
   "id": "e50",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012"
  },
  {
   "id": "e51",
   "sourceId": "mvp-technical-ministerial-decree-2026",
   "sourceSha256": "905c71facad8fb45c33162edcf2e9b800b0870c8073ec14bad3577f55e2e0436",
   "passageId": "p-d2ce736bf1a1c320abb08c75",
   "versionId": "1539784",
   "versionStart": "2026-03-01",
   "versionEnd": "",
   "quote": "Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."
  }
 ],
 "actor": {
  "text": "The contractor who installed the heat pump in a house, apartment or apartment building, and the person who validates the quality of the installation, who under the 2026 decree must hold the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° (heat pumps) or, for a geothermal heat pump, 6° or 7° (the form calls this a RESCERT installer).",
  "evidenceIds": [
   "e1",
   "e8",
   "e32",
   "e33",
   "e35"
  ]
 },
 "action": {
  "text": "Gives the certification number of the validating person, answers the form's questions on refrigerant, replacement of electric heating, gas-grid connectability and fossil-free status, and signs the declarations.",
  "evidenceIds": [
   "e1",
   "e4",
   "e5",
   "e6",
   "e7",
   "e34",
   "e39"
  ]
 },
 "conditions": [
  {
   "text": "Law (ministerial decree of 25 February 2026, art. 2, 1°, c) and d), from 1 March 2026): an air-air heat pump may not be used for active cooling; if it has an active cooling function, that function must be irreversibly disabled, which can only be shown by 'reversible' being a product option not provided in the unit or by the unit not being reversible as standard; a software or other temporary limitation does not count as irreversible. By derogation, the air-air heat pump may actively cool only if it is the sole central heating of the dwelling or building and that dwelling or building is fully fossil-free on the application date. The application file must hold, where applicable, the technical sheet showing that the unit cannot be used for active cooling, or, where cooling is not irreversibly disabled, a declaration of sole central heating and no fossil fuel use (art. 2, 1°, i), 10) and 11)). The same decree conditions are held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1. Form wording (guidance, not law): if the air-air heat pump is not the sole central heating, the contractor declares that the unit cannot actively cool by default or that 'an option was bought and installed' that permanently prevents active cooling; the category page says the cooling function must then be irreversibly disabled. The form's 'option bought and installed' route is not among the decree's two ways of proof; where they differ the decree is the default (D-047877e9) and the form's wording does not establish eligibility.",
   "evidenceIds": [
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e31",
    "e2",
    "e3",
    "e4",
    "e21",
    "e22",
    "e23",
    "e25"
   ]
  },
  {
   "text": "Law (2026 decree, art. 2, 1°, a), b), f) and i), 7)): the air-water heat pump, including any integrated resistance heating for legionella protection, is the only central heating of the dwelling or building, and the file contains a declaration to that effect; heat is emitted through a system with a maximum emission temperature of 55°C; a hybrid air-water heat pump is a new electric air-water heat pump used at least for space heating combined with a new or existing gas condensing boiler on the same emission system under a common control. The form asks whether the heat pump is the only central heating for the whole dwelling and notes that this always applies to an air-water heat pump (for an air-air heat pump only where it is used for active cooling); the gas-grid question need not be answered for a hybrid. The decree asks, where applicable and for a geothermal, air-water or air-air heat pump, a declaration that the building lies in an area without a natural-gas distribution network at the time of the works (art. 2, 1°, i), 14)); how the form's 'aansluitbaar op het aardgasnet' question maps onto this is not stated.",
   "evidenceIds": [
    "e19",
    "e20",
    "e24",
    "e36",
    "e37",
    "e38",
    "e39",
    "e40",
    "e17"
   ]
  },
  {
   "text": "Law (ministerial decree of 25 February 2026, art. 2, 1°, e) and i), 8), and annex 1, from 1 March 2026; binding default): the heat pump meets the minimum energy efficiency of annex 1, and the file holds the European product label, product fiche or package label with the minimum seasonal efficiency, or proof of the minimum efficiency. Annex 1 per heat pump type and thermal output (up to 12 kW / above 12 kW up to 70 kW / above 70 kW): geothermal product label A++ / A++ / 150% ≤ Ns; air-water A+ / A+ / 123% ≤ Ns, the percentages for both determined under Regulation (EU) No 813/2013; air-air A+ up to 12 kW and 137% ≤ Ns above 12 kW, where Ns = COP/2.5 with the COP measured at 6°C wet-bulb outdoor and 20°C indoor temperature under EN 14511; by derogation from the A+ label, an air-air heat pump with no European product label for its outdoor and indoor combination needs 160% ≤ Ns, determined under Regulation (EU) No 206/2012; a hybrid air-water heat pump needs a European package label with at least 110% seasonal space-heating efficiency for gas boiler, heat pump and control combined at every output, any solar thermal system not counted. The same annex is held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1. Form wording (guidance, not law; differs from the decree, which is the default under D-047877e9): the contractor declares that the minimum energy-efficiency requirement 'van de warmtepomp' is calculated as the COP divided by 2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511), without limiting this to air-air heat pumps above 12 kW; under annex 1 COP/2.5 applies only there, and the form's declaration does not establish that a geothermal, air-water or label-less air-air heat pump meets its minimum. The form's 110% package-label declaration for hybrids matches the annex.",
   "evidenceIds": [
    "e41",
    "e42",
    "e43",
    "e44",
    "e45",
    "e46",
    "e47",
    "e48",
    "e49",
    "e50",
    "e51",
    "e9",
    "e10",
    "e11"
   ]
  },
  {
   "text": "The form asks the minimum energy efficiency (Ns) for geothermal and air-water heat pumps above 70 kW thermal output (apartment buildings), and for air-air heat pumps without a European product label for the installed combination or above 12 kW; this matches the cases in which annex 1 of the 2026 decree sets a percentage instead of a product label. Regulation (EU) No 811/2013 sets labels only for space heaters and packages up to 70 kW, which fits the form asking a minimum efficiency instead above 70 kW.",
   "evidenceIds": [
    "e12",
    "e13",
    "e18",
    "e43",
    "e44",
    "e45",
    "e46",
    "e50"
   ]
  },
  {
   "text": "According to the category page (guidance), in houses and apartments energy efficiency is shown by the European product label: A++ or better for heating for a geothermal heat pump and A+ or better for an air-water or air-air heat pump; an air-air heat pump with no product label for its indoor and outdoor combination meets the minimum efficiency for non-residential buildings; the heat emission temperature of the system is at most 55°C (law: see the 2026 decree, art. 2, 1°, f), above). The page states the labels without the output limits of annex 1 (labels apply up to 70 kW for geothermal and air-water and up to 12 kW for air-air); where they differ, annex 1 is the default.",
   "evidenceIds": [
    "e14",
    "e15",
    "e16",
    "e17"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Annex 1 of the 2026 decree: product label A++ (geothermal, up to 70 kW) or A+ (air-water up to 70 kW, air-air up to 12 kW); 150% (geothermal) and 123% (air-water) above 70 kW; 137% for air-air above 12 kW with Ns = COP/2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511); 160% for air-air without a combination label; 110% package efficiency for hybrids; output limits 12 kW and 70 kW.",
   "evidenceIds": [
    "e43",
    "e44",
    "e45",
    "e46",
    "e47",
    "e49",
    "e50",
    "e10",
    "e11",
    "e12",
    "e13"
   ]
  }
 ],
 "limitations": [
  "Source: Mijn VerbouwPremie form MVP-03-260501 ('Attest van de aannemer over een warmtepomp'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis: the technical ministerial decree of 25 February 2026, art. 2, 1° (version from 1 March 2026), is now read and quoted; its annex 1 minimum values (also held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1) are quoted from the LR5 improvement of 11 December 2026; the single-desk decree of 4 February 2022, art. 3, and the earlier decree of 26 June 2025 are not quoted here. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.",
  "Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Delegated Regulation (EU) No 811/2013 for heat pumps in houses and apartments and No 626/2011 for air conditioners.",
  "The RESCERT installer list and certification scheme are not archived; the legal requirement behind it (2026 decree, art. 2, 1°, g) and h), referring to the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° or 7°) is archived and quoted; § 2 of that article (equivalent certificates) was not read for this proposition. Whether the contractor's own or the validating installer's certificate number must be valid on the installation date is not stated in the passages. EN 14511 is not archived (paid standard). Regulation (EU) No 811/2013 is now archived as published (eu-space-heater-energy-labelling-regulation-811-2013; amendments and any replacement not checked): its scope (art. 1(1)) is quoted above; the label classes and the package-label method in its annexes were not read for this proposition, and Regulation (EU) No 626/2011 is not archived. Regulations (EU) No 813/2013 and No 206/2012, under which annex 1 determines the 150%, 123% and 160% values, and Regulation (EU) 2016/2281 (named in annex 1 for the air-air product fiche) are not archived and were not read; how a seasonal efficiency is determined under them is therefore not stated here.",
  "The form states the COP/2.5 rule as a declaration for every heat pump; the category page says the seasonal efficiency is calculated as COP/2.5 and gives minimum seasonal efficiencies per type and output for non-residential buildings and for air-air heat pumps without a product label, relying on the product or package label otherwise. Both are guidance; under annex 1 of the 2026 decree an air-air heat pump without a combination label needs 160% determined under Regulation (EU) No 206/2012, and COP/2.5 applies only to air-air heat pumps above 12 kW. The page also says the air-air active-cooling condition applies to applications from 1 March 2026 and that earlier applications only needed the heat pump to be the sole central heating.",
  "The refrigerant question offers R32, R134a, R407C, R404A, R410A, R290, R600a, R717, R744 or other; whether a refrigerant affects eligibility, and any F-gas duty (REG-156e4988), is not established here.",
  "Not split although the record bundles installer certification, the heating-configuration and cooling conditions and the efficiency declarations: all are declarations and questions of one administrative form (not law) whose versions change together; a future form version should be re-read as a whole.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: the sole-central-heating condition for air-water heat pumps and the alternative for air-air heat pumps that are not the sole central heating (cooling unavailable by default or permanently disabled) added with their form and category-page quotes; the COP/2.5 condition reworded as the form's calculation method rather than a minimum value.",
  "LR5 improvement 2026-12-11: the binding ministerial decree of 25 February 2026, art. 2, 1°, a)-d), f)-h) and i), 9)-11) and 14), added as LEGISLATION evidence with Energiebesluit art. 8.5.1, § 1, 6°; the air-air cooling condition now states the decree's narrower proof of irreversible disabling (no 'reversible' product option or not reversible as standard; software or temporary limits do not count) as the default, and the form's 'option bought and installed' route as form wording only (D-047877e9); the hybrid definition, the 55°C limit and the gas-grid question added; the decree conditions are linked to lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 rather than repeated.",
  "LR5 improvement 2026-12-11 (efficiency): per two LR5 final reviews, the efficiency condition now states the binding ministerial decree of 25 February 2026, art. 2, 1°, e) and i), 8), and annex 1 as the default (product labels up to 70 kW or 12 kW; 150% and 123% above 70 kW under Regulation (EU) No 813/2013; 137% with Ns = COP/2.5 only for air-air above 12 kW; 160% under Regulation (EU) No 206/2012 for air-air without a combination label; 110% package label for hybrids), quoted as LEGISLATION evidence; the form's general COP/2.5 declaration is kept as form wording that differs from the decree (D-047877e9); title, quantities, the category-page condition and limitation 4 corrected accordingly. Regulations 813/2013, 206/2012 and 2016/2281 and EN 14511 are not archived or read."
 ]
}
```

### mvp-contractor-certificate-heat-pump-residential p-3edebdce9ebb881983cb75b4 (context)

```text
(als er geen Europees productlabel beschikbaar is voor de
geplaatste combinatie van buiten- en binnenunit(s) of bij een
thermisch vermogen groter dan 12 kW) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp,
gascondensatieketel en regeling – minimale energie-efficiëntie
(Ns) , %
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 2 van 4
Welke koelvloeistof in de warmtepomp?
R32 R134a R407C R404A
R410A R290 R600a R717
R744 andere:
Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?
ja nee
Is het gebouw aansluitbaar op het aardgasnet?
Dit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp.
```

### mvp-contractor-certificate-heat-pump-residential p-4daaeb61aa2d5006eeec9837 (cited)

```text
ja nee
Kan de lucht-luchtwarmtepomp gebruikt worden voor actieve koeling?
De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is
voor het gehele gebouw en het gebouw volledig fossielvrij is.
ja nee
Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?
Dit is altijd van toepassing bij een lucht-waterwarmtepomp. Bij de lucht-luchtwarmtepomp is dit van toepassing als de
warmtepomp gebruikt wordt voor actieve koeling.
ja nee
Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?
ja nee
RESCERT-certificeringsnummer
De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen
RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de
controle heeft uitgevoerd.
RESCERT- 0
certificeringsnummer
voor- en achternaam
aannemer validatie
(indien van toepassing)
```

### mvp-contractor-certificate-heat-pump-residential p-38203f32f22fc10aa9d90864 (context)

```text
Ondertekening
Ik verklaar dat
- ik de warmtepomp heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde pomp voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet
ikzelf;
- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde
werken;
- de lucht-luchtwarmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw en het volledige gebouw fossielvrij is;
- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,
o de warmtepomp standaard niet actief kan koelen
o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer
actief kan koelen;
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 3 van 4
- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld
door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
volgens EN 14511;
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (context)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-heat-pump-residential p-b51dce9c47e1c882511a81b6 (context)

```text
- de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening (EU)
nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale
seizoensgebonden energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van
110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel
zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden
energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 4 van 4
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (context)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (context)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (cited)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

### mvp-guidance-heat-pump p-aa56dc47560e88587ecd0d80 (context)

```text
Hybride lucht-water 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel
Energie-efficiëntie van de warmtepomp
De energie-efficiëntie van een warmtepomp wordt bepaald volgens Europese regels.
Voor woningen en appartementen gelden:
Gedelegeerde Verordening (EU) nr. 811/2013 over de energie-etikettering van verwarmingstoestellen;
voor airconditioners: Gedelegeerde Verordening (EU) nr. 626/2011 over de energie-etikettering van airconditioners.
Voor niet-woongebouwen gelden:
Verordening (EU) nr. 813/2013 over de eisen inzake ecologisch ontwerp voor verwarmingstoestellen;
voor lucht-luchtwarmtepompen: Verordening (EU) nr. 206/2012 over de eisen inzake ecologisch ontwerp voor airconditioners.
Extra voorwaarden lucht-luchtwarmtepomp
Heel wat warmtepompen kunnen naast verwarmen de ruimte ook koelen (aircofunctie). Plaatst u een lucht-water-, een hybride lucht-water- of een geothermische warmtepomp? Dan mag die warmtepomp actief koelen, zonder bijkomende voorwaarden.
Maar voor toestellen die enkel of hoofdzakelijk bedoeld zijn als airco is een premie niet mogelijk. Daarom zijn er bijkomende voorwaarden voor een lucht-luchtwarmtepomp.
Ofwel is de actieve koelfunctie van de lucht-luchtwarmtepomp permanent uitgeschakeld.
Heeft de lucht-luchtwarmtepomp nog een koelfunctie (dus koelfunctie is niet permanent uitgeschakeld)? Dan is een premie voor de warmtepomp enkel mogelijk als aan deze twee voorwaarden is voldaan:
De lucht-luchtwarmtepomp is de enige centrale verwarming voor uw woning op de datum van de premie aanvraag. Naast de lucht-luchtwarmtepomp is er geen centrale verwarming.
En uw woning is volledig fossielvrij op de datum van de premieaanvraag. Er is geen enkel systeem voor verwarming, sanitair warm water of koken aanwezig dat werkt op fossiele brandstoffen zoals aardgas, stookolie, propaangas.
Voorbeelden
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-2928962c9debe07e05ffe779 (context)

```text
(11) | Voor het vaststellen van de eisen inzake ecologisch ontwerp, moet de op het etiket te vermelden informatie worden verkregen door middel van betrouwbare, nauwkeurige en reproduceerbare methoden die beantwoorden aan erkende moderne meet- en berekeningstechnieken, met inbegrip van, voor zover beschikbaar, geharmoniseerde normen die door Europese normalisatie-instanties zijn opgesteld op verzoek van de Commissie, in overeenstemming met de procedures bepaald in Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften en regels betreffende de diensten van de informatiemaatschappĳ (4).
(12) | In deze verordening moeten een eenvormig ontwerp en een eenduidige inhoud van de productetiketten voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen worden gespecificeerd.
(13) | Voorts moeten in deze verordening eisen worden vastgesteld voor de productkaart en de technische documentatie van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen.
(14) | Daarnaast moeten bij deze verordening eisen worden vastgesteld voor de informatie die moet worden verstrekt bij elke vorm van verkoop op afstand van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen, alsook in de reclame en het technisch promotiemateriaal voor deze verwarmingstoestellen.
(15) | Naast de bij deze verordening bepaalde productetiketten en de productkaarten voor onafhankelijk werkende ruimteverwarmingstoestellen en voor combinatieverwarmingstoestellen, moeten op de productkaarten van de leveranciers gebaseerde etiketten en productkaarten voor pakketten waarborgen dat de eindgebruiker een gemakkelijke toegang heeft tot informatie over de energieprestatie van pakketten van verwarmingstoestellen in combinatie met zonne-energie-installaties en/of temperatuurregelaars. Dergelijke pakketten kunnen de meest efficiënte klasse A+++ bereiken.
(16) | Het is passend deze verordening te herzien in het licht van de technologische vooruitgang,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-4ae78f30e0408e3636616760 (cited)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Bij deze verordening worden eisen vastgesteld voor de energie-etikettering van en het verstrekken van aanvullende productinformatie voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen ≤ 70 kW, met temperatuurregelaars en zonne-energie-installaties.
2. Deze verordening is niet van toepassing op:
a) | verwarmingstoestellen die specifiek zijn ontworpen om te werken op gasvormige of vloeibare brandstoffen die voornamelijk zijn geproduceerd uit biomassa;
b) | verwarmingstoestellen die gebruikmaken van vaste brandstoffen;
c) | verwarmingstoestellen die binnen de werkingssfeer vallen van Richtlijn 2010/75/EU van het Europees Parlement en de Raad (5);
d) | verwarmingstoestellen die uitsluitend warmte opwekken voor het verstrekken van warm drinkwater en warm water voor sanitaire toepassingen;
e) | verwarmingstoestellen voor het opwarmen en distribueren van gasvormige media voor warmteoverdracht zoals damp of lucht;
f) | ruimteverwarmingstoestellen met warmtekrachtkoppeling met een maximaal elektrisch vermogen van 50 kW of hoger.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-6b0036df3de498e8edde146c (context)

```text
Artikel 2
Definities
In aanvulling op de in artikel 2 van Richtlijn 2010/30/EG vastgestelde definities gelden voor de doeleinden van deze verordening de volgende definities:
1. „verwarmingstoestel”: een ruimteverwarmingstoestel of een combinatieverwarmingstoestel;
2. „ruimteverwarmingstoestel”: een toestel dat
a) | warmte levert aan een centraal verwarmingssysteem dat is gevuld met water, om de binnentemperatuur in een gesloten ruimte, zoals een gebouw, een woning, een verblijfplaats of een kamer op een gewenst niveau te brengen en te handhaven, en
b) | uitgerust is met één of meerdere warmtegeneratoren;
3. „combinatieverwarmingstoestel”: een ruimteverwarmingstoestel dat ook is ontworpen om warmte te leveren voor warm drinkwater of warm water voor sanitaire doeleinden op bepaalde temperaturen, in bepaalde hoeveelheden en aan bepaalde debieten met bepaalde tussenpozen, en dat gekoppeld is aan een externe voorziening van drinkwater of water voor sanitaire doeleinden;
4. „centraal verwarmingssysteem op basis van water”: een systeem dat water als middel voor de warmteoverdracht gebruikt om centraal opgewekte warmte te distribueren over warmtelichamen voor ruimteverwarming in gebouwen, of delen daarvan;
5. „warmtegenerator”: het onderdeel van een verwarmingstoestel dat de warmte genereert via een of meerdere van de volgende processen:
a) | verbranding van fossiele brandstoffen en/of biobrandstoffen;
b) | gebruik van het joule-effect in verwarmingselementen met elektrische weerstand;
c) | opvangen van omgevingswarmte uit een luchtbron, waterbron of grondbron, en/of afvalwarmte;
6. „nominale warmteafgifte” (Prated): de aangegeven warmteafgifte van het verwarmingstoestel bij het voorzien van ruimteverwarming onder nominale standaardomstandigheden, uitgedrukt in kW; voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp zijn de nominale standaardomstandigheden voor het vaststellen van de nominale warmteafgifte de referentieontwerpvoorwaarden, als bepaald in bijlage VII, tabel 10;
7. „nominale standaardomstandigheden”: de functioneringsomstandigheden van verwarmingstoestellen onder gemiddelde klimaatomstandigheden voor de vaststelling van de nominale warmteafgifte, de seizoensgebonden energie-efficiëntie voor ruimteverwarming, de energie-efficiëntie voor waterverwarming en het geluidsvermogensniveau;
8. „biomassa”: de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische herkomst uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, alsmede de biologisch afbreekbare fractie van industrieel en huishoudelijk afval;
9. „biobrandstof”: een gasvormige of vloeibare brandstof die gewonnen is uit biomassa;
10. „fossiele brandstof”: een gasvormige of vloeibare brandstof van fossiele oorsprong;
11. „ruimteverwarmingstoestel met warmtekrachtkoppeling”: een toestel dat in een enkel proces zowel warmte als elektriciteit genereert;
12. „temperatuurregelaar”: het apparaat dat met de eindgebruiker communiceert ten aanzien van de waarden en tijden van de gewenste binnentemperatuur en dat relevante gegevens levert aan een interface van het verwarmingstoestel, zoals een centrale verwerkingseenheid, om de binnentemperatuur/-temperaturen te helpen regelen;
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (context)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (context)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (cited)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### mvp-technical-ministerial-decree-2026 p-d2ce736bf1a1c320abb08c75 (context)

```text
2. Lucht/water A+ A+ 123% <= Ns*
3. Lucht/lucht A+ 137% <= Ns**
137% <= Ns**
4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
*** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft.
```

## lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e

- inputSha256: `9773d28fc7b318082736f6547b6ff6c64ab3cce81d163d6e0313e9cb6dbb1d33`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-ee8072ce-6b8a-4170-81c9-3ca62fdfb31e",
 "kind": "obligation",
 "title": "Flemish ministerial decree of 28 December 2018, art. 50, third to fifth paragraphs (version from 1 January 2019): for the certificate of competence or aspirant certificate, a candidate for category 3° (combined solar thermal) must already hold the exam certificate for category 2°; category 6° (heat pumps) is open to the basic professions of electrotechnical activities, central heating/air-conditioning/gas/sanitary installation and refrigeration installer; and the relevant professional experience required by art. 8.5.1, § 3, 3° of the Energy Order is defined per category (1°, 2°, 3°, 5°, 6°, 7° and 8°; no entry for categories 1°/1 and 4°)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 50. ( 01/01/2019 - ... )"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:\n1° Elektrotechnische activiteiten;\n2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;\n3° Installateur-frigorist."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-ministerial-decision",
   "sourceSha256": "c6b1c52a514b3b0f02f16d30b7e1289a624e705b42de253ed9025ccdea931c36",
   "passageId": "p-26fb8f571955b6a483e69d28",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "de installatie van een biomassakachel voor gedecentraliseerde verwarming;"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-5deac2a72663e3285c32b6ec",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-81420ea41c11bbcbad85f728",
   "versionId": "1536406",
   "versionStart": "2026-01-08",
   "versionEnd": "",
   "quote": "3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;"
  }
 ],
 "actor": {
  "text": "A natural person applying for the certificate of competence or the aspirant certificate for an installer category.",
  "evidenceIds": [
   "e2",
   "e3",
   "e13"
  ]
 },
 "action": {
  "text": "Meet the category-specific prerequisite (category 3°: prior exam certificate for category 2°), basic-profession condition (category 6°) and the kind of professional experience listed for the category.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Category 3°: the candidate must already hold a certificate (getuigschrift) of passing the exam for category 2°.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Category 6°: eligible basic professions are electrotechnical activities; installation of central heating, air-conditioning, gas and sanitary; refrigeration installer (installateur-frigorist).",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Professional experience per category: 1° electrotechnical or roofing and waterproofing; 2° central heating/air-conditioning/gas/sanitary installation or roofing and waterproofing; 3° and 5° central heating/air-conditioning/gas/sanitary installation; 6° electrotechnical, central heating/air-conditioning/gas/sanitary installation or refrigeration installer; 7° driller or geology; 8° interior wall insulation work. The Energy Order requires at least one month of relevant experience for the category (art. 8.5.1, § 3, 3°) and lets the minister set its content.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12",
    "e16"
   ]
  },
  {
   "text": "Art. 50 has no experience entry for category 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points) or category 4° (biomass stove for decentralised heating), both listed in art. 8.5.1, § 1 of the Energy Order; what experience counts for them is unknown, not 'none required'.",
   "evidenceIds": [
    "e4",
    "e14",
    "e15"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.",
  "Energy Order of 19 November 2010 (source flemish-energy-decree-2010, Codex consolidation, art. 8.5.1 version from 8 January 2026) read for §§ 1 to 3: § 1 lists categories 1°, 1°/1 (photovoltaic systems with energy storage and demand-responsive charge points), 2° to 8°; § 3 requires a natural person, the training, an exam certificate not older than twelve months, at least one month of relevant professional experience and the minister's basic-profession conditions. Art. 50 (version from 2019) names no experience for category 1°/1 (added to § 1 later) or 4° (biomass stove). What experience counts for those categories is unknown: the archived text does not say, and this must not be read as 'no experience required'.",
  "Flie could store a worker's certificate category and basic profession as company data and warn, for display only, when a premium-related job is planned without a recorded holder; it cannot verify the certificate.",
  "Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or holds a valid certificate. Empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist.",
  "LR5 improvement 2026-12-11: created as an atomic successor of lk-884cd71a-91c8-4413-bd5b-62d845624f71, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled art. 49 and the separate rules of art. 50."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-884cd71a-91c8-4413-bd5b-62d845624f71",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor: the category prerequisites, basic professions and professional experience of art. 50, third to fifth paragraphs, which the original bundled with art. 49 and the module rule."
  }
 ]
}
```

### flemish-energy-ministerial-decision p-de27433c1db64ca22208715d (context)

```text
Onderafdeling 2. Certificering van aannemers en installateurs (... - ...)
```

### flemish-energy-ministerial-decision p-26fb8f571955b6a483e69d28 (cited)

```text
Artikel 50. ( 01/01/2019 - ... )
Om een getuigschrift van een opleidingsinstelling voor een bepaalde categorie, vermeld in artikel 8.5.1, § 1 van het Energiebesluit van 19 november 2010, te krijgen, moet de kandidaat alle modules van de voor die categorie van toepassing zijnde opleiding hebben gevolgd.
In afwijking van het eerste lid moet een kandidaat om een getuigschrift van een opleidingsinstelling voor de categorie, vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, te krijgen, minstens volgende modules van de opleiding hebben gevolgd:
1° module over wettelijk kader, subsidieregeling en essentiële aspecten bij de plaatsing van binnenmuurisolatie, in minimaal 1 lesuur;
2° alle modules, indien een deelnemer de opleiding moet volgen alvorens opnieuw te kunnen deelnemen aan het examen, zoals vermeld in artikel 8.5.1, § 5, vijfde lid van het Energiebesluit van 19 november 2010, in minimaal 7 lesuren.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant te verkrijgen voor de categorie, vermeld in artikel 8.5.1, § 1, 3° van het Energiebesluit van 19 november 2010, moet de kandidaat reeds een getuigschrift hebben behaald voor het slagen voor het examen voor de categorie, vermeld in artikel 8.5.1, § 1, 2° van het Energiebesluit van 19 november 2010.
Om het certificaat van bekwaamheid of het certificaat van bekwaamheid als aspirant voor de categorie, vermeld in artikel 8.5.1, § 1, 6° van het Energiebesluit van 19 november 2010, te verkrijgen, komen de volgende basisberoepen in aanmerking:
1° Elektrotechnische activiteiten;
2° Installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
3° Installateur-frigorist.
De beroepservaring, vermeld in artikel 8.5.1, § 3, 3° van het Energiebesluit van 19 november 2010, betreft volgende ervaring:
1° voor de categorie vermeld in artikel 8.5.1, § 1, 1° : elektrotechnische activiteiten of dakdekkers- en waterdichtingsactiviteiten;
2° voor de categorie vermeld in artikel 8.5.1, § 1, 2° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of dakdekkers- en waterdichtingsactiviteiten;
3° voor de categorie vermeld in artikel 8.5.1, § 1, 3° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
4° voor de categorie vermeld in artikel 8.5.1, § 1, 5° : installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair;
5° voor de categorie vermeld in artikel 8.5.1, § 1, 6° : elektrotechnische activiteiten of installatieactiviteiten voor centrale verwarming, klimaatregeling, gas en sanitair of installateur-frigorist;
6° voor de categorie vermeld in artikel 8.5.1, § 1, 7° : boorder of geologie;
7° voor de categorie vermeld in artikel 8.5.1, § 1, 8° : binnenmuurisolatiewerkzaamheden.
```

### flemish-energy-ministerial-decision p-0c0ad90f9c6bf221344a0bca (context)

```text
[Onderafdeling 3. Verlenging (ing. MB 10 december 2020, art. 4, I: 1 januari 2021)] (... - ...)
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (cited)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-85daf17d88995287cf939e5b (context)

```text
§ 4. ...
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

