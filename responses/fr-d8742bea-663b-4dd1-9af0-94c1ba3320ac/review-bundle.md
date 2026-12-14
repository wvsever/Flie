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
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.1,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-16dc3810-a96d-4289-b17c-1d82ea145608

- inputSha256: `859010403325a65d4e85385f1c60b2ab33f783edbd3b72e7ef54c3833ccf390d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-16dc3810-a96d-4289-b17c-1d82ea145608",
 "kind": "exception",
 "title": "Global worksite professional insurance option",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-dcd339282cd53a018258d208",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd."
  }
 ],
 "actor": {
  "text": "Policyholder and insured persons on a specified worksite.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May use a global policy for all insurance-obligated persons operating on that site.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Policyholder is insured unless otherwise stipulated.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidsco�rdinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomit� en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidsco�rdinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (context)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco�rdinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `5d83dcb5ec0c152116fff9fda511b43bd1e067de060b207747bcd7c317949b07`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4dc44abd-3c08-42b0-8132-5d2065b715b3",
 "kind": "financial",
 "title": "Professional insurance criminal fine for specified non-architect professionals",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-893d9d1ad9451b3191a4c9f1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De inbreuken van de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."
  }
 ],
 "actor": {
  "text": "Surveyor-expert, safety and health coordinator or other construction service provider within the provision.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Infringements of the act or implementing decrees are punishable by a criminal fine.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Statutory base fine EUR 26 to EUR 10,000; verify applicable surcharges and procedure.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.",
  "Replacement characters reflect the archive's canonical extraction; consult the readable original before independent review."
 ]
}
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited)

```text
Art. 15. � 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
� 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1� de ten laste gelegde feiten en de geschonden bepalingen;
2� het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3� dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
� 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
� 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
� 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

## lk-53074c95-58c2-4970-970c-8e5bb341ef64

- inputSha256: `ff420df4e68b41e8f2f385439af52520f20756be219da8fb224d57184d30db73`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-53074c95-58c2-4970-970c-8e5bb341ef64",
 "kind": "definition",
 "title": "2019 insurance amendment: closed structural shell definition",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-1ab08ef04c7d6548a44cd2fe",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen."
  }
 ],
 "actor": {
  "text": "Parties interpreting the amended 2017 ten-year liability insurance act.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Closed structural shell includes elements contributing to stability or strength and wind- and water-tightness.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Amendment to the separate 2017 ten-year insurance regime; verify current consolidated act, scope and implementing measures.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-71fc3fb29a19b406453f8ee0 (context)

```text
Art. 22. Artikel 2/2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, ingevoegd bij de wet van 18 juli 2013, wordt opgeheven.
HOOFDSTUK 11. - Wijzigingen aan de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### construction-liability-insurance-act-2019 p-1ab08ef04c7d6548a44cd2fe (cited)

```text
Art. 23. In artikel 2 worden de volgende wijzigingen aangebracht:
1� in de bepaling onder 7� worden de woorden "voor Verzekeringen." vervangen door de woorden "voor Verzekeringen;";
2� het artikel wordt aangevuld met een bepaling onder 8�, luidende:
"8� gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.".
In artikel 3, eerste lid, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de volgende wijzigingen aangebracht:
1� in de bepaling onder 2� worden de woorden "ingevolge de blootstelling aan wettelijk verboden producten" opgeheven;
2� het lid wordt aangevuld met een bepaling onder 9�, luidende:
"9� schade voor dewelke de regelgeving een financi�le tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.".
```

### construction-liability-insurance-act-2019 p-298eb01129cc73b233636f84 (context)

```text
Art. 24. Artikel 9 van dezelfde wet wordt vervangen als volgt:
"Art. 9. In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.".
```

## lk-73a58596-6c29-4f6e-86e2-2560537d7ab7

- inputSha256: `662eeb31ecf92c919c2fc85ae4a6c10e9602c605652805fe157617e2a279756a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-73a58596-6c29-4f6e-86e2-2560537d7ab7",
 "kind": "threshold",
 "title": "Tariff bureau application after three insurer refusals",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-9b8a1f94c3eaeebbcd536811",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan."
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-9b8a1f94c3eaeebbcd536811",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt."
  }
 ],
 "actor": {
  "text": "Person subject to the Act's insurance duty.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May apply to the tariff bureau after at least three approached insurers refuse cover.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Additional acceptance conditions may be set by the King.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least three insurer refusals.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (context)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco�rdinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (cited)

```text
Art. 10. � 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
� 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorie�n die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
� 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (context)

```text
Art. 11. � 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
� 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
� 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
� 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

## lk-79a455e3-dc0d-4c75-9c13-96a653825e52

- inputSha256: `0a6a968ba64d006dc7a3b4488d8d594d363a3a65b721b5bda9d194fcddf28f63`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-79a455e3-dc0d-4c75-9c13-96a653825e52",
 "kind": "deadline",
 "title": "Professional insurance infringement report notification period",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-893d9d1ad9451b3191a4c9f1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd."
  }
 ],
 "actor": {
  "text": "Authorities responsible for article 15 infringement reports.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Send a copy of the report to the infringer by registered delivery.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within fifteen days of establishing the infringement.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context)

```text
Art. 14. � 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverleners in de bouwsector vermelden:
1� de naam en het ondernemingsnummer van de verzekeringsonderneming;
2� het nummer van de verzekeringsovereenkomst.
� 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited)

```text
Art. 15. � 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
� 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1� de ten laste gelegde feiten en de geschonden bepalingen;
2� het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3� dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
� 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
� 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
� 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidsco�rdinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

## lk-8358b731-31ee-4504-bbce-3f9c6daf4210

- inputSha256: `84304c43817131b000910c8b2e9d48b6c27cfb51cfa1be7d8bd89db788912d36`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8358b731-31ee-4504-bbce-3f9c6daf4210",
 "kind": "deadline",
 "title": "Construction professional liability insurance act commencement",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-0009584c04967a8b5aef8a0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019."
  }
 ],
 "actor": {
  "text": "Act of 9 May 2019.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The archived act states its commencement dates.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Chapter 11 takes effect on 1 July 2018.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "1 July 2019.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, article 32 transitional provisions, amendments and the separate ten-year insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."
 ]
}
```

### construction-liability-insurance-act-2019 p-24d3860568eda151a45c8b84 (context)

```text
Art. 32. De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.
Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateri�le prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en haar uitvoeringsbesluiten, uiterlijk op de datum van de wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
```

### construction-liability-insurance-act-2019 p-0009584c04967a8b5aef8a0b (cited)

```text
Art. 33. Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019.
```

### construction-liability-insurance-act-2019 p-c8ab0e063341233e5b6b1bb3 (context)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 54 3602 Integraal Verslag : 24 en 25 april 2019
```

## lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf

- inputSha256: `b6f66155d01606ed15f0d2159536e2f0c308026cdb43b4b3521d93e02fbcdc68`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aaa10c49-510d-4fe9-93a5-b041a083a2bf",
 "kind": "exception",
 "title": "Annual or project-specific professional insurance policy",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-dcd339282cd53a018258d208",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidsco�rdinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project."
  }
 ],
 "actor": {
  "text": "Insured construction professionals identified in article 8.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May use an annual policy or project-specific policy.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The canonical extraction currently contains U+FFFD replacement characters from the archived HTML encoding; quotes reproduce that extraction exactly. Consult the readable original before review; do not treat replacement characters as legal wording."
 ]
}
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidsco�rdinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidsco�rdinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomit� en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidsco�rdinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (context)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco�rdinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

## lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df

- inputSha256: `b063b6161f70d860e295fea8b034d9bd55ba124a608df2359aa585442f9b23c6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df",
 "kind": "exception",
 "title": "Ten-year construction liability insurance public-official exception",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-298eb01129cc73b233636f84",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan."
  },
  {
   "id": "e2",
   "sourceId": "construction-liability-insurance-act-2019",
   "sourceSha256": "d91585db2cfbe0d296f59f8080d6fd6bb85593e4cf0569ac2469f1383b3fc829",
   "passageId": "p-298eb01129cc73b233636f84",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming"
  }
 ],
 "actor": {
  "text": "Contractor, architect or other construction service provider acting as a public official.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Individual ten-year liability insurance is not required in the stated circumstances.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Coverage is provided by the public authority or dependent body.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Where insurance is absent, the public body is liable to injured parties under the same conditions as an insurer; check the rest of the provision.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.",
  "Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions."
 ]
}
```

### construction-liability-insurance-act-2019 p-1ab08ef04c7d6548a44cd2fe (context)

```text
Art. 23. In artikel 2 worden de volgende wijzigingen aangebracht:
1� in de bepaling onder 7� worden de woorden "voor Verzekeringen." vervangen door de woorden "voor Verzekeringen;";
2� het artikel wordt aangevuld met een bepaling onder 8�, luidende:
"8� gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.".
In artikel 3, eerste lid, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de volgende wijzigingen aangebracht:
1� in de bepaling onder 2� worden de woorden "ingevolge de blootstelling aan wettelijk verboden producten" opgeheven;
2� het lid wordt aangevuld met een bepaling onder 9�, luidende:
"9� schade voor dewelke de regelgeving een financi�le tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.".
```

### construction-liability-insurance-act-2019 p-298eb01129cc73b233636f84 (cited)

```text
Art. 24. Artikel 9 van dezelfde wet wordt vervangen als volgt:
"Art. 9. In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.".
```

### construction-liability-insurance-act-2019 p-7df450e3d77f812b244fc45a (context)

```text
Art. 25. In artikel 11 van dezelfde wet worden de volgende wijzigingen aangebracht:
1� in paragraaf 3 worden de woorden "de naam van de verzekeringsonderneming van de architect, diens polisnummer evenals" opgeheven;
2� artikel 11 wordt aangevuld met een paragraaf 4, luidende:
" � 4. Wanneer het beroep van architect uitgeoefend wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, werkende vennoten, bestuurders en leden van het directiecomit� hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.".
```

## lk-8279c7d1-cdda-4fbb-875e-55f904d51832

- inputSha256: `23d6bbdf8d2a53d9052143d972fac57b57ee4191bc4f2d01022ddaa4807f02ba`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8279c7d1-cdda-4fbb-875e-55f904d51832",
 "kind": "amendment",
 "title": "Default risk transfer on delivery (Civil Code article 5.80)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-9018335caad3884ba01affb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed."
  }
 ],
 "actor": {
  "text": "Parties to a transfer of property.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Risk transfers upon delivery rather than ownership transfer by default.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The parties may determine otherwise.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Future/transition-sensitive amendment; verify authentic publication, article 49 and article 50 exceptions and agreement terms; not a current executable rule.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### civil-code-book-7-act-2026 p-ebfe24441a9f734d245d20f1 (context)

```text
Art. 6. In artikel 5.74, tweede lid, 5�, wordt het woord "noch" toegevoegd voor de woorden "de wet".
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (cited)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materi�le, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-7-act-2026 p-7945411e2336a4bb984c1704 (context)

```text
Art. 8. In artikel 5.89, � 1, derde lid, 2�, worden de woorden "of de fysieke integriteit" vervangen door de woorden ", de fysieke of psychische integriteit".
```

## lk-af0d49c6-b8ab-4955-ae9a-81c826d25305

- inputSha256: `672ac38943752e3106f796dc30f25ff509ba1b2b8b84522c64ecc75f4ef9a443`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-af0d49c6-b8ab-4955-ae9a-81c826d25305",
 "kind": "exception",
 "title": "Force majeure destruction before delivery",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-9018335caad3884ba01affb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen."
  }
 ],
 "actor": {
  "text": "Creditor entitled to the goods.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot demand delivery and is released from the obligation to pay the price.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Goods perish by force majeure before delivery.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Future/transition-sensitive amendment; verify authentic publication, article 49 and article 50 exceptions and agreement terms; not a current executable rule.",
  "Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### civil-code-book-7-act-2026 p-ebfe24441a9f734d245d20f1 (context)

```text
Art. 6. In artikel 5.74, tweede lid, 5�, wordt het woord "noch" toegevoegd voor de woorden "de wet".
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (cited)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materi�le, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-7-act-2026 p-7945411e2336a4bb984c1704 (context)

```text
Art. 8. In artikel 5.89, � 1, derde lid, 2�, worden de woorden "of de fysieke integriteit" vervangen door de woorden ", de fysieke of psychische integriteit".
```

