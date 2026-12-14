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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 987ad5b2897aca43aa2312251104ed932557e71b"
 }
]
```

## lk-0809b33c-c952-469c-958f-92657e5e4d86

- inputSha256: `12f9112ec7e8077649a7a73a9cf2c45986469e73d05763a21ec0ad7291f5e495`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0809b33c-c952-469c-958f-92657e5e4d86",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Project-specific banding factor final application",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-a6ee3c456c1540db4c9b53bd",
   "versionId": "1526507",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "De steunaanvrager dient binnen een maand na het verkrijgen van de laatste vergunning een definitieve aanvraag in bij het VEKA."
  }
 ],
 "actor": {
  "text": "Support applicant",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Submit final application to VEKA within one month after obtaining the last permit",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1526507, recorded period 2025-05-20T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-91c618555dacf9fc1322c65f (context)

```text
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/3.
De eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen dient hiertoe bij het VEKA een principe-aanvraag in.
Op eenvoudig verzoek van het VEKA stelt de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen binnen een door het VEKA gestelde termijn alle noodzakelijke informatie ter beschikking van het agentschap.
Het VEKA neemt binnen de 6 weken na ontvangst van de informatie bedoeld in het vorige lid een principebeslissing over een voorlopige bandingfactor en legt de berekening van de voorlopige bandingfactor alsook de berekeningsmethodiek van de definitieve bandingfactor ter goedkeuring voor aan de minister. De minister valideert bij ministerieel besluit de in het voorstel van het VEKA vervatte berekening en voorlopige bandingfactor binnen de 30 dagen. Als de minister wenst af te wijken van dit voorstel, dan legt zij aan de Vlaamse Regering een gemotiveerd voorstel tot beslissing voor. De beslissing van de minister of van de Vlaamse Regering wordt vervolgens betekend aan de aanvrager wat expertisedossiers betreft aan de Vlaamse Nutsregulator.
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen.
```

### flemish-energy-decree-2010 p-a6ee3c456c1540db4c9b53bd (cited)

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

### flemish-energy-decree-2010 p-cf6b9374ad551213d821e3ee (context)

```text
§ 3. Het VEKA maakt jaarlijks een marktanalyserapport op dat voor 30 juni aan de minister en de Vlaamse Regering wordt bezorgd en dat minstens de volgende informatie bevat :
1° de geraamde specifieke onrendabele toppen voor de projectspecifieke installaties waarvoor sinds het vorige rapport een principebeslissing, vermeld in § 1, vierde lid, werd genomen;
2° de impact van het toekennen van certificaten aan de projectspecifieke installaties, waarvoor sinds het vorige rapport een principebeslissing, vermeld in § 1, vierde lid, werd genomen, op de certificatenmarkt en op de verwachte marktprijs voor een groenestroomcertificaat of warmtekrachtcertificaat;
3° de impact op de meest recente prognose voor de groenestroomproductie, de primaire energiebesparing en de quotadoelstellingen die hierop zijn gebaseerd.
Het marktanalyserapport, vermeld in het eerste lid, wordt door het VEKA tevens geactualiseerd naar aanleiding van de definitieve bandingfactoren, vermeld in § 2, vierde lid, die sinds het vorige rapport werden vastgesteld.
```

## lk-0de749f3-3d6a-4f5a-95e2-9edf51a3a2dd

- inputSha256: `241dc54f674d8da1ef2f91335bdedf95e0811ccaf05ecd830bb94a90c3ccb896`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-0de749f3-3d6a-4f5a-95e2-9edf51a3a2dd",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Return supply regime legacy installation exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e292356f132d50af76ff95a5",
   "versionId": "1527314",
   "versionStart": "2025-06-19",
   "versionEnd": "",
   "quote": "De bepalingen, vermeld in paragraaf 1, 2 en 3, zijn niet van toepassing op elektriciteit die geproduceerd wordt door productie-installaties die in dienst zijn genomen voor 1 januari 2021 en waar nog geen digitale meter is geplaatst."
  }
 ],
 "actor": {
  "text": "Electricity from production installations commissioned before 1 January 2021 without a digital meter",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Paragraphs 1–3 of article 7.13.2 do not apply",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 7.13.2., publisher version 1527314, recorded start 2025-06-19T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-120db8b54ecaf2ef5a856099 (context)

```text
§4. Voor geïnjecteerde elektriciteit uit decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA of stekkerzonnepanelen die niet gedekt is door een terugleveringscontract, staat de distributienetbeheerder in voor de aanduiding van een evenwichtsverantwoordelijke voor de geïnjecteerde elektriciteit op de toegangspunten en is financieel verantwoordelijk voor het evenwicht. De distributienetbeheerder is aan de netgebruiker een minimumvergoeding van 0 €/kWh verschuldigd voor de geïnjecteerde elektriciteit.
```

### flemish-energy-decree-2010 p-e292356f132d50af76ff95a5 (cited)

```text
§5. De bepalingen, vermeld in paragraaf 1, 2 en 3, zijn niet van toepassing op elektriciteit die geproduceerd wordt door productie-installaties die in dienst zijn genomen voor 1 januari 2021 en waar nog geen digitale meter is geplaatst.
```

### flemish-energy-decree-2010 p-c3290f2dde8ba55b87631cd4 (context)

```text
In afwijking van artikel 7.9.2/0/8 van dit besluit kunnen nieuwe eigenaars die vanaf 1 januari 2023 via een authentieke akte de woning in volle eigendom verwerven en die in aanmerking komen voor een renteloze energetische renovatielening als vermeld in artikel 5.135/1 van het Besluit Vlaamse Codex Wonen van 2021, of een renteloos renovatiekrediet als vermeld in artikel 7.15.1 tot en met 7.15.5 van dit besluit, tot tien jaar na verwerving van de woning in volle eigendom geen beroep doen op een verbouwlening. Nieuwe eigenaars aan wie al een renteloze energetische renovatielening, een renteloos renovatiekrediet of een energielening+, vermeld in artikel 7.9.2/0 tot en met 7.9.2/0/5 van dit besluit, is toegekend, kunnen tot tien jaar na de verwerving van de woning in volle eigendom geen beroep doen op een verbouwlening.
De leners verklaren op moment van aanvraag van de verbouwlening op eer niet te vallen onder de toepassing van het eerste lid.
In afwijking van artikel 7.9.2/0/8 kan geen nieuwe verbouwlening worden toegekend voor hetzelfde onroerend goed of gedeelte ervan aan de leners, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 3°, 4°, 6°, 7° en 8°, die een toegekende verbouwlening eenzijdig hebben beëindigd, en aan de particulieren die op hetzelfde adres als de lener gedomicilieerd zijn, tot zes jaar nadat de lener die verbouwlening eenzijdig heeft beëindigd.
In afwijking van artikel 7.9.2/0/8 kan geen nieuwe verbouwlening worden toegekend voor de gemene delen van hetzelfde onroerend goed aan de leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, die een toegekende verbouwlening voor de gemene delen van een onroerend goed eenzijdig hebben beëindigd, en aan de particulieren die op hetzelfde adres als de lener gedomicilieerd zijn, tot zes jaar nadat de lener die verbouwlening eenzijdig heeft beëindigd.
De termijn van zes jaar, vermeld in het derde en vierde lid, begint te lopen op de eerste dag van de maand die volgt op de maand waarin de lener het energiehuis op de hoogte heeft gebracht van de beëindiging. Een vervroegde volledige terugbetaling van de verbouwlening wordt voor de toepassing van dit artikel beschouwd als een eenzijdige beëindiging van de verbouwlening.
```

## lk-103c20a0-fd83-490d-8e83-aa6ea61fa68d

- inputSha256: `46895c20e865c5b620f6e5b4a8f6f0215db861dc8a3ef196eb065e4188a823aa`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-103c20a0-fd83-490d-8e83-aa6ea61fa68d",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Incomplete cogeneration dossier notification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-eea9bafb0106b803be1ddab4",
   "versionId": "1482778",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Als het aanvraagdossier niet volledig is, brengt het VEKA binnen twee maanden na de ontvangst van de aanvraag de aanvrager daarvan schriftelijk op de hoogte."
  }
 ],
 "actor": {
  "text": "VEKA",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify the applicant in writing within two months after receiving an incomplete dossier",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.2.2., publisher version 1482778, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-cc9eb74291e939f5a293bc2c (context)

```text
§ 4. In afwijking van paragraaf 1 en 2, is automatisch voldaan aan de informatie over maatregelen ter bescherming van bodem, water en lucht, vermeld in § 2, derde lid, en aan die duurzaamheidscriteria, vermeld in artikel 6.1.16, § 1/1, waarvoor bewijsmiddelen of gegevens worden ingediend die zijn verkregen overeenkomstig een overeenkomst of systeem waarvoor door de Europese Commissie conform artikel 18, lid 4 van de richtlijn 2009/28/EG een besluit is genomen.
```

### flemish-energy-decree-2010 p-eea9bafb0106b803be1ddab4 (cited)

```text
§ 1. Een expertisedossier met betrekking tot warmtekrachtcertificaten wordt ingediend door een aanvraagdossier op te sturen naar het VEKA.
Een aanvraagdossier bestaat uit :
1° een correct en volledig ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA en waarvan de vorm verschillend kan zijn naargelang van de gebruikte energiebron;
2° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen dat kleiner is dan of gelijk is aan 200 kW : technische bewijsstukken ter staving van de berekening van de warmtekrachtbesparing;
3° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen, groter dan 200 kW : de meetresultaten van de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, met een bijgevoegde berekeningsnota van de warmtekrachtbesparing;
4° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen van meer dan 200 kW : een keuringsverslag van een volgens NBN EN ISO/IEC 17020 geaccrediteerde keuringsinstantie, waarin de geaccrediteerde keuringsinstantie bevestigt dat de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, voldoen aan de voorwaarden, vermeld in artikel 6.2.5, § 1. Het keuringsverslag vermeldt ook de meterstand, de datum van indienstname en de gebruikte energiebron. Het VEKA kan een model voor dit keuringsverslag vastleggen waarvan de vorm verschillend kan zijn naargelang onder meer de gebruikte energiebron en technologie;
5° voor een warmtekrachtinstallatie waarin afvalstoffen worden aangewend : een correct en volledig ingevuld inlichtingenformulier, waarvan het model wordt bepaald door de OVAM, met betrekking tot de verwerking van de afvalstoffen.
Als het aanvraagdossier niet volledig is, brengt het VEKA binnen twee maanden na de ontvangst van de aanvraag de aanvrager daarvan schriftelijk op de hoogte. Daarbij worden de redenen vermeld waarom de aanvraag niet volledig werd bevonden en de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen. Die termijn kan op eenvoudig verzoek van de aanvrager verlengd worden tot maximaal drie jaar.
Voor een warmtekrachtinstallatie die nog niet in werking is of ingrijpend wordt gewijzigd, kan de aanvrager een principe-aanvraag indienen bij het VEKA aan de hand van een ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA. Als er minstens duidelijkheid bestaat over het brandstofverbruik, de warmteproductie en -benutting en de productie van elektriciteit of mechanische energie, neemt het VEKA een principebeslissing over het expertisedossier van de warmtekrachtinstallatie in kwestie. In de principebeslissing geeft het VEKA op basis van de meegedeelde gegevens een verduidelijking over de uit te voeren metingen, en over de bepaling van de maandelijks gerealiseerde primaire energiebesparing, zoals bedoeld in artikel 6.2.7, tweede lid en in artikel 12.3.3, eerste lid. De aanvrager kan zich beroepen op een principebeslissing van het VEKA gedurende de periode waarin de startdatum gerelateerd aan de principe-aanvraag van toepassing is, voor zover hiermee niet wordt ingegaan tegen de van toepassing zijnde wetgeving. Evenwel zal het aantal certificaten slechts bepaald worden bij definitieve goedkeuring op basis van de meest recente gegevens van de installatie.
De definitieve aanvraag voor de toekenning van warmtekrachtcertificaten wordt, op straffe van niet-ontvankelijkheid van de aanvraag, voor nieuwe warmtekracht-installaties ten laatste twee jaar na de datum van indienstneming van de installatie ingediend, of ten laatste twee jaar na de voltooiing van de ingrijpende wijziging als het een ingrijpende wijziging betreft.
```

### flemish-energy-decree-2010 p-1fcb983536f16b0c5bfc1f7d (context)

```text
§ 2. Het VEKA beslist binnen twee maanden na de ontvangst van het volledige aanvraagdossier of de warmtekrachtbesparing, gerealiseerd door de warmtekrachtinstallatie in kwestie, voldoet aan de voorwaarden voor de toekenning van de warmtekrachtcertificaten, vermeld in artikel 6.2.3, en op welke wijze de hoeveelheid toe te kennen warmtekrachtcertificaten zal worden berekend, overeenkomstig artikel 6.2.8 tot en met 6.2.10, met inbegrip van de metingen die daarvoor nodig zijn.
```

## lk-23aa11d8-f0f1-40d3-9f1a-917d27fbe5be

- inputSha256: `028798a55726c026e3c6529165d581178510be96c73ab2a009a8abbca7a35ff9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-23aa11d8-f0f1-40d3-9f1a-917d27fbe5be",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Residential rental EPC",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-9cd02c0b41add9a15bfb83fd",
   "versionId": "1483056",
   "versionStart": "2023-10-01",
   "versionEnd": "",
   "quote": "Een eigenaar of de houder van een zakelijk recht die een residentieel gebouw of een residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat residentiële gebouwen."
  }
 ],
 "actor": {
  "text": "Owner or holder of a real right",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hold a residential EPC when renting out a residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.4., publisher version 1483056, recorded start 2023-10-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-55e530968d449954cfb67994 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op residentiële gebouwen of op residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar, de houder van een zakelijk recht of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij residentiële gebouwen en bij residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste residentiële gebouw of de bewuste residentiële gebouweenheid geen geldig energieprestatiecertificaat residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-9cd02c0b41add9a15bfb83fd (cited)

```text
Een eigenaar of de houder van een zakelijk recht die een residentieel gebouw of een residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar van het gebouw of de gebouweenheid de huurder een kopie van een geldig energieprestatiecertificaat residentiële gebouwen.
```

### flemish-energy-decree-2010 p-b6093259f681a8528336ec55 (context)

```text
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
Als een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
De verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, als vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid.
```

