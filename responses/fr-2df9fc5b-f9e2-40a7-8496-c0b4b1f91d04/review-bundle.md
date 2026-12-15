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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at ba42364e2780b2ffd89c926cdce40ed4a8d3ce45"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at ba42364e2780b2ffd89c926cdce40ed4a8d3ce45"
 }
]
```

## lk-886f278a-b436-49d1-9fff-245841989d20

- inputSha256: `37ae4a3f81c6904c79f50e9b64e10609ede8a628afcc075bfa8ec3dc88cce9ae`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-886f278a-b436-49d1-9fff-245841989d20",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Housing company premium exclusion",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e330c2f301946885529868c7",
   "versionId": "1527401",
   "versionStart": "2025-07-01",
   "versionEnd": "2026-12-31",
   "quote": "In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021."
  }
 ],
 "actor": {
  "text": "Housing companies",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The specified premiums are not awarded for dwellings or residential buildings that fall under the companies' article 4.40 missions",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1527401, recorded period 2025-07-01T00:00:00 to 2026-12-31T00:00:00; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.",
  "The quoted version is replaced by a later version; see successor lk-d33d491d-5d84-4b7d-b8f6-a04470e36413. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.",
  "Art. 66 of the decree of 29 May 2026 keeps this version of art. 6.4.1/6 (with art. 6.4.1/5/2) applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; for other applications the successor applies from that date."
 ]
}
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (context)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (cited)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (context)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

## lk-899d0a76-4b3a-4c9f-8351-cd38154cccf7

- inputSha256: `8cf76a373ffaefc192b4208f0a682f0d606f6c7b2b6c405826ae6b0f6a5dbb41`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-899d0a76-4b3a-4c9f-8351-cd38154cccf7",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Preliminary banding factor minister validation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-91c618555dacf9fc1322c65f",
   "versionId": "1526507",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en voorlopige bandingfactor binnen de 30 dagen."
  }
 ],
 "actor": {
  "text": "Minister",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Validate the proposed calculation and preliminary banding factor by ministerial order within thirty days, subject to the alternative decision procedure",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.2/1.7., publisher version 1526507, recorded start 2025-05-20T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-ad4bc4bb137cf2ddbb61f370 (context)

```text
§ 1. Voor nieuwe projecten met startdatum vanaf 1 januari 2013 wordt voor de volgende categorieën door het VEKA een projectspecifieke onrendabele top en een projectspecifieke bandingfactor berekend voor groenestroomcertificaten en/of warmtekrachtcertificaten op basis van de meest kostenefficiënte en performante installaties :
0/1° ...
1° ...;
2° windenergie op land, met een bruto nominaal vermogen per turbine groter dan 7,5 MWe;
3° ...
4° kwalitatieve warmtekrachtinstallaties op verbranding van biogas dat geen biomethaan betreft voor zover ze een bruto nominaal vermogen hebben groter dan 20 MWe;
5° een productie-installatie met startdatum voor 1 januari 2013 die reeds groenestroomcertificaten ontvangt en die wordt omgebouwd tot een kwalitatieve warmtekrachtinstallatie met startdatum vanaf 1 januari 2013;
6° ...;
7° nieuwe installaties met betrekking tot windenergie op land, met een bruto nominaal vermogen per turbine groter dan 300 kWe tot en met 7,5 MWe, en die injecteren in een directe lijn die de eigen site overschrijdt;
8° nieuwe biogasinstallaties met een bruto nominaal vermogen groter dan 10 kWe tot en met 20 MWe, en die injecteren in een directe lijn die de eigen site overschrijdt:
a) voor de vergisting van mest- en/of land- en tuinbouwgerelateerde stromen of van andere organisch-biologische stoffen of afvalstoffen, met uitsluiting van:
1) biogasinstallaties op stortgas,
2) biogasinstallaties met vergisting van afvalwater, afvalwaterzuiveringsslib, rioolwater of rioolwaterzuiveringsslib;
3) biogasinstallaties voor GFT-vergisting bij een bestaande composteringsinstallatie;
b) voor GFT-vergisting bij een bestaande composteringsinstallatie:
9° ...;
10° ...;
11° ...;
12° kwalitatieve warmte-krachtinstallaties op de verbranding van biogas dat geen biomethaan betreft die injecteren in een directe lijn die de eigen site overschrijdt, en met een bruto nominaal vermogen groter dan 10 kWe tot en met 20 MWe.
13° kwalitatieve warmte-krachtinstallaties op de verbranding van biomassa dat geen biomethaan betreft, op voorwaarde dat ze niet behoren tot de categorieën, vermeld in punt 4° en 12°, met een bruto nominaal vermogen groter dan 5 MWe.
```

### flemish-energy-decree-2010 p-91c618555dacf9fc1322c65f (cited)

```text
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/3.
De eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen dient hiertoe bij het VEKA een principe-aanvraag in.
Op eenvoudig verzoek van het VEKA stelt de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen binnen een door het VEKA gestelde termijn alle noodzakelijke informatie ter beschikking van het agentschap.
Het VEKA neemt binnen de 6 weken na ontvangst van de informatie bedoeld in het vorige lid een principebeslissing over een voorlopige bandingfactor en legt de berekening van de voorlopige bandingfactor alsook de berekeningsmethodiek van de definitieve bandingfactor ter goedkeuring voor aan de minister. De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en voorlopige bandingfactor binnen de 30 dagen. Als de minister wenst af te wijken van dit voorstel, dan legt zij aan de Vlaamse Regering een gemotiveerd voorstel tot beslissing voor. De beslissing van de minister of van de Vlaamse Regering wordt vervolgens betekend aan de aanvrager wat expertisedossiers betreft aan de Vlaamse Nutsregulator.
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen.
```

### flemish-energy-decree-2010 p-a6ee3c456c1540db4c9b53bd (context)

```text
§ 2. Projecten die na het toekennen van de voorlopige bandingfactor, vermeld in § 1, vijfde lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun volgens deze voorlopige bandingfactor :
1° indien nodig, uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een ontvankelijk verklaarde aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning voorleggen;
2° uiterlijk binnen twee jaar na de datum van de principebeslissing voor de verdere duur van de periode van steuntoekenning beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen in eerste aanleg of in beroep.
De steunaanvrager dient binnen een maand na het verkrijgen van de laatste vergunning een definitieve aanvraag in bij het VEKA. Op eenvoudig verzoek van het VEKA stelt de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen hiervoor binnen een door het VEKA gestelde termijn alle noodzakelijke informatie ter beschikking van het agentschap.
Indien een voorlopige bandingfactor, vermeld in paragraaf 1, vijfde lid, werd aangevraagd, vervalt deze voorlopige bandingfactor en de gevalideerde berekeningsmethodiek als de definitieve gegevens van de installatie door de steunaanvrager niet binnen een termijn van uiterlijk negen maanden na de aanvraag van de definitieve bandingfactor zijn aangeleverd, of als de steunaanvrager bij de eerste aanvraag van een definitieve bandingfactor deze aanvraag niet heeft ingediend binnen een maand na het verkrijgen van de laatste vergunning. De aanvraag van de definitieve bandingfactor vervalt als de definitieve gegevens van de installatie door de steunaanvrager niet binnen een termijn van uiterlijk negen maanden na de aanvraag van de definitieve bandingfactor zijn aangeleverd.
Het VEKA berekent op basis van de actuele energie- en brandstofprijzen en definitieve gegevens van de installatie binnen de 6 weken de definitieve bandingfactor (volgens de gevalideerde berekeningsmethode in het geval er een voorlopige bandingfactor werd aangevraagd) en legt de berekende definitieve bandingfactor ter goedkeuring voor aan de minister. De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en definitieve bandingfactor binnen de 30 dagen. Als de minister wenst af te wijken van dit voorstel, dan legt zij aan de Vlaamse Regering een gemotiveerd voorstel tot beslissing voor. De beslissing van de minister of van de Vlaamse Regering wordt vervolgens betekend aan de aanvrager wat expertisedossiers betreft aan de Vlaamse Nutsregulator.
De aanvrager kan ook onmiddellijk een definitieve aanvraag indienen om een definitieve bandingfactor te verkrijgen volgens de procedure vermeld in § 2. In het geval het project geen omgevingsvergunning nodig heeft blijft de definitieve bandingfactor voor een nieuw project geldig voor zover de startdatum niet later is dan 18 maanden na de betekening van de beslissing. Wanneer de bandingfactor voor het project niet langer geldig is, dient een nieuwe aanvraag te worden ingediend volgens de procedure vermeld in § 2.
De definitieve bandingfactor blijft voor een nieuw project dat wel over een omgevingsvergunning dient te beschikken geldig voor zover de startdatum niet later is dan 6 maanden na de betekening van de beslissing. Wanneer de bandingfactor voor het project niet langer geldig is, dient een nieuwe definitieve aanvraag, vermeld in § 2, te worden ingediend.
```

## lk-89b6c972-59ea-4061-b6e9-07c0fcfc398e

- inputSha256: `40aefddf204c904d325a65f2a19c1c29faaf42e601eed9d48fa77a00e52d325b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-89b6c972-59ea-4061-b6e9-07c0fcfc398e",
 "kind": "definition",
 "title": "Flemish Energiebesluit: Commissioning date baseline for decentralised production",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-f95007a6ebb61a4c924a33ae",
   "versionId": "1527313",
   "versionStart": "2025-06-19",
   "versionEnd": "",
   "quote": "De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel."
  }
 ],
 "actor": {
  "text": "Installation commissioning date under article 7.13.1",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use the first AREI inspection report date; when adding or extending an installation use the original part's first report date, subject to the special cases in the article",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 7.13.1., publisher version 1527313, recorded start 2025-06-19T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-6335e5fb2627cd1a69946534 (context)

```text
Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt. De elektriciteitsdistributienetbeheerder plaatst dan een digitale meter bij de netgebruiker conform de procedure, vermeld in artikel 3.1.52, §1, vijfde lid.
```

### flemish-energy-decree-2010 p-f95007a6ebb61a4c924a33ae (cited)

```text
De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel.
Als er bij de koppeling van stekkerzonnepanelen aan de elektrische binneninstallatie geen AREI-keuring vereist is, wordt de indienstname, vermeld in het eerste lid, geacht plaats te vinden op een van de volgende momenten:
1° het moment waarop de elektriciteitsdistributienetbeheerder de stekkerzonnepanelen het eerst detecteert op basis van gegevens die worden verstuurd door de digitale meter;
2° het moment waarop de netgebruiker de stekkerzonnepanelen aanmeldt bij de elektriciteitsdistributienetbeheerder als de aanmelding niet kan plaatsvinden via detectie.
In geval de netbeheerder energiefraude, zoals vermeld in artikel 1.1.3, 40° /1, c) van het Energiedecreet van 8 mei 2009, objectief vaststelt, bepaalt de netbeheerder, in afwijking van het eerste lid, de datum van indienstname.
```

### flemish-energy-decree-2010 p-557ca85720a8684931892f30 (context)

```text
§1. De leverancier die actief is op het toegangspunt voor afname van de netgebruiker die beschikt over een digitale meter biedt voor de volgende installaties de mogelijkheid aan die netgebruiker om een terugleveringscontract te sluiten om de elektriciteit op te kopen die de netgebruiker injecteert op het distributienet:
1° decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die in dienst worden genomen voor 1 januari 2021;
2° decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die in dienst worden genomen vanaf 1 januari 2021;
3° stekkerzonnepanelen.
```

## lk-8ad10d4e-eb25-4348-9d18-4e581ba43f43

- inputSha256: `6c612f68ec23acc48d15fc1c2a18ced80bfd94184b5041c9846ef85df4fc1e9d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8ad10d4e-eb25-4348-9d18-4e581ba43f43",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Selected project security filing period",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-b719c1c8ac02a8a777a3f678",
   "versionId": "1526516",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "Uiterlijk zestig dagen na de betekening van de beslissing, vermeld in § 3, tiende lid, stelt de begunstigde de borg en bezorgt deze digitaal via een elektronisch formulier op de website van het VEKA aan het VEKA."
  }
 ],
 "actor": {
  "text": "Selected beneficiary",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide security and submit it electronically to VEKA within sixty days after notification of the decision",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1526516, recorded period 2025-05-20T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-ecf43a8fbdd277a399c90840 (context)

```text
Het steunbedrag dat wordt uitbetaald, is gelijk aan de aangevraagde steun, vermeld in paragraaf 1, tweede lid, 7°. Dat steunbedrag wordt gestaafd met facturen. Het steunbedrag dat wordt uitbetaald, ligt in geen geval hoger dan het maximaal toegekende steunbedrag uit de beslissing, vermeld in het tiende lid, en ligt in geen geval hoger dan toegelaten overeenkomstig artikel 7.1.1.
Het steunbedrag kan nooit meer bedragen dan 100% van de kosten, die in aanmerking komen vermeld in het zesde lid. Projecten met een steunbedrag dat meer bedraagt dan 100% van de kosten die in aanmerking komen, vermeld in het zesde lid, komen niet in aanmerking voor steun.
```

### flemish-energy-decree-2010 p-b719c1c8ac02a8a777a3f678 (cited)

```text
§ 4. Voor alle geselecteerde projecten wordt een borg gesteld ten gunste van het Vlaamse Gewest. De borg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in § 3, tiende lid, en bedraagt minstens 2000 euro. Uiterlijk zestig dagen na de betekening van de beslissing, vermeld in § 3, tiende lid, stelt de begunstigde de borg en bezorgt deze digitaal via een elektronisch formulier op de website van het VEKA aan het VEKA. Als de aanvrager de borg niet stelt binnen de vooropgestelde termijn, wordt hij voor een jaar vanaf de datum van de betekening van de beslissing uitgesloten van deelname aan de call voor de ondersteuning van middelgrote installaties op basis van zonne-energie en kleine en middelgrote windturbines.
```

### flemish-energy-decree-2010 p-334463479cb2deee4dc8f1bd (context)

```text
§ 5. Projecten op basis van zonne-energie en projecten op basis van windenergie kunnen alleen aanspraak maken op het volledige aangevraagde steunbedrag, vermeld in paragraaf 3, als ze uiterlijk respectievelijk achttien maanden en vierentwintig maanden na de datum van de beslissing, vermeld in paragraaf 3, tiende lid, in dienst genomen zijn.
Het steunbedrag wordt met 20% verminderd voor projecten die in het daaropvolgende jaar in dienst genomen zijn. Dat is voor projecten op basis van zonne-energie achttien tot dertig maanden na de datum van de beslissing, vermeld in § 3, tiende lid, en voor projecten op basis van windenergie in het derde jaar na de datum van de beslissing, vermeld in § 3, tiende lid. Projecten op basis van zonne-energie en projecten op basis van windenergie die langer dan respectievelijk dertig maanden en drie jaar na de datum van de beslissing, vermeld in § 3, tiende lid, in dienst genomen zijn, verliezen hun recht op steun volledig.
```

## lk-8dd7889d-af6a-4fb1-a544-18723cc51335

- inputSha256: `7b9842612cbc6873c3507a0e33019aeafa9e77f7f14a291ad3d2ca7a40edf368`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8dd7889d-af6a-4fb1-a544-18723cc51335",
 "kind": "prohibition",
 "title": "Flemish Energiebesluit: Ten-year repeat energy premium restriction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e7e35217be8bdd125da67a49",
   "versionId": "1527401",
   "versionStart": "2025-07-01",
   "versionEnd": "2026-12-31",
   "quote": "Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."
  }
 ],
 "actor": {
  "text": "Same investor",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot request another premium for the same building and same awarded work category under the listed provisions within ten years from the granted application's date",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1527401, recorded period 2025-07-01T00:00:00 to 2026-12-31T00:00:00; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.",
  "The quoted version is replaced by a later version; see successor lk-bff6e9cc-5066-4ff8-b42b-7573220947cd. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.",
  "Art. 66 of the decree of 29 May 2026 keeps this version of art. 6.4.1/6 (with art. 6.4.1/5/2) applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; for other applications the successor applies from that date."
 ]
}
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (context)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (cited)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

## lk-9934b851-0df1-4f09-87f4-30d6aff14bdf

- inputSha256: `2f36e5e58ad479104ee5f63ff32e784a77bd4e249268e3a1179e5b19e74514ac`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-9934b851-0df1-4f09-87f4-30d6aff14bdf",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Public organisation rooftop PV section scope",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-a154499f549e6c2870b58841",
   "versionId": "1471367",
   "versionStart": "2023-06-24",
   "versionEnd": "",
   "quote": "In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid."
  }
 ],
 "actor": {
  "text": "Public organisations referred to in the Energy Decree",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the special section instead of articles 6.7.2–6.7.5 if they are the sole owners, emphyteutic lessees or superficies holders of buildings behind the relevant access point",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.7.6., publisher version 1471367, recorded start 2023-06-24T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-644e6de45eb2fe5f5dbd8c2b (context)

```text
([12]) Het resultaat van de deling van het moleculaire gewicht van CO2 (44,010 g/mol) door het moleculaire gewicht van koolstof (12,011 g/mol) is 3,664.
([13]) Akkerland als gedefinieerd door het IPCC.
([14]) Vaste gewassen worden gedefinieerd als meerjarige gewassen waarvan de stam gewoonlijk niet jaarlijks wordt geoogst, zoals hakhout met een korte omlooptijd en oliepalm.
([15]) Besluit 2010/335/EU van de Commissie van 10 juni 2010 betreffende richtsnoeren voor de berekening van de terrestrische koolstofvoorraden voor de doeleinden van bijlage V van Richtlijn 2009/28/EG (PB L 151 van 17.6.2010, blz. 19).
([16]) Verordening (EU) 2018/841 van het Europees Parlement en de Raad van 30 mei 2018 inzake de opname van broeikasgasemissies en -verwijderingen door landgebruik, verandering in landgebruik en bosbouw in het klimaat- en energiekader 2030 en tot wijziging van Verordening (EU) nr. 525/2013 en Besluit nr. 529/2013/EU (PB L 156 van 19.6.2018, blz. 1).
([17]) Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad (PB L 140 van 5.6.2009, blz. 114).
([18]) Geldt alleen voor biobrandstoffen vervaardigd uit dierlijke bijproducten die als categorie 1- en categorie 2-materiaal zijn ingedeeld overeenkomstig Verordening (EG) nr. 1069/2009, waarvoor de emissies in verband met de hygiënisatie bij het uitsmelten niet in aanmerking worden genomen.
([19]) Standaardwaarden voor processen die gebruikmaken van WKK gelden alleen als alle proceswarmte van WKK afkomstig is.
([20]) Het vervoer van landbouwgrondstoffen naar de verwerkingsinstallatie is opgenomen in de waarde voor „teelt” overeenkomstig de methode in het verslag van de Commissie van 25 februari 2010 betreffende de duurzaamheidseisen voor het gebruik van vaste en gasvormige biomassa bij elektriciteitsproductie, verwarming en koeling. De waarde voor vervoer van silomais stemt overeen met 0,4 g CO2eq/MJ biogas.
([21]) Open opslag van digestaat leidt tot bijkomende emissies van methaan, die afhankelijk zijn van het weer, het substraat en de efficiëntie van de vergisting. Bij deze berekeningen worden de waarden geacht gelijk te zijn aan 0,05 MJ CH4/MJ biogas voor mest, 0,035 MJ CH4/MJ biogas voor mais en 0,01 MJ CH4/MJ biogas voor bioafval.
([22]) Gesloten opslag betekent dat het door het vergistingsproces verkregen digestaat wordt opgeslagen in een gasdichte tank, en het bijkomende biogas dat vrijkomt tijdens de opslag wordt beschouwd als gerecupereerd voor de productie van extra elektriciteit of biomethaan.
([23]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Swing Adsorption (PSA), Pressure Water Scrubbing (PWS), Membranes, Cryogenic, en Organic Physical Scrubbing (OPS). Het omvat een emissie van 0,03 MJ CH4/MJ biomethaan voor de emissie van methaan in de rookgassen.
([24]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Water Scrubbing (PWS) wanneer water wordt gerecycled, Pressure Swing Adsorption (PSA), Chemical Scrubbing, Organic Physical Scrubbing (OPS), Membranes en Cryogenic upgrading. Voor deze categorie wordt geen rekening gehouden met methaanemissies (als het rookgas methaan bevat, wordt dit verbrand).
```

### flemish-energy-decree-2010 p-a154499f549e6c2870b58841 (cited)

```text
In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid.
```

### flemish-energy-decree-2010 p-161b068f659f8e363058334a (context)

```text
Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen.
Daarbij meldt de distributienetbeheerder aan de netgebruiker dat de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en dat enkel indien dit het geval is, de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in het zesde lid.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2021 bij een metervervanging op verzoek van de netgebruiker een AMR-meter geplaatst.
In geval de plaatsing een expliciete vraag tot vervroegde plaatsing van een digitale meter voor elektriciteit of aardgas betreft, zoals vermeld in artikel 4.1.22/2, eerste lid, 7° van het Energiedecreet, wordt de digitale meter voor aardgas respectievelijk elektriciteit op hetzelfde moment geplaatst en staat de distributienetbeheerder in voor de kosten van de plaatsing en indienststelling van de meter die niet expliciet werd aangevraagd door de netgebruiker.
Behoudens ingeval de plaatsing van de digitale meter een aanpassing aan de aansluiting vergt of een wijziging of aanpassing van de meterlocatie dient te gebeuren, neemt de distributienetbeheerder de oude meetinrichting weg en plaatst hij een digitale meter binnen dertig werkdagen na de verzending aan de netgebruiker van de ontvangstbevestiging van de aanvraag.
Indien er kosten ontstaan voor de heropstart of het opnieuw afstellen van de centrale verwarmingsinstallatie als gevolg van de plaatsing van een digitale meter voor aardgas staat de distributienetbeheerder hiervoor in, indien de ketel gekeurd is in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater.
```

## lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684

- inputSha256: `8fc90e5982ca094486049a990149c32f24d3be907d65324371433b966e187aa7`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9f291f8a-47cb-4bc3-a76d-97cd81f81684",
 "kind": "prohibition",
 "title": "Flemish Energiebesluit: Five-year repeat energy premium restriction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e7e35217be8bdd125da67a49",
   "versionId": "1527401",
   "versionStart": "2025-07-01",
   "versionEnd": "2026-12-31",
   "quote": "Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."
  }
 ],
 "actor": {
  "text": "Same investor",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot request another premium for the same building and same awarded work category under the listed provisions within five years from the granted application's date",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1527401, recorded period 2025-07-01T00:00:00 to 2026-12-31T00:00:00; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.",
  "The quoted version is replaced by a later version; see successor lk-8048817a-c9b4-48ef-9994-c50111bec685. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md.",
  "Art. 66 of the decree of 29 May 2026 keeps this version of art. 6.4.1/6 (with art. 6.4.1/5/2) applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; for other applications the successor applies from that date."
 ]
}
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (context)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (cited)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

## lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5

- inputSha256: `3562a0ae0f722f5806f8c3d8d1a58b693b3504da347bd793290d7928756c00bc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a0c9d1f0-a679-4e90-ba4d-8e65f02f2ce5",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Non-residential EPC exception for declaratory deeds",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-c9e3bb5ce5b8e3ce108c20fd",
   "versionId": "1483088",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."
  }
 ],
 "actor": {
  "text": "Parties subject to cited non-residential EPC duties",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The cited EPC obligations do not apply to authentic deeds of declaratory effect",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.10/0., publisher version 1483088, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (context)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

## lk-ae5099d6-55a1-4f04-b284-3d240b38b19d

- inputSha256: `77f647b3c81cd36709313a95154898bc6df3624369a98f08888a044d31459480`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ae5099d6-55a1-4f04-b284-3d240b38b19d",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Renovation loan initial evidence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-9618b334e0927385f9876041",
   "versionId": "1535846",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening."
  }
 ],
 "actor": {
  "text": "Renovation loan borrower",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Present quotations or bills of quantities to the energy house at application as the baseline documentary basis",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At application",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 7.9.2/0/15., publisher version 1535846, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-d7afa8c9e794645a045f69bf (context)

```text
De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd.
In afwijking van het eerste lid kunnen vanaf 1 augustus 2032 verbouwleningen van maximaal 15.000 euro en minimaal 1250 euro met een looptijd van ten hoogste honderdtwintig maanden aangevraagd worden door:
1° particulieren die behoren tot de prioritaire doelgroep van de verbouwlening;
2° particulieren, niet-commerciële instellingen en coöperatieve vennootschappen die de woning verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
3° niet-commerciële instellingen en coöperatieve vennootschappen voor de gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
4° de verenigingen van mede-eigenaars, voor de gemene delen van de gebouwen waarvoor ze verantwoordelijk zijn.
In afwijking van het tweede lid mag het bedrag van de lening aan een vereniging van mede-eigenaars niet lager dan 1250 euro en niet hoger dan 15.000 euro zijn, vermeerderd met 7.500 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (cited)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-decree-2010 p-e12647bdc7177f90a6d9ee10 (context)

```text
De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening.
De verbouwlening wordt uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
In afwijking van het tweede lid kan in de gevallen beschreven in artikel 7.9.2/0/8, 2° en 5°, de verbouwlening pas worden uitbetaald als er bewijs wordt voorgelegd van specifieke opvragingen van financiering door de vereniging van mede-eigenaars. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
De leners van de verbouwlening gebruiken de premies, vermeld in artikel 6.4.1/1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en de tegemoetkomingen, die zijn berekend conform artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, rechtstreeks als vervroegde terugbetaling van die lening, voor de werken, vermeld in artikel 6.4.1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021. De lener vraagt in dat geval de premie zelf aan via het unieke loket, vermeld in artikel 12.6.1 van het Energiedecreet, en vermeldt hierbij dat zij voor dit onroerend goed een verbouwlening hebben lopen.
Indien de premies of tegemoetkomingen niet rechtstreeks worden aangewend als een vervroegde terugbetaling van de verbouwlening, zal het energiehuis deze premie of tegemoetkoming terugvorderen in overeenstemming met artikel 76, tweede lid, 2°, van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019. De administratieve, invorderings- en gerechtskosten die hiermee gepaard gaan zijn ten laste van de kredietnemer en worden door het energiehuis bij de kredietnemer ingevorderd.
```

## lk-afe34239-0d12-42db-ba41-5d4e4e117c63

- inputSha256: `72489a7578cf2ae4343e300f21ed20401874c597be1615ad4b48bc341d1eef6e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-afe34239-0d12-42db-ba41-5d4e4e117c63",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Small non-residential EPC minimum-label schedule baseline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-26c8c70646ccbcfd45e8f678",
   "versionId": "1508363",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:"
  }
 ],
 "actor": {
  "text": "Small non-residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Continuously hold a valid small non-residential EPC from 1 January 2030 showing the minimum label applicable to the building type",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1508363, recorded period 2024-07-05T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.",
  "Inspect original label table and exceptions; do not infer table cells from flattened extraction."
 ]
}
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (context)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-decree-2010 p-26c8c70646ccbcfd45e8f678 (cited)

```text
Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:
2030 2035 2040
kleine niet-residentiële eenheid (kNR) in gebouw met meerdere eenheden of kNR in een gesloten bebouwing D C C
kNR in open of half open bebouwing E D C
In afwijking van het eerste lid kunnen kleine niet-residentiële eenheden er ook voor kiezen om vanaf 1 januari 2030 te voldoen aan de verplichting, vermeld in artikel 9.2.6/3, die wordt opgelegd aan grote niet-residentiële eenheden.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar of als er een erfpacht of opstalrecht op het kleine niet-residentiële gebouw of de kleine niet-residentiële gebouweenheid bestaat, door respectievelijk de erfpachter of de opstalhouder van de kleine niet-residentiële gebouwen en de kleine niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid dienen kleine niet-residentiële eenheden die in hun geheel afgebroken worden, niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de kleine niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
```

### flemish-energy-decree-2010 p-d9c53cbccebb173cf83853ed (context)

```text
Ter uitvoering van artikel 4.1.8/1, tweede lid, van het Energiedecreet van 8 mei 2009 kunnen de elektriciteitsdistributienetbeheerders de organisatorische ondersteuning bij de uitvoering van de energiebesparende investeringen die uit het energiezorgsysteem voortkomen, vermeld in artikel 6.4.1/7, 3°, c) van dit besluit, in de lezing voorafgaand aan de opheffing ervan bij het besluit van de Vlaamse Regering van 3 mei 2024, nog voortzetten tot uiterlijk 31 december 2027 op voorwaarde dat die activiteiten voor dat lokale bestuur in kwestie uiterlijk op 31 december 2024 al werden opgestart.
```

